/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 97 (Fresnel
   biprism: the wavelength of sodium light by division of
   wavefront, from the fringe width measured by hand at
   several screen distances and the virtual source
   separation measured by the displacement lens method).
   Sixth bench of the optics expansion 92-100, born to the
   current standard: the bench code lives here in
   labs/exp97.v1.js and is loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 97; it is cached by the browser after that
   first load.

   Registration: loading this file registers the bench with
   the platform exactly as the other optics modules do
   (LAB_BENCH_BUILDERS[97] = buildBiprBench) and publishes
   window.ORB_LAB_97 = { meta: { id: 97, engine: "1.0" },
   mount, paintData, extract, scene, smp, state, BIPR }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the other
   optics splits: the LAB_DEFS[97] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_BIPR exists by the time it runs), the theory, quiz
   and numeric content for experiment 97, and the fs97
   workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance
   blocks, which read this module's functions at run time
   behind their existing typeof guards. The realistic
   apparatus is drawn with the shared ORB_OPTICS_KIT from
   the shell: a sodium discharge lamp and its supply, the
   slit, the Fresnel biprism in its mount, the convex lens
   on its carriage dragged by hand between its two sharp
   positions, and the screen carriage the student drags by
   hand along the engraved rail between the distance
   stations. Below the table the screen face carries the
   interference fringes and the two measuring markers the
   student sets by hand across ten bright fringes, with
   the magnified ruler strip read by eye; with the lens
   inserted the same face shows the two slit images whose
   separation is measured at each sharp lens position.
   The stated sodium wavelength (589 nm) on the lamp plate
   and the stated focal length of the displacement lens
   are engraved givens for comparison; the hidden unknown
   of each sample is the virtual source separation d of
   its biprism, and the extracted value is the wavelength.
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

/* ---------- Exp 97 constants and the biprism physics ---------- */
const LAB_BIPR={
  LAM:589,           /* true sodium wavelength, nm, stated on the lamp plate */
  LS:[600,700,800,900,1000,1100], /* slit-to-screen stations, mm */
  LENS_F:240,        /* stated focal length of the displacement lens, mm */
  LENS_L:1000,       /* slit-to-screen distance for the lens stage, mm */
  LENS_X:[400,600],  /* the two sharp lens positions from the slit, mm */
  /* Three biprism samples. d is the hidden true separation
     of the two virtual sources in mm, near 0.40, 0.50 and
     0.60 mm. The fringe width on a screen at distance L
     from the slit is beta = lambda L / d, so the graph of
     beta against L is a straight line through the origin
     whose slope is lambda / d. The displacement lens
     (f = 240 mm stated, slit to screen 1000 mm) images the
     virtual sources sharply at lens positions 400 and
     600 mm from the slit, with magnifications 1.5 and
     2/3, giving image separations d1 = 1.5 d and
     d2 = (2/3) d, and d = sqrt(d1 d2). */
  SAMPLES:[
    {d:0.402,nameAr:"منشور أ",nameEn:"Biprism A"},
    {d:0.498,nameAr:"منشور ب",nameEn:"Biprism B"},
    {d:0.603,nameAr:"منشور ج",nameEn:"Biprism C"}
  ],
  NEED:6,            /* stated counted distances the extraction needs */
  TOL:0.10,          /* stated marker setting tolerance on a bright fringe, mm */
  MSTEP:0.05,        /* fringe marker granularity on the magnified ruler, mm */
  LTOL:0.03,         /* stated marker tolerance on a slit image centre, mm */
  LMSTEP:0.005,       /* lens marker granularity on the magnified ruler, mm */
  SHARP:5,           /* stated sharpness window of a lens position, mm */
  MAXROWS:24         /* most rows each table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: markers set across
     ten bright fringes at all six distances, each marker
     rounded to the 0.05 mm ruler grid, and the two image
     separations measured at the exact sharp lens positions
     with markers rounded to the 0.005 mm grid): the
     extracted wavelength lands within 1.7 percent of
     589 nm on all three samples, far inside the standing
     3.5 percent rule. With every fringe marker displaced a
     full 0.025 mm outward or inward before rounding and
     every lens marker displaced 0.005 mm, the worst
     wavelength error stays inside 2.5 percent. The design
     check of the expansion spec holds at d = 0.50 mm:
     beta = 0.707, 0.825, 0.942, 1.060, 1.178 and 1.296 mm
     at L = 600 to 1100 mm. The gates that keep the fit
     honest are the ones stated on the bench: with the lamp
     off there are no fringes and recording is refused; a
     marker that does not stand on the heart of a bright
     fringe is excluded, and a span of nine or eleven
     fringes is named as a miscount; crossed markers are
     excluded; a distance already counted is excluded as a
     repeat; the lens stage refuses a screen that is not at
     L = 1000 mm; a lens that is not at a sharp position
     gives a blurred row, excluded and named; and no
     extraction opens before six counted distances
     including the longest, L = 1100 mm, together with both
     counted image separations d1 and d2. */
};
function biprFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function biprFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function biprFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
/* The true fringe width in mm for a biprism sample on a
   screen at slit-to-screen distance L. */
function biprBeta(def,L){
  return (LAB_BIPR.LAM*1e-6)*L/def.d
    *(1+((typeof orbScatter==="function")?orbScatter("bipr97:"+def.nameEn+":"+L,0.002):0));
}
/* The true image separation in mm when the displacement
   lens stands x mm from the slit with the screen fixed at
   LENS_L: the magnification is (LENS_L - x) / x. */
function biprImgSep(def,x){
  return def.d*(LAB_BIPR.LENS_L-x)/x
    *(1+((typeof orbScatter==="function")?orbScatter("bipr97lens:"+def.nameEn+":"+x,0.0015):0));
}
/* The next distance the bench suggests measuring. */
function biprNextL(sm){
  const counted=sm.runs.filter(r=>r.counted).map(r=>r.L);
  for(const L of LAB_BIPR.LS)if(counted.indexOf(L)<0)return L;
  return 1100;
}
/* The live state of the bench for one biprism sample. */
function biprState(b,sm){
  const sharp=LAB_BIPR.LENS_X.some(x=>Math.abs(sm.lensX-x)<=LAB_BIPR.SHARP);
  return {on:!!b.power,L:sm.L,lensIn:!!sm.lensIn,lensX:sm.lensX,sharp:sharp,
    W:Math.round((sm.mkR-sm.mkL)*100)/100,
    sep:Math.round((sm.lmkR-sm.lmkL)*1000)/1000,nextL:biprNextL(sm)};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded fringe rows and lens rows for one biprism
   sample, separates the counted rows from the excluded
   ones, averages repeated rows at one distance, and fits
   the fringe width beta against the distance L through
   the origin: the slope is lambda / d. With d from the
   geometric mean of the two counted image separations,
   d = sqrt(d1 d2), the wavelength is slope times d. The
   extraction opens only with at least six counted
   distances including the longest, L = 1100 mm, and both
   image separations counted. */
function biprExtract(runs,lensRuns,def){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={L:r.L,left:r.left,right:r.right,W:r.W,beta:r.beta,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const lCounted=[],lExcluded=[];
  (lensRuns||[]).forEach(r=>{
    const row={x:r.x,pos:r.pos,left:r.left,right:r.right,sep:r.sep,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)lCounted.push(row);else lExcluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.L]=map[r.L]||[]).push(r.beta);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(L=>{const beta=mean(map[L]);return {L:L,beta:beta};});
  const hasLong=pts.some(p=>p.L===1100);
  const d1row=lCounted.filter(r=>r.pos===0)[0]||null;
  const d2row=lCounted.filter(r=>r.pos===1)[0]||null;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_BIPR.NEED,
    hasLong:hasLong,hasD1:!!d1row,hasD2:!!d2row,
    offringe:excluded.some(r=>r.cause==="offringe"),
    count:excluded.some(r=>r.cause==="count"),
    swap:excluded.some(r=>r.cause==="swap")||lExcluded.some(r=>r.cause==="swap"),
    repeat:excluded.some(r=>r.cause==="repeat")||lExcluded.some(r=>r.cause==="repeat"),
    blur:lExcluded.some(r=>r.cause==="blur"),
    offimage:lExcluded.some(r=>r.cause==="offimage")};
  if(pts.length<LAB_BIPR.NEED||!hasLong||!d1row||!d2row)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,
      lCounted:lCounted,lExcluded:lExcluded,pts:pts,
      d1:d1row?d1row.sep:null,d2:d2row?d2row.sep:null};
  const n=pts.length;
  let sL=0,sy=0,sLL=0,sLy=0;
  pts.forEach(p=>{sL+=p.L;sy+=p.beta;sLL+=p.L*p.L;sLy+=p.L*p.beta;});
  const slope=sLy/sLL;                 /* = lambda / d, mm per mm */
  const dmm=Math.sqrt(d1row.sep*d2row.sep);
  const lamNm=slope*dmm*1e6;
  const err=Math.abs(lamNm-LAB_BIPR.LAM)/LAB_BIPR.LAM*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,
    lCounted:lCounted,lExcluded:lExcluded,pts:pts,
    n:n,sumL:sL,sumY:sy,sumLL:sLL,sumLy:sLy,
    slope:slope,d1:d1row.sep,d2:d2row.sep,dmm:dmm,
    lamNm:lamNm,err:err};
}
function bipr2Smp(b){return b.samples[b.ix];}
function bipr2StateOf(b,sm){return biprState(b,sm);}
/* Classify the two fringe markers against the bright
   fringes of a sample at distance L: the setting error of
   the worse marker for a span of exactly ten fringes, and
   whether the span is nine or eleven fringes instead. */
function biprClassify(def,L,mkL,mkR){
  const beta=biprBeta(def,L);
  const errFor=n=>{
    let best=1e9;
    for(let m=-10;m<=4;m++){
      const e=Math.max(Math.abs(mkL-m*beta),Math.abs(mkR-(m+n)*beta));
      if(e<best)best=e;
    }
    return best;
  };
  const err=errFor(10);
  const miscount=err>LAB_BIPR.TOL&&(errFor(9)<=LAB_BIPR.TOL||errFor(11)<=LAB_BIPR.TOL);
  return {beta:beta,err:err,miscount:miscount};
}
/* ---------- Exp 97 flagship scene: the Fresnel biprism
   bench in a 720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell. On the optical rail: the
   sodium discharge lamp cabled to its supply, the slit,
   the biprism in its mount splitting the wavefront into
   the two overlapping beams, the convex displacement lens
   on its carriage dragged by hand between its two sharp
   positions when inserted, and the screen carriage
   dragged by hand along the engraved rail between the
   distance stations. Below the table the screen face
   carries the interference fringes (or, with the lens
   inserted, the two slit images) and the two measuring
   markers the student sets by hand, the millimetre ruler
   under the face, and the magnified ruler strip read by
   eye. Sample selection is not drawn in the scene: it
   lives in the dock sample popover only, and the lamp
   power switch and the lens insertion live in the side
   menu, with the lamp switch in the scene as the same
   hand control. */
const BIPR2={slitX:150,biprX:203,pxMm:16,fCx:200,fCy:384,fW:328,fH:150,pxMmL:300};
function bipr2ScrX(L){return BIPR2.slitX+0.44*L;}
function bipr2LensPx(x){return BIPR2.slitX+0.44*x;}
function bipr2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="bipr2";
  const sm=bipr2Smp(b);
  const def=LAB_BIPR.SAMPLES[sm.ix0];
  const st=biprState(b,sm);
  const col="#ffb63e";
  const axisY=172,railY=240;
  const scrX=bipr2ScrX(sm.L);
  const lensPx=bipr2LensPx(sm.lensX);
  /* ----- beams: lamp to slit to biprism, the two
     refracted halves overlapping on the screen ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:104,y1:axisY,x2:BIPR2.slitX-12,y2:axisY,color:col,w:1.8});
    beams+=OK.beam({x1:BIPR2.slitX+12,y1:axisY,x2:BIPR2.biprX-16,y2:axisY,color:col,w:1.6});
    if(sm.lensIn){
      beams+=`<polygon points="${BIPR2.biprX+16},${axisY} ${lensPx},${axisY-42} ${lensPx},${axisY+42}" fill="${col}" opacity="0.07"/>`;
      beams+=`<polygon points="${lensPx+10},${axisY-40} ${scrX-14},${axisY-6} ${scrX-14},${axisY+6} ${lensPx+10},${axisY+40}" fill="${col}" opacity="0.06"/>`;
      beams+=OK.beam({x1:lensPx+10,y1:axisY-38,x2:scrX-14,y2:axisY,color:col,w:1});
      beams+=OK.beam({x1:lensPx+10,y1:axisY+38,x2:scrX-14,y2:axisY,color:col,w:1});
    }else{
      beams+=`<polygon points="${BIPR2.biprX+16},${axisY-26} ${scrX-14},${axisY-58} ${scrX-14},${axisY+34}" fill="${col}" opacity="0.06"/>`;
      beams+=`<polygon points="${BIPR2.biprX+16},${axisY+26} ${scrX-14},${axisY-34} ${scrX-14},${axisY+58}" fill="${col}" opacity="0.06"/>`;
      beams+=OK.beam({x1:BIPR2.biprX+16,y1:axisY,x2:scrX-14,y2:axisY,color:col,w:1.2});
    }
  }
  /* ----- the Fresnel biprism in its mount: a glass prism
     of very obtuse apex, the two halves refracting the
     wavefront into two overlapping beams ----- */
  const biprism=`<g>
    ${OK.stem({p:P,x:BIPR2.biprX,y0:axisY+52,y1:railY})}
    <ellipse cx="${BIPR2.biprX}" cy="${railY+8}" rx="34" ry="7" fill="#0c0e11" opacity=".5"/>
    <rect x="${BIPR2.biprX-30}" y="${axisY-58}" width="60" height="116" rx="8" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="${BIPR2.biprX-30}" y="${axisY-58}" width="60" height="6" fill="#ffffff" opacity=".14"/>
    <polygon points="${BIPR2.biprX-16},${axisY-46} ${BIPR2.biprX+16},${axisY} ${BIPR2.biprX-16},${axisY+46}" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1.4"/>
    <line x1="${BIPR2.biprX-16}" y1="${axisY}" x2="${BIPR2.biprX+16}" y2="${axisY}" stroke="#cfe3ee" stroke-width=".8" opacity=".6"/>
    ${st.on?`<circle cx="${BIPR2.biprX+16}" cy="${axisY}" r="4" fill="${col}" opacity=".8"/>`:""}
    ${OK.screw(BIPR2.biprX-22,axisY-48,3,30,P)}${OK.screw(BIPR2.biprX+22,axisY-48,3,115,P)}
    ${OK.screw(BIPR2.biprX-22,axisY+48,3,80,P)}${OK.screw(BIPR2.biprX+22,axisY+48,3,160,P)}
    ${OK.knob({p:P,x:BIPR2.biprX,y:axisY-70,r:8,rot:40})}
    ${OK.plate({x:BIPR2.biprX,y:axisY+72,w:150,h:17,label:T("منشور ثنائي · d مخفي","FRESNEL BIPRISM · d HIDDEN"),fs:9})}
    <text x="${BIPR2.biprX}" y="${axisY-88}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("منشور فرينل الثنائي","Fresnel biprism")}</text>
  </g>`;
  /* ----- screen face: fringes, or the two slit images
     with the lens inserted, and the measuring markers ----- */
  const fCx=BIPR2.fCx,fCy=BIPR2.fCy,fW=BIPR2.fW,fH=BIPR2.fH;
  const fx0=fCx-fW/2,fx1=fCx+fW/2,fy0=fCy-fH/2,fy1=fCy+fH/2;
  let field="";
  if(st.on&&!sm.lensIn){
    const beta=biprBeta(def,sm.L),pxmm=BIPR2.pxMm;
    let stops="";
    const half=fW/2/pxmm;
    for(let k=0;k<=220;k++){
      const xmm=-half+2*half*k/220;
      const env=Math.exp(-Math.pow(xmm/9.5,2));
      const inten=env*Math.pow(Math.cos(Math.PI*xmm/beta),2);
      const g=Math.pow(inten,0.5);
      const cr=Math.round(10+245*g),cg=Math.round(8+168*g),cb=Math.round(6+52*g);
      stops+=`<stop offset="${(k/220).toFixed(4)}" stop-color="rgb(${cr},${cg},${cb})"/>`;
    }
    field=`<linearGradient id="${P}-fringe" x1="0" y1="0" x2="1" y2="0">${stops}</linearGradient>
     <rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="url(#${P}-fringe)"/>`;
  }else if(st.on&&sm.lensIn){
    const sep=biprImgSep(def,sm.lensX),pxmm=BIPR2.pxMmL;
    const blur=Math.min(26,Math.abs(sm.lensX-(Math.abs(sm.lensX-400)<=Math.abs(sm.lensX-600)?400:600))*0.55);
    const imgBar=cx=>`<rect x="${(cx-3-blur).toFixed(1)}" y="${fy0+18}" width="${(6+2*blur).toFixed(1)}" height="${fH-36}" rx="${(3+blur).toFixed(1)}" fill="${col}" opacity="${st.sharp?0.95:0.45}"/>`;
    field=`<rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="#14100a"/>
     ${imgBar(fCx-sep/2*pxmm)}${imgBar(fCx+sep/2*pxmm)}`;
  }
  const pxmm=sm.lensIn?BIPR2.pxMmL:BIPR2.pxMm;
  const mkLv=sm.lensIn?sm.lmkL:sm.mkL,mkRv=sm.lensIn?sm.lmkR:sm.mkR;
  const mkLX=fCx+mkLv*pxmm,mkRX=fCx+mkRv*pxmm;
  const sel=sm.selMk||"R";
  const marker=(x,colr,isSel)=>`
   <line x1="${x.toFixed(1)}" y1="${fy0-4}" x2="${x.toFixed(1)}" y2="470" stroke="${colr}" stroke-width="${isSel?2.4:1.8}"/>
   <polygon points="${(x-7).toFixed(1)},${fy0-17} ${(x+7).toFixed(1)},${fy0-17} ${x.toFixed(1)},${fy0-6}" fill="${colr}"/>
   ${OK.knob({p:P,x:x,y:458,r:10,rot:x*2})}`;
  /* millimetre ruler under the face */
  let scale="";
  const rHalf=sm.lensIn?0.55:10;
  const rStep=sm.lensIn?0.1:1;
  for(let t=-Math.round(rHalf/rStep);t<=Math.round(rHalf/rStep);t++){
    const mm=t*rStep,x=fCx+mm*pxmm;
    if(x<fx0||x>fx1)continue;
    const major=sm.lensIn?t%5===0:t%5===0;
    scale+=`<line x1="${x.toFixed(1)}" y1="492" x2="${x.toFixed(1)}" y2="${492-(major?12:7)}" stroke="#aeb9c4" stroke-width="${major?1.3:.7}"/>`;
    if(major)scale+=`<text x="${x.toFixed(1)}" y="479" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${sm.lensIn?mm.toFixed(1):mm.toFixed(0)}</text>`;
  }
  /* magnified ruler strip at the selected marker */
  const vx0=392,vx1=684,vcx=(vx0+vx1)/2;
  const mstep=sm.lensIn?LAB_BIPR.LMSTEP:LAB_BIPR.MSTEP;
  const vpx=sm.lensIn?900:170;
  const selVal=sel==="L"?mkLv:mkRv;
  let vticks="";
  for(let k=-20;k<=20;k++){
    const val=Math.round((selVal+k*mstep)*1000)/1000;
    const x=vcx+k*mstep*vpx;
    if(x<vx0+4||x>vx1-4)continue;
    const major=sm.lensIn?Math.abs(val*10-Math.round(val*10))<1e-9:Math.abs(val-Math.round(val))<1e-9;
    vticks+=`<line x1="${x.toFixed(1)}" y1="392" x2="${x.toFixed(1)}" y2="${392-(major?22:13)}" stroke="#d7dee6" stroke-width="${major?1.6:1}"/>`;
    if(major)vticks+=`<text x="${x.toFixed(1)}" y="364" text-anchor="middle" font-size="10" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${sm.lensIn?val.toFixed(1):val.toFixed(0)}</text>`;
  }
  const panel=`<g>
   <text x="${fx0}" y="290" font-size="10" font-weight="700" fill="#9fb0bd">${sm.lensIn
     ?T("وجه الشاشة · صورتا الشق بالعدسة","SCREEN FACE · THE TWO SLIT IMAGES THROUGH THE LENS")
     :T("وجه الشاشة · هدب التداخل","SCREEN FACE · INTERFERENCE FRINGES")}</text>
   <rect x="${fx0-7}" y="${fy0-7}" width="${fW+14}" height="${fH+14}" rx="10" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
   <rect x="${fx0}" y="${fy0}" width="${fW}" height="${fH}" fill="#0b0e12"/>
   ${field}
   ${st.on?"":`<text x="${fCx}" y="${fCy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا هدب: المصباح مطفأ","No fringes: lamp off")}</text>`}
   <line x1="${fx0}" y1="${fCy}" x2="${fx1}" y2="${fCy}" stroke="#2dd4bf" stroke-width=".8" opacity=".35"/>
   ${marker(mkLX,"#f0b93e",sel==="L")}
   ${marker(mkRX,"#2dd4a7",sel==="R")}
   <rect x="${fx0}" y="466" width="${fW}" height="28" fill="#14181d" stroke="#3c454f" stroke-width=".8"/>
   ${scale}
   <text x="${vx0}" y="312" font-size="10" font-weight="700" fill="#9fb0bd">${sm.lensIn
     ?T("مسطرة الشاشة مكبرة عند العلامة المحددة · أصغر قسم 0.005 mm","SCREEN RULER MAGNIFIED AT THE SELECTED MARKER · LC 0.005 mm")
     :T("مسطرة الشاشة مكبرة عند العلامة المحددة · أصغر قسم 0.05 mm","SCREEN RULER MAGNIFIED AT THE SELECTED MARKER · LC 0.05 mm")}</text>
   <rect x="${vx0}" y="318" width="${vx1-vx0}" height="82" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
   ${vticks}
   <line x1="${vcx}" y1="330" x2="${vcx}" y2="396" stroke="${sel==="L"?"#f0b93e":"#2dd4a7"}" stroke-width="1.8"/>
   <text x="${vx0}" y="424" font-size="10.5" fill="#d7dee6">${sm.lensIn
     ?T("تباعد صورتي الشق بين علامتيك الآن:","The slit image separation between your markers now:")
     :T("عرض عشر هدب مضيئة بين علامتيك الآن:","The width of ten bright fringes between your markers now:")}</text>
   <text x="${vx0}" y="450" font-size="17" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">${sm.lensIn
     ?"sep = "+biprFmt2(st.sep)+" mm · lens x = "+sm.lensX+" mm"
     :"10β = "+biprFmt2(st.W)+" mm · L = "+sm.L+" mm"}</text>
   <text x="${vx0}" y="472" font-size="10" fill="#9fb0bd">${sm.lensIn
     ?(st.sharp?T("العدسة عند موضع حاد: صورتا الشق واضحتان، ضع العلامتين على قلبيهما وسجّل.","The lens stands at a sharp position: the two slit images are clear, stand the markers on their hearts and record.")
       :T("اسحب عربة العدسة بيدك حتى تحتد صورتا الشق: موضعان حادان فقط على السكة.","Drag the lens carriage by hand until the two slit images sharpen: only two sharp positions stand on the rail."))
     :T("المسافة التالية المقترحة L = "+st.nextL+" mm: اسحب عربة الشاشة إلى محطتها على السكة.","The next distance suggested is L = "+st.nextL+" mm: drag the screen carriage to its station on the rail.")}</text>
  </g>`;
  const lensUnit=sm.lensIn?`<g>
   ${OK.carrier({p:P,x:lensPx,y:railY,w:46,h:24,index:false,selected:true,hlH:96,screwRot:sm.lensX})}
   ${OK.lens({p:P,x:lensPx,y:axisY,ry:46,rx:15,stemY:railY})}
   ${OK.plate({x:lensPx,y:axisY+72,w:128,h:17,label:"f = "+LAB_BIPR.LENS_F+" mm · x = "+sm.lensX+" mm",fs:9})}
   <text x="${lensPx.toFixed(1)}" y="${axisY-62}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عدسة الإزاحة: اسحب عربتها","Displacement lens: drag its carriage")}</text>
  </g>`:"";
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="200" rx="350" ry="190" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="272" width="720" height="228" fill="url(#${P}-bench)"/>
   <rect x="0" y="272" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:150,y1:64,x2:70,y2:120,sag:22})}
   ${OK.lampSupply({p:P,x:16,y:2,w:230,h:60,on:b.power,label:"Na 589 nm"})}
   ${OK.rail({p:P,x0:24,x1:696,y:railY,h:26,feet:false,
     scale:{cm0:BIPR2.slitX,px:4.4,from:0,to:110,step:1,compact:true,numEvery:20}})}
   ${OK.carrier({p:P,x:70,y:railY,w:58,h:24,index:false,screwRot:35})}
   ${OK.carrier({p:P,x:BIPR2.slitX,y:railY,w:46,h:24,index:false,screwRot:60})}
   ${OK.carrier({p:P,x:BIPR2.biprX,y:railY,w:46,h:24,index:false,screwRot:80})}
   ${OK.carrier({p:P,x:scrX,y:railY,w:46,h:24,index:false,selected:!sm.lensIn,hlH:96,screwRot:sm.L*1.6})}
   ${beams}
   ${OK.dischargeLamp({p:P,x:36,y:96,w:62,h:110,on:b.power,axisY:axisY,tubeCol:col,switchX:52,switchY:118,label:"589 nm"})}
   <text x="70" y="222" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مصباح صوديوم","Sodium lamp")}</text>
   ${OK.slitPlate({p:P,x:BIPR2.slitX,axisY:axisY,h:84,stemY:railY,slits:1,glow:col,on:b.power,adjustable:true})}
   <text x="${BIPR2.slitX}" y="${axisY-58}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("شق","Slit")}</text>
   ${biprism}
   ${lensUnit}
   ${OK.screen({p:P,x:scrX,axisY:axisY,w:30,h:96,stemY:railY,imgH:0})}
   ${st.on?`<rect x="${scrX-16}" y="${axisY-30}" width="3" height="60" fill="${col}" opacity=".55"/>`:""}
   <text x="${scrX.toFixed(1)}" y="${axisY-62}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("شاشة L = "+sm.L+" mm: اسحب عربتها","Screen L = "+sm.L+" mm: drag its carriage")}</text>
   ${panel}`;
}
/* ---------- Exp 97 bench builder ---------- */
function buildBiprBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_BIPR.SAMPLES.map((s,i)=>({ix0:i,L:600,mkL:-3.50,mkR:3.50,
      lmkL:-0.30,lmkR:0.30,selMk:"R",lensIn:false,lensX:300,runs:[],lensRuns:[]}));
    b.ix=1;b.tblOpen=false;
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="biprState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="biprScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منشور فرينل الثنائي: اسحب عربة الشاشة بيدك على السكة المحفورة بين محطات المسافة، واسحب علامتي القياس بيدك عبر عشر هدب مضيئة على وجه الشاشة، وأدخل عدسة الإزاحة من القائمة الجانبية واسحب عربتها بيدك بين موضعيها الحادين وقِس تباعد صورتي الشق، وبدّل طاقة المصباح من القائمة الجانبية أو مفتاح المصباح، وبدّل المناشير من قائمة العينات في الدوك، واستخدم الأسهم لتحريك العلامة المحددة ومع Shift لخطوة أكبر","The Fresnel biprism workspace: drag the screen carriage by hand along the engraved rail between the distance stations, drag the two measuring markers by hand across ten bright fringes on the screen face, insert the displacement lens from the side menu and drag its carriage by hand between its two sharp positions and measure the separation of the two slit images, switch the lamp power from the side menu or the lamp switch, switch biprisms from the dock sample popover, and use the arrow keys to move the selected marker, with Shift for a larger step")}"><svg id="bipr2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة منشور فرينل الثنائي واقعية على سكة بصرية محفورة: مصباح صوديوم ووحدة تغذية وشق ومنشور ثنائي في حامله وعدسة إزاحة على عربة وشاشة على عربة، ووجه شاشة بهدب تداخل وعلامتي قياس ومسطرة مليمترية وشريط مكبر","A realistic Fresnel biprism bench on an engraved optical rail: a sodium lamp and supply, a slit, a biprism in its mount, a displacement lens on its carriage and a screen on its carriage, with a screen face carrying interference fringes, two measuring markers, a millimetre ruler and a magnified strip")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="biprTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="biprRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs97-ctl" id="biprCtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="biprReadout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="biprHint"></p>
   <div id="biprTblPanel" style="display:none"></div>
   <div id="biprData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#biprHint");
  const svg=q("#bipr2Svg");
  const smp=()=>bipr2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=bipr2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_BIPR.SAMPLES[sm.ix0],ex=biprExtract(sm.runs,sm.lensRuns,sd),st=biprState(b,sm);
    const done=b.samples.filter(s2=>biprExtract(s2.runs,s2.lensRuns,LAB_BIPR.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#biprTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+(sm.runs.length+sm.lensRuns.length)+")";
    const rb=q("#biprRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.lensIn?T("تسجيل تباعد صورتي الشق عند موضع العدسة x = "+sm.lensX+" mm","Record the slit image separation at lens position x = "+sm.lensX+" mm")
      :T("تسجيل عرض عشر هدب عند L = "+sm.L+" mm","Record the width of ten fringes at L = "+sm.L+" mm");
    const ro=q("#biprReadout");
    if(ro)ro.textContent=sm.lensIn
      ?"sep = "+biprFmt2(st.sep)+" mm · x = "+sm.lensX+" mm"
      :"10β = "+biprFmt2(st.W)+" mm · L = "+sm.L+" mm";
    const stx=q("#biprState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id97=T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_BIPR.LAM+" nm ("+(b.ix+1)+"/3)";
        const exN=(ex.excluded?ex.excluded.length:0)+(ex.lExcluded?ex.lExcluded.length:0);
        const rec97=T("اتسجل: ","Recorded: ")+(sm.runs.length+sm.lensRuns.length)+T(" قياسات · مسافات محسوبة "," runs · counted distances ")+ex.gates.distinct
          +T(" من "," of ")+LAB_BIPR.NEED
          +(ex.gates.hasLong?T(" · أطول مسافة L = 1100 mm محسوبة"," · the longest, L = 1100 mm, is counted"):T(" · أطول مسافة L = 1100 mm لم تُحسب بعد"," · the longest, L = 1100 mm, is not counted yet"))
          +T(" · تباعدا الصورتين d1 "," · image separations d1 ")+(ex.gates.hasD1?T("محسوب","counted"):T("لم يُحسب بعد","not counted yet"))
          +T(" وd2 "," and d2 ")+(ex.gates.hasD2?T("محسوب","counted"):T("لم يُحسب بعد","not counted yet"))
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step97,nxt97;
        if(!st.on){
          step97=T("الخطوة: ","Step: ")+id97+T(": طاقة مصباح الصوديوم مطفأة فلا هدب على وجه الشاشة.",": the sodium lamp power is off, so there are no fringes on the screen face.");
          nxt97=T("شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد.","Switch the lamp power on at the bench switches in the side menu, or at the lamp switch in the scene.");
        }else if(ex.ok){
          step97=T("الخطوة: ","Step: ")+id97+T(": ست مسافات محسوبة منها الأطول وتباعدا الصورتين محسوبان والاستخراج مفتوح.",": six counted distances including the longest and both image separations are complete and the extraction is open.");
          nxt97=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس مسافة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another distance to strengthen the slope.");
        }else if(sm.lensIn){
          step97=T("الخطوة: ","Step: ")+id97+T(": عدسة الإزاحة مدخلة عند x = "+sm.lensX+" mm من الشق والشاشة عند L = "+sm.L+" mm.",": the displacement lens is inserted at x = "+sm.lensX+" mm from the slit and the screen stands at L = "+sm.L+" mm.");
          nxt97=sm.L!==LAB_BIPR.LENS_L
            ?T("مرحلة العدسة تحتاج الشاشة عند L = 1000 mm بالضبط: اسحب عربة الشاشة إلى محطة 1000 mm أو اخترها من القائمة الجانبية، ثم اسحب عربة العدسة حتى تحتد صورتا الشق.","The lens stage needs the screen at exactly L = 1000 mm: drag the screen carriage to the 1000 mm station or choose it in the side menu, then drag the lens carriage until the two slit images sharpen.")
            :T("اسحب عربة العدسة بيدك ببطء حتى تحتد صورتا الشق على وجه الشاشة، فموضعان حادان فقط على السكة، وضع العلامتين على قلبي الصورتين واقرأ المسطرة المكبرة لأقرب 0.005 mm وسجّل، ثم حرّك العدسة إلى الموضع الحاد الثاني وكرر.","Drag the lens carriage by hand slowly until the two slit images sharpen on the screen face, for only two sharp positions stand on the rail, stand the markers on the hearts of the two images, read the magnified ruler to the nearest 0.005 mm and record, then move the lens to the second sharp position and repeat.");
        }else{
          step97=T("الخطوة: ","Step: ")+id97+T(": الشاشة عند L = "+sm.L+" mm والمسافة التالية المقترحة L = "+st.nextL+" mm.",": the screen stands at L = "+sm.L+" mm and the next distance suggested is L = "+st.nextL+" mm.");
          nxt97=T("اسحب عربة الشاشة إلى محطة L = "+st.nextL+" mm على السكة أو اخترها من القائمة الجانبية، ثم اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشر هدب بالضبط، واقرأ المسطرة المكبرة لأقرب 0.05 mm، وسجّل. عرض الهدبة الواحدة هو المسافة بين العلامتين على عشرة. وبعد المسافات أدخل عدسة الإزاحة من القائمة الجانبية لقياس تباعد المصدرين الافتراضيين.","Drag the screen carriage to the L = "+st.nextL+" mm station on the rail or choose it in the side menu, then drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly ten fringes between them, read the magnified ruler to the nearest 0.05 mm, and record. The fringe width is the distance between the markers over ten. After the distances, insert the displacement lens from the side menu to measure the virtual source separation.");
        }
        stx.textContent=step97+"\n"+rec97+"\n"+T("اللي جاي: ","Next: ")+nxt97;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintBipr2Data(session);};
  session._biprPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_BIPR.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (λ = "+LAB_BIPR.LAM+" nm): قياساته ومواضع شاشته وعدسته وعلاماته محفوظة كما تركتها. بيانات المناشير الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+" (lambda = "+LAB_BIPR.LAM+" nm): its runs and its screen, lens and marker positions are preserved exactly as you left them. The data of the other biprisms are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const setStation=L=>{
    const sm=smp();
    if(sm.L===L)return;
    sm.L=L;
    hint.textContent=T("وقفت الشاشة عند L = "+L+" mm من الشق: عرض الهدبة يتغير مع المسافة. اسحب العلامتين عبر عشر هدب مضيئة بالضبط وسجّل.",
      "The screen stands at L = "+L+" mm from the slit: the fringe width changes with the distance. Drag the markers across exactly ten bright fringes and record.");
    paintAll();
  };
  const toggleLens=()=>{
    const sm=smp();
    sm.lensIn=!sm.lensIn;
    hint.textContent=sm.lensIn
      ?T("أدخلت عدسة الإزاحة f = "+LAB_BIPR.LENS_F+" mm على عربتها: مرحلة العدسة تحتاج الشاشة عند L = 1000 mm، واسحب عربة العدسة بيدك حتى تحتد صورتا الشق عند موضعها الحاد الأول، وقِس تباعدهما بالعلامتين وسجّل، ثم الموضع الحاد الثاني.","You inserted the displacement lens of f = "+LAB_BIPR.LENS_F+" mm on its carriage: the lens stage needs the screen at L = 1000 mm, and you drag the lens carriage by hand until the two slit images sharpen at its first sharp position, measure their separation with the markers and record, then the second sharp position.")
      :T("أخرجت عدسة الإزاحة من السكة: الهدب على وجه الشاشة من جديد، وقِس عرض عشر هدب عند مسافات الشاشة.","You took the displacement lens off the rail: the fringes stand on the screen face again, and you measure the width of ten fringes at the screen distances.");
    paintAll();
  };
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة مصباح الصوديوم: هدب التداخل على وجه الشاشة الآن. اسحب العلامتين حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشر هدب بالضبط وسجّل عرضها عند هذه المسافة.","The sodium lamp power is on: the interference fringes stand on the screen face now. Drag the markers until each stands on the heart of a bright fringe with exactly ten fringes between them and record their width at this distance.")
      :T("أُطفئت طاقة المصباح: لا هدب على وجه الشاشة ولا تسجيل حتى تشغّلها.","The lamp power is off: there are no fringes on the screen face and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_BIPR.SAMPLES[sm.ix0],ex=biprExtract(sm.runs,sm.lensRuns,sd);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة مصباح الصوديوم","Sodium lamp power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power},
         {label:T("عدسة الإزاحة f = "+LAB_BIPR.LENS_F+" mm","Displacement lens f = "+LAB_BIPR.LENS_F+" mm"),sub:sm.lensIn?T("مدخلة على السكة","Inserted on the rail"):T("خارج السكة","Off the rail"),on:sm.lensIn}],
       pick:i=>{if(!session.finished){if(i===0)togglePower();else toggleLens();}}},
      {title:T("محطة الشاشة","Screen station"),
       options:LAB_BIPR.LS.map(L=>({label:"L = "+L+" mm",
         sub:L===sm.L?T("الشاشة هنا الآن","Screen here now"):(ex.pts.some(p=>p.L===L)?T("محسوبة في جدولك","Counted in your table"):T("لم تُقَس بعد","Not measured yet")),
         on:L===sm.L})),
       pick:i=>{if(!session.finished)setStation(LAB_BIPR.LS[i]);}},
      {title:T("المنشور قيد القياس","Biprism in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_BIPR.LAM+" nm",
         T("مسافات محسوبة ","Counted distances ")+ex.gates.distinct+"/"+LAB_BIPR.NEED,
         ex.gates.hasLong?T("الأطول L = 1100 mm محسوبة","The longest, L = 1100 mm, is counted"):T("الأطول L = 1100 mm لم تُحسب بعد","The longest, L = 1100 mm, is not counted yet"),
         T("تباعدا الصورتين: d1 ","Image separations: d1 ")+(ex.gates.hasD1?T("محسوب","counted"):T("لم يُحسب بعد","not counted yet"))+T("، d2 "," , d2 ")+(ex.gates.hasD2?T("محسوب","counted"):T("لم يُحسب بعد","not counted yet"))]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#biprTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#biprTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
  const markerFromX=x=>{
    const sm=smp();
    if(sm.lensIn){
      const v=Math.round((x-BIPR2.fCx)/BIPR2.pxMmL/LAB_BIPR.LMSTEP)*LAB_BIPR.LMSTEP;
      return clamp(Math.round(v*1000)/1000,-0.55,0.55);
    }
    const v=Math.round((x-BIPR2.fCx)/BIPR2.pxMm/LAB_BIPR.MSTEP)*LAB_BIPR.MSTEP;
    return clamp(Math.round(v*100)/100,-10,10);
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if((p.x>=16&&p.x<=246&&p.y>=2&&p.y<=62)||(p.x>=36&&p.x<=106&&p.y>=96&&p.y<=206)){
      togglePower();e.preventDefault();return;
    }
    if(sm.lensIn&&p.y>100&&p.y<272&&Math.abs(p.x-bipr2LensPx(sm.lensX))<34){
      drag={role:"lens",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyLens(p);return;
    }
    if(p.y>100&&p.y<272&&p.x>300){
      drag={role:"screen",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyScreen(p);return;
    }
    if(p.y>272&&p.x<392){
      const pxmm=sm.lensIn?BIPR2.pxMmL:BIPR2.pxMm;
      const mkLv=sm.lensIn?sm.lmkL:sm.mkL,mkRv=sm.lensIn?sm.lmkR:sm.mkR;
      const mkLX=BIPR2.fCx+mkLv*pxmm,mkRX=BIPR2.fCx+mkRv*pxmm;
      sm.selMk=Math.abs(p.x-mkLX)<=Math.abs(p.x-mkRX)?"L":"R";
      drag={role:"marker",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyMarker(p);return;
    }
  });
  const applyMarker=p=>{
    const sm=smp(),v=markerFromX(p.x);
    if(sm.lensIn){if(sm.selMk==="L")sm.lmkL=v;else sm.lmkR=v;}
    else{if(sm.selMk==="L")sm.mkL=v;else sm.mkR=v;}
    paintSoon();
  };
  const applyScreen=p=>{
    let best=LAB_BIPR.LS[0],bd=1e9;
    LAB_BIPR.LS.forEach(L=>{const d=Math.abs(p.x-bipr2ScrX(L));if(d<bd){bd=d;best=L;}});
    const sm=smp();
    if(sm.L!==best){sm.L=best;paintSoon();}
  };
  const applyLens=p=>{
    const sm=smp();
    const x=clamp(Math.round(((p.x-BIPR2.slitX)/0.44)/5)*5,280,720);
    if(sm.lensX!==x){sm.lensX=x;paintSoon();}
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    const p=svgPt(e);
    if(drag.role==="marker")applyMarker(p);
    else if(drag.role==="screen")applyScreen(p);
    else if(drag.role==="lens")applyLens(p);
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    const role=drag.role;
    if(e&&e.type==="pointerup"){
      const p=svgPt(e);
      if(role==="marker")applyMarker(p);
      else if(role==="screen")applyScreen(p);
      else if(role==="lens")applyLens(p);
    }
    drag=null;
    paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#biprScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    const base=sm.lensIn?LAB_BIPR.LMSTEP:LAB_BIPR.MSTEP;
    const step=e.shiftKey?base*5:base;
    let dlt=0;
    if(e.key==="ArrowRight"||e.key==="ArrowUp")dlt=step;
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown")dlt=-step;
    else if(e.key==="Tab"){e.preventDefault();sm.selMk=sm.selMk==="L"?"R":"L";paintAll();return;}
    else if(sm.lensIn&&(e.key===","||e.key===".")){
      e.preventDefault();
      const d=(e.key==="."?1:-1)*(e.shiftKey?25:5);
      sm.lensX=clamp(sm.lensX+d,280,720);paintAll();return;
    }
    else return;
    e.preventDefault();
    const lim=sm.lensIn?0.55:10;
    if(sm.lensIn){
      if(sm.selMk==="L")sm.lmkL=clamp(Math.round((sm.lmkL+dlt)*1000)/1000,-lim,lim);
      else sm.lmkR=clamp(Math.round((sm.lmkR+dlt)*1000)/1000,-lim,lim);
    }else{
      if(sm.selMk==="L")sm.mkL=clamp(Math.round((sm.mkL+dlt)*100)/100,-lim,lim);
      else sm.mkR=clamp(Math.round((sm.mkR+dlt)*100)/100,-lim,lim);
    }
    paintAll();
  });
  q("#biprRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_BIPR.SAMPLES[sm.ix0],st=biprState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: مصباح الصوديوم مطفأ فلا هدب على وجه الشاشة أصلًا ولا شيء يُقاس. شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد، ثم ضع العلامتين عبر عشر هدب مضيئة وسجّل.",
        "Recording is refused now: the sodium lamp is off, so there are no fringes on the screen face at all, and nothing to measure. Switch the lamp power on at the bench switches in the side menu or at the lamp switch in the scene, then stand the markers across ten bright fringes and record.");
      return;
    }
    if(sm.lensIn){
      if(sm.L!==LAB_BIPR.LENS_L){
        hint.textContent=T("التسجيل مرفوض الآن: مرحلة العدسة تحتاج الشاشة عند L = 1000 mm بالضبط، وشاشتك عند L = "+sm.L+" mm، فموضعا الحدة وتباعدا الصورتين لا يخصان هذه المسافة. اسحب عربة الشاشة إلى محطة 1000 mm على السكة أو اخترها من القائمة الجانبية، ثم اسحب عربة العدسة حتى تحتد صورتا الشق وسجّل.",
          "Recording is refused now: the lens stage needs the screen at exactly L = 1000 mm, and your screen stands at L = "+sm.L+" mm, so the sharp positions and image separations do not belong to this distance. Drag the screen carriage to the 1000 mm station on the rail or choose it in the side menu, then drag the lens carriage until the two slit images sharpen and record.");
        return;
      }
      if(sm.lensRuns.length>=LAB_BIPR.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات العدسة لهذا المنشور: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of lens rows for this biprism: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
      /* Displayed equals stored equals scored: the recorded
         separation is the distance between the two standing
         markers themselves on their 0.005 mm ruler grid. */
      const left=Math.round(sm.lmkL*1000)/1000,right=Math.round(sm.lmkR*1000)/1000;
      const sep=Math.round((right-left)*1000)/1000;
      const pos=Math.abs(sm.lensX-400)<=Math.abs(sm.lensX-600)?0:1;
      const trueSep=biprImgSep(sd,LAB_BIPR.LENS_X[pos]);
      const err=Math.max(Math.abs(Math.abs(left)-trueSep/2),Math.abs(Math.abs(right)-trueSep/2));
      const rowN=sm.lensRuns.length+1;
      let cause=null;
      if(left>=-0.02||right<=0.02)cause="swap";
      else if(!st.sharp)cause="blur";
      else if(err>LAB_BIPR.LTOL)cause="offimage";
      else if(sm.lensRuns.some(r=>r.counted&&r.pos===pos))cause="repeat";
      typeRec([{title:"Image separation",unit:"mm",min:0.02,max:5,_true:sep,
        hint:T("اقرأ العلامتين على مسطرة الشاشة واكتب تباعد صورتي الشق بنفسك؛ يتسجل كما كتبته.","Read the two markers on the screen ruler and type the slit image separation yourself; recorded as typed.")}],
      function(vals){
      sm.lensRuns.push({x:sm.lensX,pos:pos,left:left,right:right,
        sep:cause==="swap"?null:vals[0],counted:!cause,cause:cause});
      if(cause)hint.textContent=biprLensCauseHint(cause,rowN,sm);
      else hint.textContent=T("سجّلت قياس العدسة "+rowN+" لهذا المنشور: تباعد صورتي الشق عند موضع العدسة الحاد "+(pos===0?"الأول":"الثاني")+" x = "+sm.lensX+" mm من علامتيك "+biprFmt3(right)+" ناقص ("+biprFmt3(left)+") يساوي "+biprFmt3(sep)+" mm، وهو محسوب في الاستخراج بوصفه "+(pos===0?"d1":"d2")+". "+(pos===0?"حرّك العدسة الآن إلى موضعها الحاد الثاني قرب الطرف الآخر من السكة وقِس التباعد الثاني.":"تباعدا الصورتين اكتملا: أخرج العدسة من القائمة الجانبية وأكمل مسافات الهدب إن نقصت."),
        "You recorded lens row "+rowN+" for this biprism: the slit image separation at the "+(pos===0?"first":"second")+" sharp lens position x = "+sm.lensX+" mm from your two markers, "+biprFmt3(right)+" minus ("+biprFmt3(left)+"), equals "+biprFmt3(sep)+" mm, and it counts in the extraction as "+(pos===0?"d1":"d2")+". "+(pos===0?"Move the lens now to its second sharp position toward the other end of the rail and measure the second separation.":"Both image separations are complete: take the lens out from the side menu and complete the fringe distances if any are missing."));
      paintAll();});
      return;
    }
    if(sm.runs.length>=LAB_BIPR.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا المنشور: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of rows for this biprism: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       width is the distance between the two standing markers
       themselves on their 0.05 mm ruler grid, and the table,
       the graph and the extraction all derive from these
       stored values. */
    const left=Math.round(sm.mkL*100)/100,right=Math.round(sm.mkR*100)/100;
    const W=Math.round((right-left)*100)/100;
    const cls=biprClassify(sd,sm.L,left,right);
    const rowN=sm.runs.length+1;
    let cause=null;
    if(left>=-0.10||right<=0.10)cause="swap";
    else if(cls.miscount)cause="count";
    else if(cls.err>LAB_BIPR.TOL)cause="offringe";
    else if(sm.runs.some(r=>r.counted&&r.L===sm.L))cause="repeat";
    typeRec([{title:"Width of ten fringes W",unit:"mm",min:0.1,max:20,_true:W,
      hint:T("اقرأ العلامتين على مسطرة الشاشة واكتب عرض عشر هدب بنفسك؛ يتسجل كما كتبته.","Read the two markers on the screen ruler and type the width of ten fringes yourself; recorded as typed.")}],
    function(vals){
    sm.runs.push({L:sm.L,left:left,right:right,
      W:cause==="swap"?null:vals[0],beta:cause==="swap"?null:Math.round(vals[0]/10*1000)/1000,
      counted:!cause,cause:cause});
    if(cause)hint.textContent=biprCauseHint(cause,rowN,sm);
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذا المنشور: عرض عشر هدب عند L = "+sm.L+" mm من علامتيك "+biprFmt2(right)+" ناقص ("+biprFmt2(left)+") يساوي "+biprFmt2(W)+" mm، فعرض الهدبة الواحدة β يساوي "+biprFmt3(W/10)+" mm، وهو محسوب في الاستخراج. المسافة التالية المقترحة L = "+biprNextL(sm)+" mm: اسحب عربة الشاشة إلى محطتها، وبعد المسافات أدخل عدسة الإزاحة من القائمة الجانبية.",
      "You recorded row "+rowN+" for this biprism: the width of ten fringes at L = "+sm.L+" mm from your two markers, "+biprFmt2(right)+" minus ("+biprFmt2(left)+"), equals "+biprFmt2(W)+" mm, so the fringe width beta equals "+biprFmt3(W/10)+" mm, and it counts in the extraction. The next distance suggested is L = "+biprNextL(sm)+" mm: drag the screen carriage to its station, and after the distances insert the displacement lens from the side menu.");
    paintAll();});
  };
  paintAll();
}
/* The named refusal text for every fringe gate of this bench. */
function biprCauseHint(cause,rowN,sm){
  const next=biprNextL(sm);
  if(cause==="swap")return T("سجّلت القياس "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: العلامتان متقاطعتان، فإحداهما لم تقف على جانبها من المركز. المطلوب: العلامة اليسرى على يسار المركز على قلب هدبة مضيئة، واليمنى على يمينه على هدبة مضيئة وبينهما عشر هدب بالضبط، فالعرض هو اليمنى ناقص اليسرى. أعد وضع العلامتين عند L = "+sm.L+" mm وسجّل من جديد.",
    "You recorded row "+rowN+" for this biprism, but it is excluded from the extraction: the markers are crossed, for one of them did not stand on its own side of the centre. What is required: the left marker left of the centre on the heart of a bright fringe, and the right marker right of it on a bright fringe with exactly ten fringes between them, so the width is the right minus the left. Stand the markers again at L = "+sm.L+" mm and record afresh.");
  if(cause==="count")return T("سجّلت القياس "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: العلامتان على هدبتين مضيئتين لكن بينهما تسع هدب أو إحدى عشرة لا عشر، فالقسمة على عشرة تعطي عرض هدبة خاطئًا. المطلوب: عدّ الهدب المضيئة من العلامة اليسرى إلى اليمنى عدًّا صريحًا حتى تكون عشرًا بالضبط، وحرّك إحدى العلامتين هدبة واحدة إن لزم، ثم سجّل.",
    "You recorded row "+rowN+" for this biprism, but it is excluded from the extraction: the markers stand on bright fringes but with nine or eleven fringes between them, not ten, so dividing by ten gives a wrong fringe width. What is required: count the bright fringes from the left marker to the right one explicitly until they are exactly ten, moving one marker by one fringe if needed, then record.");
  if(cause==="repeat")return T("سجّلت القياس "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: هذه المسافة L = "+sm.L+" mm محسوبة في جدولك من قبل، وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: اسحب عربة الشاشة إلى مسافة أخرى، والمسافة التالية المقترحة L = "+next+" mm، وقِس عرض عشر هدب عندها.",
    "You recorded row "+rowN+" for this biprism, but it is excluded from the extraction: this distance, L = "+sm.L+" mm, is already counted in your table, and repeating it adds no new point to the line. What is required: drag the screen carriage to another distance, the next suggested being L = "+next+" mm, and measure the width of ten fringes there.");
  return T("سجّلت القياس "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: إحدى العلامتين لا تقف على قلب هدبة مضيئة، فالمسافة بين العلامتين ليست عرض عشر هدب. المطلوب: اسحب كل علامة بيدك ببطء حتى تستقر على ألمع نقطة في هدبة مضيئة، لا في الفراغ المظلم بين هدبتين، وتأكد من ثباتها عليها قبل التسجيل عند L = "+sm.L+" mm.",
    "You recorded row "+rowN+" for this biprism, but it is excluded from the extraction: one marker does not stand on the heart of a bright fringe, so the distance between the markers is not the width of ten fringes. What is required: drag each marker by hand slowly until it rests on the brightest point of a bright fringe, not in the dark gap between two fringes, and check it stands there before recording at L = "+sm.L+" mm.");
}
/* The named refusal text for every lens gate of this bench. */
function biprLensCauseHint(cause,rowN,sm){
  if(cause==="swap")return T("سجّلت قياس العدسة "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: العلامتان متقاطعتان حول المركز فلا تصنعان تباعدًا. المطلوب: العلامة اليسرى على قلب صورة الشق اليسرى واليمنى على قلب اليمنى، فالتباعد هو اليمنى ناقص اليسرى. أعد وضع العلامتين وسجّل من جديد.",
    "You recorded lens row "+rowN+" for this biprism, but it is excluded from the extraction: the markers are crossed about the centre, making no separation. What is required: the left marker on the heart of the left slit image and the right marker on the heart of the right one, so the separation is the right minus the left. Stand the markers again and record afresh.");
  if(cause==="blur")return T("سجّلت قياس العدسة "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: العدسة عند x = "+sm.lensX+" mm ليست عند موضع حاد، فصورتا الشق ضبابيتان وتباعدهما المقاس ليس تباعد الصورتين الحقيقي. المطلوب: اسحب عربة العدسة بيدك ببطء على السكة حتى تحتد صورتا الشق أقصى حدة، فموضعان حادان فقط على السكة، واحد أقرب إلى الشق وآخر أقرب إلى الشاشة، ثم ضع العلامتين على قلبي الصورتين وسجّل.",
    "You recorded lens row "+rowN+" for this biprism, but it is excluded from the extraction: the lens at x = "+sm.lensX+" mm does not stand at a sharp position, so the two slit images are blurred and their measured separation is not the true image separation. What is required: drag the lens carriage by hand slowly along the rail until the two slit images are at their sharpest, for only two sharp positions stand on the rail, one nearer the slit and one nearer the screen, then stand the markers on the hearts of the images and record.");
  if(cause==="repeat")return T("سجّلت قياس العدسة "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: موضع العدسة الحاد هذا محسوب في جدولك من قبل، وتكراره لا يعطي التباعد الثاني. المطلوب: حرّك العدسة إلى موضعها الحاد الآخر على السكة، حيث يكبر التباعد أو يصغر بوضوح، وقِس تباعد صورتي الشق هناك.",
    "You recorded lens row "+rowN+" for this biprism, but it is excluded from the extraction: this sharp lens position is already counted in your table, and repeating it does not give the second separation. What is required: move the lens to its other sharp position on the rail, where the separation is clearly larger or smaller, and measure the slit image separation there.");
  return T("سجّلت قياس العدسة "+rowN+" لهذا المنشور، لكنه مستبعد من الاستخراج: إحدى العلامتين لا تقف على قلب صورة شق، فالمسافة بين العلامتين ليست تباعد الصورتين. المطلوب: اسحب كل علامة بيدك حتى تستقر على ألمع قلب في صورة الشق من جانبها، وتأكد من ثباتها عليها قبل التسجيل.",
    "You recorded lens row "+rowN+" for this biprism, but it is excluded from the extraction: one marker does not stand on the heart of a slit image, so the distance between the markers is not the image separation. What is required: drag each marker by hand until it rests on the brightest heart of the slit image on its own side, and check it stands there before recording.");
}

/* ---------- Exp 97 readings table, graph and extraction ---------- */
function paintBipr2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#biprTblPanel"),pD=stage.querySelector("#biprData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=bipr2Smp(b),sd=LAB_BIPR.SAMPLES[smp.ix0];
  const ex=biprExtract(smp.runs,smp.lensRuns,sd);
  const causeTxt=c=>c==="offringe"?T("مستبعد: علامة لم تقف على قلب هدبة مضيئة","Excluded: a marker did not stand on the heart of a bright fringe")
    :c==="count"?T("مستبعد: بين العلامتين تسع هدب أو إحدى عشرة لا عشر","Excluded: nine or eleven fringes between the markers, not ten")
    :c==="swap"?T("مستبعد: العلامتان متقاطعتان حول المركز","Excluded: the markers were crossed about the centre")
    :c==="repeat"?T("مستبعد: مسافة أو موضع عدسة محسوب من قبل","Excluded: a distance or lens position already counted")
    :c==="blur"?T("مستبعد: العدسة ليست عند موضع حاد فالصورتان ضبابيتان","Excluded: the lens was not at a sharp position, so the images were blurred")
    :c==="offimage"?T("مستبعد: علامة لم تقف على قلب صورة شق","Excluded: a marker did not stand on the heart of a slit image")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذا المنشور: مسافات محسوبة ","Extraction gates of this biprism: counted distances ")+AR(g.distinct)
    +T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")
    +(g.hasLong?T("، وأطول مسافة L = 1100 mm محسوبة ✓"," , and the longest, L = 1100 mm, is counted ✓"):T("، وأطول مسافة L = 1100 mm لم تُحسب بعد"," , and the longest, L = 1100 mm, is not counted yet"))
    +T("، وتباعد الصورتين الأول d1 "," , and the first image separation d1 ")+(g.hasD1?T("محسوب ✓","is counted ✓"):T("لم يُحسب بعد","is not counted yet"))
    +T("، والثاني d2 "," , and the second d2 ")+(g.hasD2?T("محسوب ✓","is counted ✓"):T("لم يُحسب بعد","is not counted yet"))
    +(g.offringe?T("، ويوجد قياس مستبعد لأن علامة لم تقف على هدبة مضيئة"," , and there is a row excluded because a marker did not stand on a bright fringe"):"")
    +(g.count?T("، ويوجد قياس مستبعد لعدّ تسع هدب أو إحدى عشرة"," , and there is a row excluded for counting nine or eleven fringes"):"")
    +(g.blur?T("، ويوجد قياس عدسة مستبعد لضبابية الصورتين"," , and there is a lens row excluded for blurred images"):"")
    +(g.offimage?T("، ويوجد قياس عدسة مستبعد لأن علامة لم تقف على صورة شق"," , and there is a lens row excluded because a marker did not stand on a slit image"):"")
    +(g.swap?T("، ويوجد قياس مستبعد لتقاطع علامتيه"," , and there is a row excluded for crossed markers"):"")
    +(g.repeat?T("، ويوجد قياس مستبعد لتكرار مسافته أو موضع عدسته"," , and there is a row excluded for a repeated distance or lens position"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، الطول الموجي المعلن على لوحة المصباح "," , stated wavelength on the lamp plate ")}<b dir="ltr">λ = ${LAB_BIPR.LAM} nm</b>${T(". ثوابت المنصة المعلنة: مواضع العلامتين تُقرأ بعينك على المسطرة المكبرة لأقرب "," . The stated bench constants: the marker positions are read by eye on the magnified ruler to the nearest ")}<b dir="ltr">0.05 mm</b>${T(" في مرحلة الهدب و"," in the fringe stage and ")}<b dir="ltr">0.005 mm</b>${T(" في مرحلة العدسة، وعرض الهدبة الواحدة β هو عرض عشر هدب على عشرة، والرسم β ضد المسافة L وخطه يمر بالأصل وميله λ على تباعد المصدرين الافتراضيين d، وd هو الجذر التربيعي لحاصل ضرب تباعدي صورتي الشق d1 في d2 بطريقة إزاحة العدسة f = "," in the lens stage, the fringe width beta is the width of ten fringes over ten, and the graph is beta against the distance L, its line through the origin and its slope lambda over the virtual source separation d, and d is the square root of the product of the two slit image separations d1 times d2 by the displacement lens method, f = ")}<b dir="ltr">${LAB_BIPR.LENS_F} mm</b>${T(" والشاشة عند L = 1000 mm. تباعد المصدرين مخفي حتى الاستخراج. القياس المحسوب هو مسافة وضعت علامتيك فيها على هدبتين مضيئتين بينهما عشر هدب بالضبط، والمطلوب 6 مسافات محسوبة منها الأطول L = 1100 mm وتباعدا الصورتين عند موضعي العدسة الحادين. كل قيمة في الجدول مواضع علامات سجّلتها بنفسك."," with the screen at L = 1000 mm. The source separation is hidden until the extraction. A row counts when it is a distance at which you stood your markers on two bright fringes with exactly ten fringes between them, and 6 counted distances including the longest, L = 1100 mm, and both image separations at the two sharp lens positions are required. Every value in the table is marker positions you recorded yourself.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("المسافة L (mm)","Distance L (mm)")}</th><th>${T("العلامة اليسرى (mm)","Left marker (mm)")}</th><th>${T("العلامة اليمنى (mm)","Right marker (mm)")}</th><th>${T("عرض عشر هدب (mm)","Width of ten fringes (mm)")}</th><th>${T("عرض الهدبة β (mm)","Fringe width β (mm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.L}</td><td dir="ltr">${r.left!=null?biprFmt2(r.left):"·"}</td><td dir="ltr">${r.right!=null?biprFmt2(r.right):"·"}</td><td dir="ltr">${r.W!=null?biprFmt2(r.W):"·"}</td><td dir="ltr">${r.beta!=null?biprFmt3(r.beta):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delbipr2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات هدب بعد لهذا المنشور: شغّل طاقة المصباح، واسحب عربة الشاشة إلى محطة L = 600 mm، واسحب العلامتين بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشر هدب بالضبط وسجّل، ثم كرر عند المسافات الأكبر حتى ست مسافات محسوبة منها الأطول L = 1100 mm.","No fringe rows yet for this biprism: switch the lamp power on, drag the screen carriage to the L = 600 mm station, drag the markers by hand until each stands on the heart of a bright fringe with exactly ten fringes between them and record, then repeat at the longer distances to six counted distances including the longest, L = 1100 mm.")}</p>`;
  }
  if(smp.lensRuns.length){
    th+=`<table class="tt"><thead><tr><th>${T("قياس العدسة","Lens run")}</th><th>${T("موضع العدسة x (mm)","Lens position x (mm)")}</th><th>${T("العلامة اليسرى (mm)","Left marker (mm)")}</th><th>${T("العلامة اليمنى (mm)","Right marker (mm)")}</th><th>${T("تباعد الصورتين (mm)","Image separation (mm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.lensRuns.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.x}</td><td dir="ltr">${r.left!=null?biprFmt3(r.left):"·"}</td><td dir="ltr">${r.right!=null?biprFmt3(r.right):"·"}</td><td dir="ltr">${r.sep!=null?biprFmt3(r.sep):"·"}</td><td>${r.counted?T("محسوب","Counted")+" "+(r.pos===0?"d1":"d2"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delbipr2l="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات عدسة بعد لهذا المنشور: بعد مسافات الهدب ضع الشاشة عند L = 1000 mm وأدخل عدسة الإزاحة من القائمة الجانبية واسحب عربتها بيدك حتى تحتد صورتا الشق عند موضعها الحاد الأول وقِس تباعدهما بالعلامتين وسجّل، ثم عند موضعها الحاد الثاني.","No lens rows yet for this biprism: after the fringe distances, stand the screen at L = 1000 mm, insert the displacement lens from the side menu, drag its carriage by hand until the two slit images sharpen at its first sharp position, measure their separation with the markers and record, then at its second sharp position.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if((smp.runs.length||smp.lensRuns.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="biprClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا المنشور والبدء من جديد","Clear all rows of this biprism and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delbipr2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delbipr2,1);if(session._biprPaint)session._biprPaint();});
  pT.querySelectorAll("button[data-delbipr2l]").forEach(bt=>bt.onclick=()=>{smp.lensRuns.splice(+bt.dataset.delbipr2l,1);if(session._biprPaint)session._biprPaint();});
  const clrS=pT.querySelector("#biprClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.lensRuns=[];smp.L=600;smp.mkL=-3.50;smp.mkR=3.50;smp.lmkL=-0.30;smp.lmkR=0.30;smp.lensIn=false;smp.lensX=300;if(session._biprPaint)session._biprPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : عرض الهدبة β ضد المسافة L، والطول الموجي من ميل الخط وتباعد المصدرين"," : the fringe width beta against the distance L, and the wavelength from the slope of the line and the source separation")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.L,y:p.beta})),{prefix:"biprG",aria:T("رسم عرض الهدبة ضد المسافة من قياساتك","Graph of the fringe width against the distance from your rows"),xTitle:T("المسافة من الشق إلى الشاشة L (mm)","Slit-to-screen distance L (mm)"),yTitle:"β (mm)",xMin:0,yMin:0,xMax:1150,yMax:1.8,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة مسافة محسوبة من قياساتك أنت: إحداثيها الأفقي مسافة الشاشة من الشق، وإحداثيها الرأسي عرض الهدبة الذي قسته بعلامتيك على عشر هدب وقسمته على عشرة. الخط يمر بالأصل لأن عرض الهدبة يتناسب طرديًا مع المسافة: عند L تساوي صفرًا تنكمش الهدب إلى خط، فميل الخط وحده هو λ على d، لأن β تساوي λL على d.","Every point is a counted distance from your own measurements: its horizontal coordinate is the screen distance from the slit, and its vertical coordinate is the fringe width you measured with your two markers across ten fringes and divided by ten. The line passes through the origin because the fringe width is directly proportional to the distance: at L equal to zero the fringes shrink to a line, so the slope of the line alone is lambda over d, because beta equals lambda L over d.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 6 مسافات محسوبة منها الأطول L = 1100 mm وتباعدي صورتي الشق d1 وd2 محسوبين بهذا المنشور: مسافاتك المحسوبة الآن ","The extraction opens after 6 counted distances including the longest, L = 1100 mm, and both slit image separations d1 and d2 counted with this biprism: your counted distances now are ")}${AR(g.distinct)}${g.hasLong?T(" والأطول محسوبة"," and the longest is counted"):T(" والأطول لم تُحسب بعد"," and the longest is not counted yet")}${T("، وd1 "," , d1 ")}${g.hasD1?T("محسوب","counted"):T("لم يُحسب بعد","not counted yet")}${T("، وd2 "," , and d2 ")}${g.hasD2?T("محسوب","counted"):T("لم يُحسب بعد","not counted yet")}${T(". أكمل القياس بالعلامتين عبر عشر هدب عند كل مسافة حتى L = 1100 mm، ثم مرحلة العدسة عند L = 1000 mm.",". Complete the measurement with the markers across ten fringes at each distance up to L = 1100 mm, then the lens stage at L = 1000 mm.")}</p>`;
    if(g.offringe||g.count){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: علامة لم تقف على قلب هدبة مضيئة أو عدّ غير العشر. مسافة بين علامتين ليستا على هدبتين مضيئتين بينهما عشر هدب ليست عرض عشر هدب، وإدخالها في الرسم يضع نقطة عند مسافة بعرض هدبة لا يخصها فيُزيح الميل كله. المطلوب بالضبط: اسحب كل علامة بيدك ببطء حتى تستقر على ألمع قلب في هدبة مضيئة، وعدّ الهدب بين العلامتين حتى تكون عشرًا بالضبط، قبل التسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: a marker did not stand on the heart of a bright fringe, or the count was not ten. A distance between markers that are not on two bright fringes with ten fringes between them is not the width of ten fringes, and entering it in the graph puts a point at a distance with a fringe width that does not belong to it and shifts the whole slope. Exactly what is required: drag each marker by hand slowly until it rests on the brightest heart of a bright fringe, and count the fringes between the markers until they are exactly ten, before recording.")}</p>`;
    }
    if(g.blur||g.offimage){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس عدسة مستبعد، وسبب الاستبعاد محدد ومعلن: العدسة لم تكن عند موضع حاد فكانت صورتا الشق ضبابيتين، أو علامة لم تقف على قلب صورة شق. تباعد صورتين ضبابيتين ليس تباعد الصورتين الحقيقي، والوسط الهندسي d يساوي جذر d1 في d2 لا يصح إلا بتباعدين حادين. المطلوب بالضبط: اسحب عربة العدسة بيدك حتى تحتد صورتا الشق أقصى حدة عند كل موضع من موضعيها الحادين، وضع العلامتين على قلبي الصورتين، قبل التسجيل.","The honesty gate: your table holds an excluded lens row, and the cause of the exclusion is specific and stated: the lens was not at a sharp position so the two slit images were blurred, or a marker did not stand on the heart of a slit image. The separation of blurred images is not the true image separation, and the geometric mean d equals the square root of d1 times d2 holds only with two sharp separations. Exactly what is required: drag the lens carriage by hand until the two slit images are at their sharpest at each of its two sharp positions, and stand the markers on the hearts of the images, before recording.")}</p>`;
    }
    if(g.swap||g.repeat){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: إما علامتان متقاطعتان حول المركز فلا تصنعان عرضًا، أو مسافة أو موضع عدسة محسوب من قبل فلا يضيف جديدًا. المطلوب بالضبط: العلامة اليسرى على يسار المركز واليمنى على يمينه وكلتاهما على قلب هدبة مضيئة أو صورة شق، وعند مسافة أو موضع عدسة لم يُحسب بعد.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: either markers crossed about the centre, making no width, or a distance or lens position already counted, adding nothing new. Exactly what is required: the left marker left of the centre and the right marker right of it, both on the heart of a bright fringe or a slit image, at a distance or lens position not counted yet.")}</p>`;
    }
    const sumLine97a=b.samples.map((s2,i2)=>{
      const e2x=biprExtract(s2.runs,s2.lensRuns,LAB_BIPR.SAMPLES[s2.ix0]);
      return T("المنشور ","Biprism ")+(i2+1)+": "+(e2x.ok?T("مكتمل","complete"):T("مسافات محسوبة ","counted distances ")+e2x.gates.distinct+"/"+LAB_BIPR.NEED);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine97a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": عند L = "," : at L = ")}${p.L} mm${T(" عرض الهدبة من علامتيك "," , the fringe width from your two markers ")}${biprFmt3(p.beta)} mm</span><b dir="ltr">L·β = ${biprFmt1(p.L*p.beta)}, L² = ${p.L*p.L}</b></div>`;
  });
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها: عدد النقاط ومجموع المسافات ومجموع عروض الهدبة ومجموع مربعات المسافات ومجموع حواصل الضرب","The sums across all your points: the number of points, the sum of the distances, the sum of the fringe widths, the sum of the squares of the distances, and the sum of the products")}</span><b dir="ltr">n = ${ex.n}, ΣL = ${ex.sumL} mm, Σβ = ${biprFmt3(ex.sumY)} mm, ΣL² = ${ex.sumLL} mm², Σ(L·β) = ${biprFmt1(ex.sumLy)} mm²</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة مار بالأصل لنقاطك، وهو λ على d لأن عرض الهدبة يساوي λL على d","The slope of the best fit line through the origin through your points, which is lambda over d, because the fringe width equals lambda L over d")}</span><b dir="ltr">slope = Σ(L·β) / ΣL² = ${biprFmt1(ex.sumLy)} / ${ex.sumLL} = ${ex.slope.toFixed(6)} mm/mm</b></div>
   <div class="lab-xrow"><span>${T("تباعد المصدرين الافتراضيين من مرحلة العدسة: الوسط الهندسي لتباعدي صورتي الشق عند موضعي العدسة الحادين، لا الوسط الحسابي","The virtual source separation from the lens stage: the geometric mean of the two slit image separations at the two sharp lens positions, not the arithmetic mean")}</span><b dir="ltr">d = √(d1·d2) = √(${biprFmt3(ex.d1)} mm × ${biprFmt3(ex.d2)} mm) = ${biprFmt3(ex.dmm)} mm</b></div>
   <div class="lab-xrow"><span>${T("التعويض: الطول الموجي هو الميل في تباعد المصدرين، ويخرج بالمليمتر ثم يحوَّل إلى نانومتر","Substituting: the wavelength is the slope times the source separation, coming out in millimetres and then converted to nanometres")}</span><b dir="ltr">λ = slope × d = ${ex.slope.toFixed(6)} × ${biprFmt3(ex.dmm)} mm = ${(ex.slope*ex.dmm).toFixed(6)} mm = ${biprFmt1(ex.lamNm)} nm</b></div>
   <div class="lab-xrow"><span>${T("القيمة المعلنة على لوحة المصباح ونسبة خطأ مستخرجك عنها، وتباعد المصدرين الحقيقي لهذا المنشور","The stated value on the lamp plate and the percentage error of your extraction against it, and the true source separation of this biprism")}</span><b dir="ltr">λ stated = ${LAB_BIPR.LAM} nm (error ${ex.err.toFixed(2)}%) · d true = ${biprFmt3(sd.d)} mm</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="biprFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine97=b.samples.map((s2,i2)=>{
    const sd2=LAB_BIPR.SAMPLES[s2.ix0],e2x=biprExtract(s2.runs,s2.lensRuns,sd2);
    return T("المنشور ","Biprism ")+(i2+1)+": "+(e2x.ok?T("مكتمل، مستخرجه λ = ","complete, its extraction lambda = ")+biprFmt1(e2x.lamNm)+" nm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("مسافات محسوبة ","counted distances ")+e2x.gates.distinct+"/"+LAB_BIPR.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine97}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#biprFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows97=smp.runs.filter(r=>r.counted).map(r=>[r.L,r.beta]);window.LAB_REPORT={n:97,rows:rows97,cols:{L:["المسافة L (mm)","Distance L (mm)"],beta:["عرض الهدبة β (mm)","Fringe width β (mm)"]},meta:{runs:rows97.length,slope:+ex.slope.toFixed(6),d1:ex.d1,d2:ex.d2,dExt:+ex.dmm.toFixed(3),dTrue:sd.d,lamExt:+ex.lamNm.toFixed(1)},graph:{pts:ex.pts.map(p=>[p.L,p.beta])},result:{sym:"λ",value:+ex.lamNm.toFixed(1),unit:"nm",accepted:LAB_BIPR.LAM,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الطول الموجي لضوء الصوديوم بمنشور فرينل الثنائي: ركّبت "+sd.nameAr+" والطول الموجي المعلن على لوحة المصباح "+LAB_BIPR.LAM+" nm، وشغّلت المصباح فظهرت هدب التداخل على وجه الشاشة، وسحبت عربة الشاشة على السكة وسحبت علامتي القياس بيدك عبر عشر هدب مضيئة عند كل مسافة، فبنيت جدول عرض الهدبة β ضد المسافة L من قياساتك أنت. ثم وضعت الشاشة عند L = 1000 mm وأدخلت عدسة الإزاحة وسحبت عربتها حتى احتدت صورتا الشق عند موضعيها الحادين وقست تباعديهما d1 = "+biprFmt3(ex.d1)+" mm وd2 = "+biprFmt3(ex.d2)+" mm، فخرج تباعد المصدرين الافتراضيين بالوسط الهندسي d = "+biprFmt3(ex.dmm)+" mm. رسمت β ضد L فجاءت نقاطك على خط مستقيم مار بالأصل ميله "+ex.slope.toFixed(6)+" mm لكل mm، وعوّضت فخرج طولك الموجي المستخرج "+biprFmt1(ex.lamNm)+" nm ضد المعلن "+LAB_BIPR.LAM+" nm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: المنشور الثنائي يقسم جبهة الموجة نصفين فيصنع مصدرين افتراضيين متماسكين من مصدر واحد، وعرض الهدبة β يساوي λL على d، فميل الخط مع تباعد المصدرين من إزاحة العدسة يكشف طولًا موجيًا بجزء من المليون من المليمتر من عروض هدب بالمليمترات.",
      "You measured the wavelength of sodium light with the Fresnel biprism: you fitted "+sd.nameEn+" with the stated wavelength "+LAB_BIPR.LAM+" nm on the lamp plate, switched the lamp on and the interference fringes stood on the screen face, dragged the screen carriage along the rail and dragged the two measuring markers by hand across ten bright fringes at each distance, building your table of the fringe width beta against the distance L from your own measurements. Then you stood the screen at L = 1000 mm, inserted the displacement lens and dragged its carriage until the two slit images sharpened at its two sharp positions and measured their separations d1 = "+biprFmt3(ex.d1)+" mm and d2 = "+biprFmt3(ex.d2)+" mm, giving the virtual source separation by the geometric mean d = "+biprFmt3(ex.dmm)+" mm. You plotted beta against L and your points fell on a straight line through the origin whose slope is "+ex.slope.toFixed(6)+" mm per mm, and substituting gave your extracted wavelength of "+biprFmt1(ex.lamNm)+" nm against the stated "+LAB_BIPR.LAM+" nm, with an error of "+ex.err.toFixed(2)+" percent. The lesson: the biprism divides the wavefront in two and makes two coherent virtual sources from one source, and the fringe width beta equals lambda L over d, so the slope of the line with the source separation from the lens displacement reveals a wavelength of a millionth of a millimetre from fringe widths of millimetres.");
    completeExp(session.exp,score,explain);
    if(session._biprPaint)session._biprPaint();
  };
}

/* ---------- Exp 97 registration glue ---------- */
LAB_BENCH_BUILDERS[97]=buildBiprBench;
window.ORB_LAB_97={meta:{id:97,engine:"1.0"},
  mount:function(session){return buildBiprBench(session);},
  paintData:function(session){return paintBipr2Data(session);},
  extract:biprExtract,scene:bipr2SceneInner,smp:bipr2Smp,
  state:bipr2StateOf,BIPR:LAB_BIPR};
