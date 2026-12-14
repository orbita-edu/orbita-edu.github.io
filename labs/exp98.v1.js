/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 98 (Lloyd's
   mirror: the wavelength of green laser light by division
   of wavefront, from the fringe width measured by hand at
   several screen distances and the source height above
   the front-surface mirror read six times on the height
   gauge and averaged).
   Seventh bench of the optics expansion 92-100, born to
   the current standard: the bench code lives here in
   labs/exp98.v1.js and is loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 98; it is cached by the browser after that
   first load.

   Registration: loading this file registers the bench
   with the platform exactly as the other optics modules
   do (LAB_BENCH_BUILDERS[98] = buildLloyBench) and
   publishes window.ORB_LAB_98 = { meta: { id: 98,
   engine: "1.0" }, mount, paintData, extract, scene,
   smp, state, LLOY } for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   other optics splits: the LAB_DEFS[98] descriptor (its
   init runs only through startBenchLab, which the loader
   wraps, so LAB_LLOY exists by the time it runs), the
   theory, quiz and numeric content for experiment 98,
   and the fs98 workspace shell, the accordion prep
   contract and prediction, free play, sound and the Orbi
   guidance blocks, which read this module's functions at
   run time behind their existing typeof guards. The
   realistic apparatus is drawn with the shared
   ORB_OPTICS_KIT from the shell: a green laser and its
   supply, the slit source on its height post just above
   the front-surface Lloyd mirror lying flat on the
   optical table, the height gauge whose jaw the student
   drags by hand to the source line, and the screen
   carriage the student drags by hand along the engraved
   rail between the distance stations. Below the table
   the screen face carries the horizontal interference
   fringes, dark at the mirror contact line, and the two
   measuring markers the student sets by hand across
   twenty bright fringes, with the magnified ruler strip
   read by eye; with the height gauge raised the same
   face shows the magnified gauge scale, the mirror
   surface line and the source line whose height is read
   six times and averaged. The stated laser wavelength
   (532 nm) on the laser plate is an engraved given for
   comparison; the hidden unknown of each sample is the
   true source height h of its card, and the extracted
   value is the wavelength.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, optics batch): Record
   opens the Orbita keypad; the student reads the scale,
   marker, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. */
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

/* ---------- Exp 98 constants and the Lloyd physics ---------- */
const LAB_LLOY={
  LAM:532,           /* true laser wavelength, nm, stated on the laser plate */
  LS:[600,700,800,900,1000,1100], /* source-to-screen stations, mm */
  /* Three source-height cards. h is the hidden true height
     of the slit source above the front surface of the
     mirror in mm, near the nominal 0.40, 0.50 and 0.70 mm
     of its card. The reflected beam behaves as if from a
     virtual source h below the mirror, so the two coherent
     sources stand 2h apart and the fringe width on a
     screen at distance L from the source is
     beta = lambda L / (2h): the graph of beta against L is
     a straight line through the origin whose slope is
     lambda / (2h). At h = 0.50 mm the fringe widths are
     0.319, 0.372, 0.426, 0.479, 0.532 and 0.585 mm at
     L = 600 to 1100 mm (recomputed from the design spec).
     The zero-order fringe at the mirror contact line is
     dark, because the reflected wave suffers a phase
     change of pi on reflection from the denser medium:
     the guided contact verdict records exactly that. */
  SAMPLES:[
    {h:0.403,nom:0.40,nameAr:"بطاقة أ",nameEn:"Card A"},
    {h:0.497,nom:0.50,nameAr:"بطاقة ب",nameEn:"Card B"},
    {h:0.706,nom:0.70,nameAr:"بطاقة ج",nameEn:"Card C"}
  ],
  NEED:6,            /* stated counted distances the extraction needs */
  HNEED:6,           /* mandatory counted height readings, averaged */
  TOL:0.08,          /* stated marker setting tolerance on a bright fringe, mm */
  MSTEP:0.05,        /* fringe marker granularity on the magnified ruler, mm */
  HTOL:0.02,         /* stated jaw tolerance on the source line, mm */
  HSTEP:0.01,        /* height gauge granularity on the vernier, mm */
  MAXROWS:24         /* most rows each table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: markers set across
     twenty bright fringes at all six distances, each marker
     rounded to the 0.05 mm ruler grid, and the source
     height read six times with the gauge jaw on the
     source line, each reading rounded to the 0.01 mm
     vernier grid, the six readings averaged): the
     extracted wavelength lands within 1.0 percent of
     532 nm on all three cards in the 20,000-seed
     perfect-learner audit of 2026-12-14, inside the
     full-marks band (the fringe and height scatter were
     halved in that audit: the old scatter let the worst
     legal case reach 2.20 percent, grade 95). The
     binding gate of the design spec is the sixfold
     read: a single height reading at
     the 0.40 mm card risks 2.5 percent from h alone, so
     no extraction opens before six counted height
     readings stand in the table and their mean is the h
     of the substitution. The other gates that keep the
     fit honest are the ones stated on the bench: with the
     laser off there are no fringes and recording is
     refused; a marker that does not stand on the heart of
     a bright fringe is excluded, and a span of nineteen
     or twenty-one fringes is named as a miscount; crossed
     markers are excluded; a distance already counted is
     excluded as a repeat; a gauge jaw resting on the
     mirror surface (h = 0, the source touching the
     mirror) is excluded and named; a jaw off the source
     line is excluded; and no extraction opens before
     six counted distances including the longest,
     L = 1100 mm, together with the six counted height
     readings and the dark contact verdict. */
};
function lloyFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function lloyFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function lloyFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
/* The true fringe width in mm for a height card on a
   screen at source-to-screen distance L. */
function lloyBeta(def,L){
  return (LAB_LLOY.LAM*1e-6)*L/(2*def.h)
    *(1+((typeof orbScatter==="function")?orbScatter("lloy98:"+def.nameEn+":"+L,0.002):0));
}
/* The apparent source line height in mm at the idx-th
   seating of the height gauge: re-seating the jaw shifts
   the line it must meet by a hair at instrument
   granularity, which is exactly why the height is read
   six times and averaged. */
function lloyHApp(def,idx){
  return def.h+((typeof orbScatter==="function")?orbScatter("lloy98h:"+def.nameEn+":"+idx,0.002):0);
}
/* The next distance the bench suggests measuring. */
function lloyNextL(sm){
  const counted=sm.runs.filter(r=>r.counted).map(r=>r.L);
  for(const L of LAB_LLOY.LS)if(counted.indexOf(L)<0)return L;
  return 1100;
}
/* The live state of the bench for one height card. */
function lloyState(b,sm){
  return {on:!!b.power,L:sm.L,gaugeIn:!!sm.gaugeIn,jaw:sm.jaw,
    W:Math.round((sm.mkT-sm.mkB)*100)/100,
    hN:sm.hRuns.filter(r=>r.counted).length,
    verdict:sm.verdict||null,nextL:lloyNextL(sm)};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded fringe rows, height rows and contact verdict
   for one height card, separates the counted rows from
   the excluded ones, averages repeated rows at one
   distance, and fits the fringe width beta against the
   distance L through the origin: the slope is
   lambda / (2h). With h the mean of the counted height
   readings, the wavelength is slope times 2h. The
   extraction opens only with at least six counted
   distances including the longest, L = 1100 mm, at least
   six counted height readings (the mandatory
   six-read gate), and the dark contact verdict. */
function lloyExtract(runs,hRuns,def,verdict){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={L:r.L,bot:r.bot,top:r.top,W:r.W,beta:r.beta,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const hCounted=[],hExcluded=[];
  (hRuns||[]).forEach(r=>{
    const row={jaw:r.jaw,counted:r.counted,cause:r.cause||null};
    if(r.counted)hCounted.push(row);else hExcluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.L]=map[r.L]||[]).push(r.beta);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(L=>{const beta=mean(map[L]);return {L:L,beta:beta};});
  const hasLong=pts.some(p=>p.L===1100);
  const hMean=hCounted.length?mean(hCounted.map(r=>r.jaw)):null;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_LLOY.NEED,
    hasLong:hasLong,hN:hCounted.length,hNeed:LAB_LLOY.HNEED,
    hasH:hCounted.length>=LAB_LLOY.HNEED,verdict:verdict||null,
    verdictOk:verdict==="dark",
    offringe:excluded.some(r=>r.cause==="offringe"),
    count:excluded.some(r=>r.cause==="count"),
    swap:excluded.some(r=>r.cause==="swap"),
    repeat:excluded.some(r=>r.cause==="repeat"),
    touch:hExcluded.some(r=>r.cause==="touch"),
    offsource:hExcluded.some(r=>r.cause==="offsource")};
  if(pts.length<LAB_LLOY.NEED||!hasLong||!gates.hasH||!gates.verdictOk)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,
      hCounted:hCounted,hExcluded:hExcluded,pts:pts,hMean:hMean};
  const n=pts.length;
  let sL=0,sy=0,sLL=0,sLy=0;
  pts.forEach(p=>{sL+=p.L;sy+=p.beta;sLL+=p.L*p.L;sLy+=p.L*p.beta;});
  const slope=sLy/sLL;                 /* = lambda / (2h), mm per mm */
  const lamNm=slope*2*hMean*1e6;
  const err=Math.abs(lamNm-LAB_LLOY.LAM)/LAB_LLOY.LAM*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,
    hCounted:hCounted,hExcluded:hExcluded,pts:pts,
    n:n,sumL:sL,sumY:sy,sumLL:sLL,sumLy:sLy,
    slope:slope,hMean:hMean,lamNm:lamNm,err:err};
}
function lloy2Smp(b){return b.samples[b.ix];}
function lloy2StateOf(b,sm){return lloyState(b,sm);}
/* Classify the two fringe markers against the bright
   fringes of a card at distance L: bright fringes stand
   at (m + 1/2) beta above the dark contact line, so the
   setting error of the worse marker for a span of
   exactly twenty fringes, and whether the span is
   nineteen or twenty-one fringes instead. */
function lloyClassify(def,L,mkB,mkT){
  const beta=lloyBeta(def,L);
  const errFor=n=>{
    let best=1e9;
    for(let m=0;m<=6;m++){
      const e=Math.max(Math.abs(mkB-(m+0.5)*beta),Math.abs(mkT-(m+n+0.5)*beta));
      if(e<best)best=e;
    }
    return best;
  };
  const err=errFor(20);
  const miscount=err>LAB_LLOY.TOL&&(errFor(19)<=LAB_LLOY.TOL||errFor(21)<=LAB_LLOY.TOL);
  return {beta:beta,err:err,miscount:miscount};
}
/* ---------- Exp 98 flagship scene: the Lloyd's mirror
   bench in a 720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell. On the optical table:
   the green laser cabled to its supply, the slit source
   on its height post just above the front-surface mirror
   lying flat on the table, the height gauge beside the
   source whose collar the student drags by hand, and the
   screen carriage dragged by hand along the engraved
   rail between the distance stations. Below the table
   the screen face carries the horizontal interference
   fringes, dark at the mirror contact line, and the two
   measuring markers the student sets by hand across
   twenty bright fringes, the millimetre ruler beside the
   face, and the magnified ruler strip read by eye; with
   the height gauge raised the same face shows the
   magnified gauge scale with the mirror surface line,
   the source line and the jaw the student drags onto it,
   six readings averaged. Sample selection is not drawn
   in the scene: it lives in the dock sample popover
   only, and the laser power switch and the gauge live in
   the side menu, with the laser switch in the scene as
   the same hand control. */
const LLOY2={srcX:182,mirY:196,pxMm:9.5,fCx:200,fCy:384,fW:328,fH:150,gPx:165,gSurfY:452};
function lloy2ScrX(L){return 120+0.44*L;}
function lloy2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="lloy2";
  const sm=lloy2Smp(b);
  const def=LAB_LLOY.SAMPLES[sm.ix0];
  const st=lloyState(b,sm);
  const col="#3ee06f";
  const axisY=150,railY=240;
  const scrX=lloy2ScrX(sm.L);
  const srcY=LLOY2.mirY-14;
  /* ----- beams: laser to slit, then the direct beam and
     the beam reflected at grazing incidence off the front
     surface, overlapping on the screen ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:128,y1:axisY,x2:LLOY2.srcX-14,y2:srcY,color:col,w:1.8});
    beams+=`<polygon points="${LLOY2.srcX+8},${srcY} ${scrX-14},${axisY-52} ${scrX-14},${axisY+18}" fill="${col}" opacity="0.06"/>`;
    beams+=`<polygon points="${LLOY2.srcX+8},${srcY} ${scrX-14},${axisY-14} ${scrX-14},${axisY+56}" fill="${col}" opacity="0.06"/>`;
    beams+=OK.beam({x1:LLOY2.srcX+8,y1:srcY,x2:scrX-14,y2:axisY-16,color:col,w:1.2});
    beams+=OK.beam({x1:LLOY2.srcX+8,y1:srcY,x2:330,y2:LLOY2.mirY-2,color:col,w:1.2});
    beams+=OK.beam({x1:330,y1:LLOY2.mirY-2,x2:scrX-14,y2:axisY+22,color:col,w:1.2});
  }
  /* ----- the front-surface Lloyd mirror lying flat on
     the table, its reflecting face up, the slit source
     on its height post just above its near edge and the
     height gauge beside it ----- */
  const jawSceneY=LLOY2.mirY-6-sm.jaw*40;
  const mirrorUnit=`<g>
    <ellipse cx="${(LLOY2.srcX+scrX)/2}" cy="${railY+10}" rx="${(scrX-LLOY2.srcX)/2}" ry="7" fill="#0c0e11" opacity=".5"/>
    <polygon points="${LLOY2.srcX-6},${LLOY2.mirY} ${scrX-16},${LLOY2.mirY} ${scrX-4},${LLOY2.mirY+13} ${LLOY2.srcX+6},${LLOY2.mirY+13}" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1.2"/>
    <line x1="${LLOY2.srcX-6}" y1="${LLOY2.mirY}" x2="${scrX-16}" y2="${LLOY2.mirY}" stroke="#eaf6ff" stroke-width="2.2"/>
    <line x1="${LLOY2.srcX+30}" y1="${LLOY2.mirY+6}" x2="${scrX-60}" y2="${LLOY2.mirY+6}" stroke="#ffffff" stroke-width="1" opacity=".35"/>
    ${OK.plate({x:(LLOY2.srcX+scrX)/2,y:LLOY2.mirY+30,w:210,h:17,label:T("مرآة لويد · سطح أمامي","LLOYD MIRROR · FRONT SURFACE"),fs:9})}
    ${OK.stem({p:P,x:LLOY2.srcX-24,y0:srcY-34,y1:railY})}
    <rect x="${LLOY2.srcX-38}" y="${srcY-40}" width="28" height="62" rx="6" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="${LLOY2.srcX-38}" y="${srcY-40}" width="28" height="5" fill="#ffffff" opacity=".14"/>
    <rect x="${LLOY2.srcX-13}" y="${srcY-16}" width="7" height="32" rx="2" fill="#10131a" stroke="#39414b" stroke-width=".8"/>
    <line x1="${LLOY2.srcX-9.5}" y1="${srcY-11}" x2="${LLOY2.srcX-9.5}" y2="${srcY+11}" stroke="${st.on?col:"#39414b"}" stroke-width="2.4" stroke-linecap="round"/>
    ${st.on?`<circle cx="${LLOY2.srcX-9}" cy="${srcY}" r="7" fill="${col}" opacity=".35"/>`:""}
    ${OK.screw(LLOY2.srcX-31,srcY-32,2.6,30,P)}${OK.screw(LLOY2.srcX-31,srcY+15,2.6,115,P)}
    <text x="${LLOY2.srcX-24}" y="${srcY-52}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("شق المصدر فوق المرآة","Slit source above the mirror")}</text>
    <line x1="${LLOY2.srcX+16}" y1="${srcY}" x2="${LLOY2.srcX+16}" y2="${LLOY2.mirY}" stroke="#ffd97a" stroke-width="1.4"/>
    <polygon points="${LLOY2.srcX+12},${srcY+5} ${LLOY2.srcX+20},${srcY+5} ${LLOY2.srcX+16},${srcY-2}" fill="#ffd97a"/>
    <polygon points="${LLOY2.srcX+12},${LLOY2.mirY-5} ${LLOY2.srcX+20},${LLOY2.mirY-5} ${LLOY2.srcX+16},${LLOY2.mirY+2}" fill="#ffd97a"/>
    <text x="${LLOY2.srcX+26}" y="${(srcY+LLOY2.mirY)/2+4}" font-size="11" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">h</text>
    ${OK.stem({p:P,x:236,y0:118,y1:railY})}
    <rect x="228" y="112" width="16" height="86" rx="4" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width="1.2"/>
    ${[0,1,2,3,4,5,6,7,8].map(k=>`<line x1="228" y1="${190-k*9}" x2="${k%2?234:238}" y2="${190-k*9}" stroke="#39414b" stroke-width="1"/>`).join("")}
    <rect x="218" y="${(jawSceneY-8).toFixed(1)}" width="36" height="16" rx="4" fill="url(#${P}-anod)" stroke="#f0b93e" stroke-width="1.4"/>
    <line x1="218" y1="${jawSceneY.toFixed(1)}" x2="196" y2="${jawSceneY.toFixed(1)}" stroke="#f0b93e" stroke-width="2"/>
    ${OK.knob({p:P,x:262,y:jawSceneY,r:9,rot:sm.jaw*300})}
    <text x="236" y="100" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مقياس الارتفاع: اسحب طوقه","Height gauge: drag its collar")}</text>
  </g>`;
  /* ----- screen face: horizontal fringes dark at the
     contact line, or the magnified height gauge ----- */
  const fCx=LLOY2.fCx,fCy=LLOY2.fCy,fW=LLOY2.fW,fH=LLOY2.fH;
  const fx0=fCx-fW/2,fx1=fCx+fW/2,fy0=fCy-fH/2,fy1=fCy+fH/2;
  let field="",panel="";
  if(sm.gaugeIn){
    const surfY=LLOY2.gSurfY,gPx=LLOY2.gPx;
    const appH=lloyHApp(def,sm.hRuns.length);
    const srcLineY=surfY-appH*gPx,jawY=surfY-sm.jaw*gPx;
    let gticks="";
    for(let k=0;k<=17;k++){
      const mm=k*0.05,y=surfY-mm*gPx;
      if(y<fy0+4)continue;
      const major=k%2===0;
      gticks+=`<line x1="118" y1="${y.toFixed(1)}" x2="${major?146:134}" y2="${y.toFixed(1)}" stroke="#aeb9c4" stroke-width="${major?1.3:.7}"/>`;
      if(major)gticks+=`<text x="112" y="${(y+3).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm.toFixed(1)}</text>`;
    }
    field=`<rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="#0d120e"/>
     <rect x="${fx0}" y="${surfY}" width="${fW}" height="${fy1-surfY}" fill="url(#${P}-glass)" opacity=".55"/>
     <line x1="${fx0}" y1="${surfY}" x2="${fx1}" y2="${surfY}" stroke="#eaf6ff" stroke-width="2.4"/>
     <text x="${fx1-6}" y="${surfY+16}" text-anchor="end" font-size="9.5" fill="#cfe3ee">${T("سطح المرآة الأمامي","Front surface of the mirror")}</text>
     ${gticks}
     <line x1="150" y1="${srcLineY.toFixed(1)}" x2="${fx1-16}" y2="${srcLineY.toFixed(1)}" stroke="${col}" stroke-width="2.6"/>
     ${st.on?`<line x1="150" y1="${srcLineY.toFixed(1)}" x2="${fx1-16}" y2="${srcLineY.toFixed(1)}" stroke="${col}" stroke-width="9" opacity=".22"/>`:""}
     <text x="${fx1-16}" y="${(srcLineY-8).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#d7dee6">${T("خط المصدر: ضع فك المقياس عليه","Source line: stand the gauge jaw on it")}</text>
     <line x1="146" y1="${jawY.toFixed(1)}" x2="${fx1-8}" y2="${jawY.toFixed(1)}" stroke="#f0b93e" stroke-width="2.2"/>
     <polygon points="${fx1-8},${(jawY-7).toFixed(1)} ${fx1-8},${(jawY+7).toFixed(1)} ${fx1-20},${jawY.toFixed(1)}" fill="#f0b93e"/>
     ${OK.knob({p:P,x:fx1-34,y:jawY,r:10,rot:sm.jaw*300})}`;
    const vx0=392,vx1=684,vcx=(vx0+vx1)/2,vcy=384,vpx=1500;
    let vticks="";
    for(let k=-20;k<=20;k++){
      const val=Math.round((sm.jaw+k*LAB_LLOY.HSTEP)*1000)/1000;
      const y=vcy-k*LAB_LLOY.HSTEP*vpx;
      if(y<326||y>442)continue;
      const major=Math.abs(val*10-Math.round(val*10))<1e-9;
      vticks+=`<line x1="${vcx-70}" y1="${y.toFixed(1)}" x2="${vcx+(major?70:44)}" y2="${y.toFixed(1)}" stroke="#d7dee6" stroke-width="${major?1.6:1}"/>`;
      if(major)vticks+=`<text x="${vcx+82}" y="${(y+4).toFixed(1)}" font-size="10" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${val.toFixed(1)}</text>`;
    }
    panel=`<g>
     <text x="${fx0}" y="290" font-size="10" font-weight="700" fill="#9fb0bd">${T("مقياس الارتفاع مكبرًا · قراءات محسوبة ","HEIGHT GAUGE MAGNIFIED · COUNTED READINGS ")}${st.hN} / ${LAB_LLOY.HNEED}</text>
     <rect x="${fx0-7}" y="${fy0-7}" width="${fW+14}" height="${fH+14}" rx="10" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="#0b0e12"/>
     ${field}
     <text x="${vx0}" y="312" font-size="10" font-weight="700" fill="#9fb0bd">${T("فيرنيه المقياس مكبرًا عند الفك · أصغر قسم 0.01 mm","GAUGE VERNIER MAGNIFIED AT THE JAW · LC 0.01 mm")}</text>
     <rect x="${vx0}" y="318" width="${vx1-vx0}" height="132" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
     ${vticks}
     <line x1="${vx0+10}" y1="${vcy}" x2="${vx1-10}" y2="${vcy}" stroke="#f0b93e" stroke-width="1.8"/>
     <text x="${vx0}" y="472" font-size="10.5" fill="#d7dee6">${T("قراءة الفك الآن:","The jaw reading now:")} <tspan font-size="17" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">h · mm</tspan></text>
     <text x="${vx0}" y="492" font-size="10" fill="#9fb0bd">${st.hN>=LAB_LLOY.HNEED
       ?T("ست قراءات محسوبة اكتملت ومتوسطها هو h في التعويض: أعد المقياس من القائمة الجانبية وقِس الهدب.","Six counted readings are complete and their mean is the h of the substitution: put the gauge away from the side menu and measure the fringes.")
       :T("اسحب الفك بيدك حتى يقف على خط المصدر وسجّل، ثم أعد إجلاسه وسجّل من جديد حتى ست قراءات محسوبة ومتوسطها.","Drag the jaw by hand until it stands on the source line and record, then re-seat it and record again, to six counted readings and their mean.")}</text>
    </g>`;
  }else{
    if(st.on){
      const beta=lloyBeta(def,sm.L),pxmm=LLOY2.pxMm;
      let stops="";
      for(let k=0;k<=220;k++){
        const ymm=(k/220)*fH/pxmm;
        const env=Math.exp(-Math.pow(ymm/13,2));
        const inten=env*Math.pow(Math.sin(Math.PI*ymm/beta),2);
        const g=Math.pow(inten,0.5);
        const cr=Math.round(8+40*g),cg=Math.round(10+215*g),cb=Math.round(8+80*g);
        stops+=`<stop offset="${(k/220).toFixed(4)}" stop-color="rgb(${cr},${cg},${cb})"/>`;
      }
      field=`<linearGradient id="${P}-fringe" x1="0" y1="1" x2="0" y2="0">${stops}</linearGradient>
       <rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="url(#${P}-fringe)"/>`;
    }
    const pxmm=LLOY2.pxMm;
    const mkBY=fy1-sm.mkB*pxmm,mkTY=fy1-sm.mkT*pxmm;
    const sel=sm.selMk||"T";
    const marker=(y,colr,isSel)=>`
     <line x1="${fx0-4}" y1="${y.toFixed(1)}" x2="${fx1+4}" y2="${y.toFixed(1)}" stroke="${colr}" stroke-width="${isSel?2.4:1.8}"/>
     <polygon points="${fx0-18},${(y-7).toFixed(1)} ${fx0-18},${(y+7).toFixed(1)} ${fx0-6},${y.toFixed(1)}" fill="${colr}"/>
     ${OK.knob({p:P,x:fx1-16,y:y,r:10,rot:y*2})}`;
    let scale="";
    for(let mm=0;mm<=15;mm++){
      const y=fy1-mm*pxmm;
      if(y<fy0)continue;
      const major=mm%5===0;
      scale+=`<line x1="${fx1+8}" y1="${y.toFixed(1)}" x2="${fx1+(major?22:16)}" y2="${y.toFixed(1)}" stroke="#aeb9c4" stroke-width="${major?1.3:.7}"/>`;
      if(major)scale+=`<text x="${fx1+26}" y="${(y+3).toFixed(1)}" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm}</text>`;
    }
    const vx0=392,vx1=684,vcx=(vx0+vx1)/2,vcy=384,vpx=170;
    const selVal=sel==="B"?sm.mkB:sm.mkT;
    let vticks="";
    for(let k=-20;k<=20;k++){
      const val=Math.round((selVal+k*LAB_LLOY.MSTEP)*1000)/1000;
      const y=vcy-k*LAB_LLOY.MSTEP*vpx;
      if(y<326||y>442)continue;
      const major=Math.abs(val-Math.round(val))<1e-9;
      vticks+=`<line x1="${vcx-70}" y1="${y.toFixed(1)}" x2="${vcx+(major?70:44)}" y2="${y.toFixed(1)}" stroke="#d7dee6" stroke-width="${major?1.6:1}"/>`;
      if(major)vticks+=`<text x="${vcx+82}" y="${(y+4).toFixed(1)}" font-size="10" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${val.toFixed(0)}</text>`;
    }
    panel=`<g>
     <text x="${fx0}" y="290" font-size="10" font-weight="700" fill="#9fb0bd">${T("وجه الشاشة · هدب أفقية مظلمة عند خط التلامس","SCREEN FACE · HORIZONTAL FRINGES, DARK AT THE CONTACT LINE")}</text>
     <rect x="${fx0-7}" y="${fy0-7}" width="${fW+14}" height="${fH+14}" rx="10" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="#0b0e12"/>
     ${field}
     ${st.on?"":`<text x="${fCx}" y="${fCy-14}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا هدب: الليزر مطفأ","No fringes: laser off")}</text>`}
     <line x1="${fx0}" y1="${fy1-1}" x2="${fx1}" y2="${fy1-1}" stroke="#eaf6ff" stroke-width="2"/>
     <text x="${fx0+6}" y="${fy1-22}" font-size="9.5" fill="#d7dee6">${T("خط تلامس المرآة: الهدبة الصفرية هنا مظلمة","Mirror contact line: the zero-order fringe here is dark")}</text>
     ${marker(mkBY,"#f0b93e",sel==="B")}
     ${marker(mkTY,"#2dd4a7",sel==="T")}
     ${scale}
     <text x="${vx0}" y="312" font-size="10" font-weight="700" fill="#9fb0bd">${T("مسطرة الشاشة مكبرة عند العلامة المحددة · أصغر قسم 0.05 mm","SCREEN RULER MAGNIFIED AT THE SELECTED MARKER · LC 0.05 mm")}</text>
     <rect x="${vx0}" y="318" width="${vx1-vx0}" height="132" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
     ${vticks}
     <line x1="${vx0+10}" y1="${vcy}" x2="${vx1-10}" y2="${vcy}" stroke="${sel==="B"?"#f0b93e":"#2dd4a7"}" stroke-width="1.8"/>
     <text x="${vx0}" y="472" font-size="10.5" fill="#d7dee6">${T("عرض عشرين هدبة:","Twenty-fringe width:")} <tspan font-size="15" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">20β · mm · L = ${sm.L} mm</tspan></text>
     <text x="${vx0}" y="492" font-size="10" fill="#9fb0bd">${T("المسافة التالية المقترحة L = "+st.nextL+" mm على السكة.","Next distance suggested: L = "+st.nextL+" mm.")}</text>
    </g>`;
  }
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="200" rx="350" ry="190" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="272" width="720" height="228" fill="url(#${P}-bench)"/>
   <rect x="0" y="272" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:150,y1:64,x2:70,y2:120,sag:22})}
   ${OK.psu({p:P,x:16,y:2,w:230,h:60,on:b.power,label:"532 nm"})}
   ${OK.rail({p:P,x0:24,x1:696,y:railY,h:26,feet:false,
     scale:{cm0:120,px:4.4,from:0,to:110,step:1,compact:true,numEvery:20}})}
   ${OK.carrier({p:P,x:70,y:railY,w:58,h:24,index:false,screwRot:35})}
   ${OK.carrier({p:P,x:LLOY2.srcX-24,y:railY,w:46,h:24,index:false,screwRot:60})}
   ${OK.carrier({p:P,x:scrX,y:railY,w:46,h:24,index:false,selected:!sm.gaugeIn,hlH:96,screwRot:sm.L*1.6})}
   ${beams}
   ${OK.laser({p:P,x:18,y:axisY,len:112,h:44,on:b.power,color:col,band:col,baseY:railY,label:"532 nm"})}
   <text x="70" y="222" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("ليزر أخضر","Green laser")}</text>
   ${mirrorUnit}
   ${OK.screen({p:P,x:scrX,axisY:axisY,w:30,h:96,stemY:railY,imgH:0})}
   ${st.on?`<rect x="${scrX-16}" y="${axisY-34}" width="3" height="68" fill="${col}" opacity=".55"/>`:""}
   <text x="${scrX.toFixed(1)}" y="${axisY-62}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("شاشة L = "+sm.L+" mm: اسحب عربتها","Screen L = "+sm.L+" mm: drag its carriage")}</text>
   ${panel}`;
}
/* ---------- Exp 98 bench builder ---------- */
function buildLloyBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_LLOY.SAMPLES.map((s,i)=>({ix0:i,L:600,mkB:1.00,mkT:8.00,
      jaw:0.30,selMk:"T",gaugeIn:false,verdict:null,runs:[],hRuns:[]}));
    b.ix=1;b.tblOpen=false;
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="lloyState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="lloyScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مرآة لويد: اسحب عربة الشاشة بيدك على السكة المحفورة بين محطات المسافة، واسحب علامتي القياس بيدك عبر عشرين هدبة مضيئة أفقية على وجه الشاشة، وارفع مقياس الارتفاع من القائمة الجانبية واسحب فكه بيدك إلى خط المصدر واقرأ الارتفاع ست مرات وخذ متوسطها، وبدّل طاقة الليزر من القائمة الجانبية أو مفتاح الليزر، وبدّل بطاقات الارتفاع من قائمة العينات في الدوك، واستخدم الأسهم لتحريك العلامة أو الفك المحدد ومع Shift لخطوة أكبر","The Lloyd's mirror workspace: drag the screen carriage by hand along the engraved rail between the distance stations, drag the two measuring markers by hand across twenty horizontal bright fringes on the screen face, raise the height gauge from the side menu and drag its jaw by hand to the source line and read the height six times and average them, switch the laser power from the side menu or the laser switch, switch height cards from the dock sample popover, and use the arrow keys to move the selected marker or jaw, with Shift for a larger step")}"><svg id="lloy2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة مرآة لويد واقعية على طاولة بصرية: ليزر أخضر ووحدة تغذية وشق مصدر فوق مرآة سطح أمامي مستوية ومقياس ارتفاع وشاشة على عربة، ووجه شاشة بهدب أفقية مظلمة عند خط التلامس وعلامتي قياس ومسطرة مليمترية وشريط مكبر","A realistic Lloyd's mirror bench on an optical table: a green laser and supply, a slit source above a flat front-surface mirror, a height gauge and a screen on its carriage, with a screen face carrying horizontal fringes dark at the contact line, two measuring markers, a millimetre ruler and a magnified strip")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="lloyTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="lloyRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs98-ctl" id="lloyCtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="lloyReadout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="lloyHint"></p>
   <div id="lloyTblPanel" style="display:none"></div>
   <div id="lloyData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#lloyHint");
  const svg=q("#lloy2Svg");
  const smp=()=>lloy2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=lloy2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_LLOY.SAMPLES[sm.ix0],ex=lloyExtract(sm.runs,sm.hRuns,sd,sm.verdict),st=lloyState(b,sm);
    const done=b.samples.filter(s2=>lloyExtract(s2.runs,s2.hRuns,LAB_LLOY.SAMPLES[s2.ix0],s2.verdict).ok).length;
    const tb=q("#lloyTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+(sm.runs.length+sm.hRuns.length)+")";
    const rb=q("#lloyRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.gaugeIn?T("تسجيل قراءة ارتفاع المصدر h","Record the source height reading h")
      :T("تسجيل عرض عشرين هدبة عند L = "+sm.L+" mm","Record the width of twenty fringes at L = "+sm.L+" mm");
    const ro=q("#lloyReadout");
    if(ro)ro.textContent=sm.gaugeIn
      ?"h · "+st.hN+"/"+LAB_LLOY.HNEED
      :"20β · L = "+sm.L+" mm";
    const stx=q("#lloyState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id98=T(sd.nameAr,sd.nameEn)+" · h ≈ "+lloyFmt2(sd.nom)+" mm · λ = "+LAB_LLOY.LAM+" nm ("+(b.ix+1)+"/3)";
        const exN=(ex.excluded?ex.excluded.length:0)+(ex.hExcluded?ex.hExcluded.length:0);
        const rec98=T("اتسجل: ","Recorded: ")+(sm.runs.length+sm.hRuns.length)+T(" قياسات · مسافات محسوبة "," runs · counted distances ")+ex.gates.distinct
          +T(" من "," of ")+LAB_LLOY.NEED
          +(ex.gates.hasLong?T(" · أطول مسافة L = 1100 mm محسوبة"," · the longest, L = 1100 mm, is counted"):T(" · أطول مسافة L = 1100 mm لم تُحسب بعد"," · the longest, L = 1100 mm, is not counted yet"))
          +T(" · قراءات ارتفاع محسوبة "," · counted height readings ")+ex.gates.hN+T(" من "," of ")+LAB_LLOY.HNEED
          +(ex.gates.verdictOk?T(" · حكم التلامس: مظلمة ✓"," · contact verdict: dark ✓"):T(" · حكم التلامس لم يُسجَّل بعد"," · the contact verdict is not recorded yet"))
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step98,nxt98;
        if(!st.on){
          step98=T("الخطوة: ","Step: ")+id98+T(": طاقة الليزر الأخضر مطفأة فلا هدب على وجه الشاشة.",": the green laser power is off, so there are no fringes on the screen face.");
          nxt98=T("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح الليزر في المشهد.","Switch the laser power on at the bench switches in the side menu, or at the laser switch in the scene.");
        }else if(ex.ok){
          step98=T("الخطوة: ","Step: ")+id98+T(": ست مسافات محسوبة منها الأطول وست قراءات ارتفاع وحكم التلامس مكتملة والاستخراج مفتوح.",": six counted distances including the longest, six height readings and the contact verdict are complete and the extraction is open.");
          nxt98=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس مسافة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another distance to strengthen the slope.");
        }else if(sm.gaugeIn){
          step98=T("الخطوة: ","Step: ")+id98+T(": مقياس الارتفاع مرفوع وقراءاتك المحسوبة "+st.hN+" من "+LAB_LLOY.HNEED+".",": the height gauge is raised and your counted readings are "+st.hN+" of "+LAB_LLOY.HNEED+".");
          nxt98=T("اسحب فك المقياس بيدك حتى يقف على خط المصدر فوق سطح المرآة، واقرأ الفيرنيه المكبر لأقرب 0.01 mm وسجّل، ثم أعد إجلاس الفك بعيدًا عنه ورجّعه إلى الخط وسجّل من جديد، حتى ست قراءات محسوبة: قراءة واحدة عند ارتفاع صغير كهذا تخاطر بنحو 2.5 بالمئة من h وحده، والمتوسط هو ما يحمي النتيجة.","Drag the gauge jaw by hand until it stands on the source line above the mirror surface, read the magnified vernier to the nearest 0.01 mm and record, then re-seat the jaw away from the line and bring it back and record again, to six counted readings: a single reading at so small a height risks about 2.5 percent from h alone, and the mean is what protects the result.");
        }else{
          step98=T("الخطوة: ","Step: ")+id98+T(": الشاشة عند L = "+sm.L+" mm والمسافة التالية المقترحة L = "+st.nextL+" mm.",": the screen stands at L = "+sm.L+" mm and the next distance suggested is L = "+st.nextL+" mm.");
          nxt98=T("اسحب عربة الشاشة إلى محطة L = "+st.nextL+" mm على السكة أو اخترها من القائمة الجانبية، ثم اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشرون هدبة بالضبط، واقرأ المسطرة المكبرة لأقرب 0.05 mm، وسجّل. عرض الهدبة الواحدة هو المسافة بين العلامتين على عشرين. ولاحظ الهدبة عند خط تلامس المرآة أسفل وجه الشاشة وسجّل حكمك عليها من القائمة الجانبية، وارفع مقياس الارتفاع منها لقراءة h ست مرات ومتوسطها.","Drag the screen carriage to the L = "+st.nextL+" mm station on the rail or choose it in the side menu, then drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly twenty fringes between them, read the magnified ruler to the nearest 0.05 mm, and record. The fringe width is the distance between the markers over twenty. Notice the fringe at the mirror contact line at the foot of the screen face and record your verdict on it from the side menu, and raise the height gauge there to read h six times and average them.");
        }
        stx.textContent=step98+"\n"+rec98+"\n"+T("اللي جاي: ","Next: ")+nxt98;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintLloy2Data(session);};
  session._lloyPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_LLOY.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (h الاسمي "+lloyFmt2(sd.nom)+" mm): قياساتها ومواضع شاشتها وفكها وعلاماتها وحكمها محفوظة كما تركتها. بيانات البطاقات الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+" (nominal h "+lloyFmt2(sd.nom)+" mm): its runs and its screen, jaw and marker positions and verdict are preserved exactly as you left them. The data of the other cards are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const setStation=L=>{
    const sm=smp();
    if(sm.L===L)return;
    sm.L=L;
    hint.textContent=T("وقفت الشاشة عند L = "+L+" mm من المصدر: عرض الهدبة يتغير مع المسافة. اسحب العلامتين عبر عشرين هدبة مضيئة بالضبط وسجّل.",
      "The screen stands at L = "+L+" mm from the source: the fringe width changes with the distance. Drag the markers across exactly twenty bright fringes and record.");
    paintAll();
  };
  const toggleGauge=()=>{
    const sm=smp();
    sm.gaugeIn=!sm.gaugeIn;
    hint.textContent=sm.gaugeIn
      ?T("رفعت مقياس الارتفاع: اسحب فكه بيدك حتى يقف على خط المصدر فوق سطح المرآة الأمامي، واقرأ الفيرنيه المكبر لأقرب 0.01 mm وسجّل، ثم أعد إجلاسه وسجّل من جديد حتى ست قراءات محسوبة ومتوسطها هو h.","You raised the height gauge: drag its jaw by hand until it stands on the source line above the front surface of the mirror, read the magnified vernier to the nearest 0.01 mm and record, then re-seat it and record again, to six counted readings whose mean is h.")
      :T("أعدت مقياس الارتفاع: الهدب الأفقية على وجه الشاشة من جديد، مظلمة عند خط التلامس، وقِس عرض عشرين هدبة عند مسافات الشاشة.","You put the height gauge away: the horizontal fringes stand on the screen face again, dark at the contact line, and you measure the width of twenty fringes at the screen distances.");
    paintAll();
  };
  const setVerdict=v=>{
    const sm=smp();
    sm.verdict=v;
    hint.textContent=v==="dark"
      ?T("سجّلت حكم التلامس: الهدبة الصفرية عند خط تلامس المرآة مظلمة، وهو الصحيح: الموجة المنعكسة عن السطح الأمامي تنقلب طورها نصف دورة عند الانعكاس عن وسط أكثف، فعند التلامس حيث فرق المسار صفر تتلاشى الموجتان بدل أن تتقويا.","You recorded the contact verdict: the zero-order fringe at the mirror contact line is dark, and that is correct: the wave reflected from the front surface flips its phase by half a cycle on reflecting from a denser medium, so at contact, where the path difference is zero, the two waves cancel instead of reinforcing.")
      :T("سجّلت حكم التلامس: مضيئة، لكن انظر من جديد إلى أسفل وجه الشاشة عند خط التلامس نفسه: الهدبة هناك مظلمة لا مضيئة، لأن الانعكاس عن السطح الأمامي يقلب طور الموجة نصف دورة. صحّح حكمك من القائمة الجانبية بعد النظر.","You recorded the contact verdict: bright, but look again at the foot of the screen face at the contact line itself: the fringe there is dark, not bright, because reflection from the front surface flips the phase of the wave by half a cycle. Correct your verdict from the side menu after looking.");
    paintAll();
  };
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة الليزر الأخضر: هدب التداخل الأفقية على وجه الشاشة الآن، مظلمة عند خط تلامس المرآة. اسحب العلامتين حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشرون هدبة بالضبط وسجّل عرضها عند هذه المسافة.","The green laser power is on: the horizontal interference fringes stand on the screen face now, dark at the mirror contact line. Drag the markers until each stands on the heart of a bright fringe with exactly twenty fringes between them and record their width at this distance.")
      :T("أُطفئت طاقة الليزر: لا هدب على وجه الشاشة ولا تسجيل حتى تشغّلها.","The laser power is off: there are no fringes on the screen face and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_LLOY.SAMPLES[sm.ix0],ex=lloyExtract(sm.runs,sm.hRuns,sd,sm.verdict);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة الليزر الأخضر","Green laser power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power},
         {label:T("مقياس الارتفاع","Height gauge"),sub:sm.gaugeIn?T("مرفوع: اقرأ h ست مرات","Raised: read h six times"):T("معاد: الهدب على وجه الشاشة","Away: fringes on the screen face"),on:sm.gaugeIn}],
       pick:i=>{if(!session.finished){if(i===0)togglePower();else toggleGauge();}}},
      {title:T("محطة الشاشة","Screen station"),
       options:LAB_LLOY.LS.map(L=>({label:"L = "+L+" mm",
         sub:L===sm.L?T("الشاشة هنا الآن","Screen here now"):(ex.pts.some(p=>p.L===L)?T("محسوبة في جدولك","Counted in your table"):T("لم تُقَس بعد","Not measured yet")),
         on:L===sm.L})),
       pick:i=>{if(!session.finished)setStation(LAB_LLOY.LS[i]);}},
      {title:T("حكمك: الهدبة عند خط التلامس","Your verdict: the fringe at the contact line"),
       options:[
         {label:T("مظلمة","Dark"),sub:sm.verdict==="dark"?T("حكمك المسجل","Your recorded verdict"):T("انظر أسفل وجه الشاشة","Look at the foot of the screen face"),on:sm.verdict==="dark"},
         {label:T("مضيئة","Bright"),sub:sm.verdict==="bright"?T("حكمك المسجل: انظر من جديد","Your recorded verdict: look again"):T("انظر أسفل وجه الشاشة","Look at the foot of the screen face"),on:sm.verdict==="bright"}],
       pick:i=>{if(!session.finished)setVerdict(i===0?"dark":"bright");}},
      {title:T("البطاقة قيد القياس","Card in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · h ≈ "+lloyFmt2(sd.nom)+" mm · λ = "+LAB_LLOY.LAM+" nm",
         T("مسافات محسوبة ","Counted distances ")+ex.gates.distinct+"/"+LAB_LLOY.NEED,
         ex.gates.hasLong?T("الأطول L = 1100 mm محسوبة","The longest, L = 1100 mm, is counted"):T("الأطول L = 1100 mm لم تُحسب بعد","The longest, L = 1100 mm, is not counted yet"),
         T("قراءات ارتفاع محسوبة ","Counted height readings ")+ex.gates.hN+"/"+LAB_LLOY.HNEED,
         ex.gates.verdictOk?T("حكم التلامس: مظلمة ✓","Contact verdict: dark ✓"):T("حكم التلامس لم يكتمل بعد","The contact verdict is not complete yet")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#lloyTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#lloyTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. Drag state is tracked by
     pointerId and cleared on that pointer's pointerup or
     pointercancel; a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const clamp=(v,a,c)=>Math.max(a,Math.min(c,v));
  const markerFromY=y=>{
    const fy1=LLOY2.fCy+LLOY2.fH/2;
    const v=Math.round((fy1-y)/LLOY2.pxMm/LAB_LLOY.MSTEP)*LAB_LLOY.MSTEP;
    return clamp(Math.round(v*100)/100,0,15.5);
  };
  const jawFromY=y=>{
    const v=Math.round((LLOY2.gSurfY-y)/LLOY2.gPx/LAB_LLOY.HSTEP)*LAB_LLOY.HSTEP;
    return clamp(Math.round(v*100)/100,0,0.85);
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if((p.x>=16&&p.x<=246&&p.y>=2&&p.y<=62)||(p.x>=18&&p.x<=132&&p.y>=118&&p.y<=182)){
      togglePower();e.preventDefault();return;
    }
    if(p.y>90&&p.y<272&&p.x>196&&p.x<292){
      drag={role:"collar",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyCollar(p);return;
    }
    if(p.y>100&&p.y<272&&p.x>300){
      drag={role:"screen",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyScreen(p);return;
    }
    if(p.y>272&&p.x<392){
      if(sm.gaugeIn){
        drag={role:"jaw",pid:e.pointerId};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();
        applyJaw(p);return;
      }
      const fy1=LLOY2.fCy+LLOY2.fH/2;
      const mkBY=fy1-sm.mkB*LLOY2.pxMm,mkTY=fy1-sm.mkT*LLOY2.pxMm;
      sm.selMk=Math.abs(p.y-mkBY)<=Math.abs(p.y-mkTY)?"B":"T";
      drag={role:"marker",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyMarker(p);return;
    }
  });
  const applyMarker=p=>{
    const sm=smp(),v=markerFromY(p.y);
    if(sm.selMk==="B")sm.mkB=v;else sm.mkT=v;
    paintSoon();
  };
  const applyJaw=p=>{smp().jaw=jawFromY(p.y);paintSoon();};
  const applyCollar=p=>{
    const sm=smp();
    sm.jaw=clamp(Math.round(((LLOY2.mirY-6-p.y)/40)/LAB_LLOY.HSTEP)*LAB_LLOY.HSTEP,0,0.85);
    sm.jaw=Math.round(sm.jaw*100)/100;
    paintSoon();
  };
  const applyScreen=p=>{
    let best=LAB_LLOY.LS[0],bd=1e9;
    LAB_LLOY.LS.forEach(L=>{const d=Math.abs(p.x-lloy2ScrX(L));if(d<bd){bd=d;best=L;}});
    const sm=smp();
    if(sm.L!==best){sm.L=best;paintSoon();}
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    const p=svgPt(e);
    if(drag.role==="marker")applyMarker(p);
    else if(drag.role==="jaw")applyJaw(p);
    else if(drag.role==="collar")applyCollar(p);
    else if(drag.role==="screen")applyScreen(p);
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    const role=drag.role;
    if(e&&e.type==="pointerup"){
      const p=svgPt(e);
      if(role==="marker")applyMarker(p);
      else if(role==="jaw")applyJaw(p);
      else if(role==="collar")applyCollar(p);
      else if(role==="screen")applyScreen(p);
    }
    drag=null;
    paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#lloyScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    const base=sm.gaugeIn?LAB_LLOY.HSTEP:LAB_LLOY.MSTEP;
    const step=e.shiftKey?base*5:base;
    let dlt=0;
    if(e.key==="ArrowUp"||e.key==="ArrowRight")dlt=step;
    else if(e.key==="ArrowDown"||e.key==="ArrowLeft")dlt=-step;
    else if(e.key==="Tab"&&!sm.gaugeIn){e.preventDefault();sm.selMk=sm.selMk==="B"?"T":"B";paintAll();return;}
    else return;
    e.preventDefault();
    if(sm.gaugeIn)sm.jaw=clamp(Math.round((sm.jaw+dlt)*100)/100,0,0.85);
    else if(sm.selMk==="B")sm.mkB=clamp(Math.round((sm.mkB+dlt)*100)/100,0,15.5);
    else sm.mkT=clamp(Math.round((sm.mkT+dlt)*100)/100,0,15.5);
    paintAll();
  });
  q("#lloyRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_LLOY.SAMPLES[sm.ix0],st=lloyState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: الليزر الأخضر مطفأ فلا هدب على وجه الشاشة أصلًا ولا شيء يُقاس. شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح الليزر في المشهد، ثم ضع العلامتين عبر عشرين هدبة مضيئة وسجّل.",
        "Recording is refused now: the green laser is off, so there are no fringes on the screen face at all, and nothing to measure. Switch the laser power on at the bench switches in the side menu or at the laser switch in the scene, then stand the markers across twenty bright fringes and record.");
      return;
    }
    if(sm.gaugeIn){
      if(sm.hRuns.length>=LAB_LLOY.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقراءات الارتفاع لهذه البطاقة: أكمل من الرسم والاستخراج، أو احذف قراءة من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of height readings for this card: continue from the graph and extraction, or delete a reading from its table, or clear its rows and start afresh.");return;}
      /* Displayed equals stored equals scored: the recorded
         height is the standing jaw reading itself on its
         0.01 mm vernier grid. */
      const jaw=Math.round(sm.jaw*100)/100;
      const appH=lloyHApp(sd,sm.hRuns.length);
      const rowN=sm.hRuns.length+1;
      let cause=null;
      if(jaw<=0.02)cause="touch";
      else if(Math.abs(jaw-appH)>LAB_LLOY.HTOL)cause="offsource";
      typeRec([{title:"Height gauge reading h",unit:"mm",min:0,max:0.85,_true:jaw,
        hint:T("اقرأ فك مقياس الارتفاع على تدريجه المكبر واكتب الارتفاع بنفسك؛ يتسجل كما كتبته.","Read the height gauge jaw on its magnified scale and type the height yourself; recorded as typed.")}],
      function(vals){
      sm.hRuns.push({jaw:vals[0],counted:!cause,cause:cause});
      const hN=sm.hRuns.filter(r=>r.counted).length;
      if(cause)hint.textContent=lloyHCauseHint(cause,rowN,sm);
      else hint.textContent=T("سجّلت قراءة الارتفاع "+rowN+" لهذه البطاقة: h = "+lloyFmt2(jaw)+" mm من فكك الواقف على خط المصدر، وهي محسوبة، وقراءاتك المحسوبة الآن "+hN+" من "+LAB_LLOY.HNEED+". "+(hN>=LAB_LLOY.HNEED?"ست قراءات اكتملت ومتوسطها هو h في التعويض: أعد مقياس الارتفاع من القائمة الجانبية وأكمل مسافات الهدب إن نقصت.":"أعد إجلاس الفك بعيدًا عن الخط ثم رجّعه إليه وسجّل القراءة التالية، فالمتوسط لا القراءة الواحدة هو ما يحمي النتيجة."),
        "You recorded height reading "+rowN+" for this card: h = "+lloyFmt2(jaw)+" mm from your jaw standing on the source line, and it counts; your counted readings are now "+hN+" of "+LAB_LLOY.HNEED+". "+(hN>=LAB_LLOY.HNEED?"Six readings are complete and their mean is the h of the substitution: put the height gauge away from the side menu and complete the fringe distances if any are missing.":"Re-seat the jaw away from the line, bring it back to it and record the next reading, for the mean, not the single reading, is what protects the result."));
      paintAll();});
      return;
    }
    if(sm.runs.length>=LAB_LLOY.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه البطاقة: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of rows for this card: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       width is the distance between the two standing markers
       themselves on their 0.05 mm ruler grid, and the table,
       the graph and the extraction all derive from these
       stored values. */
    const bot=Math.round(sm.mkB*100)/100,top=Math.round(sm.mkT*100)/100;
    const W=Math.round((top-bot)*100)/100;
    const cls=lloyClassify(sd,sm.L,bot,top);
    const rowN=sm.runs.length+1;
    let cause=null;
    if(top<=bot+0.10)cause="swap";
    else if(cls.miscount)cause="count";
    else if(cls.err>LAB_LLOY.TOL)cause="offringe";
    else if(sm.runs.some(r=>r.counted&&r.L===sm.L))cause="repeat";
    typeRec([{title:"Width of twenty fringes W",unit:"mm",min:0.1,max:20,_true:W,
      hint:T("اقرأ العلامتين على مسطرة الشاشة واكتب عرض عشرين هدبة بنفسك؛ يتسجل كما كتبته.","Read the two markers on the screen ruler and type the width of twenty fringes yourself; recorded as typed.")}],
    function(vals){
    sm.runs.push({L:sm.L,bot:bot,top:top,
      W:cause==="swap"?null:vals[0],beta:cause==="swap"?null:Math.round(vals[0]/20*1000)/1000,
      counted:!cause,cause:cause});
    if(cause)hint.textContent=lloyCauseHint(cause,rowN,sm);
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذه البطاقة: عرض عشرين هدبة عند L = "+sm.L+" mm من علامتيك "+lloyFmt2(top)+" ناقص "+lloyFmt2(bot)+" يساوي "+lloyFmt2(W)+" mm، فعرض الهدبة الواحدة β يساوي "+lloyFmt3(W/20)+" mm، وهو محسوب في الاستخراج. المسافة التالية المقترحة L = "+lloyNextL(sm)+" mm: اسحب عربة الشاشة إلى محطتها، وارفع مقياس الارتفاع من القائمة الجانبية لقراءة h ست مرات إن لم تفعل.",
      "You recorded row "+rowN+" for this card: the width of twenty fringes at L = "+sm.L+" mm from your two markers, "+lloyFmt2(top)+" minus "+lloyFmt2(bot)+", equals "+lloyFmt2(W)+" mm, so the fringe width beta equals "+lloyFmt3(W/20)+" mm, and it counts in the extraction. The next distance suggested is L = "+lloyNextL(sm)+" mm: drag the screen carriage to its station, and raise the height gauge from the side menu to read h six times if you have not.");
    paintAll();});
  };
  paintAll();
}
/* The named refusal text for every fringe gate of this bench. */
function lloyCauseHint(cause,rowN,sm){
  const next=lloyNextL(sm);
  if(cause==="swap")return T("سجّلت القياس "+rowN+" لهذه البطاقة، لكنه مستبعد من الاستخراج: العلامتان متقاطعتان، فالعلوية ليست فوق السفلية. المطلوب: العلامة السفلية على قلب هدبة مضيئة قرب خط التلامس، والعلوية فوقها على هدبة مضيئة وبينهما عشرون هدبة بالضبط، فالعرض هو العلوية ناقص السفلية. أعد وضع العلامتين عند L = "+sm.L+" mm وسجّل من جديد.",
    "You recorded row "+rowN+" for this card, but it is excluded from the extraction: the markers are crossed, for the upper one does not stand above the lower. What is required: the lower marker on the heart of a bright fringe near the contact line, and the upper marker above it on a bright fringe with exactly twenty fringes between them, so the width is the upper minus the lower. Stand the markers again at L = "+sm.L+" mm and record afresh.");
  if(cause==="count")return T("سجّلت القياس "+rowN+" لهذه البطاقة، لكنه مستبعد من الاستخراج: العلامتان على هدبتين مضيئتين لكن بينهما تسع عشرة هدبة أو إحدى وعشرون لا عشرون، فالقسمة على عشرين تعطي عرض هدبة خاطئًا. المطلوب: عدّ الهدب المضيئة من العلامة السفلية إلى العلوية عدًّا صريحًا حتى تكون عشرين بالضبط، وحرّك إحدى العلامتين هدبة واحدة إن لزم، ثم سجّل.",
    "You recorded row "+rowN+" for this card, but it is excluded from the extraction: the markers stand on bright fringes but with nineteen or twenty-one fringes between them, not twenty, so dividing by twenty gives a wrong fringe width. What is required: count the bright fringes from the lower marker to the upper one explicitly until they are exactly twenty, moving one marker by one fringe if needed, then record.");
  if(cause==="repeat")return T("سجّلت القياس "+rowN+" لهذه البطاقة، لكنه مستبعد من الاستخراج: هذه المسافة L = "+sm.L+" mm محسوبة في جدولك من قبل، وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: اسحب عربة الشاشة إلى مسافة أخرى، والمسافة التالية المقترحة L = "+next+" mm، وقِس عرض عشرين هدبة عندها.",
    "You recorded row "+rowN+" for this card, but it is excluded from the extraction: this distance, L = "+sm.L+" mm, is already counted in your table, and repeating it adds no new point to the line. What is required: drag the screen carriage to another distance, the next suggested being L = "+next+" mm, and measure the width of twenty fringes there.");
  return T("سجّلت القياس "+rowN+" لهذه البطاقة، لكنه مستبعد من الاستخراج: إحدى العلامتين لا تقف على قلب هدبة مضيئة، فالمسافة بين العلامتين ليست عرض عشرين هدبة. المطلوب: اسحب كل علامة بيدك ببطء حتى تستقر على ألمع نقطة في هدبة مضيئة أفقية، لا في الفراغ المظلم بين هدبتين، وتأكد من ثباتها عليها قبل التسجيل عند L = "+sm.L+" mm.",
    "You recorded row "+rowN+" for this card, but it is excluded from the extraction: one marker does not stand on the heart of a bright fringe, so the distance between the markers is not the width of twenty fringes. What is required: drag each marker by hand slowly until it rests on the brightest point of a horizontal bright fringe, not in the dark gap between two fringes, and check it stands there before recording at L = "+sm.L+" mm.");
}
/* The named refusal text for every height gate of this bench. */
function lloyHCauseHint(cause,rowN,sm){
  if(cause==="touch")return T("سجّلت قراءة الارتفاع "+rowN+" لهذه البطاقة، لكنها مستبعدة من الاستخراج: فك المقياس واقف على سطح المرآة نفسه فالقراءة صفر تقريبًا، كأن المصدر يلامس المرآة وارتفاعه h يساوي صفرًا، وعندها لا مصدران ولا هدب. المطلوب: ارفع الفك بيدك حتى يقف على خط المصدر فوق السطح، واقرأ الفيرنيه المكبر لأقرب 0.01 mm وسجّل.",
    "You recorded height reading "+rowN+" for this card, but it is excluded from the extraction: the gauge jaw stands on the mirror surface itself, so the reading is about zero, as if the source touched the mirror and its height h were zero, when there would be no two sources and no fringes. What is required: raise the jaw by hand until it stands on the source line above the surface, read the magnified vernier to the nearest 0.01 mm and record.");
  return T("سجّلت قراءة الارتفاع "+rowN+" لهذه البطاقة، لكنها مستبعدة من الاستخراج: فك المقياس لا يقف على خط المصدر، فالقراءة ليست ارتفاع المصدر فوق المرآة. المطلوب: اسحب الفك بيدك ببطء حتى يستقر على خط المصدر المضيء نفسه، لا فوقه ولا تحته، وتأكد من ثباته عليه قبل التسجيل، وكرر حتى ست قراءات محسوبة ومتوسطها.",
    "You recorded height reading "+rowN+" for this card, but it is excluded from the extraction: the gauge jaw does not stand on the source line, so the reading is not the height of the source above the mirror. What is required: drag the jaw by hand slowly until it rests on the bright source line itself, neither above it nor below it, check it stands there before recording, and repeat to six counted readings and their mean.");
}

/* ---------- Exp 98 readings table, graph and extraction ---------- */
function paintLloy2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#lloyTblPanel"),pD=stage.querySelector("#lloyData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=lloy2Smp(b),sd=LAB_LLOY.SAMPLES[smp.ix0];
  const ex=lloyExtract(smp.runs,smp.hRuns,sd,smp.verdict);
  const causeTxt=c=>c==="offringe"?T("مستبعد: علامة لم تقف على قلب هدبة مضيئة","Excluded: a marker did not stand on the heart of a bright fringe")
    :c==="count"?T("مستبعد: بين العلامتين تسع عشرة هدبة أو إحدى وعشرون لا عشرون","Excluded: nineteen or twenty-one fringes between the markers, not twenty")
    :c==="swap"?T("مستبعد: العلامتان متقاطعتان","Excluded: the markers were crossed")
    :c==="repeat"?T("مستبعد: مسافة محسوبة من قبل","Excluded: a distance already counted")
    :c==="touch"?T("مستبعد: الفك على سطح المرآة كأن المصدر يلامسها","Excluded: the jaw on the mirror surface, as if the source touched it")
    :c==="offsource"?T("مستبعد: الفك لم يقف على خط المصدر","Excluded: the jaw did not stand on the source line")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذه البطاقة: مسافات محسوبة ","Extraction gates of this card: counted distances ")+AR(g.distinct)
    +T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")
    +(g.hasLong?T("، وأطول مسافة L = 1100 mm محسوبة ✓"," , and the longest, L = 1100 mm, is counted ✓"):T("، وأطول مسافة L = 1100 mm لم تُحسب بعد"," , and the longest, L = 1100 mm, is not counted yet"))
    +T("، وقراءات ارتفاع محسوبة "," , and counted height readings ")+AR(g.hN)+T(" من "," of ")+AR(g.hNeed)
    +(g.verdictOk?T("، وحكم التلامس مظلمة ✓"," , and the contact verdict dark ✓"):T("، وحكم التلامس لم يكتمل بعد"," , and the contact verdict not complete yet"))
    +(g.offringe?T("، ويوجد قياس مستبعد لأن علامة لم تقف على هدبة مضيئة"," , and there is a row excluded because a marker did not stand on a bright fringe"):"")
    +(g.count?T("، ويوجد قياس مستبعد لعدّ تسع عشرة هدبة أو إحدى وعشرين"," , and there is a row excluded for counting nineteen or twenty-one fringes"):"")
    +(g.touch?T("، وتوجد قراءة ارتفاع مستبعدة لوقوف الفك على سطح المرآة"," , and there is a height reading excluded for the jaw on the mirror surface"):"")
    +(g.offsource?T("، وتوجد قراءة ارتفاع مستبعدة لأن الفك لم يقف على خط المصدر"," , and there is a height reading excluded because the jaw did not stand on the source line"):"")
    +(g.swap?T("، ويوجد قياس مستبعد لتقاطع علامتيه"," , and there is a row excluded for crossed markers"):"")
    +(g.repeat?T("، ويوجد قياس مستبعد لتكرار مسافته"," , and there is a row excluded for a repeated distance"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، الارتفاع الاسمي "," , nominal height ")}<b dir="ltr">h ≈ ${lloyFmt2(sd.nom)} mm</b>${T(" والطول الموجي المعلن على لوحة الليزر "," and stated wavelength on the laser plate ")}<b dir="ltr">λ = ${LAB_LLOY.LAM} nm</b>${T(". ثوابت المنصة المعلنة: مواضع العلامتين تُقرأ بعينك على المسطرة المكبرة لأقرب "," . The stated bench constants: the marker positions are read by eye on the magnified ruler to the nearest ")}<b dir="ltr">0.05 mm</b>${T(" وفك مقياس الارتفاع على الفيرنيه المكبر لأقرب "," and the height gauge jaw on the magnified vernier to the nearest ")}<b dir="ltr">0.01 mm</b>${T("، وعرض الهدبة الواحدة β هو عرض عشرين هدبة على عشرين، والرسم β ضد المسافة L وخطه يمر بالأصل وميله λ على ضعف ارتفاع المصدر 2h، وh هو متوسط ست قراءات ارتفاع محسوبة على الأقل، فقراءة واحدة عند ارتفاع صغير تخاطر بنحو 2.5 بالمئة من h وحده. الارتفاع الحقيقي مخفي حتى الاستخراج. القياس المحسوب هو مسافة وضعت علامتيك فيها على هدبتين مضيئتين بينهما عشرون هدبة بالضبط، والمطلوب 6 مسافات محسوبة منها الأطول L = 1100 mm وست قراءات ارتفاع وحكم التلامس مظلمة. كل قيمة في الجدول مواضع علامات وفك سجّلتها بنفسك."," , the fringe width beta is the width of twenty fringes over twenty, and the graph is beta against the distance L, its line through the origin and its slope lambda over twice the source height, 2h, and h is the mean of at least six counted height readings, for a single reading at so small a height risks about 2.5 percent from h alone. The true height is hidden until the extraction. A row counts when it is a distance at which you stood your markers on two bright fringes with exactly twenty fringes between them, and 6 counted distances including the longest, L = 1100 mm, six height readings and the dark contact verdict are required. Every value in the table is marker and jaw positions you recorded yourself.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("المسافة L (mm)","Distance L (mm)")}</th><th>${T("العلامة السفلية (mm)","Lower marker (mm)")}</th><th>${T("العلامة العلوية (mm)","Upper marker (mm)")}</th><th>${T("عرض عشرين هدبة (mm)","Width of twenty fringes (mm)")}</th><th>${T("عرض الهدبة β (mm)","Fringe width β (mm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.L}</td><td dir="ltr">${r.bot!=null?lloyFmt2(r.bot):"·"}</td><td dir="ltr">${r.top!=null?lloyFmt2(r.top):"·"}</td><td dir="ltr">${r.W!=null?lloyFmt2(r.W):"·"}</td><td dir="ltr">${r.beta!=null?lloyFmt3(r.beta):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dellloy2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات هدب بعد لهذه البطاقة: شغّل طاقة الليزر، واسحب عربة الشاشة إلى محطة L = 600 mm، واسحب العلامتين بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشرون هدبة بالضبط وسجّل، ثم كرر عند المسافات الأكبر حتى ست مسافات محسوبة منها الأطول L = 1100 mm.","No fringe rows yet for this card: switch the laser power on, drag the screen carriage to the L = 600 mm station, drag the markers by hand until each stands on the heart of a bright fringe with exactly twenty fringes between them and record, then repeat at the longer distances to six counted distances including the longest, L = 1100 mm.")}</p>`;
  }
  if(smp.hRuns.length){
    th+=`<table class="tt"><thead><tr><th>${T("قراءة الارتفاع","Height reading")}</th><th>${T("ارتفاع المصدر h (mm)","Source height h (mm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.hRuns.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.jaw!=null?lloyFmt2(r.jaw):"·"}</td><td>${r.counted?T("محسوبة","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dellloy2h="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
    if(ex.hMean!=null)th+=`<p class="small" style="margin:8px 0 0">${T("متوسط قراءات الارتفاع المحسوبة الآن: ","The mean of the counted height readings now: ")}<b dir="ltr">h = ${lloyFmt3(ex.hMean)} mm</b>${T(" من "," from ")}${AR(g.hN)}${T(" قراءات، والمطلوب ست على الأقل قبل أن يفتح الاستخراج."," readings, and at least six are required before the extraction opens.")}</p>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قراءات ارتفاع بعد لهذه البطاقة: ارفع مقياس الارتفاع من القائمة الجانبية واسحب فكه بيدك حتى يقف على خط المصدر فوق سطح المرآة وسجّل، ثم أعد إجلاسه وسجّل من جديد حتى ست قراءات محسوبة ومتوسطها هو h.","No height readings yet for this card: raise the height gauge from the side menu, drag its jaw by hand until it stands on the source line above the mirror surface and record, then re-seat it and record again, to six counted readings whose mean is h.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if((smp.runs.length||smp.hRuns.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="lloyClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذه البطاقة والبدء من جديد","Clear all rows of this card and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dellloy2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.dellloy2,1);if(session._lloyPaint)session._lloyPaint();});
  pT.querySelectorAll("button[data-dellloy2h]").forEach(bt=>bt.onclick=()=>{smp.hRuns.splice(+bt.dataset.dellloy2h,1);if(session._lloyPaint)session._lloyPaint();});
  const clrS=pT.querySelector("#lloyClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.hRuns=[];smp.L=600;smp.mkB=1.00;smp.mkT=8.00;smp.jaw=0.30;smp.gaugeIn=false;smp.verdict=null;if(session._lloyPaint)session._lloyPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : عرض الهدبة β ضد المسافة L، والطول الموجي من ميل الخط ومتوسط ارتفاع المصدر"," : the fringe width beta against the distance L, and the wavelength from the slope of the line and the mean source height")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.L,y:p.beta})),{prefix:"lloyG",aria:T("رسم عرض الهدبة ضد المسافة من قياساتك","Graph of the fringe width against the distance from your rows"),xTitle:T("المسافة من المصدر إلى الشاشة L (mm)","Source-to-screen distance L (mm)"),yTitle:"β (mm)",xMin:0,yMin:0,xMax:1150,yMax:0.9,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة مسافة محسوبة من قياساتك أنت: إحداثيها الأفقي مسافة الشاشة من المصدر، وإحداثيها الرأسي عرض الهدبة الذي قسته بعلامتيك على عشرين هدبة وقسمته على عشرين. الخط يمر بالأصل لأن عرض الهدبة يتناسب طرديًا مع المسافة: عند L تساوي صفرًا تنكمش الهدب إلى خط، فميل الخط وحده هو λ على 2h، لأن β تساوي λL على 2h والمصدران الحقيقي والافتراضي على بعد 2h.","Every point is a counted distance from your own measurements: its horizontal coordinate is the screen distance from the source, and its vertical coordinate is the fringe width you measured with your two markers across twenty fringes and divided by twenty. The line passes through the origin because the fringe width is directly proportional to the distance: at L equal to zero the fringes shrink to a line, so the slope of the line alone is lambda over 2h, because beta equals lambda L over 2h and the real and virtual sources stand 2h apart.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 6 مسافات محسوبة منها الأطول L = 1100 mm وست قراءات ارتفاع محسوبة وحكم التلامس مظلمة بهذه البطاقة: مسافاتك المحسوبة الآن ","The extraction opens after 6 counted distances including the longest, L = 1100 mm, six counted height readings and the dark contact verdict with this card: your counted distances now are ")}${AR(g.distinct)}${g.hasLong?T(" والأطول محسوبة"," and the longest is counted"):T(" والأطول لم تُحسب بعد"," and the longest is not counted yet")}${T("، وقراءات الارتفاع المحسوبة "," , counted height readings ")}${AR(g.hN)}${T(" من "," of ")}${AR(g.hNeed)}${g.verdictOk?T("، وحكم التلامس مظلمة ✓"," , and the contact verdict dark ✓"):T("، وحكم التلامس لم يكتمل بعد"," , and the contact verdict not complete yet")}${T(". أكمل القياس بالعلامتين عبر عشرين هدبة عند كل مسافة حتى L = 1100 mm، وارفع مقياس الارتفاع واقرأ h ست مرات ومتوسطها، وانظر الهدبة عند خط التلامس وسجّل حكمك من القائمة الجانبية.",". Complete the measurement with the markers across twenty fringes at each distance up to L = 1100 mm, raise the height gauge and read h six times and average them, and look at the fringe at the contact line and record your verdict from the side menu.")}</p>`;
    if(g.offringe||g.count){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: علامة لم تقف على قلب هدبة مضيئة أو عدّ غير العشرين. مسافة بين علامتين ليستا على هدبتين مضيئتين بينهما عشرون هدبة ليست عرض عشرين هدبة، وإدخالها في الرسم يضع نقطة عند مسافة بعرض هدبة لا يخصها فيُزيح الميل كله. المطلوب بالضبط: اسحب كل علامة بيدك ببطء حتى تستقر على ألمع قلب في هدبة مضيئة، وعدّ الهدب بين العلامتين حتى تكون عشرين بالضبط، قبل التسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: a marker did not stand on the heart of a bright fringe, or the count was not twenty. A distance between markers that are not on two bright fringes with twenty fringes between them is not the width of twenty fringes, and entering it in the graph puts a point at a distance with a fringe width that does not belong to it and shifts the whole slope. Exactly what is required: drag each marker by hand slowly until it rests on the brightest heart of a bright fringe, and count the fringes between the markers until they are exactly twenty, before recording.")}</p>`;
    }
    if(g.touch||g.offsource){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: توجد في جدولك قراءة ارتفاع مستبعدة، وسبب الاستبعاد محدد ومعلن: الفك وقف على سطح المرآة كأن المصدر يلامسها، أو لم يقف على خط المصدر. قراءة كهذه ليست ارتفاع المصدر، ودخولها في المتوسط يُزيح h كله ومنه الطول الموجي. المطلوب بالضبط: اسحب الفك بيدك حتى يستقر على خط المصدر المضيء نفسه فوق السطح، وكرر حتى ست قراءات محسوبة ومتوسطها، فقراءة واحدة عند ارتفاع صغير تخاطر بنحو 2.5 بالمئة من h وحده.","The honesty gate: your table holds an excluded height reading, and the cause of the exclusion is specific and stated: the jaw stood on the mirror surface as if the source touched it, or did not stand on the source line. Such a reading is not the height of the source, and entering it in the mean shifts the whole of h and with it the wavelength. Exactly what is required: drag the jaw by hand until it rests on the bright source line itself above the surface, and repeat to six counted readings and their mean, for a single reading at so small a height risks about 2.5 percent from h alone.")}</p>`;
    }
    if(g.swap||g.repeat){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: إما علامتان متقاطعتان فلا تصنعان عرضًا، أو مسافة محسوبة من قبل فلا تضيف جديدًا. المطلوب بالضبط: العلامة السفلية تحت العلوية وكلتاهما على قلب هدبة مضيئة، وعند مسافة لم تُحسب بعد.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: either markers crossed, making no width, or a distance already counted, adding nothing new. Exactly what is required: the lower marker below the upper one, both on the heart of a bright fringe, at a distance not counted yet.")}</p>`;
    }
    const sumLine98a=b.samples.map((s2,i2)=>{
      const e2x=lloyExtract(s2.runs,s2.hRuns,LAB_LLOY.SAMPLES[s2.ix0],s2.verdict);
      return T("البطاقة ","Card ")+(i2+1)+": "+(e2x.ok?T("مكتملة","complete"):T("مسافات محسوبة ","counted distances ")+e2x.gates.distinct+"/"+LAB_LLOY.NEED);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine98a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": عند L = "," : at L = ")}${p.L} mm${T(" عرض الهدبة من علامتيك "," , the fringe width from your two markers ")}${lloyFmt3(p.beta)} mm</span><b dir="ltr">L·β = ${lloyFmt1(p.L*p.beta)}, L² = ${p.L*p.L}</b></div>`;
  });
  const hList=ex.hCounted.map(r=>lloyFmt2(r.jaw)).join(" + ");
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها: عدد النقاط ومجموع المسافات ومجموع عروض الهدبة ومجموع مربعات المسافات ومجموع حواصل الضرب","The sums across all your points: the number of points, the sum of the distances, the sum of the fringe widths, the sum of the squares of the distances, and the sum of the products")}</span><b dir="ltr">n = ${ex.n}, ΣL = ${ex.sumL} mm, Σβ = ${lloyFmt3(ex.sumY)} mm, ΣL² = ${ex.sumLL} mm², Σ(L·β) = ${lloyFmt1(ex.sumLy)} mm²</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة مار بالأصل لنقاطك، وهو λ على 2h لأن عرض الهدبة يساوي λL على 2h","The slope of the best fit line through the origin through your points, which is lambda over 2h, because the fringe width equals lambda L over 2h")}</span><b dir="ltr">slope = Σ(L·β) / ΣL² = ${lloyFmt1(ex.sumLy)} / ${ex.sumLL} = ${ex.slope.toFixed(6)} mm/mm</b></div>
   <div class="lab-xrow"><span>${T("ارتفاع المصدر من قراءاتك الست: متوسطها، لا قراءة واحدة، لأن قراءة واحدة عند ارتفاع صغير تخاطر بنحو 2.5 بالمئة من h وحده","The source height from your six readings: their mean, not a single reading, because a single reading at so small a height risks about 2.5 percent from h alone")}</span><b dir="ltr">h = (${hList}) / ${ex.hCounted.length} = ${lloyFmt3(ex.hMean)} mm · 2h = ${lloyFmt3(2*ex.hMean)} mm</b></div>
   <div class="lab-xrow"><span>${T("التعويض: الطول الموجي هو الميل في ضعف ارتفاع المصدر، ويخرج بالمليمتر ثم يحوَّل إلى نانومتر","Substituting: the wavelength is the slope times twice the source height, coming out in millimetres and then converted to nanometres")}</span><b dir="ltr">λ = slope × 2h = ${ex.slope.toFixed(6)} × ${lloyFmt3(2*ex.hMean)} mm = ${(ex.slope*2*ex.hMean).toFixed(6)} mm = ${lloyFmt1(ex.lamNm)} nm</b></div>
   <div class="lab-xrow"><span>${T("القيمة المعلنة على لوحة الليزر ونسبة خطأ مستخرجك عنها، وارتفاع المصدر الحقيقي لهذه البطاقة، وحكم التلامس","The stated value on the laser plate and the percentage error of your extraction against it, the true source height of this card, and the contact verdict")}</span><b dir="ltr">λ stated = ${LAB_LLOY.LAM} nm (error ${ex.err.toFixed(2)}%) · h true = ${lloyFmt3(sd.h)} mm · ${T("التلامس مظلمة ✓","contact dark ✓")}</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="lloyFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine98=b.samples.map((s2,i2)=>{
    const sd2=LAB_LLOY.SAMPLES[s2.ix0],e2x=lloyExtract(s2.runs,s2.hRuns,sd2,s2.verdict);
    return T("البطاقة ","Card ")+(i2+1)+": "+(e2x.ok?T("مكتملة، مستخرجها λ = ","complete, its extraction lambda = ")+lloyFmt1(e2x.lamNm)+" nm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("مسافات محسوبة ","counted distances ")+e2x.gates.distinct+"/"+LAB_LLOY.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine98}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#lloyFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows98=smp.runs.filter(r=>r.counted).map(r=>[r.L,r.beta]);window.LAB_REPORT={n:98,rows:rows98,cols:{L:["المسافة L (mm)","Distance L (mm)"],beta:["عرض الهدبة β (mm)","Fringe width β (mm)"]},meta:{runs:rows98.length,slope:+ex.slope.toFixed(6),hN:ex.hCounted.length,hMean:+ex.hMean.toFixed(3),hTrue:sd.h,verdict:smp.verdict,lamExt:+ex.lamNm.toFixed(1)},graph:{pts:ex.pts.map(p=>[p.L,p.beta])},result:{sym:"λ",value:+ex.lamNm.toFixed(1),unit:"nm",accepted:LAB_LLOY.LAM,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الطول الموجي لليزر الأخضر بمرآة لويد: ركّبت "+sd.nameAr+" والارتفاع الاسمي "+lloyFmt2(sd.nom)+" mm والطول الموجي المعلن على لوحة الليزر "+LAB_LLOY.LAM+" nm، وشغّلت الليزر فظهرت الهدب الأفقية على وجه الشاشة مظلمة عند خط تلامس المرآة، وسحبت عربة الشاشة على السكة وسحبت علامتي القياس بيدك عبر عشرين هدبة مضيئة عند كل مسافة، فبنيت جدول عرض الهدبة β ضد المسافة L من قياساتك أنت. ثم رفعت مقياس الارتفاع وسحبت فكه إلى خط المصدر وقرأت الارتفاع ست مرات ومتوسطها h = "+lloyFmt3(ex.hMean)+" mm، وسجّلت حكم التلامس مظلمة. رسمت β ضد L فجاءت نقاطك على خط مستقيم مار بالأصل ميله "+ex.slope.toFixed(6)+" mm لكل mm، وعوّضت بالميل في ضعف الارتفاع فخرج طولك الموجي المستخرج "+lloyFmt1(ex.lamNm)+" nm ضد المعلن "+LAB_LLOY.LAM+" nm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: مرآة لويد تصنع من مصدر واحد مصدرين متماسكين، حقيقيًا فوق المرآة وافتراضيًا تحتها على بعد 2h، بتقسيم جبهة الموجة، وعرض الهدبة β يساوي λL على 2h، والهدبة الصفرية مظلمة لأن الانعكاس يقلب الطور نصف دورة، وميل الخط مع متوسط ست قراءات للارتفاع يكشف طولًا موجيًا بجزء من المليون من المليمتر من عروض هدب بالمليمترات.",
      "You measured the wavelength of the green laser with Lloyd's mirror: you fitted "+sd.nameEn+" of nominal height "+lloyFmt2(sd.nom)+" mm with the stated wavelength "+LAB_LLOY.LAM+" nm on the laser plate, switched the laser on and the horizontal fringes stood on the screen face, dark at the mirror contact line, dragged the screen carriage along the rail and dragged the two measuring markers by hand across twenty bright fringes at each distance, building your table of the fringe width beta against the distance L from your own measurements. Then you raised the height gauge, dragged its jaw to the source line and read the height six times, their mean h = "+lloyFmt3(ex.hMean)+" mm, and recorded the contact verdict dark. You plotted beta against L and your points fell on a straight line through the origin whose slope is "+ex.slope.toFixed(6)+" mm per mm, and substituting the slope times twice the height gave your extracted wavelength of "+lloyFmt1(ex.lamNm)+" nm against the stated "+LAB_LLOY.LAM+" nm, with an error of "+ex.err.toFixed(2)+" percent. The lesson: Lloyd's mirror makes two coherent sources from one source, a real one above the mirror and a virtual one below it, 2h apart, by division of wavefront, and the fringe width beta equals lambda L over 2h, the zero-order fringe is dark because reflection flips the phase by half a cycle, and the slope of the line with the mean of six height readings reveals a wavelength of a millionth of a millimetre from fringe widths of millimetres.");
    completeExp(session.exp,score,explain);
    if(session._lloyPaint)session._lloyPaint();
  };
}

/* ---------- Exp 98 registration glue ---------- */
LAB_BENCH_BUILDERS[98]=buildLloyBench;
window.ORB_LAB_98={meta:{id:98,engine:"1.0"},
  mount:function(session){return buildLloyBench(session);},
  paintData:function(session){return paintLloy2Data(session);},
  extract:lloyExtract,scene:lloy2SceneInner,smp:lloy2Smp,
  state:lloy2StateOf,LLOY:LAB_LLOY};
