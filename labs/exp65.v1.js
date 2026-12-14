/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 65 (the flywheel: the
   moment of inertia I of the bench's one wheel extracted from the
   slope of the driving quantity Y against the response factor X
   line through the origin over the learner's own recorded rows,
   each row stamped from the learner's own stopwatch LAP at the
   detachment instant and the revolution counter's standing
   readings, the fall timed by hand, the revolutions counted on
   the counter, and one check row at a different drop height
   proving I is a property of the wheel alone). This file is the
   bench code that used to live inline in index.html, MOVED here
   unchanged (same constants, generators, gates, tolerances,
   scoring and extraction) and loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 65; it is cached by the browser after that first
   load. The single deliberate difference from the inline
   original is text composition only: the bench state line is
   composed as the batch standard three short lines (Step /
   Recorded / Next), every value still read from the same bench
   state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[65] = buildFlyBench) and publishes
   window.ORB_LAB_65 = { meta: { id: 65, engine: "1.0" }, mount,
   paintData, extract, scene, FLY }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 21,
   22 and 23 splits: the LAB_DEFS[65] descriptor, with its init
   and instructions (platform registry data; its init is
   self-contained, carrying no LAB_FLY reference, and runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 65, and the
   fs65 workspace shell, accordion prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read this
   module's functions at run time behind their existing typeof
   guards, exactly as the fs23 shell reads its module's
   functions. Shared pieces that stay in the monolith:
   labPlot12, the shared bench plotting helper called directly
   by other experiments' benches as well as by this bench's
   graph pane, so it remains a monolith global and this module's
   paint path reads it at run time; and the shared bench
   plumbing the builder calls at run time (b15TabsHTML,
   b15WireTabs, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, T, AR, LANG,
   LAB_SESSION). No flywheel helper (LAB_FLY, fwRun, fwYX,
   fwSlope, fwSceneSVG, buildFlyBench, paintFlyData) is called
   directly by any other experiment's bench (grep-proven across
   index.html and labs/*.js before the move: the only outside
   mention is one historical comment in Experiment 66's
   descriptor note, which names the builder in prose and calls
   nothing); the only readers outside this module are
   Experiment 65's own fs65 shell and its Orbi guidance blocks
   in index.html, at run time behind their existing typeof
   guards, so nothing else had to stay behind for other benches.
   The pure fwExtract below mirrors, formula for formula, the
   gate and the fit the bench itself applies inside
   paintFlyData (at least six distinct hanging masses in stage
   1, the through-origin least squares slope
   sum(X Y)/sum(X squared) of the driving quantity against the
   response factor, the percentage error against the true I
   from the wheel's rim geometry, and, when the session's check
   row is passed in, the check difference and the bench's score
   by the orbGrade deviation bands on the larger of the two
   percentage errors), so tests can drive the extraction
   without a DOM; the bench's own paint path remains the one
   that runs for the learner.
   ===================================================================== */
"use strict";
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
/* Typed readings (keypad campaign, final batch): Record opens
   the Orbita keypad; the student reads the ruler, stopwatch or
   counter display and types the values, recorded exactly as
   typed into table, graph, extraction and the score out of
   100. Only impossible entries outside the instrument range
   are rejected, named by the pad. Text never discloses the
   value before entry; the instrument is the reading source. */
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};
/* ---------- Exp 65 constants and the flywheel physics ---------- */
const LAB_FLY={
  I:0.120,            /* true moment of inertia of the wheel, kg m^2 */
  RIM_M:3.0,          /* rim mass, kg (revealed at extraction) */
  RIM_R:0.200,        /* rim mean radius, m: I = RIM_M * RIM_R^2 = 0.1200 */
  DR:0.030,           /* axle drum radius, m, printed on the bench */
  TAU:0.060,          /* bearing friction torque, N m, constant */
  G:9.81,
  MASSES:[0.5,1.0,1.5,2.0,2.5,3.0],  /* slotted masses of the hanger, kg */
  S1T:4,              /* stage 1 shelf: turns of cord on the drum */
  S2T:[3,6],          /* stage 2 shelves: turns */
  PX:80               /* scene scale, px per metre of fall */
};
function fwH(turns){return 2*Math.PI*LAB_FLY.DR*turns;}
/* The exact run constants of one release: uniform angular
   acceleration from rest under the driving torque m g r minus
   the friction torque, then uniform angular deceleration
   under friction alone. One consistent model at every mass
   and every drop height. */
function fwRun(m,turns){
  const h=fwH(turns);
  var tauSc=(typeof orbScatter==="function")?orbScatter("fw65:"+m+":"+turns,0.01):0;
  var tau=LAB_FLY.TAU*(1+tauSc);
  const alpha=(m*LAB_FLY.G*LAB_FLY.DR-tau)/(LAB_FLY.I+m*LAB_FLY.DR*LAB_FLY.DR);
  const a=alpha*LAB_FLY.DR;
  const t1=Math.sqrt(2*h/a),om=alpha*t1,af=tau/LAB_FLY.I;
  const n2=om*om/(2*af)/(2*Math.PI),t2=om/af;
  return {m:m,turns:turns,h:h,alpha:alpha,a:a,t1:t1,om:om,af:af,n2:n2,t2:t2};
}
/* The learner's extraction quantities from one recorded row:
   omega at detachment from n1 and the fall time (uniform
   acceleration from rest), the driving quantity Y and the
   response factor X of the flywheel line Y = I X. */
function fwYX(row){
  const om=4*Math.PI*row.n1/row.t;
  const Y=2*row.m*LAB_FLY.G*row.h/(om*om)-row.m*LAB_FLY.DR*LAB_FLY.DR;
  const X=1+row.n1/row.n2;
  return {om:om,Y:Y,X:X,Ii:Y/X};
}
function fwSlope(rows){
  let sxy=0,sxx=0;
  rows.forEach(r=>{const z=fwYX(r);sxy+=z.X*z.Y;sxx+=z.X*z.X;});
  return {sxy:sxy,sxx:sxx,slope:sxx>0?sxy/sxx:0};
}
function fwDistinctM(session){return new Set(session.rows.map(r=>r.m));}
/* The counter reading the learner records: total turns to the
   nearest 0.1 rev, as the counter dial shows it. */
function fwCounterDisp(b){return Math.round((b.theta/(2*Math.PI))*10)/10;}
/* The stopwatch display: hundredths of a second, truncated,
   exactly as a hand stopwatch shows them. */
function fwWatchDisp(b){
  const w=b.watch;
  if(w.state==="idle")return 0;
  if(w.state==="done")return w.total;
  return Math.floor((performance.now()-w.t0)/10)/100;
}
function fwSceneSVG(b){
  const CX=96,CY=86,RIM=57;
  const run=b.run;
  const turnsNow=b.mode==="s1"?LAB_FLY.S1T:b.shelf;
  const hNow=run?run.h:fwH(turnsNow);
  const floorY=216;
  const botY=floorY-(hNow-b.x)*LAB_FLY.PX;         /* bottom of the hanging mass */
  const massTop=botY-24;
  const deg=(b.theta*180/Math.PI)%360;
  const detached=b.phase==="rundown"||b.phase==="stopped";
  const wraps=detached?0:Math.max(0,Math.round((run?run.turns:turnsNow)-b.theta/(2*Math.PI)));
  /* spokes and the chalk mark, rotating with the wheel */
  let spokes="";
  for(let k=0;k<6;k++){
    const an=k*Math.PI/3;
    spokes+=`<line x1="${CX}" y1="${CY}" x2="${(CX+47*Math.cos(an)).toFixed(1)}" y2="${(CY+47*Math.sin(an)).toFixed(1)}" stroke="var(--muted)" stroke-width="3.4"/>`;
  }
  const chalkA=-Math.PI/2;
  const chalk=`<circle cx="${(CX+52*Math.cos(chalkA)).toFixed(1)}" cy="${(CY+52*Math.sin(chalkA)).toFixed(1)}" r="5" fill="#f8fafc" stroke="var(--ink)" stroke-width="1"/>`;
  /* cord wraps left on the drum */
  let wrapLines="";
  for(let k=0;k<Math.min(6,wraps);k++){
    wrapLines+=`<line x1="${CX-13}" y1="${CY-11+k*4.4}" x2="${CX+13}" y2="${CY-11+k*4.4}" stroke="#b45309" stroke-width="1.6"/>`;
  }
  /* the cord: taut to the hanger while attached, slack coil on
     the floor beside the landed mass after detachment */
  let cord="";
  if(!detached&&b.phase!=="stopped"){
    cord=`<line x1="${CX+11}" y1="${CY+12}" x2="${CX+11}" y2="${massTop.toFixed(1)}" stroke="#b45309" stroke-width="2"/>`;
  }else{
    cord=`<path d="M ${CX+11} ${CY+12} q 3 16 -2 26 q 26 7 44 1" fill="none" stroke="#b45309" stroke-width="2"/><ellipse cx="${CX+52}" cy="${floorY-3}" rx="17" ry="3.4" fill="none" stroke="#b45309" stroke-width="1.8"/>`;
  }
  /* the hanger with its slotted discs: one disc per 0.5 kg */
  const nDisc=Math.round((run?run.m:b.mass)/0.5);
  let discs="";
  for(let k=0;k<nDisc;k++){
    discs+=`<rect x="${CX-6}" y="${(massTop+6+k*5).toFixed(1)}" width="34" height="4.4" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="0.9"/>`;
  }
  const hanger=`<g>
    <line x1="${CX+11}" y1="${massTop.toFixed(1)}" x2="${CX+11}" y2="${(massTop+6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.8"/>
    ${discs}
    <text class="ins-num-sm" x="${CX+11}" y="${(botY+13).toFixed(1)}" text-anchor="middle" dir="ltr">${(run?run.m:b.mass).toFixed(1)} kg</text>
  </g>`;
  /* bench scale on the right: floor at 0, a marker at the
     release height of the current shelf */
  let scale="";
  for(let q=0;q<=4;q++){
    const y=floorY-q*0.25*LAB_FLY.PX;
    scale+=`<line x1="318" y1="${y.toFixed(1)}" x2="${q%2?324:328}" y2="${y.toFixed(1)}" class="ins-tick"/><text class="ins-num-sm" x="314" y="${(y+3).toFixed(1)}" text-anchor="end">${(q*0.25).toFixed(2)}</text>`;
  }
  const relY=floorY-hNow*LAB_FLY.PX;
  scale+=`<line x1="300" y1="${relY.toFixed(1)}" x2="330" y2="${relY.toFixed(1)}" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="4 3"/><polygon points="330,${relY.toFixed(1)} 322,${(relY-4).toFixed(1)} 322,${(relY+4).toFixed(1)}" fill="var(--amber)"/><text class="ins-num-sm" x="288" y="${(relY-6).toFixed(1)}" text-anchor="end" dir="ltr">h = ${hNow.toFixed(3)} m</text>`;
  /* the revolution counter panel */
  const cnt=fwCounterDisp(b).toFixed(1);
  const counter=`<g>
    <rect x="196" y="14" width="106" height="46" rx="7" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>
    <rect x="204" y="22" width="62" height="22" rx="4" fill="#0f1b24"/>
    <text x="235" y="38" text-anchor="middle" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;font-weight:700" fill="#7dd3fc">${cnt}</text>
    <text class="ins-num-sm" x="284" y="38" text-anchor="middle">rev</text>
    <text class="ins-num-sm" x="249" y="54" text-anchor="middle">Revolution counter</text>
  </g>`;
  /* the release pin at the drum: engaged while wound, swung
     up once pulled; it is the touch that releases the run */
  const pulled=b.phase!=="wound";
  const pin=`<g id="fwPin" style="cursor:pointer" transform="rotate(${pulled?-38:0} ${CX} ${CY-24})">
    <rect x="${CX-30}" y="${CY-47}" width="60" height="40" fill="#ffffff" opacity="0"/>
    <rect x="${CX-3}" y="${CY-27}" width="6" height="15" rx="2" fill="var(--ink)"/>
    <circle cx="${CX}" cy="${CY-31}" r="6" fill="#dc2626" stroke="var(--ink)" stroke-width="1.1"/>
    <text class="ins-num-sm" x="${CX}" y="${CY-68}" text-anchor="middle">Release pin</text>
  </g>`;
  return `<svg viewBox="0 0 360 252" role="img" aria-label="${T("منصة العجلة الطيارة: عجلة ذات حافة ثقيلة على محور أفقي بين حاملين، وبكرة على المحور يلتف حولها خيط يحمل علّاقة عليها أقراص مشقوقة، ودبوس إفلات، وعدّاد لفات يعرض اللفات لأقرب 0.1 لفة، ومسطرة منصة تعرض ارتفاع السقوط، وعلامة طباشير على حافة العجلة","The flywheel bench: a heavy rimmed wheel on a horizontal axle between two stands, a drum on the axle with a cord wound around it carrying a hanger with slotted discs, a release pin, a revolution counter showing the turns to the nearest 0.1 revolution, a bench scale showing the drop height, and a chalk mark on the rim of the wheel")}">
   <line x1="18" y1="${CY}" x2="182" y2="${CY}" stroke="var(--ink)" stroke-width="4"/>
   <rect x="12" y="52" width="13" height="164" class="ins-metal"/>
   <rect x="175" y="52" width="13" height="164" class="ins-metal"/>
   <circle cx="18" cy="${CY}" r="7" class="ins-hub"/><circle cx="181" cy="${CY}" r="7" class="ins-hub"/>
   <g id="fwWheelG" style="cursor:pointer">
     <rect x="${CX-RIM-6}" y="${CY-RIM-6}" width="${2*RIM+12}" height="${2*RIM+12}" fill="#ffffff" opacity="0"/>
     <circle cx="${CX}" cy="${CY}" r="${RIM}" fill="var(--surface2)" stroke="var(--ink)" stroke-width="2"/>
     ${b.holding&&b.phase==="winding"?`<circle cx="${CX}" cy="${CY}" r="${RIM+5}" fill="none" stroke="var(--amber)" stroke-width="2.6"/>`:""}
     <g transform="rotate(${deg.toFixed(1)} ${CX} ${CY})">
       ${spokes}
       <circle cx="${CX}" cy="${CY}" r="50" fill="none" stroke="#8fb0ba" stroke-width="13" opacity="0.85"/>
       ${chalk}
     </g>
     <circle cx="${CX}" cy="${CY}" r="14" class="ins-hub"/>
     <rect x="${CX-14}" y="${CY-13}" width="28" height="26" rx="3" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>
     ${wrapLines}
   </g>
   ${cord}
   ${hanger}
   <rect x="${CX-16}" y="${floorY}" width="58" height="5" fill="var(--muted)" opacity="0.6"/>
   ${pin}
   ${counter}
   ${scale}
   <text class="ins-num-sm" x="${CX+58}" y="${CY+RIM+16}" text-anchor="middle"dir="ltr">Drum r = 3.0 cm</text>
   <rect class="b13-bench" x="0" y="224" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="231" width="360" height="9"/>
  </svg>`;
}
"use strict";
/* ---------- Exp 65 bench builder ---------- */
function fwTick(session){
  const b=session.bench,now=performance.now(),run=b.run;
  if(b.phase==="falling"&&run){
    const el=(now-b.fallT0)/1000;
    if(el>=run.t1){b.phase="rundown";b.detachT0=b.fallT0+run.t1*1000;b.theta=2*Math.PI*run.turns;b.x=run.h;b.om=run.om;
      /* ROUND 10 P1 DECLARED CORRECTION (the pin-linked watch
         latches the detachment): the shipped watch already starts
         itself from the release pin, a bench event; the fall-time
         reading it must latch is the other bench event of the
         run, the detachment. A hand LAP press carries a human
         reaction delay of 0.10 to 0.20 s with NO cancelling start
         delay (the start is automatic), and the simulation of
         that model over the shipped generator (Round 10 audit)
         put the extracted I error at 4.15 to 8.60 percent for
         delays 0.10 to 0.20 s: outside this bench's own 3.5
         percent verdict bound at every realistic delay, so no
         realistic learner could pass. The watch therefore
         LATCHES the detachment instant here (lapT, the watch
         display at detachment, floor(t1 x 100)/100, the shipped
         perfect-learner value); the learner's own LAP press
         remains required and TAKES the latched reading as the
         fall time (a press during the fall, before detachment,
         still stamps the press itself, exactly as shipped).
         Physics, generator, gates and scoring are untouched. */
      if(b.watch&&b.watch.state==="run"&&b.watch.lap==null&&b.watch.lapT==null)b.watch.lapT=Math.floor(run.t1*100)/100;}
    else{b.x=0.5*run.a*el*el;b.theta=b.x/LAB_FLY.DR;b.om=run.alpha*el;}
  }else if(b.phase==="rundown"&&run){
    const el=(now-b.detachT0)/1000;
    if(el>=run.t2){b.phase="stopped";b.om=0;b.theta=2*Math.PI*(run.turns+run.n2);b.x=run.h;}
    else{b.om=run.om-run.af*el;b.theta=2*Math.PI*run.turns+(run.om*el-0.5*run.af*el*el);}
  }else if(b.phase==="winding"&&run){
    if(b.holding){
      b.theta=Math.max(0,b.windFrom-b.windRate*(now-b.windT0)/1000);
      b.x=Math.min(run.h,b.theta*LAB_FLY.DR);b.om=0;
      if(b.theta<=0){
        b.phase="wound";b.x=0;b.theta=0;const wasRec=b.recordedRun;b.run=null;
        b.watch={state:"idle",t0:0,lap:null,total:null};
        const h=document.querySelector("#expStage #fwHint");
        if(h)h.textContent=wasRec
          ?T("أُعيد لفّ الخيط وصفّرت الساعة والعدّاد: غيّر الكتلة أو الارتفاع واسحب الدبوس لتشغيل جديد.","The cord is wound back up and the watch and counter are zeroed: change the mass or the height and pull the pin for a new run.")
          :T("أُعيد لفّ الخيط وصفّرت الساعة والعدّاد، وذُهل التشغيل السابق لأنه لم يُسجَّل: غيّر الكتلة أو الارتفاع واسحب الدبوس لتشغيل جديد.","The cord is wound back up and the watch and counter are zeroed, and the previous run was discarded because it was never recorded: change the mass or the height and pull the pin for a new run.");
      }
    }
  }
}
function buildFlyBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.windFrom===undefined)b.windFrom=0;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" id="fwModes" style="align-items:center"></div>
   <div class="lab-matrow" id="fwMasses" style="align-items:center;margin-top:6px"></div>
   <div class="lab-matrow" id="fwShelfRow" style="align-items:center;margin-top:6px"></div>
   <div class="lab-scene" id="fwScene" dir="ltr"></div>
   <div id="fwRead" style="margin-top:6px"></div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <div id="fwWatch" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:24px;font-weight:700;background:#0f1b24;color:#7dd3fc;border-radius:8px;padding:5px 16px;min-width:118px;text-align:center">0.00</div>
     <div id="fwLapRead" dir="ltr" style="display:none;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:17px;font-weight:700;background:#0f1b24;color:#fbbf24;border-radius:8px;padding:8px 12px;text-align:center"></div>
     <button type="button" class="btn ghost sm" id="fwLap" style="min-height:44px">LAP</button>
     <button type="button" class="btn ghost sm" id="fwStopW" style="min-height:44px">${T("إيقاف الساعة","Stop the watch")}</button>
     <span class="small" id="fwWatchInfo"></span>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <button type="button" class="btn amber sm" id="fwRelease" style="min-height:48px">${T("اسحب دبوس الإفلات","Pull the release pin")}</button>
     <button type="button" class="btn ghost sm" id="fwWind" style="min-height:48px">${T("اضغط مطوّلًا: لفّ الخيط وإعادة الحمل","Press and hold: wind the cord back up")}</button>
     <span class="small" id="fwState"></span>
   </div>
   <button class="btn amber block" id="fwRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="fwHint"></p>
   ${b15TabsHTML("fw")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#fwHint");
  let sceneKey="",watchKey="",readKey="";
  const paintScene=()=>{
    const key=[b.phase,Math.round(b.theta*30),Math.round(b.x*160),b.mass,b.mode,b.shelf,b.run?b.run.turns:0,b.holding?1:0].join("|");
    if(key!==sceneKey){sceneKey=key;const sc=q("#fwScene");if(sc)sc.innerHTML=fwSceneSVG(b);}
    const wv=fwWatchDisp(b);
    const wkey=wv.toFixed(2)+"|"+b.watch.state+"|"+(b.watch.lap==null?"-":b.watch.lap.toFixed(2))+"|"+(b.watch.lapT==null?"-":b.watch.lapT.toFixed(2));
    if(wkey!==watchKey){
      watchKey=wkey;
      const wd=q("#fwWatch");if(wd)wd.textContent=wv.toFixed(2);
      /* The LAP reading the student must type at recording:
         shown on its own frozen chip, as a hand stopwatch
         holds the lap while the total keeps running. Without
         it the fall time was nowhere readable on the bench. */
      const lr=q("#fwLapRead");
      if(lr){
        if(b.watch.lap!=null){lr.style.display="";lr.textContent="LAP "+b.watch.lap.toFixed(2)+" s";}
        else{lr.style.display="none";lr.textContent="";}
      }
      const wi=q("#fwWatchInfo");
      if(wi){
        if(b.watch.state==="idle")wi.textContent=T("ساعة الإيقاف مصفّرة ومرتبطة بدبوس الإفلات: تبدأ مع السقوط من نفسها.","The stopwatch is zeroed and linked to the release pin: it starts by itself with the fall.");
        else if(b.watch.state==="run")wi.textContent=b.watch.lap==null
          ?(b.watch.lapT!=null
            ?T("الساعة تعمل ولقطت لحظة الانفصال: اضغط LAP لتأخذها زمنَ سقوطك.","The watch is running and has latched the detachment instant: press LAP to take it as your fall time.")
            :T("الساعة تعمل: اضغط LAP لحظة انفصال الخيط عن البكرة.","The watch is running: press LAP at the instant the cord detaches from the drum."))
          :T("أخذت زمن السقوط بـLAP، والساعة ما زالت تعمل لزمن التباطؤ: أوقفها عند وقوف العجلة.","You took the fall time with LAP, and the watch is still running for the rundown time: stop it when the wheel stops.");
        else if(b.watch.state==="done")wi.textContent=b.watch.lap==null
          ?T("أُوقفت الساعة من غير ضغط LAP عند الانفصال: لا زمن سقوط لهذا التشغيل، وسترفض المنصة تسجيله.","The watch was stopped without pressing LAP at detachment: this run has no fall time, and the bench will refuse to record it.")
          :T("الساعة واقفة: اقرأ زمن السقوط (LAP) على شاشتها عند التسجيل.","The watch is stopped: read the fall time (LAP) on its display when recording.");
      }
      const lb=q("#fwLap");if(lb)lb.disabled=!(b.watch.state==="run"&&b.watch.lap==null);
      const sb=q("#fwStopW");if(sb)sb.disabled=b.watch.state!=="run";
    }
    const rd=q("#fwRead");
    if(rd){
      const cnt=fwCounterDisp(b).toFixed(1);
      let txt="";
      if(b.phase==="wound")txt=T("المنصة جاهزة: كتلة ","The bench is ready: a mass of ")+b.mass.toFixed(1)+T(" kg معلقة، وارتفاع السقوط "," kg is hanging, and the drop height is ")+(b.mode==="s1"?fwH(LAB_FLY.S1T):fwH(b.shelf)).toFixed(3)+T(" m، والعدّاد مصفّر. اسحب دبوس الإفلات لبدء التشغيل."," m, and the counter is zeroed. Pull the release pin to start the run.");
      else if(b.phase==="falling")txt=T("الكتلة تسقط والعجلة تتسارع. راقب الخيط على البكرة واضغط LAP لحظة انفصاله.","The mass is falling and the wheel is accelerating. Watch the cord on the drum and press LAP at the instant it detaches.");
      else if(b.phase==="rundown")txt=T("انفصل الخيط والعجلة تتباطأ وحدها بالاحتكاك. أوقف الساعة لحظة وقوفها التام.","The cord has detached and the wheel is slowing under friction alone. Stop the watch at the instant it comes fully to rest.");
      else if(b.phase==="stopped"&&b.run)txt=T("وقفت العجلة: اقرأ مجموع اللفات على العدّاد وزمن السقوط على الساعة، وسجّل الصف واكتب قراءتيك.","The wheel has stopped: read the total revolutions on the counter and the fall time on the watch, record the row and type both readings.");
      else if(b.phase==="winding")txt=T("تلفّ الخيط بالعكس بيدك: العدّاد يرجع نحو الصفر والحمل يصعد.","You are winding the cord back by hand: the counter returns toward zero and the load rises.");
      if(txt!==readKey){readKey=txt;rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${txt}</p>`;}
    }
  };
  const paint=()=>{
    const md=q("#fwModes");
    if(md){
      md.innerHTML=`<span class="small" style="align-self:center">${T("وضع المنصة:","Bench mode:")}</span>`
        +`<button type="button" class="lab-chip${b.mode==="s1"?" on":""}" data-mode="s1" ${b.phase!=="wound"?"disabled":""}>${T("المرحلة الأولى: كتل مختلفة عند ارتفاع ثابت","Stage 1: different masses at a fixed height")}</button>`
        +`<button type="button" class="lab-chip${b.mode==="s2"?" on":""}" data-mode="s2" ${b.phase!=="wound"?"disabled":""}>${T("المرحلة الثانية: التحقق بتغيير الارتفاع","Stage 2: the height check")}</button>`;
      md.querySelectorAll("button[data-mode]").forEach(ch=>ch.onclick=()=>{b.mode=ch.dataset.mode;sceneKey="";paint();paintScene();hint.textContent=b.mode==="s2"
        ?T("انتقلت إلى مرحلة التحقق: اختر ارتفاع سقوط مختلفًا من أزرار الرفوف وكتلة سجّلتها في المرحلة الأولى، فالصف هنا يُحسب وحده ويُقارن بنتيجتك.","You switched to the check stage: choose a different drop height from the shelf buttons and a mass you recorded in stage 1; the row here is computed on its own and compared with your result.")
        :T("عدت إلى المرحلة الأولى: ارتفاع السقوط ثابت عند رف الأربع لفات، وغيّر الكتلة المعلقة بين التشغيلات.","You are back in stage 1: the drop height is fixed at the four-turn shelf, and you change the hanging mass between runs.");});
    }
    const ms=q("#fwMasses");
    if(ms){
      ms.innerHTML=`<span class="small" style="align-self:center">${T("الكتلة المعلقة:","Hanging mass:")}</span>`+LAB_FLY.MASSES.map(m=>{
        const locked=b.phase!=="wound"||(b.mode==="s2"&&!session.rows.some(r=>r.m===m));
        return `<button type="button" class="lab-chip${b.mass===m?" on":""}" data-mass="${m}" ${locked?"disabled":""} dir="ltr">${m.toFixed(1)} kg</button>`;
      }).join("")+(b.mode==="s2"?`<span class="small">${T("في مرحلة التحقق تُفتح فقط الكتل المسجلة في المرحلة الأولى.","In the check stage only the masses recorded in stage 1 are open.")}</span>`:"");
      ms.querySelectorAll("button[data-mass]").forEach(ch=>ch.onclick=()=>{b.mass=+ch.dataset.mass;sceneKey="";paint();paintScene();});
    }
    const sh=q("#fwShelfRow");
    if(sh){
      if(b.mode==="s1")sh.innerHTML=`<span class="small">${T("رف الإفلات في المرحلة الأولى ثابت: ارتفاع السقوط ","The release shelf in stage 1 is fixed: drop height ")}<b dir="ltr">h = ${fwH(LAB_FLY.S1T).toFixed(3)} m</b>${T(" (الخيط يفرغ بعد 4 لفات كاملة من البكرة)."," (the cord unwinds after exactly 4 full turns of the drum).")}</span>`;
      else{
        sh.innerHTML=`<span class="small" style="align-self:center">${T("رف الإفلات للتحقق:","Release shelf for the check:")}</span>`+LAB_FLY.S2T.map(tn=>`<button type="button" class="lab-chip${b.shelf===tn?" on":""}" data-turns="${tn}" ${b.phase!=="wound"?"disabled":""} dir="ltr">h = ${fwH(tn).toFixed(3)} m (${tn} ${T("لفات","turns")})</button>`).join("");
        sh.querySelectorAll("button[data-turns]").forEach(ch=>ch.onclick=()=>{b.shelf=+ch.dataset.turns;sceneKey="";paint();paintScene();});
      }
    }
    const st=q("#fwState");
    if(st){
      /* Stage card, three short lines (Step / Recorded / Next),
         the batch standard of the Lab System V2 conversions: text
         composition only, every value still read from the same
         bench state and the same session rows as before. */
      const phase65=b.phase==="wound"?T("العجلة ساكنة والدبوس في موضعه والخيط ملفوف بالكامل.","The wheel is at rest, the pin is in place and the cord is fully wound.")
      :b.phase==="falling"?T("التشغيل جارٍ: الكتلة تسقط.","Run in progress: the mass is falling.")
      :b.phase==="rundown"?T("التشغيل جارٍ: العجلة تتباطأ وحدها.","Run in progress: the wheel is running down alone.")
      :b.phase==="winding"?T("جارٍ لفّ الخيط: أبقِ الضغط حتى يصفّر العدّاد.","Winding: keep holding until the counter reaches zero.")
      :T("التشغيل اكتمل: سجّل الصف أو أعد اللف لتشغيل جديد.","The run is complete: record the row or wind back up for a new run.");
      const dist65=fwDistinctM(session).size;
      const step65=T("الخطوة: ","Step: ")+(b.mode==="s1"?T("المرحلة الأولى","Stage 1"):T("المرحلة الثانية (التحقق)","Stage 2 (the check)"))+T(" · كتلة "," · mass ")+b.mass.toFixed(1)+" kg"+T(" · "," · ")+phase65;
      const rec65=T("اتسجل: صفوف ","Recorded: rows ")+session.rows.length+T(" · كتل مختلفة "," · distinct masses ")+dist65+"/6"+T(" · صف التحقق "," · check row ")+(session.check?T("مسجل.","recorded."):T("غير مسجل بعد.","not recorded yet."));
      const nxt65=b.phase==="wound"
        ?T("اسحب دبوس الإفلات لبدء التشغيل، والساعة تبدأ مع السقوط من نفسها.","Pull the release pin to start the run; the watch starts with the fall by itself.")
        :b.phase==="falling"
        ?T("اضغط LAP لحظة انفصال الخيط عن البكرة لتأخذ زمن السقوط الملتقط.","Press LAP at the instant the cord detaches from the drum to take the latched fall time.")
        :b.phase==="rundown"
        ?T("اترك العجلة تتباطأ وحدها، وأوقف الساعة لحظة وقوفها التام.","Let the wheel run down alone, and stop the watch at the instant it comes fully to rest.")
        :b.phase==="winding"
        ?T("أبقِ الضغط على زر اللف أو على العجلة حتى يصفّر العدّاد.","Keep holding the wind button or the wheel until the counter reaches zero.")
        :(b.watch.state!=="done"
          ?T("أوقف ساعة الإيقاف الآن وقد وقفت العجلة، ثم سجّل الصف.","Stop the stopwatch now that the wheel has stopped, then record the row.")
          :b.watch.lap==null
          ?T("لا زمن سقوط لهذا التشغيل (لم يُضغط LAP): أعد اللف وكرر التشغيل.","This run has no fall time (LAP was not pressed): wind back up and repeat the run.")
          :b.recordedRun
          ?(session.check&&fwDistinctM(session).size>=6
            ?T("اكتملت الصفوف وصف التحقق: افتح الرسم والاستخراج وأنهِ التجربة.","Rows and check row complete: open the graph and extraction and finish.")
            :T("سُجّل الصف: أعد لفّ الخيط بالضغط المطوّل ثم غيّر الكتلة أو انتقل لمرحلة التحقق.","Row recorded: wind the cord back up with a press and hold, then change the mass or move to the check stage."))
          :T("اضغط «تسجيل الصف» لختم قراءات ساعتك والعدّاد.","Press Record row to stamp your watch and counter readings."));
      st.textContent=step65+"\n"+rec65+"\n"+T("اللي جاي: ","Next: ")+nxt65;
    }
    const rb=q("#fwRelease");if(rb)rb.disabled=b.phase!=="wound";
    const wb=q("#fwWind");if(wb)wb.disabled=!(b.phase==="stopped"||b.phase==="winding");
    const rc=q("#fwRec");
    if(rc)rc.textContent=b.mode==="s1"
      ?T("تسجيل الصف (الكتلة وزمن السقوط وn1 وn2 من ساعتك والعدّاد)","Record the row (mass, fall time, n1 and n2 from your watch and counter)")
      :T("تسجيل صف التحقق (كتلة مسجلة عند ارتفاع مختلف)","Record the check row (a recorded mass at a different height)");
    paintScene();
  };
  const release=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase!=="wound")return;
    const turns=b.mode==="s1"?LAB_FLY.S1T:b.shelf;
    b.run=fwRun(b.mass,turns);
    b.phase="falling";b.fallT0=performance.now();b.detachT0=0;b.theta=0;b.x=0;b.om=0;b.recordedRun=false;
    b.watch={state:"run",t0:b.fallT0,lap:null,total:null};
    watchKey="";sceneKey="";
    hint.textContent=T("أُفلتت الكتلة وبدأت ساعة الإيقاف معها: راقب البكرة واضغط LAP لحظة انفصال الخيط، واقرأ n1 من العدّاد.","The mass is released and the stopwatch started with it: watch the drum and press LAP at the instant the cord detaches, and read n1 from the counter.");
    paint();
  };
  const windStart=e=>{
    if(b.phase==="stopped"){b.phase="winding";b.windRate=Math.max(4*Math.PI,b.theta/3.5);b.windFrom=b.theta;b.windT0=performance.now();b.holding=true;paint();}
    else if(b.phase==="winding"&&!b.holding){b.windFrom=b.theta;b.windT0=performance.now();b.holding=true;}
    if(e&&e.preventDefault)e.preventDefault();
  };
  const windEnd=()=>{b.holding=false;};
  session._orbMenuControls=function(){
    return [
      {title:"Stage",options:[
        {label:"Stage 1 · masses",on:b.mode==="s1",disabled:b.phase!=="wound"},
        {label:"Stage 2 · check height",on:b.mode==="s2",disabled:b.phase!=="wound"}],
       pick:function(i){var x=stage.querySelector('button[data-mode="'+(i?"s2":"s1")+'"]');if(x&&!x.disabled)x.click();}},
      {title:"Hanging mass",options:LAB_FLY.MASSES.map(function(m){
        return {label:m.toFixed(1)+" kg",on:b.mass===m,
          disabled:b.phase!=="wound"||(b.mode==="s2"&&!session.rows.some(function(r){return r.m===m;}))};}),
       pick:function(i){var x=stage.querySelector('button[data-mass="'+LAB_FLY.MASSES[i]+'"]');if(x&&!x.disabled)x.click();}},
      {title:"Release shelf",options:LAB_FLY.S2T.map(function(tn){
        return {label:tn+" turns",on:b.mode==="s2"&&b.shelf===tn,
          disabled:b.mode!=="s2"||b.phase!=="wound"};}),
       pick:function(i){var x=stage.querySelector('button[data-turns="'+LAB_FLY.S2T[i]+'"]');if(x&&!x.disabled)x.click();}},
      {title:"Revolution counter",lines:["LC = 0.1 rev · Stopwatch LC = 0.01 s","Drum r = 3.0 cm"]}
    ];
  };
  paint();paintFlyData(session);b15WireTabs(stage,"fw",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fwRelease").onclick=release;
  /* The wind hold is tracked by pointer id under pointer
     capture, on the button and on the wheel alike (EC2
     robustness pass): it ends only at that pointer's own
     pointerup or pointercancel, never at pointerleave, never
     because a move reports buttons = 0, and a second pointer
     cannot steal or end it. */
  let windPid=null;
  const windDown=(e,el)=>{
    if(windPid!==null)return;
    windPid=e.pointerId;
    try{el.setPointerCapture(e.pointerId);}catch(err){}
    windStart(e);
  };
  const windUp=e=>{
    if(windPid===null||e.pointerId!==windPid)return;
    windPid=null;windEnd();
  };
  const wb=q("#fwWind");
  wb.addEventListener("pointerdown",e=>windDown(e,wb));
  wb.addEventListener("pointerup",windUp);
  wb.addEventListener("pointercancel",windUp);
  const sceneBox=q("#fwScene");
  if(sceneBox){
    sceneBox.addEventListener("pointerdown",e=>{
      let t=e.target;
      while(t&&t!==sceneBox){
        if(t.id==="fwPin"){release();return;}
        if(t.id==="fwWheelG"&&(b.phase==="stopped"||b.phase==="winding")){windDown(e,sceneBox);return;}
        t=t.parentNode;
      }
    });
    sceneBox.addEventListener("pointerup",windUp);
    sceneBox.addEventListener("pointercancel",windUp);
  }
  q("#fwLap").onclick=()=>{
    /* The LAP press takes the fall time: after detachment it
       takes the latched detachment reading (see fwTick); a
       press during the fall still stamps the press itself. */
    if(b.watch.state==="run"&&b.watch.lap==null){b.watch.lap=(b.watch.lapT!=null)?b.watch.lapT:fwWatchDisp(b);watchKey="";paintScene();}
  };
  q("#fwStopW").onclick=()=>{
    if(b.watch.state==="run"){b.watch.total=fwWatchDisp(b);b.watch.state="done";watchKey="";paintScene();}
  };
  q("#fwRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase==="wound"){hint.textContent=T("لا تشغيل لتسجيله بعد: علّق كتلة واسحب دبوس الإفلات، ووقّت السقوط بفصل الساعة عند الانفصال، واترك العجلة حتى تقف تمامًا، ثم سجّل.","There is no run to record yet: hang a mass and pull the release pin, lap the watch at detachment, let the wheel come fully to rest, then record.");return;}
    if(b.phase==="falling"||b.phase==="rundown"){hint.textContent=T("التشغيل لم يكتمل: العجلة ما زالت تدور. التسجيل يكون من تشغيل اكتمل بوقوف العجلة تمامًا، فانتظر وقوفها.","The run is not complete: the wheel is still turning. A recording is made from a run completed by the wheel coming fully to rest, so wait for it to stop.");return;}
    if(b.phase==="winding"){hint.textContent=T("أنت تعيد لفّ الخيط الآن: أكمل اللف حتى يصفّر العدّاد، أو سجّل الصف قبل أن تبدأ اللف من جديد.","You are winding the cord back now: finish winding until the counter reaches zero, or record the row before you start winding again.");return;}
    if(b.watch.state!=="done"){hint.textContent=T("ساعة الإيقاف ما زالت تعمل: أوقفها بزر الإيقاف الآن وقد وقفت العجلة، فالتسجيل يأخذ زمن التباطؤ من قراءتها النهائية.","The stopwatch is still running: stop it with the stop button now that the wheel has stopped, for the recording takes the rundown time from its final reading.");return;}
    if(b.watch.lap==null){hint.textContent=T("لم تضغط زر الفصل LAP عند لحظة الانفصال، فلا توجد قراءة لزمن السقوط في هذا التشغيل: أعد لفّ الخيط بالضغط المطوّل وكرر التشغيل، واضغط LAP لحظة انفصال الخيط عن البكرة.","You did not press the LAP button at the instant of detachment, so there is no fall time reading in this run: wind the cord back up with a press and hold and repeat the run, pressing LAP at the instant the cord detaches from the drum.");return;}
    const run=b.run,w=b.watch;
    if(b.mode==="s2"&&!session.rows.some(r=>r.m===run.m)){hint.textContent=T("صف التحقق يحتاج كتلة مسجلة في المرحلة الأولى بنفسها: الكتلة "+run.m.toFixed(1)+" kg ليست في جدولك بعد. سجّلها أولًا في المرحلة الأولى عند الارتفاع الثابت، ثم عد وسجّل صف تحققها.","The check row needs a mass already recorded in stage 1: the mass "+run.m.toFixed(1)+" kg is not in your table yet. Record it first in stage 1 at the fixed height, then come back and record its check row.");return;}
    typeRec([
      {title:"Fall time (LAP)",unit:"s",min:0,max:60,_true:w.lap,
       hint:T("اقرأ زمن السقوط الملتقط بـLAP على ساعة الإيقاف لأقرب 0.01 s واكتبه بنفسك؛ يتسجل كما كتبته.","Read the LAP fall time on the stopwatch to the nearest 0.01 s and type it yourself; recorded as typed.")},
      {title:"Counter total revolutions",unit:"rev",min:0,max:300,_true:fwCounterDisp(b),
       hint:T("اقرأ مجموع اللفات على عدّاد اللفات لأقرب 0.1 لفة واكتبه بنفسك؛ لفات التباطؤ تُشتق منه.","Read the total revolutions on the revolution counter to the nearest 0.1 rev and type it yourself; the rundown revolutions are derived from it.")}],
    function(vals){
    const n2v=+(vals[1]-run.turns).toFixed(1);
    if(!(vals[0]>0)||!(n2v>0)){hint.textContent=T("قراءة مستحيلة: زمن السقوط يجب أن يكون موجبًا ومجموع اللفات أكبر من لفات السقوط. اقرأ الساعة والعدّاد وسجّل من جديد.","Impossible reading: the fall time must be positive and the counter total greater than the fall revolutions. Read the watch and counter and record again.");return;}
    const row={m:run.m,h:run.h,turns:run.turns,t:vals[0],t2:+(w.total-vals[0]).toFixed(2),n1:run.turns,n2:n2v};
    const z=fwYX(row);
    if(b.mode==="s1"){
      const ex=session.rows.find(r=>r.m===row.m);
      if(ex){Object.assign(ex,row);hint.textContent=T("حُدّث صف الكتلة "+row.m.toFixed(1)+" kg في جدول المرحلة الأولى بقياسك الجديد: I من هذا الصف "+z.Ii.toFixed(4)+" kg·m². واصل إلى كتلة مختلفة لم تسجّلها بعد.","The row of mass "+row.m.toFixed(1)+" kg in the stage 1 table has been updated with your new measurement: I from this row is "+z.Ii.toFixed(4)+" kg·m². Move on to a different mass you have not recorded yet.");}
      else{session.rows.push(row);hint.textContent=T("سُجّل صف الكتلة "+row.m.toFixed(1)+" kg: زمن سقوط "+row.t.toFixed(2)+" s وn1 = "+row.n1+" وn2 = "+row.n2.toFixed(1)+"، فالسرعة الزاوية عند الانفصال "+z.om.toFixed(2)+" rad/s وعزم القصور من هذا الصف "+z.Ii.toFixed(4)+" kg·m². أعد اللف بالضغط المطوّل وغيّر الكتلة وكرر.","The row of mass "+row.m.toFixed(1)+" kg is recorded: a fall time of "+row.t.toFixed(2)+" s, n1 = "+row.n1+" and n2 = "+row.n2.toFixed(1)+", so the angular speed at detachment is "+z.om.toFixed(2)+" rad/s and the moment of inertia from this row is "+z.Ii.toFixed(4)+" kg·m². Wind back up with a press and hold, change the mass and repeat.");}
    }else{
      session.check=row;
      hint.textContent=T("سُجّل صف التحقق عند ارتفاع "+row.h.toFixed(3)+" m للكتلة "+row.m.toFixed(1)+" kg: عزم القصور منه "+z.Ii.toFixed(4)+" kg·m². افتح تبويب الرسم والاستخراج لترى مقارنته بنتيجتك من المرحلة الأولى.","The check row at a height of "+row.h.toFixed(3)+" m for the mass "+row.m.toFixed(1)+" kg is recorded: the moment of inertia from it is "+z.Ii.toFixed(4)+" kg·m². Open the graph and extraction tab to see its comparison with your stage 1 result.");
    }
    b.recordedRun=true;
    paint();paintFlyData(session);
    });
  };
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const ph0=b.phase;
    fwTick(session);
    if(b.phase!==ph0){watchKey="";paint();paintFlyData(session);}
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintFlyData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#fwPaneT"),pG=stage.querySelector("#fwPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows,chk=session.check;
  const distinct=fwDistinctM(session);
  const sl=distinct.size>=6?fwSlope(rows):null;
  const errI=sl?Math.abs(sl.slope-LAB_FLY.I)/LAB_FLY.I*100:null;
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("المرحلة الأولى عند ارتفاع السقوط الثابت ","Stage 1 at the fixed drop height ")}<b dir="ltr">h = ${fwH(LAB_FLY.S1T).toFixed(3)} m</b>${T(" وبكرة محور نصف قطرها "," and an axle drum of radius ")}<b dir="ltr">r = 3.0 cm</b>${T("، ولكل صف تُحسب السرعة الزاوية عند الانفصال ω = 4πn1/t وعزم القصور من الصيغة الكاملة.","; for each row the angular speed at detachment, omega = 4 pi n1 / t, and the moment of inertia from the full formula are computed.")}</p>`;
  if(!rows.length){
    th+=`<h4 style="margin:10px 0 6px">${T("المرحلة الأولى: تشغيلات الكتل المختلفة","Stage 1: runs at the different masses")}</h4><table class="tt"><thead><tr><th>m (kg)</th><th>t (s)</th><th>${T("زمن التباطؤ (s)","Rundown (s)")}</th><th>n1 (rev)</th><th>n2 (rev)</th><th>I (kg·m²)</th><th></th></tr></thead><tbody></tbody></table>`;
  }else{
    const body=rows.map(r=>{const i=rows.indexOf(r);const z=fwYX(r);return `<tr><td dir="ltr">${r.m.toFixed(1)}</td><td dir="ltr">${r.t.toFixed(2)}</td><td dir="ltr">${r.t2.toFixed(2)}</td><td dir="ltr">${r.n1}</td><td dir="ltr">${r.n2.toFixed(1)}</td><td dir="ltr">${z.om.toFixed(2)}</td><td dir="ltr">${z.Ii.toFixed(4)}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("المرحلة الأولى: تشغيلات الكتل المختلفة","Stage 1: runs at the different masses")}</h4><table class="tt"><thead><tr><th>${T("m (kg)","m (kg)")}</th><th>${T("زمن السقوط t (s)","Fall time t (s)")}</th><th>${T("زمن التباطؤ (s)","Rundown time (s)")}</th><th>${T("n1","n1")}</th><th>${T("n2","n2")}</th><th>${T("ω (rad/s)","ω (rad/s)")}</th><th>${T("I (kg·m²)","I (kg·m²)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(chk){
    const zc=fwYX(chk);
    th+=`<h4 style="margin:12px 0 6px">${T("المرحلة الثانية: صف التحقق عند ارتفاع مختلف","Stage 2: the check row at a different height")}</h4><table class="tt"><thead><tr><th>${T("m (kg)","m (kg)")}</th><th>${T("h (m)","h (m)")}</th><th>${T("t (s)","t (s)")}</th><th>${T("n1","n1")}</th><th>${T("n2","n2")}</th><th>${T("ω (rad/s)","ω (rad/s)")}</th><th>${T("I (kg·m²)","I (kg·m²)")}</th><th></th></tr></thead><tbody><tr><td dir="ltr">${chk.m.toFixed(1)}</td><td dir="ltr">${chk.h.toFixed(3)}</td><td dir="ltr">${chk.t.toFixed(2)}</td><td dir="ltr">${chk.n1}</td><td dir="ltr">${chk.n2.toFixed(1)}</td><td dir="ltr">${zc.om.toFixed(2)}</td><td dir="ltr">${zc.Ii.toFixed(4)}</td><td><button type="button" class="btn ghost sm" id="fwChkDel">${T("حذف","Delete")}</button></td></tr></tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintFlyData(session);});
  const cdBtn=pT.querySelector("#fwChkDel");
  if(cdBtn)cdBtn.onclick=()=>{session.check=null;paintFlyData(session);};
  /* ----- graph and extraction pane ----- */
  let out="";
  {
    const pts=rows.map(r=>{const z=fwYX(r);return {x:z.X,y:z.Y};}).sort((a,z)=>a.x-z.x);
    out+=labPlot12(pts,{prefix:"fwG",aria:T("رسم كمية القيادة 2mgh/ω² − mr² مقابل عامل الاستجابة 1 + n1/n2 من صفوفك، مع خط الميل المار بالأصل عند اكتمال الاستخراج","Graph of the driving quantity 2mgh/omega^2 - m r^2 against the response factor 1 + n1/n2 from your rows, with the slope line through the origin once the extraction is complete"),xTitle:T("عامل الاستجابة 1 + n1/n2","Response factor 1 + n1/n2"),yTitle:T("كمية القيادة (kg·m²)","Driving quantity (kg·m²)"),xMin:0,yMin:0,xMax:2,yMax:0.24,fit:sl?{slope:sl.slope,inter:0}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(2)});
  }
  if(!sl){
    const need=6-distinct.size;
    out+=`<p class="small" style="margin:8px 0 0">${rows.length===0
      ?T("يفتح الاستخراج حين تسجّل صفوفًا عند ست كتل معلقة مختلفة على الأقل، لأن ميل خط كمية القيادة مقابل عامل الاستجابة يحتاج نقاطًا عند كتل متباعدة. لا صفوف مرحلة أولى بعد.","The extraction unlocks when you record rows at at least six different hanging masses, because the slope of the driving quantity against the response factor line needs points at spread masses. No stage 1 rows yet.")
      :T("يفتح الاستخراج حين تسجّل صفوفًا عند ست كتل معلقة مختلفة على الأقل، لأن ميل خط كمية القيادة مقابل عامل الاستجابة يحتاج نقاطًا عند كتل متباعدة. سجّلت حتى الآن صفوفًا عند "+AR(distinct.size)+(distinct.size===1?" كتلة واحدة.":" كتل مختلفة.")+" الناقص: "+AR(need)+(need===1?" كتلة مختلفة جديدة.":" كتل مختلفة جديدة."),"The extraction unlocks when you record rows at at least six different hanging masses, because the slope of the driving quantity against the response factor line needs points at spread masses. So far you have recorded rows at "+distinct.size+(distinct.size===1?" mass.":" different masses.")+" Still missing: "+need+(need===1?" new different mass.":" new different masses."))}</p>`;
    pG.innerHTML=out;return;
  }
  const meanI=rows.reduce((a,r)=>a+fwYX(r).Ii,0)/rows.length;
  let t2dev=0;rows.forEach(r=>{const z=fwYX(r);const pred=4*Math.PI*r.n2/z.om;t2dev+=Math.abs(r.t2-pred)/pred;});
  t2dev=t2dev/rows.length*100;
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع (عامل الاستجابة × كمية القيادة) على صفوفك","Slope step from your numbers: the sum of (response factor x driving quantity) over your rows")}</span><b dir="ltr">${sl.sxy.toFixed(4)}</b></div>
     <div class="lab-xrow"><span>${T("ومجموع (عامل الاستجابة × عامل الاستجابة) على صفوفك","And the sum of (response factor x response factor) over your rows")}</span><b dir="ltr">${sl.sxx.toFixed(4)}</b></div>
     <div class="lab-xrow"><span>${T("الميل = المجموع الأول ÷ المجموع الثاني، وهو عزم القصور الذاتي I نفسه","Slope = the first sum divided by the second sum, and it is the moment of inertia I itself")}</span><b dir="ltr">slope = ${sl.slope.toFixed(4)} kg·m²</b></div>
     <div class="lab-xrow"><span>${T("ومتوسط قيم I المحسوبة لكل صف على حدة من صفوفك","And the mean of the I values computed row by row from your rows")}</span><b dir="ltr">${meanI.toFixed(4)} kg·m²</b></div>
     <div class="lab-xrow"><span>${T("العجلة الحقيقية تُكشف الآن: حافة كتلتها 3.0 kg ومتوسط نصف قطرها 0.200 m، فعزم قصورها I = MR²","The true wheel is revealed now: a rim of mass 3.0 kg and mean radius 0.200 m, so its moment of inertia is I = MR²")}</span><b dir="ltr">3.0 × 0.200² = ${LAB_FLY.I.toFixed(4)} kg·m²</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في عزم القصور الذاتي","Your percentage error in the moment of inertia")}</span><b dir="ltr">${errI.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("فحص زمن التباطؤ من أرقامك: متوسط الفرق بين زمن التباطؤ الذي وقّتّه وقيمته المتوقعة 4πn2/ω لكل صف","Rundown time check from your numbers: the mean difference between the rundown time you timed and its predicted value 4 pi n2 / omega for each row")}</span><b dir="ltr">${t2dev.toFixed(1)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errI<=3.5?T("حكم الاستخراج: عزم القصور الذي استخرجته يطابق القيمة الحقيقية من هندسة العجلة ضمن حد الدقة المطلوب (3.5٪)، وصفوف كتلك المختلفة متسقة على خط واحد يمر بالأصل.","Extraction verdict: the moment of inertia you extracted matches the true value from the geometry of the wheel within the required accuracy bound (3.5%), and your rows at the different masses are consistent on one line through the origin."):T("حكم الاستخراج: عزم القصور الذي استخرجته أبعد من حد الدقة المطلوب (3.5٪) عن القيمة الحقيقية من هندسة العجلة: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا فصل ضُغط أثناء السقوط قبل انفصال الخيط أو صف سُجّل قبل وقوف العجلة التام.","Extraction verdict: the moment of inertia you extracted is farther than the required accuracy bound (3.5%) from the true value from the geometry of the wheel: review your rows, for the row off the line is most likely a lap pressed during the fall, before the cord detached, or a row recorded before the wheel had fully stopped.")}</p>`;
  if(!chk){
    out+=`<p class="small" style="margin:10px 0 0">${T("بقيت مرحلة التحقق قبل الإنهاء: بدّل إلى وضع المرحلة الثانية، واختر ارتفاع سقوط مختلفًا (0.565 m أو 1.131 m) وكتلة سجّلتها في المرحلة الأولى، وكرر التشغيل والتوقيت والتسجيل، فيُحسب عزم القصور من صف الارتفاع المختلف ويُقارن بنتيجتك: تطابقهما هو إثباتك العملي أن I خاصية للعجلة لا لارتفاع السقوط.","The check stage remains before finishing: switch to stage 2 mode, choose a different drop height (0.565 m or 1.131 m) and a mass you recorded in stage 1, and repeat the run, the timing and the recording, and the moment of inertia is computed from the different-height row and compared with your result: their agreement is your practical proof that I is a property of the wheel, not of the drop height.")}</p>`;
    pG.innerHTML=out;return;
  }
  const zc=fwYX(chk);
  const diff=Math.abs(zc.Ii-sl.slope)/sl.slope*100;
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("عزم القصور من صف التحقق وحده (كتلة ","The moment of inertia from the check row alone (mass ")}${chk.m.toFixed(1)} kg${T(" عند ارتفاع "," at a height of ")}${chk.h.toFixed(3)} m)</span><b dir="ltr">${zc.Ii.toFixed(4)} kg·m²</b></div>
     <div class="lab-xrow"><span>${T("الفرق بين قيمة التحقق ونتيجتك من المرحلة الأولى","The difference between the check value and your stage 1 result")}</span><b dir="ltr">${diff.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${diff<=3.5?T("حكم مرحلة التحقق: قيمة الارتفاع المختلف تطابق نتيجتك ضمن حد الدقة (3.5٪)، فقد أثبتّ بقياسك أن عزم القصور الذاتي لا يعتمد على ارتفاع السقوط: الارتفاع غيّر زمن السقوط والسرعة واللفات كلها، وبقي I نفسه.","Check stage verdict: the different-height value matches your result within the accuracy bound (3.5%), so you have proved by your own measurement that the moment of inertia does not depend on the drop height: the height changed the fall time, the speed and the revolutions, and I stayed the same."):T("حكم مرحلة التحقق: قيمة الارتفاع المختلف أبعد من حد الدقة (3.5٪) عن نتيجتك من المرحلة الأولى: أعد صف التحقق بضغط LAP بعد انفصال الخيط لا أثناء السقوط، وبانتظار الوقوف التام للعجلة قبل إيقاف الساعة.","Check stage verdict: the different-height value is farther than the accuracy bound (3.5%) from your stage 1 result: redo the check row, pressing LAP after the cord has detached and not during the fall, and waiting for the wheel to stop fully before stopping the watch.")}</p>`;
  const errScore=Math.max(errI,diff);
  const score=orbGradeB(errScore);
  out+=`<button class="btn primary block" id="fwFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#fwFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست عزم القصور الذاتي لعجلة طيارة بيدك عند "+AR(distinct.size)+" كتل معلقة مختلفة: لففت الخيط بالضغط المطوّل، وسحبت دبوس الإفلات، وفصلت ساعة الإيقاف لحظة انفصال الخيط فقرأت زمن السقوط بدقة 0.01 ثانية، وعدّت لفات السقوط n1 ولفات التباطؤ n2 على عدّاد اللفات عند كل صف. ومن رسمك كمية القيادة 2mgh/ω² − mr² مقابل عامل الاستجابة 1 + n1/n2 جاء ميل خطك المار بالأصل بخطوته الصريحة من أرقامك "+AR(sl.slope.toFixed(4))+" kg·m²، مقابل القيمة الحقيقية من هندسة العجلة (حافة 3.0 kg عند 0.200 m) وهي "+AR(LAB_FLY.I.toFixed(4))+" kg·m² بنسبة خطأ "+AR(errI.toFixed(2))+"٪. ثم غيّرت ارتفاع السقوط إلى "+AR(chk.h.toFixed(3))+" m للكتلة "+AR(chk.m.toFixed(1))+" kg فخرج عزم القصور من صف التحقق "+AR(zc.Ii.toFixed(4))+" kg·m² بفرق "+AR(diff.toFixed(2))+"٪ فقط عن نتيجتك، فأثبتّ أن I خاصية للعجلة لا لظروف سقوطها. الدرس: ميزان طاقة واحد يجمع زمن ساعة يد ولفات عدّاد فيعزل أثر الكتلة والارتفاع والاحتكاك كله، ولا يبقى إلا قصور العجلة ذاته.",
      "You measured the moment of inertia of a flywheel by hand at "+distinct.size+" different hanging masses: you wound the cord with a press and hold, pulled the release pin, lapped the stopwatch at the instant the cord detached and read the fall time to 0.01 s, and counted the fall revolutions n1 and the rundown revolutions n2 on the revolution counter at every row. From your plot of the driving quantity 2mgh/omega^2 - m r^2 against the response factor 1 + n1/n2, the slope of your line through the origin came out, by its explicit step from your own numbers, as "+sl.slope.toFixed(4)+" kg·m², against the true value from the geometry of the wheel (a rim of 3.0 kg at 0.200 m), which is "+LAB_FLY.I.toFixed(4)+" kg·m², a percentage error of "+errI.toFixed(2)+"%. Then you changed the drop height to "+chk.h.toFixed(3)+" m for the mass "+chk.m.toFixed(1)+" kg and the moment of inertia from the check row came out as "+zc.Ii.toFixed(4)+" kg·m², only "+diff.toFixed(2)+"% from your result, proving that I is a property of the wheel, not of the conditions of its fall. The lesson: a single energy balance gathers the time of a hand watch and the revolutions of a counter and cancels the effects of the mass, the height and the friction altogether, leaving only the inertia of the wheel itself.");
    completeExp(session.exp,score,explain);
  };
}

/* Register the EC2 flywheel builder with the existing bench engine. */
LAB_BENCH_BUILDERS[65]=buildFlyBench;
/* The shipped extraction, pure: from the learner's own rows it
   applies exactly the gate and the fit paintFlyData applies
   (at least six distinct hanging masses in stage 1 plus the check row, seven readings in all, the
   through-origin least squares slope sum(X Y) / sum(X squared)
   of the driving quantity Y = 2mgh/omega^2 - m r^2 against the
   response factor X = 1 + n1/n2, the mean of the per-row I
   values, and the percentage error against the true I from the
   wheel's rim geometry). When the session's stage 2 check row
   is passed as the second argument, it also returns that row's
   own I, its percentage difference from the stage 1 slope, and
   the bench's score by the orbGrade deviation bands on the
   larger of the extraction error and the check difference);
   without a check row it reports the gate and the
   slope only. */
function fwExtract(rows,check){
  rows=rows||[];
  var seen={},distinct=0;
  rows.forEach(function(r){if(!seen[r.m]){seen[r.m]=1;distinct++;}});
  if(distinct<6)return {ok:false,distinct:distinct,need:6};
  var sl=fwSlope(rows);
  if(!(sl.slope>0))return {ok:false,distinct:distinct,need:6};
  var meanI=rows.reduce(function(a,r){return a+fwYX(r).Ii;},0)/rows.length;
  var errI=Math.abs(sl.slope-LAB_FLY.I)/LAB_FLY.I*100;
  var out={ok:true,distinct:distinct,need:6,slope:sl.slope,meanI:meanI,acc: LAB_FLY.I,errI:errI};
  if(check){
    var zc=fwYX(check);
    var diff=Math.abs(zc.Ii-sl.slope)/sl.slope*100;
    out.checkI=zc.Ii;out.diff=diff;
    out.score=orbGradeB(Math.max(errI,diff));
  }
  return out;
}

/* ---------- Exp 65 registration glue (was inline in index.html) ---------- */
window.ORB_LAB_65={meta:{id:65,engine:"1.0"},
  mount:function(session){return buildFlyBench(session);},
  paintData:function(session){return paintFlyData(session);},
  extract:fwExtract,scene:fwSceneSVG,FLY:LAB_FLY};
