/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 57 (the scanning
   tunnelling microscope. The learner picks one of three surfaces,
   A, B and C, from the chips above the scene, each with a barrier
   height and a surface step position that stay the unknowns to
   measure, switches the power by tapping the rocker on the
   controller front, approaches or retracts the tip with the pad
   on the same front, and in stage one drags the tip vertically
   to set its gap in picometres (the two step pads and the
   keyboard arrows refine it by 10 pm), recording the tunnelling
   current the current panel displays at the fixed stated bias
   at at least six gaps spanning at least 200 pm, so the slope of
   the learner's own line of ln I against the gap gives the decay
   constant and, by the stated relation, the barrier height.
   Stage two then drags the tip horizontally along a line across
   a surface step of stated height at a stated base gap, records
   the current at the stated scan positions, and identifies the
   step position from the current jump. Completing one surface
   achieves the goal, and each surface keeps its own preserved
   rows, scan, pick, graph and extraction).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 57; it is cached by the
   browser after that first load. The deliberate differences
   from the inline original are text composition only: the
   bench state line (#stmState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new stmStageText, every value still read from the same bench
   state (the completed-surfaces count it used to compute inside
   paintState is now computed inside stmStageText, so the old
   line was removed as dead), and the caption line inside the
   scene, which ran wider than its box in both languages, is
   shortened so it reads fully in Arabic and English.
   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[57] = buildStmBench) and publishes
   window.ORB_LAB_57 = { meta: { id: 57, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.
   What stays in index.html on purpose, mirroring the Exp 56
   split: the LAB_DEFS[57] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls stmMakeSamples from here), the theory, quiz and
   numeric content for experiment 57, and the fs57 workspace
   shell, prep contract and prediction, free play, sound and
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards. Shared
   primitives that stay in the shell and are named here: the
   platform helpers T, AR, b14Screw, b15DarkPanel, feedbackBox,
   typesetInlineTex, renderLabInstructions and completeExp, and
   the kit graph helpers labPlot12 and labFit. No other stm
   helper is called directly by any other experiment's bench
   (grep proof at build time: zero references to LAB_STM,
   STM_GEOM or any stm function outside this module and the
   LAB_DEFS[57] descriptor across index.html and labs/*.js,
   stmMakeSamples in that descriptor's init excepted).
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 57: THE SCANNING TUNNELLING MICROSCOPE (STM)
   M5 REBUILD (2026-12-06) to the realistic-bench paradigm
   of Experiments 51, 53, 54 and 55. ONE unified workspace:
   the scan head on its piezo tower, the scanner tube and
   tip above the atomic surface, the scan monitor and the
   controller front (power rocker, standing-value window,
   approach pad and two step pads) are drawn in one scene,
   and the piezo gap panel and the tunnelling current
   panel are the instrument panels of the workspace below
   it. DIRECT MANIPULATION ONLY: the tip itself is dragged
   by hand, vertically in stage 1 to set the gap and
   horizontally in stage 2 to move the scan position, the
   power rocker and the approach pad are tapped in the
   scene, and the step pads (10 pm in stage 1, 200 pm in
   stage 2) and the keyboard arrows refine the standing
   value; there is no HTML slider and nothing is typed:
   the recorded gap is the gap standing on the piezo
   panel, and the recorded current is the one the current
   panel itself displays at the fixed stated bias.

   SINGLE SOURCE OF TRUTH: STM_GEOM below defines the
   scan line ends, the surface levels and the gap pixel
   mapping exactly once, with stmTipX, stmScanFromPx,
   stmGapPx and stmGapFromPx as its two inverse pairs;
   the scene drawing, the hit tests and both drag
   conversions all read them, so the drawn tip is the
   measured tip. The physics chain is likewise
   single-sourced: stmI rounds the tunnelling current
   through the current panel's own 0.001 nA granularity
   from the one decay constant stmKappa, and the recorded
   row stores the logarithm of that very displayed
   current rounded once at record time, so the panel,
   the row stamp and the extraction can never disagree.
   The shipped generator sets, gates, tolerances and the
   scoring formula are unchanged.

   SAMPLES: surfaces A, B and C are fixed combinations
   drawn from the shipped generator sets LAB_STM, with
   clearly separated barrier heights 3.8, 4.6 and 5.0 eV
   and step positions 800, 1000 and 1400 pm, each with
   its own preserved stage one rows, line scan rows,
   step pick, graph and extraction; completing ONE
   surface satisfies the goal. Stage 1: at least six
   gaps spanning at least 200 pm unlock the graph of
   ln I against d: the slope magnitude is the decay
   constant 2 kappa, from which the barrier height
   follows by the stated relation. Stage 2: a line scan
   across a surface step of the stated height 150 pm at
   the stated base gap 600 pm; the learner records the
   current at the stated positions and identifies the
   step position from the current jump, checked exactly
   against the accepted position of the surface. A tip
   approach control on the controller front retracts the
   tip (the scene raises it, the current panel reads
   zero, recording is gated with a named reason) and
   approaches it back to the working gap.
   ============================================================ */
const LAB_STM={PhiSet:[3.8,4.2,4.6,5.0],StepSet:[800,1000,1200,1400],KCON:0.5123,BIAS:0.50,BASE:600,HSTEP:150,
  SAMPLES:[{phi:3.8,stepX:800},{phi:4.6,stepX:1000},{phi:5.0,stepX:1400}]};
/* STM_GEOM: the one measurement-geometry definition of
   this bench. tipX0 and tipX1 are the pixel ends of the
   scan line, surfLo and surfHi the two surface levels,
   and gap0 and gapSpan map a gap in picometres onto the
   drawn gap in pixels; the rectangles are the hit areas
   of the controller front's power rocker, approach pad
   and two step pads. Scene, hit tests and conversions
   all read this. */
const STM_GEOM={tipX0:60,tipX1:300,scanMax:2000,surfLo:140,surfHi:128,gap0:6,gapSpan:12,gapMin:400,gapMax:700,
  pwr:{x:20,y:229,w:46,h:26},appr:{x:196,y:229,w:58,h:26},
  padL:{x:262,y:229,w:36,h:26},padR:{x:302,y:229,w:36,h:26}};
function stmTipX(x){return STM_GEOM.tipX0+x/STM_GEOM.scanMax*(STM_GEOM.tipX1-STM_GEOM.tipX0);}
function stmScanFromPx(px){return (px-STM_GEOM.tipX0)/(STM_GEOM.tipX1-STM_GEOM.tipX0)*STM_GEOM.scanMax;}
function stmGapPx(d){return STM_GEOM.gap0+(d-STM_GEOM.gapMin)/(STM_GEOM.gapMax-STM_GEOM.gapMin)*STM_GEOM.gapSpan;}
function stmGapFromPx(gp){return STM_GEOM.gapMin+(gp-STM_GEOM.gap0)/STM_GEOM.gapSpan*(STM_GEOM.gapMax-STM_GEOM.gapMin);}
function stmKappa(b){return LAB_STM.KCON*Math.sqrt(b.phi);}
function stmI(b,d){return Math.round(9.6*Math.exp(-2*stmKappa(b)*(d-400)/100)*1000)/1000;}
function stmScanI(b,x){const eff=x>=b.stepX?LAB_STM.BASE-LAB_STM.HSTEP:LAB_STM.BASE;return stmI(b,eff);}
function stmMakeSamples(){return LAB_STM.SAMPLES.map(s=>({phi:s.phi,stepX:s.stepX,rows:[],scanRows:[],stepPick:null}));}
function stmSample(b){return b.samples[b.ix||0];}
function stmMirror(session){const b=session.bench,s=stmSample(b);b.phi=s.phi;b.stepX=s.stepX;session.rows=s.rows;b.scanRows=s.scanRows;}
function stmGapSVG(b){
  if(!b.power)return b15DarkPanel("PIEZO GAP",T("شغّل طاقة المنصة لتشغيل لوحة فجوة البيزو","Switch the bench power on to run the piezo gap panel"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة فجوة بيزو رقمية تعرض فجوة الطرف عن العينة بالبيكومتر في المرحلة الأولى وموضع المسح في المرحلة الثانية","A digital piezo gap panel displaying the tip to sample gap in picometres in stage one and the scan position in stage two")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">${b.mode===1?"PIEZO GAP":"SCAN POSITION"}</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${b.mode===1?b.gap:b.scanX}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">pm</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">${b.mode===1?"400 - 700 pm":"0 - 2000 pm"}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = ${b.mode===1?"10":"200"} pm</text>
  </svg>`;
}
function stmCurSVG(b,I){
  if(!b.power)return b15DarkPanel("TUNNELLING CURRENT",T("شغّل طاقة المنصة لتشغيل لوحة تيار النفق","Switch the bench power on to run the tunnelling current panel"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة تيار نفق حساسة تعرض التيار بالنانو أمبير عند جهد انحياز ثابت معلن","A sensitive tunnelling current panel displaying the current in nanoamperes at a fixed stated bias voltage")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">TUNNELLING CURRENT · BIAS ${LAB_STM.BIAS.toFixed(2)} V</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${I.toFixed(3)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">nA</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 10 nA</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.001 nA</text>
  </svg>`;
}
function stmSceneInner(b,rows){
  const G=STM_GEOM,tipIn=b.tipIn!==false;
  const tipX=b.mode===1?180:stmTipX(b.scanX);
  const stepPx=stmTipX(b.stepX);
  const overUp=b.mode===2&&tipX>=stepPx;
  const surfTop=overUp?G.surfHi:G.surfLo;
  const gapNow=b.mode===1?b.gap:(overUp?LAB_STM.BASE-LAB_STM.HSTEP:LAB_STM.BASE);
  const gapPx=stmGapPx(gapNow);
  const tipPointY=surfTop-gapPx-(tipIn?0:44);
  const tipTopY=tipPointY-26;
  let rings="";
  for(let ry=64;ry<tipTopY-3;ry+=9)rings+=`<line x1="${tipX-8}" y1="${ry}" x2="${tipX+8}" y2="${ry}" stroke="var(--ink)" stroke-width="0.8" opacity="0.35"/>`;
  let atoms="";
  for(let i=0;i<14;i++){
    const ax=44+i*22,risen=b.mode===2&&ax>=stepPx,cy=risen?136:148;
    atoms+=`<circle cx="${ax}" cy="${cy}" r="8" fill="#94a3b8" stroke="var(--ink)" stroke-width="1"/><circle cx="${ax-2.5}" cy="${cy-2.5}" r="2.4" fill="#e2e8f0" opacity="0.85"/>`;
  }
  /* Scan monitor: the learner's own recorded points build up on
     the console screen, stage one as ln I against gap dots and
     stage two as the line profile of the recorded scan rows. */
  const mY=v=>66-(v+4.8)/7.2*40;
  let mon="";
  if(b.mode===1){
    (rows||[]).forEach(r=>{mon+=`<circle cx="${(18+(r.d-400)/300*88).toFixed(1)}" cy="${mY(r.lnI).toFixed(1)}" r="2" fill="#4ade80"/>`;});
    if(b.power&&tipIn){const I=stmI(b,b.gap);mon+=`<circle cx="${(18+(b.gap-400)/300*88).toFixed(1)}" cy="${mY(Math.log(I)).toFixed(1)}" r="3" fill="none" stroke="#fbbf24" stroke-width="1.4"/>`;}
  }else{
    mon+=`<line x1="${18+b.scanX/2000*88}" y1="27" x2="${18+b.scanX/2000*88}" y2="65" stroke="#fbbf24" stroke-width="1" opacity="0.7"/>`;
    b.scanRows.forEach(r=>{mon+=`<circle cx="${(18+r.x/2000*88).toFixed(1)}" cy="${mY(Math.log(r.I)).toFixed(1)}" r="2" fill="#4ade80"/>`;});
  }
  if(!mon)mon=`<text class="ins-lc" x="62" y="50" text-anchor="middle">${T("لا نقاط بعد","no points yet")}</text>`;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+17}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:9px;font-weight:700">${label}</text>`;
  return `
   <defs>
     <linearGradient id="stmGradDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4656"/><stop offset="1" stop-color="#232932"/></linearGradient>
   </defs>
   <rect class="b13-bench" x="0" y="198" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="206" width="360" height="16"/>
   <rect class="b13-body" x="150" y="14" width="60" height="34" rx="7"/>
   <rect class="b13-shade" x="150" y="14" width="60" height="11" rx="7"/>
   ${b14Screw(159,22)}${b14Screw(201,22)}
   <text class="ins-num-sm" x="218" y="35">${T("برج البيزو","piezo tower")}</text>
   ${Math.abs(tipX-180)>6?`<rect class="b13-body" x="${Math.min(180,tipX)}" y="50" width="${Math.abs(tipX-180)}" height="7" rx="3"/>`:""}
   <rect class="ins-metal" x="${tipX-8}" y="57" width="16" height="${Math.max(4,tipTopY-57)}" rx="3" ${b.sel==="tip"?"stroke=\"var(--amber)\" stroke-width=\"1.6\"":""}/>
   ${rings}
   <polygon points="${tipX-8},${tipTopY} ${tipX+8},${tipTopY} ${tipX},${tipPointY}" fill="#cbd5e1" stroke="${b.sel==="tip"?"var(--amber)":"var(--ink)"}" stroke-width="${b.sel==="tip"?2:1.2}"/>
   <text class="ins-num-sm" x="${Math.min(332,tipX+15)}" y="${tipTopY+9}">${T("الطرف","tip")}</text>
   ${tipIn?"":`<text class="ins-lc" x="${Math.min(332,tipX+15)}" y="${tipTopY+21}">${T("مسحوب","retracted")}</text>`}
   ${b.power&&tipIn?`<line x1="${tipX}" y1="${tipPointY+2}" x2="${tipX}" y2="${surfTop-1}" stroke="#4ade80" stroke-width="2.6" opacity="0.85"/>
   <circle cx="${tipX}" cy="${(tipPointY+surfTop)/2}" r="2.2" fill="#4ade80"/>`:""}
   ${b.mode===2?`<rect class="ins-metal" x="${stepPx-4}" y="144" width="${336-stepPx+4}" height="12" opacity="0.55"/><line x1="${stepPx}" y1="136" x2="${stepPx}" y2="148" stroke="var(--ink)" stroke-width="2"/>`:""}
   ${atoms}
   <rect class="ins-metal" x="36" y="156" width="288" height="9" rx="3"/>
   <rect class="b13-body" x="120" y="165" width="120" height="25" rx="6"/>
   <rect class="b13-shade" x="120" y="165" width="120" height="9" rx="6"/>
   ${b.mode===2?`<text class="ins-num-sm" x="180" y="182" text-anchor="middle">${T("درج سطحي على الخط","a surface step")}</text>`:`<text class="ins-num-sm" x="180" y="184" text-anchor="middle">${T("السطح والعينة","surface and sample")}</text>`}
   <rect class="dig-body" x="6" y="8" width="112" height="74" rx="9"/>
   <text class="ins-num-sm" x="62" y="21" text-anchor="middle">SCAN MONITOR</text>
   <rect class="dig-screen" x="14" y="26" width="96" height="42" rx="4"/>
   ${mon}
   <rect x="12" y="226" width="336" height="32" rx="7" fill="url(#stmGradDeck)" stroke="#12161c" stroke-width="0.8"/>
   <rect x="12" y="226" width="336" height="8" rx="7" fill="#ffffff" opacity="0.07"/>
   <circle cx="21" cy="233" r="1.8" fill="#79828f"/><circle cx="21" cy="251" r="1.8" fill="#79828f"/><circle cx="339" cy="233" r="1.8" fill="#79828f"/><circle cx="339" cy="251" r="1.8" fill="#79828f"/>
   <rect x="${G.pwr.x}" y="${G.pwr.y}" width="${G.pwr.w}" height="${G.pwr.h}" rx="5" fill="${b.power?"#14532d":"#1c2025"}" stroke="${b.sel==="pwr"?"#fbbf24":"#5b6572"}" stroke-width="${b.sel==="pwr"?2:1.2}"/>
   <text x="${G.pwr.x+G.pwr.w/2}" y="${G.pwr.y+17}" text-anchor="middle" style="font-size:9px;font-weight:800;fill:${b.power?"#86efac":"#9aa5b3"}">${b.power?"ON":"OFF"}</text>
   <rect x="74" y="229" width="112" height="26" rx="5" fill="#0b1a21"/>
   <text x="130" y="246" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:11.5px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.mode===1?("GAP "+b.gap+" pm"):("SCAN "+b.scanX+" pm")}</text>
   ${pad(G.appr,tipIn?T("سحب","RETRACT"):T("تقريب","APPROACH"),b.sel==="appr")}
   ${pad(G.padL,b.mode===1?"−10":"−200",b.sel==="padL")}${pad(G.padR,b.mode===1?"+10":"+200",b.sel==="padR")}`;
}
function stmFitReady(rows){
  if(rows.length<6)return false;
  const ds=rows.map(r=>r.d);
  return Math.max.apply(null,ds)-Math.min.apply(null,ds)>=200;
}
function stmSurfaceDone(sample){
  if(!stmFitReady(sample.rows))return false;
  const jumpSeen=new Set(sample.scanRows.map(r=>r.I)).size>=2;
  return sample.scanRows.length>=6&&jumpSeen&&sample.stepPick!=null;
}

/* stmStageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the
   same bench state the old long state line read. It names
   procedure and the learner's own counts only: the surface
   barrier height and the step position are never stated. */
function stmStageText(session,b){
  const names=["A","B","C"];
  const smp=stmSample(b);
  const s1=stmFitReady(smp.rows),done=stmSurfaceDone(smp);
  const jumpSeen=new Set(smp.scanRows.map(r=>r.I)).size>=2;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط مفتاح الطاقة على واجهة المتحكم","the power is off, switch it on by tapping the power rocker on the controller front")
    :b.tipIn===false?T("الطرف مسحوب بعيدًا عن السطح وتقريبه بوسادة التقريب على واجهة المتحكم","the tip is retracted away from the surface, approach it with the approach pad on the controller front")
    :done?T("اكتمل هذا السطح والاستخراج والإنهاء من لوحتهما","this surface is complete, the extraction and finishing are in their panel")
    :b.mode===2&&smp.scanRows.length>=6&&jumpSeen&&smp.stepPick==null?T("اختيار موضع الدرج من قفزة التيار في لوحة الرسم والاستخراج","choosing the step position from the current jump in the graph and extraction panel")
    :b.mode===2?T("المرحلة الثانية: مسح الخط وتسجيل التيار عند مواضع المسح","stage two: scanning the line and recording the current at the scan positions")
    :s1?T("اكتملت المرحلة الأولى وفتح الرسم والاستخراج والمرحلة الثانية","stage one is complete, opening the graph and extraction and stage two")
    :T("المرحلة الأولى: تسجيل تيار النفق عند فجوات متدرجة","stage one: recording the tunnelling current at a series of gaps");
  const doneSurfaces=b.samples.filter(ss=>stmSurfaceDone(ss)).length;
  const rec=T("سجّلت: سطح ","Recorded: surface ")+names[b.ix||0]
    +T(" · نقاط مرحلة أولى "," · stage one points ")+smp.rows.length+T(" من "," of ")+6
    +T(" · مواضع مسح "," · scan positions ")+smp.scanRows.length
    +T(" · أسطح مكتملة "," · completed surfaces ")+doneSurfaces+T(" من 3"," of 3");
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط مفتاح الطاقة على واجهة المتحكم لتشغيل المنصة","tap the power rocker on the controller front to switch the bench on")
    :b.tipIn===false?T("اضغط وسادة التقريب على واجهة المتحكم لتقريب الطرف إلى فجوة العمل","tap the approach pad on the controller front to approach the tip to the working gap")
    :done?T("افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها، أو اختر سطحًا آخر بشريحته","open the graph and extraction panel, read your result and press the finish button in it, or choose another surface with its chip")
    :b.mode===2&&smp.scanRows.length>=6&&jumpSeen&&smp.stepPick==null?T("اختر موضع الدرج من الشرائح في لوحة الرسم والاستخراج: أول موضع قفز فيه التيار قفزته الكبيرة","choose the step position from the chips in the graph and extraction panel: the first position where the current made its large jump")
    :b.mode===2?T("اسحب الطرف أفقيًا عبر الخط وسجّل التيار عند مواضع المسح كل 200 pm حتى تظهر قفزة التيار في بياناتك","drag the tip horizontally along the line and record the current at the scan positions every 200 pm until the current jump shows in your data")
    :s1?T("افتح المرحلة الثانية من شريحتها وامسح الخط عبر الدرج السطحي","open stage two from its chip and scan the line across the surface step")
    :T("اسحب الطرف رأسيًا إلى فجوة، واقرأ التيار على لوحته ثم سجّل النقطة، حتى ست فجوات تمتد على 200 pm على الأقل","drag the tip vertically to a gap, read the current on its panel, then record the point, up to at least six gaps spanning at least 200 pm");
  return T("الخطوة: ","Step: ")+step
    +"\n"+rec+T(" · جهد الانحياز المعلن "," · stated bias ")+"0.50 V"
      +(b.mode===1?T(" · الفجوة الواقفة "," · standing gap ")+b.gap+" pm":T(" · موضع المسح الواقف "," · standing scan position ")+b.scanX+" pm")
    +"\n"+T("التالي: ","Next: ")+next;
}
function buildStmBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one drawn surface and one shared row
     list) into the samples shape: the saved surface's own
     barrier and step position, rows, scan rows and step
     pick are preserved on the sample slot that carries
     its barrier height (a drawn combination that is not
     one of the three standard surfaces replaces the
     middle surface), and the other surfaces start fresh,
     so every session offers three surfaces. */
  if(!Array.isArray(b.samples)){
    const rows=session.rows||[],scanRows=b.scanRows||[],stepPick=b.stepPick!=null?b.stepPick:null;
    const saved={phi:b.phi,stepX:b.stepX};
    b.samples=stmMakeSamples();
    let ix=b.samples.findIndex(s=>s.phi===saved.phi);
    if(ix<0){ix=1;b.samples[ix].phi=saved.phi;}
    b.samples[ix].stepX=saved.stepX;
    b.samples[ix].rows=rows;b.samples[ix].scanRows=scanRows;b.samples[ix].stepPick=stepPick;
    b.ix=ix;b.tblOpen=false;b.sel="tip";
    if(b.gap==null)b.gap=550;
    if(b.scanX==null)b.scanX=0;
    if(b.mode==null)b.mode=1;
    if(b.tipIn==null)b.tipIn=true;
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="tip";
  if(b.mode==null)b.mode=1;
  b.stepPick=stmSample(b).stepPick;
  stmMirror(session);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="stmState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" data-surface="0"></button>
     <button type="button" class="lab-chip" data-surface="1"></button>
     <button type="button" class="lab-chip" data-surface="2"></button>
     <span class="lab-chip" id="stmStat"></span>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:6px">
     <button type="button" class="lab-chip" id="stmMode1"></button>
     <button type="button" class="lab-chip" id="stmMode2"></button>
   </div>
   <div class="lab-scene" id="stmScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مجهر المسح النفقي: اضغط مفتاح الطاقة على واجهة المتحكم للطاقة، واضغط وسادة التقريب والسحب على الواجهة نفسها لتقريب الطرف أو سحبه، واسحب الطرف نفسه بيدك رأسيًا في المرحلة الأولى لضبط الفجوة وأفقيًا في المرحلة الثانية لتحريك موضع المسح، واضبط القيمة الواقفة بوسادتي الخطوة على الواجهة أو بأسهم لوحة المفاتيح، واقرأ الفجوة أو الموضع على لوحة البيزو والتيار على لوحة التيار","The scanning tunnelling microscope workspace: tap the power rocker on the controller front for power, tap the approach and retract pad on the same front to approach or retract the tip, drag the tip itself by hand vertically in stage one to set the gap and horizontally in stage two to move the scan position, refine the standing value with the step pads on the front or the keyboard arrows, and read the gap or the position on the piezo panel and the current on the current panel")}"><svg id="stm2Svg" viewBox="0 0 360 264" role="img" aria-label="${T("مجهر مسح نفقي واقعي بواجهة متحكم فيها مفتاح طاقة ووسادة تقريب وسحب ووسادتا خطوة: رأس مسح على برج بيزو وأنبوب ماسح يحمل طرفًا معدنيًا حادًا فوق سطح ذري وشاشة مسح تتراكم عليها نقاطك المسجلة، وفي مرحلة المسح درج سطحي في مسار الطرف","A realistic scanning tunnelling microscope with a controller front carrying a power rocker, an approach and retract pad and two step pads: a scan head on a piezo tower and a scanner tube carrying a sharp metal tip above an atomic surface, a scan monitor on which your recorded points build up, and in the scan stage a surface step in the tip path")}"></svg></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="stmGapP"></div>
     <div id="stmCurP"></div>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="stmTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="stmRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="stmHint"></p>
   <div id="stmTblPanel" style="display:none"></div>
   <div id="stmDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#stmHint");
  const svg=q("#stm2Svg");
  const sampleNames=["A","B","C"];
  const curI=()=>b.tipIn===false?0:(b.mode===1?stmI(b,b.gap):stmScanI(b,b.scanX));
  const paintScene=()=>{if(svg)svg.innerHTML=stmSceneInner(b,session.rows);};
  const paintPanels=()=>{
    const gp=q("#stmGapP");if(gp)gp.innerHTML=stmGapSVG(b);
    const cp=q("#stmCurP");if(cp)cp.innerHTML=stmCurSVG(b,curI());
  };
  const paintState=()=>{
    const tb=q("#stmTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const st=q("#stmStat");
    if(st)st.textContent=T("نقاط المرحلة 1 لهذا السطح: "+AR(session.rows.length),"Stage 1 points for this surface: "+session.rows.length);
    stage.querySelectorAll("[data-surface]").forEach(ch=>{
      const ix=+ch.dataset.surface,ss=b.samples[ix];
      ch.textContent=T("السطح ","Surface ")+sampleNames[ix]+(stmSurfaceDone(ss)?T("، مكتمل"," , complete"):"");
      ch.classList.toggle("on",(b.ix||0)===ix);
      ch.classList.toggle("done",stmSurfaceDone(ss));
    });
    const m1=q("#stmMode1"),m2=q("#stmMode2");
    if(m1){m1.textContent=T("المرحلة 1: التيار ضد الفجوة","Stage 1: current against gap");m1.classList.toggle("on",b.mode===1);m1.classList.toggle("done",stmFitReady(session.rows));}
    if(m2){m2.textContent=T("المرحلة 2: مسح الدرج","Stage 2: step scan");m2.classList.toggle("on",b.mode===2);m2.classList.toggle("done",stmSurfaceDone(stmSample(b)));}
    const rec=q("#stmRec");if(rec)rec.textContent=b.mode===1?T("تسجيل هذه النقطة (الفجوة والتيار ولوغاريتمه)","Record this point (gap, current and its logarithm)"):T("تسجيل التيار عند موضع المسح هذا","Record the current at this scan position");
    const stx=q("#stmState");
    if(stx)stx.textContent=stmStageText(session,b);
  };
  const paintAll=()=>{paintScene();paintPanels();paintState();paintStmData(session);};
  session._stm2Paint=paintAll;
  const fitSurface=ix=>{
    if(ix===(b.ix||0))return;
    stmSample(b).stepPick=b.stepPick;
    b.ix=ix;stmMirror(session);
    b.stepPick=stmSample(b).stepPick;
    paintAll();
    const ss=stmSample(b);
    hint.textContent=T("ركّبت السطح ","You fitted surface ")+sampleNames[ix]+T(": نقاط مرحلته الأولى المسجلة "," : its recorded stage one points are ")+ss.rows.length+T(" ومواضع مسحه المسجلة "," and its recorded scan positions ")+ss.scanRows.length+T("، محفوظة كما تركتها. بيانات الأسطح الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , preserved exactly as you left them. The data of the other surfaces are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#stmTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#stmTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  stage.querySelectorAll("[data-surface]").forEach(ch=>{ch.onclick=()=>fitSurface(+ch.dataset.surface);});
  q("#stmMode1").onclick=()=>{b.mode=1;paintAll();};
  q("#stmMode2").onclick=()=>{b.mode=2;paintAll();hint.textContent=T("اسحب الطرف أفقيًا عبر الخط وسجّل التيار عند كل موضع معلن، ثم حدّد موضع الدرج من أكبر قفزة في التيار.","Drag the tip horizontally along the line and record the current at every stated position, then identify the step position from the largest jump in the current.");};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown
     themselves: the power rocker toggles the power, the
     approach pad retracts or approaches the tip, and each
     step pad tap steps the standing value by exactly one
     step (10 pm in stage 1, 200 pm in stage 2) at
     pointerdown. The tip drag carries its pointer id,
     ends at pointerup or pointercancel, and is never
     cancelled by a pointermove that reports no button
     held. The tip position is converted through the one
     STM_GEOM definition the scene itself is drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintPanels();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/360,r.height/264);
    const ox=(r.width-360*sc)/2,oy=(r.height-264*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const setGap=v=>{b.gap=Math.max(STM_GEOM.gapMin,Math.min(STM_GEOM.gapMax,Math.round(v/10)*10));};
  const setScan=v=>{b.scanX=Math.max(0,Math.min(STM_GEOM.scanMax,Math.round(v/200)*200));};
  const tipXNow=()=>b.mode===1?180:stmTipX(b.scanX);
  const surfTopNow=()=>b.mode===2&&tipXNow()>=stmTipX(b.stepX)?STM_GEOM.surfHi:STM_GEOM.surfLo;
  const stepPad=(dir,sel)=>{
    b.sel=sel;
    if(b.mode===1)setGap(b.gap+dir*10);else setScan(b.scanX+dir*200);
    const sceneBox=q("#stmScene");if(sceneBox)sceneBox.focus();
    paintAll();
    hint.textContent=b.mode===1
      ?T("خطوة فجوة: الفجوة الواقفة الآن ","Gap step: the standing gap is now ")+b.gap+" pm"+T(" على لوحة البيزو. تابع بوسادتي الخطوة ±10 pm أو بأسهم لوحة المفاتيح حتى تقف الفجوة على القيمة التي تريدها بالضبط."," on the piezo panel. Continue with the ±10 pm step pads or the keyboard arrows until the gap stands exactly on the value you want.")
      :T("خطوة مسح: موضع المسح الواقف الآن ","Scan step: the standing scan position is now ")+b.scanX+" pm"+T(" على لوحة البيزو. تابع بوسادتي الخطوة ±200 pm أو بأسهم لوحة المفاتيح حتى يقف الموضع على القيمة التي تريدها بالضبط."," on the piezo panel. Continue with the ±200 pm step pads or the keyboard arrows until the position stands exactly on the value you want.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(inRect(p,STM_GEOM.padL)){stepPad(-1,"padL");return;}
    if(inRect(p,STM_GEOM.padR)){stepPad(1,"padR");return;}
    if(inRect(p,STM_GEOM.pwr)){
      b.sel="pwr";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: لوحتا البيزو والتيار حيّتان، ويمكنك سحب الطرف والتسجيل.","The bench is on: the piezo and current panels are live, and you can drag the tip and record.")
        :T("أُطفئت المنصة: اللوحات مظلمة والتسجيل مرفوض حتى تعيد تشغيلها بضغط مفتاح الطاقة. قراءاتك المسجلة محفوظة كما هي.","The bench is off: the panels are dark and recording is refused until you switch it back on by tapping the power rocker. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    if(inRect(p,STM_GEOM.appr)){
      b.sel="appr";b.tipIn=b.tipIn===false?true:false;
      hint.textContent=b.tipIn===false?T("سُحب الطرف بعيدًا عن السطح: لوحة التيار تقرأ صفرًا الآن، ولا تسجيل حتى يُقرَّب الطرف من جديد بوسادة التقريب.","The tip is retracted away from the surface: the current panel now reads zero, and recording is off until the tip is approached again with the approach pad."):T("قُرّب الطرف إلى فجوة العمل: عاد تيار النفق حيًّا على اللوحة.","The tip is approached to the working gap: the tunnelling current is live on the panel again.");
      paintAll();
      return;
    }
    const tx=tipXNow(),st=surfTopNow();
    if(b.tipIn!==false&&Math.abs(p.x-tx)<=20&&p.y>=40&&p.y<=st+8){
      /* The tip drag keeps its grab offset in value space (the
         difference of two on-grid values, so the 10 pm / 200 pm
         grids are untouched): grabbing the band away from the tip
         never snaps the gap or the scan (Round 5 drag audit). */
      drag={role:"tip",pid:e.pointerId,offV:b.mode===1?b.gap-stmGapFromPx(st-p.y):b.scanX-stmScanFromPx(p.x)};
      b.sel="tip";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#stmScene");if(sceneBox)sceneBox.focus();
      e.preventDefault();
      paintSoon();
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyDrag(p);
    paintSoon();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    if(drag.role==="tip"){
      if(b.mode===1)setGap(stmGapFromPx(surfTopNow()-p.y)+drag.offV);
      else setScan(stmScanFromPx(p.x)+drag.offV);
    }
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#stmScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    b.sel="tip";
    if(b.mode===1)setGap(b.gap+(up?10:-10));else setScan(b.scanX+(up?200:-200));
    paintAll();
  });
  q("#stmRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط مفتاح الطاقة على واجهة المتحكم أولًا، فمن غير طاقة اللوحات مظلمة ولا تسجيل.","The power is off: switch it on by tapping the power rocker on the controller front first; with no power the panels are dark and recording is disabled.");return;}
    if(b.tipIn===false){hint.textContent=T("الطرف مسحوب بعيدًا عن السطح: قرّبه بوسادة «تقريب» على واجهة المتحكم أولًا، فبلا اقتراب لا يعبر أي تيار نفق يُقرأ أو يُسجَّل.","The tip is retracted away from the surface: approach it with the APPROACH pad on the controller front first; with no approach, no tunnelling current flows to be read or recorded.");return;}
    if(b.mode===1){
      const I=stmI(b,b.gap);
      const row={d:b.gap,I:I,lnI:Math.round(Math.log(I)*1000)/1000};
      const ix=session.rows.findIndex(r=>r.d===row.d);
      if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
      session.rows.sort((x,y)=>x.d-y.d);
      paintAll();
      hint.textContent=T("سُجّلت النقطة في جدول هذا السطح. اسحب الطرف إلى فجوة جديدة وكرر حتى تمتد نقاطك على 200 pm على الأقل.","Point recorded in the table of this surface. Drag the tip to a new gap and repeat until your points span at least 200 pm.");
    }else{
      const row={x:b.scanX,I:stmScanI(b,b.scanX)};
      const ix=b.scanRows.findIndex(r=>r.x===row.x);
      if(ix>=0)b.scanRows.splice(ix,1,row);else b.scanRows.push(row);
      b.scanRows.sort((x,y)=>x.x-y.x);
      paintAll();
      hint.textContent=T("سُجّل تيار هذا الموضع لهذا السطح. أكمل بقية مواضع الخط، ثم انظر أسفل مساحة العمل واختر موضع الدرج.","Current of this position recorded for this surface. Complete the remaining positions of the line, then look below the workspace and choose the step position.");
    }
  };
  paintAll();
}
function paintStmData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#stmTblPanel"),pD=stage.querySelector("#stmDataBelow");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  if(!Array.isArray(b.samples))return;
  const sampleNames=["A","B","C"];
  const smp=stmSample(b);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول السطح ","Table of surface ")}<b>Surface ${sampleNames[b.ix||0]}</b>${T(". كل نقطة تُختم بالفجوة الواقفة نفسها على لوحة البيزو لحظة التسجيل، وتيارها هو الذي عرضته لوحة التيار نفسها عند جهد الانحياز الثابت المعلن 0.50 V، ولوغاريتمه محسوب من ذلك التيار المعروض نفسه ومقرّب مرة واحدة عند التسجيل."," . Every point is stamped with the gap itself standing on the piezo panel at the moment of recording, and its current is the one the current panel itself displayed at the fixed stated bias of 0.50 V, and its logarithm is computed from that very displayed current and rounded once at record time.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا نقاط بعد في المرحلة الأولى لهذا السطح: شغّل الطاقة، وقرّب الطرف، واسحب الطرف رأسيًا إلى الفجوة الأولى، واقرأ التيار على اللوحة، وسجّل أول نقطة.","No stage one points yet for this surface: switch the power on, approach the tip, drag the tip vertically to your first gap, read the current on the panel, and record your first point.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.d}</td><td dir="ltr">${r.I.toFixed(3)}</td><td dir="ltr">${r.lnI.toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("الفجوة d (pm)","Gap d (pm)")}</th><th>${T("التيار I (nA)","Current I (nA)")}</th><th>${T("ln I","ln I")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(b.scanRows.length){
    const sb=b.scanRows.map(r=>`<tr><td dir="ltr">${r.x}</td><td dir="ltr">${r.I.toFixed(3)}</td></tr>`).join("");
    th+=`<h3 style="margin-top:12px">${T("مسح الخط (المرحلة 2)","Line scan (stage 2)")}</h3><table class="tt"><thead><tr><th>${T("الموضع x (pm)","Position x (pm)")}</th><th>${T("التيار I (nA)","Current I (nA)")}</th></tr></thead><tbody>${sb}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);if(session._stm2Paint)session._stm2Paint();};});
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Surface ${sampleNames[b.ix||0]}${T(" : لوغاريتم تيار النفق مقابل فجوة الطرف وخط أفضل مطابقة، ثم تحديد موضع الدرج من مسح الخط"," : the logarithm of the tunnelling current against the tip gap with a best fit line, then the step position from the line scan")}</h3>`;
  if(!stmFitReady(rows)){
    const miss=[];
    if(rows.length<6)miss.push(T("فجوات مختلفة مسجلة: "+AR(rows.length)+" من "+AR(6),"distinct recorded gaps: "+rows.length+" of 6"));
    if(rows.length){const ds=rows.map(r=>r.d);const sp=Math.max.apply(null,ds)-Math.min.apply(null,ds);if(sp<200)miss.push(T("امتداد فجوات لا يقل عن 200 pm: امتدادك الآن "+AR(sp)+" pm","a gap span of at least 200 pm: your span is now "+sp+" pm"));}
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل المرحلة الأولى لهذا السطح. الناقص الآن: ","The graph and extraction unlock when stage one is complete for this surface. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const pts=rows.map(r=>({x:r.d,y:r.lnI}));
  const fit=labFit(pts,"x","y");
  if(!fit||!(fit.slope<0)){
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط اضمحلال صالحًا: التيار يجب أن يهبط كلما اتسعت الفجوة. راجع الجدول وأعد القياس.","The current readings do not give a usable decay line: the current must fall as the gap widens. Review the table and measure again.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  const twoKpm=-fit.slope,twoKA=twoKpm*100,kappa=twoKA/2;
  const phiHat=Math.pow(kappa/LAB_STM.KCON,2);
  const err=Math.abs(phiHat-b.phi)/b.phi*100;
  out+=labPlot12(pts,{prefix:"stmG",aria:T("رسم لوغاريتم تيار النفق مقابل فجوة الطرف من قراءاتك مع خط أفضل مطابقة","Graph of the logarithm of the tunnelling current against the tip gap from your readings, with a best fit line"),xTitle:T("الفجوة d (pm)","Gap d (pm)"),yTitle:T("ln I (التيار بالنانو أمبير)","ln I (current in nA)"),xMin:380,xMax:720,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  out+=`<p class="lab-eq" dir="ltr">ln I = ${fit.slope.toFixed(5)} · d + ${fit.inter.toFixed(3)}</p>
   <p class="lab-eq" dir="ltr">2κ = |slope| × 100 = ${Math.abs(fit.slope).toFixed(5)} × 100 = ${twoKA.toFixed(3)} Å⁻¹</p>
   <p class="lab-eq" dir="ltr">κ = 2κ / 2 = ${kappa.toFixed(3)} Å⁻¹ → φ = (κ / 0.5123)² = (${kappa.toFixed(3)} / 0.5123)² = ${phiHat.toFixed(2)} eV</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("مقدار ميل خطك: ثابت الاضمحلال 2κ لكل أنجستروم","Magnitude of your slope: the decay constant 2κ per angstrom")}</span><b dir="ltr">${twoKA.toFixed(3)} Å⁻¹</b></div>
     <div class="lab-xrow"><span>${T("ارتفاع حاجزك من العلاقة المعلنة φ = (κ على 0.5123)² بوحدة eV","Your barrier height from the stated relation φ = (κ / 0.5123)² in eV")}</span><b dir="ltr">${phiHat.toFixed(2)} eV</b></div>
     <div class="lab-xrow"><span>${T("ارتفاع الحاجز المقبول لهذا السطح في هذه الجلسة","Accepted barrier height of this surface in this session")}</span><b dir="ltr">${b.phi.toFixed(1)} eV</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${err.toFixed(1)}%</b></div>
   </div>`;
  const jumpSeen=new Set(b.scanRows.map(r=>r.I)).size>=2;
  if(b.scanRows.length<6||!jumpSeen||b.stepPick==null){
    const miss=[];
    if(b.scanRows.length<6)miss.push(T("مواضع مسح مسجلة: "+AR(b.scanRows.length)+" من "+AR(6),"recorded scan positions: "+b.scanRows.length+" of 6"));
    else if(!jumpSeen)miss.push(T("مواضع تُظهر قفزة التيار نفسها: كل مواضعك المسجلة على جانب واحد من الدرج فلم يتغيّر التيار بعد؛ أكمل المسح على الخط حتى يقفز التيار، فمن دون القفزة في بياناتك لا يمكن تحديد الدرج","positions that show the current jump itself: all your recorded positions lie on one side of the step, so the current has not changed yet; continue the scan along the line until the current jumps, for without the jump in your data the step cannot be identified"));
    if(b.stepPick==null&&b.scanRows.length>=6&&jumpSeen)miss.push(T("اختيارك لموضع الدرج من الشرائح بالأسفل","your choice of the step position from the chips below"));
    out+=`<p class="small" style="margin:10px 0 0">${T("لإنهاء التجربة أكمل المرحلة الثانية من شريحة المرحلة الثانية بالأعلى. الناقص الآن: ","To finish the experiment, complete stage two from the stage two chip above. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    if(b.scanRows.length>=6&&jumpSeen){
      let chips="";
      for(let x=200;x<=1800;x+=200)chips+=`<button type="button" class="lab-chip" data-step="${x}">${x} pm</button>`;
      out+=`<p class="small" style="margin:10px 0 6px">${T("موضع الدرج عند أول موضع قفز فيه التيار قفزته الكبيرة:","The step position, at the first position where the current made its large jump:")}</p><div class="lab-matrow">${chips}</div>`;
    }
    pD.innerHTML=out;
    pD.querySelectorAll("[data-step]").forEach(ch=>{ch.classList.toggle("on",b.stepPick===+ch.dataset.step);ch.onclick=()=>{b.stepPick=+ch.dataset.step;smp.stepPick=b.stepPick;paintStmData(session);};});
    return;
  }
  const stepOk=b.stepPick===b.stepX;
  const score=Math.max(0,Math.min(100,Math.round((100-err)*0.7+(stepOk?30:0))));
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("موضع الدرج الذي حددته من قفزة التيار","Step position you identified from the current jump")}</span><b dir="ltr">${b.stepPick} pm</b></div>
     <div class="lab-xrow"><span>${T("الموضع المقبول للدرج على هذا السطح","Accepted step position on this surface")}</span><b dir="ltr">${b.stepX} pm</b></div>
     <div class="lab-xrow"><span>${T("حكم التحديد","Identification verdict")}</span><b>${stepOk?T("صحيح: القفزة عند موضع الدرج نفسه","Correct: the jump sits at the step position itself"):T("ليس عند الدرج: راجع أين قفز التيار","Not at the step: review where the current jumped")}</b></div>
   </div>
   <button class="btn primary block" id="stmFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>"Surface "+sampleNames[i2]+": "+(stmSurfaceDone(ss)?T("مكتمل","complete"):T("فجوات ","gaps ")+ss.rows.length+"/6")).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الأسطح: ","Surfaces progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#stmFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أعدت تجربة مجهر المسح النفقي بنفسك على السطح "+sampleNames[b.ix||0]+" على مرحلتين: في الأولى سحبت الطرف رأسيًا وضبطت فجوته عن السطح عند "+AR(rows.length)+" فجوات مختلفة وسجّلت تيار النفق عند كل فجوة بجهد الانحياز الثابت المعلن، فرسم لوغاريتم التيار مقابل الفجوة خطًا مستقيمًا ميله يعطي ثابت اضمحلال "+AR(twoKA.toFixed(3))+" لكل أنجستروم، ومنه جاء ارتفاع حاجزك "+AR(phiHat.toFixed(2))+" إلكترون فولت مقابل المقبول "+AR(b.phi.toFixed(1))+" لهذا السطح، بنسبة خطأ "+AR(err.toFixed(1))+"٪. وفي الثانية سحبت الطرف أفقيًا ومسحت خطًا عبر درج سطحي وسجّلت التيار عند مواضع الخط، فحددت موضع الدرج عند "+AR(b.stepPick)+" بيكومتر مقابل المقبول "+AR(b.stepX)+" بيكومتر، وكان تحديدك "+(stepOk?"صحيحًا":"غير صحيح")+". الدرس: التيار النفقي يتناسب مع أسّ سالب ضعف ثابت الاضمحلال في المسافة، فكل أنجستروم واحد يغيّر التيار بنحو مرتبة كاملة، وهذه الحساسية العنيفة للمسافة هي ما يجعل بيكومترات قليلة تقرأ بوضوح ويجعل رسم ذرات منفردة ممكنًا، بشرط صدق البيكومتر: خطوة بيزو واحدة خاطئة تزيح كل شيء.",
      "You repeated the scanning tunnelling microscope experiment yourself on surface "+sampleNames[b.ix||0]+" in two stages: in the first you dragged the tip vertically and set its gap from the surface at "+rows.length+" different gaps and recorded the tunnelling current at each gap at the fixed stated bias voltage, and your graph of the logarithm of the current against the gap straightened onto a line whose slope gives a decay constant of "+twoKA.toFixed(3)+" per angstrom, from which your barrier height came out as "+phiHat.toFixed(2)+" eV against the accepted "+b.phi.toFixed(1)+" eV for this surface, a percentage error of "+err.toFixed(1)+"%. In the second you dragged the tip horizontally and scanned a line across a surface step and recorded the current at the line positions, identifying the step position at "+b.stepPick+" pm against the accepted "+b.stepX+" pm, and your identification was "+(stepOk?"correct":"not correct")+". The lesson: the tunnelling current is proportional to the exponential of minus twice the decay constant times the distance, so a single angstrom changes the current by about a full order of magnitude, and this violent sensitivity to distance is what makes a few picometres read clearly and makes mapping single atoms possible, on condition of picometre honesty: one wrong piezo step displaces everything.");
    completeExp(session.exp,score,explain);
    if(session._stm2Paint)session._stm2Paint();
  };
}

/* ---------- Exp 57 extraction, calc and gate mirrors ----------
   Pure views over the bench state, mirroring paintStmData and
   the shipped record handler exactly (same rows, same span
   gate, same least squares sums as the shell labFit, same
   decay constant and barrier arithmetic, same jump and step
   pick checks, same error and score arithmetic, same gate
   order), for the workspace rail, the Orbi guidance strip,
   the sound block and tests. They name gates and state only:
   a surface's barrier height and step position are exposed
   only inside extract once that surface is complete, and the
   learner's own barrier height once stage one is complete,
   exactly where the bench's own extraction already reveals
   them; calc carries only the stated bias, step height and
   base gap, the standing gap or scan position and the current
   the panel itself displays, the learner's own rows and
   counts, and booleans naming what is missing, mirroring the
   missing list the bench itself prints. */
function stmFitOf(rows){
  const n=rows.length;let sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(r=>{sx+=r.d;sy+=r.lnI;sxx+=r.d*r.d;sxy+=r.d*r.lnI;});
  const den=n*sxx-sx*sx;
  if(!den)return null;
  const slope=(n*sxy-sx*sy)/den;
  return {slope:slope,inter:(sy-slope*sx)/n};
}
function stmExtractBench(b){
  const names=["A","B","C"];
  const smp=stmSample(b),rows=smp.rows;
  const span=rows.length?Math.max.apply(null,rows.map(r=>r.d))-Math.min.apply(null,rows.map(r=>r.d)):0;
  const jumpSeen=new Set(smp.scanRows.map(r=>r.I)).size>=2;
  const base={ok:false,ix:b.ix||0,surfaceName:names[b.ix||0],rows:rows.length,span:span,
    scan:smp.scanRows.length,jumpSeen:jumpSeen,stage1:stmFitReady(rows),
    stepPick:smp.stepPick!=null?smp.stepPick:null};
  if(!stmSurfaceDone(smp))return base;
  const fit=stmFitOf(rows);
  if(!fit||!(fit.slope<0))return base;
  const twoKA=-fit.slope*100,kappa=twoKA/2;
  const phiHat=Math.pow(kappa/LAB_STM.KCON,2);
  const err=Math.abs(phiHat-smp.phi)/smp.phi*100;
  const stepOk=smp.stepPick===smp.stepX;
  const score=Math.max(0,Math.min(100,Math.round((100-err)*0.7+(stepOk?30:0))));
  return {ok:true,ix:b.ix||0,surfaceName:names[b.ix||0],rows:rows.length,span:span,
    scan:smp.scanRows.length,jumpSeen:true,stage1:true,
    slope:fit.slope,inter:fit.inter,twoKA:twoKA,kappa:kappa,phiHat:phiHat,
    accepted:smp.phi,err:err,stepPick:smp.stepPick,acceptedStep:smp.stepX,
    stepOk:stepOk,score:score};
}
function stmCalcOf(b){
  const names=["A","B","C"];
  const smp=stmSample(b),rows=smp.rows;
  const ex=stmExtractBench(b);
  const span=rows.length?Math.max.apply(null,rows.map(r=>r.d))-Math.min.apply(null,rows.map(r=>r.d)):0;
  const jumpSeen=new Set(smp.scanRows.map(r=>r.I)).size>=2;
  const stage1=stmFitReady(rows);
  let phiHat=null,twoKA=null;
  if(stage1){
    const fit=stmFitOf(rows);
    if(fit&&fit.slope<0){twoKA=-fit.slope*100;phiHat=Math.pow((twoKA/2)/LAB_STM.KCON,2);}
  }
  const perSurface=b.samples.map((ss,i2)=>({
    name:names[i2],rows:ss.rows.length,scan:ss.scanRows.length,
    stage1:stmFitReady(ss.rows),complete:stmSurfaceDone(ss),
    current:i2===(b.ix||0)}));
  return {ix:b.ix||0,surfaceName:names[b.ix||0],
    power:!!b.power,tipIn:b.tipIn!==false,mode:b.mode||1,
    gap:b.gap,scanX:b.scanX,bias:LAB_STM.BIAS,base:LAB_STM.BASE,hstep:LAB_STM.HSTEP,
    Istanding:(b.power&&b.tipIn!==false)?((b.mode||1)===1?stmI(b,b.gap):stmScanI(b,b.scanX)):null,
    rows:rows.length,span:span,minRows:6,minSpan:200,
    scan:smp.scanRows.length,jumpSeen:jumpSeen,
    stepPick:smp.stepPick!=null?smp.stepPick:null,
    stage1:stage1,complete:stmSurfaceDone(smp),
    phiHat:phiHat,twoKA:twoKA,
    ok:ex.ok,err:ex.ok?ex.err:null,score:ex.ok?ex.score:null,
    doneSurfaces:perSurface.filter(x=>x.complete).length,
    perSurface:perSurface};
}
/* The shipped record gate, pure: it mirrors what a press of
   the record button does at the bench's current state, in
   the handler's own order, and returns the name of the gate
   that would refuse it (or null when the press lands). */
function stmGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.tipIn===false)return "tipRetracted";
  return null;
}

/* ---------- Exp 57 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[57]=buildStmBench;
window.ORB_LAB_57={meta:{id:57,engine:"1.0"},
  mount:function(session){return buildStmBench(session);},
  paintData:function(session){return paintStmData(session);},
  extract:stmExtractBench,calc:stmCalcOf,gateKey:stmGateKey};
