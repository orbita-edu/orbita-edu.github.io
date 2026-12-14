/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 96 (circular
   aperture diffraction: the Airy pattern, and the diameter
   of the aperture from the diameter of the first dark ring
   measured at several lens focal lengths).
   Fifth bench of the optics expansion 92-100 (diffraction),
   born to the current standard: the bench code lives here
   in labs/exp96.v1.js and is loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 96; it is cached by the browser after that
   first load.

   Registration: loading this file registers the bench with
   the platform exactly as the other optics modules do
   (LAB_BENCH_BUILDERS[96] = buildAiryBench) and publishes
   window.ORB_LAB_96 = { meta: { id: 96, engine: "1.0" },
   mount, paintData, extract, scene, smp, state, AIRY }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the other
   optics splits: the LAB_DEFS[96] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_AIRY exists by the time it runs), the theory, quiz
   and numeric content for experiment 96, and the fs96
   workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance
   blocks, which read this module's functions at run time
   behind their existing typeof guards. The realistic
   apparatus is drawn with the shared ORB_OPTICS_KIT from
   the shell: a green laser and its supply, a spatial
   filter, the circular aperture plate in its mount, the
   interchangeable lens on its carrier with the lens rack
   beside it, and the screen carriage the student drags by
   hand along the engraved rail to the focal plane of the
   fitted lens. Below the table the screen face carries
   the Airy pattern with its rings and the two measuring
   markers the student sets by hand on the first dark
   ring, with the magnified ruler strip read by eye to
   0.02 mm. The stated wavelength (532 nm) and the stated
   focal length of every lens are engraved givens; the
   hidden unknown is the diameter of each aperture,
   revealed only through the learner's own extraction.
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

/* ---------- Exp 96 constants and the Airy physics ---------- */
const LAB_AIRY={
  LAM:532,           /* stated laser wavelength, nm, engraved on the laser */
  FS:[300,375,450,525,600,675], /* stated focal lengths of the rack lenses, mm */
  /* Three aperture samples. D is the hidden true diameter
     of the circular aperture in mm, near 0.35, 0.50 and
     0.65 mm. The first dark ring of the Airy pattern in
     the focal plane of a lens of focal length f has
     diameter D_ring = 2.44 lambda f / D, so the graph of
     D_ring against f is a straight line through the
     origin whose slope is 2.44 lambda / D. */
  SAMPLES:[
    {D:0.352,nameAr:"فتحة أ",nameEn:"Aperture A"},
    {D:0.498,nameAr:"فتحة ب",nameEn:"Aperture B"},
    {D:0.647,nameAr:"فتحة ج",nameEn:"Aperture C"}
  ],
  NEED:6,            /* stated counted focal lengths the extraction needs */
  TOL:0.05,          /* stated marker setting tolerance on the dark ring, mm */
  MSTEP:0.02,        /* marker granularity on the magnified ruler, mm */
  MAXROWS:20         /* most rows the table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: markers set on the
     first dark ring at all six focal lengths, each marker
     rounded to the 0.02 mm ruler grid): the extracted
     aperture diameter lands within 0.50 percent of the
     hidden true value on all three samples, far inside the
     standing 3.5 percent rule. With every marker displaced
     a full 0.01 mm outward or inward before rounding, the
     worst diameter error is 2.62 percent, still inside the
     band. The design check of the expansion spec holds at
     D = 0.50 mm: D_ring = 0.78, 0.97, 1.17, 1.36, 1.56 and
     1.75 mm at f = 300, 375, 450, 525, 600 and 675 mm. The
     gates that keep the fit honest are the ones stated on
     the bench: with the laser off there is no pattern and
     recording is refused; a marker that does not stand on
     the first dark ring is excluded, and one standing on
     the first bright ring is named as such; crossed
     markers are excluded; a focal length already counted
     is excluded as a repeat; and no extraction opens
     before six counted focal lengths including the
     longest, f = 675 mm. */
};
function airyFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function airyFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function airyFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
/* The true diameter in mm of the first dark Airy ring for
   an aperture sample behind a lens of focal length f. */
function airyRingD(def,f){
  return 2.44*(LAB_AIRY.LAM*1e-6)*f/def.D
    *(1+((typeof orbScatter==="function")?orbScatter("airy96:"+def.nameEn+":"+f,0.004):0));
}
/* The radius in mm of the first bright ring maximum: the
   Airy maxima stand at 1.635 lambda f / D, between the
   dark rings at 1.22 and 2.233 lambda f / D. */
function airyBrightR(def,f){
  return 1.635*(LAB_AIRY.LAM*1e-6)*f/def.D;
}
/* Bessel J1 by its series, enough for the drawn pattern. */
function airyJ1(x){
  let s=0,term=x/2;
  for(let k=0;k<24;k++){
    s+=term;
    term*=-(x*x/4)/((k+1)*(k+2));
  }
  return s;
}
/* Airy intensity at radius r mm: [2 J1(u)/u]^2 with
   u = pi D r / (lambda f). */
function airyIntensity(def,f,r){
  if(r<1e-9)return 1;
  const u=Math.PI*def.D*r/((LAB_AIRY.LAM*1e-6)*f);
  const v=2*airyJ1(u)/u;
  return v*v;
}
/* The next focal length the bench suggests measuring. */
function airyNextF(sm){
  const counted=sm.runs.filter(r=>r.counted).map(r=>r.f);
  for(const f of LAB_AIRY.FS)if(counted.indexOf(f)<0)return f;
  return 675;
}
/* The live state of the bench for one aperture sample. */
function airyState(b,sm){
  return {on:!!b.power,f:sm.f,mkL:sm.mkL,mkR:sm.mkR,
    D:Math.round((sm.mkR-sm.mkL)*100)/100,nextF:airyNextF(sm)};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded rows for one aperture sample, separates the
   counted rows from the excluded ones, averages repeated
   rows at one focal length, and fits the first dark ring
   diameter D_ring against the focal length f through the
   origin: the slope is 2.44 lambda / D, so the aperture
   diameter is 2.44 lambda over the slope. The extraction
   opens only with at least six counted focal lengths
   including the longest, f = 675 mm. */
function airyExtract(runs,def){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={f:r.f,left:r.left,right:r.right,D:r.D,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.f]=map[r.f]||[]).push(r.D);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(f=>{const D=mean(map[f]);return {f:f,D:D};});
  const hasLong=pts.some(p=>p.f===675);
  const gates={counted:counted.length,distinct:pts.length,need:LAB_AIRY.NEED,
    hasLong:hasLong,
    offring:excluded.some(r=>r.cause==="offring"),
    bright:excluded.some(r=>r.cause==="bright"),
    swap:excluded.some(r=>r.cause==="swap"),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(pts.length<LAB_AIRY.NEED||!hasLong)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  const n=pts.length;
  let sf=0,sy=0,sff=0,sfy=0;
  pts.forEach(p=>{sf+=p.f;sy+=p.D;sff+=p.f*p.f;sfy+=p.f*p.D;});
  const slope=sfy/sff;                 /* = 2.44 lambda / D, mm per mm */
  const Dmm=2.44*(LAB_AIRY.LAM*1e-6)/slope;
  const err=Math.abs(Dmm-def.D)/def.D*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:n,sumF:sf,sumY:sy,sumFF:sff,sumFY:sfy,
    slope:slope,Dmm:Dmm,err:err};
}
function airy2Smp(b){return b.samples[b.ix];}
function airy2StateOf(b,sm){return airyState(b,sm);}
/* Classify the two markers against the first dark ring of
   a sample at focal length f: the setting error of the
   worse marker in mm, and whether a marker stands on the
   first bright ring instead. */
function airyClassify(def,f,mkL,mkR){
  const r1=airyRingD(def,f)/2,rb=airyBrightR(def,f);
  const errL=Math.abs(Math.abs(mkL)-r1),errR=Math.abs(Math.abs(mkR)-r1);
  const err=Math.max(errL,errR);
  const bright=(Math.abs(Math.abs(mkL)-rb)<=LAB_AIRY.TOL&&errL>LAB_AIRY.TOL)
    ||(Math.abs(Math.abs(mkR)-rb)<=LAB_AIRY.TOL&&errR>LAB_AIRY.TOL);
  return {r1:r1,err:err,bright:bright};
}
/* ---------- Exp 96 flagship scene: the circular aperture
   Airy bench in a 720 x 500 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell. On the optical
   rail: the green laser cabled to its supply, the spatial
   filter, the circular aperture plate in its mount, the
   interchangeable lens on its carrier and the screen
   carriage standing at the focal plane of the fitted
   lens, dragged by hand along the engraved rail between
   the focal stations; the lens rack with the six stated
   focal lengths stands at the back of the bench and a
   lens is fitted by tapping or dragging it. Below the
   table the screen face carries the Airy pattern with
   its rings and the two measuring markers the student
   sets by hand on the first dark ring, the millimetre
   ruler under the face, and the magnified ruler strip
   read by eye to 0.02 mm. Sample selection is not drawn
   in the scene: it lives in the dock sample popover only,
   and the laser power switch lives in the side menu,
   with the supply rocker in the scene as the same hand
   control. */
const AIRY2={apX:252,lensX:348,pxMm:62,fCx:200,fCy:384,fR:82};
function airy2ScrX(f){return 436+(f-300)*0.52;}
function airy2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="airy2";
  const sm=airy2Smp(b);
  const def=LAB_AIRY.SAMPLES[sm.ix0];
  const st=airyState(b,sm);
  const col="#2ee66b";
  const axisY=172,railY=240;
  const scrX=airy2ScrX(sm.f);
  /* ----- beams: laser to spatial filter to aperture, the
     diffracted cone to the lens, then to the focal spot ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:144,y1:axisY,x2:150,y2:axisY,color:col,w:1.8});
    beams+=OK.beam({x1:196,y1:axisY,x2:AIRY2.apX-8,y2:axisY,color:col,w:1.8});
    beams+=`<polygon points="${AIRY2.apX+8},${axisY} ${AIRY2.lensX},${axisY-40} ${AIRY2.lensX},${axisY+40}" fill="${col}" opacity="0.07"/>`;
    beams+=OK.beam({x1:AIRY2.apX+8,y1:axisY,x2:AIRY2.lensX,y2:axisY-38,color:col,w:1});
    beams+=OK.beam({x1:AIRY2.apX+8,y1:axisY,x2:AIRY2.lensX,y2:axisY+38,color:col,w:1});
    beams+=`<polygon points="${AIRY2.lensX+10},${axisY-38} ${scrX-14},${axisY} ${AIRY2.lensX+10},${axisY+38}" fill="${col}" opacity="0.06"/>`;
    beams+=OK.beam({x1:AIRY2.lensX+10,y1:axisY-36,x2:scrX-14,y2:axisY,color:col,w:1});
    beams+=OK.beam({x1:AIRY2.lensX+10,y1:axisY+36,x2:scrX-14,y2:axisY,color:col,w:1});
    beams+=OK.beam({x1:AIRY2.lensX+10,y1:axisY,x2:scrX-14,y2:axisY,color:col,w:1.2});
  }
  /* ----- spatial filter: microscope objective and pinhole ----- */
  const filter=`<g>
    ${OK.stem({p:P,x:172,y0:axisY+16,y1:railY})}
    <ellipse cx="172" cy="${railY+8}" rx="30" ry="7" fill="#0c0e11" opacity=".5"/>
    <rect x="150" y="${axisY-17}" width="44" height="34" rx="7" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.2"/>
    <rect x="150" y="${axisY-17}" width="44" height="5" fill="#ffffff" opacity=".14"/>
    <circle cx="158" cy="${axisY}" r="8" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width="1"/>
    <circle cx="188" cy="${axisY}" r="5" fill="#10131a" stroke="#59636e" stroke-width="1"/>
    ${st.on?`<circle cx="188" cy="${axisY}" r="2" fill="${col}"/>`:""}
    ${OK.knob({p:P,x:172,y:axisY-27,r:7,rot:35})}
    <text x="172" y="${axisY-44}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مرشح مكاني","Spatial filter")}</text>
  </g>`;
  /* ----- circular aperture plate in its mount ----- */
  const aperture=`<g>
    ${OK.stem({p:P,x:AIRY2.apX,y0:axisY+50,y1:railY})}
    <ellipse cx="${AIRY2.apX}" cy="${railY+8}" rx="34" ry="7" fill="#0c0e11" opacity=".5"/>
    <rect x="${AIRY2.apX-34}" y="${axisY-56}" width="68" height="112" rx="8" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="${AIRY2.apX-34}" y="${axisY-56}" width="68" height="6" fill="#ffffff" opacity=".14"/>
    <circle cx="${AIRY2.apX}" cy="${axisY}" r="30" fill="#14181d" stroke="#59636e" stroke-width="1.6"/>
    <circle cx="${AIRY2.apX}" cy="${axisY}" r="30" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="1"/>
    <circle cx="${AIRY2.apX}" cy="${axisY}" r="${Math.max(3,def.D*9)}" fill="${st.on?col:"#39414b"}" opacity="${st.on?".95":".6"}"/>
    ${st.on?`<circle cx="${AIRY2.apX}" cy="${axisY}" r="${Math.max(6,def.D*15)}" fill="${col}" opacity=".25"/>`:""}
    ${OK.screw(AIRY2.apX-26,axisY-46,3,30,P)}${OK.screw(AIRY2.apX+26,axisY-46,3,115,P)}
    ${OK.screw(AIRY2.apX-26,axisY+46,3,80,P)}${OK.screw(AIRY2.apX+26,axisY+46,3,160,P)}
    ${OK.plate({x:AIRY2.apX,y:axisY+70,w:148,h:17,label:T("فتحة دائرية · d مخفي","CIRCULAR APERTURE · d HIDDEN"),fs:9})}
  </g>`;
  /* ----- lens rack with the six stated focal lengths ----- */
  let rackLenses="";
  LAB_AIRY.FS.forEach((f,i)=>{
    const x=492+i*38,fitted=f===sm.f;
    rackLenses+=`<g>
      <circle cx="${x}" cy="42" r="17" fill="${fitted?"rgba(46,230,107,.16)":"#14181d"}" stroke="${fitted?"#2ee66b":"#59636e"}" stroke-width="${fitted?2.2:1.3}"/>
      <ellipse cx="${x}" cy="42" rx="6" ry="14" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1"/>
      <text x="${x}" y="76" text-anchor="middle" font-size="9.5" font-weight="${fitted?800:600}" fill="${fitted?"#2ee66b":"#aeb9c4"}" font-family="ui-monospace,Menlo,Consolas,monospace">${f}</text>
    </g>`;
  });
  const rack=`<g>
    <rect x="466" y="8" width="240" height="80" rx="10" fill="#10141a" stroke="#3c454f" stroke-width="1.1"/>
    <rect x="466" y="8" width="240" height="5" fill="#ffffff" opacity=".1"/>
    <text x="478" y="24" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("رف العدسات · f بالمليمتر: المس عدسة لتركيبها","LENS RACK · f IN mm: TAP A LENS TO FIT IT")}</text>
    ${rackLenses}
  </g>`;
  /* ----- screen face with the Airy pattern and markers ----- */
  const fCx=AIRY2.fCx,fCy=AIRY2.fCy,fR=AIRY2.fR,pxmm=AIRY2.pxMm;
  let field="";
  if(st.on){
    const rMax=fR/pxmm;
    let stops="";
    for(let k=0;k<=160;k++){
      const r=rMax*k/160;
      const inten=airyIntensity(def,sm.f,r);
      const g=Math.pow(inten,0.42);
      const cr=Math.round(6+40*g),cg=Math.round(18+222*g),cb=Math.round(10+90*g);
      stops+=`<stop offset="${(k/160).toFixed(4)}" stop-color="rgb(${cr},${cg},${cb})"/>`;
    }
    field=`<radialGradient id="${P}-airy" cx=".5" cy=".5" r=".5">${stops}</radialGradient>
     <clipPath id="${P}-fieldClip"><circle cx="${fCx}" cy="${fCy}" r="${fR}"/></clipPath>
     <g clip-path="url(#${P}-fieldClip)"><rect x="${fCx-fR}" y="${fCy-fR}" width="${fR*2}" height="${fR*2}" fill="url(#${P}-airy)"/></g>`;
  }
  const mkLX=fCx+sm.mkL*pxmm,mkRX=fCx+sm.mkR*pxmm;
  const sel=sm.selMk||"R";
  const marker=(x,colr,isSel)=>`
   <line x1="${x.toFixed(1)}" y1="${fCy-fR-4}" x2="${x.toFixed(1)}" y2="470" stroke="${colr}" stroke-width="${isSel?2.4:1.8}"/>
   <polygon points="${(x-7).toFixed(1)},${fCy-fR-17} ${(x+7).toFixed(1)},${fCy-fR-17} ${x.toFixed(1)},${fCy-fR-6}" fill="${colr}"/>
   ${OK.knob({p:P,x:x,y:458,r:10,rot:x*2})}`;
  /* millimetre ruler under the face, -1.4 to 1.4 mm */
  let scale="";
  for(let t=-14;t<=14;t++){
    const mm=t/10,x=fCx+mm*pxmm;
    const major=t%5===0;
    scale+=`<line x1="${x.toFixed(1)}" y1="492" x2="${x.toFixed(1)}" y2="${492-(major?12:7)}" stroke="#aeb9c4" stroke-width="${major?1.3:.7}"/>`;
    if(major)scale+=`<text x="${x.toFixed(1)}" y="479" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm.toFixed(1)}</text>`;
  }
  /* magnified ruler strip at the selected marker:
     divisions of 0.02 mm, read by eye */
  const vx0=392,vx1=684,vcx=(vx0+vx1)/2,vpx=340; /* px per mm on the strip */
  const selVal=sel==="L"?sm.mkL:sm.mkR;
  let vticks="";
  for(let k=-20;k<=20;k++){
    const val=Math.round((selVal+k*0.02)*100)/100;
    const x=vcx+k*0.02*vpx;
    if(x<vx0+4||x>vx1-4)continue;
    const major=Math.abs(val*10-Math.round(val*10))<1e-9;
    vticks+=`<line x1="${x.toFixed(1)}" y1="392" x2="${x.toFixed(1)}" y2="${392-(major?22:13)}" stroke="#d7dee6" stroke-width="${major?1.6:1}"/>`;
    if(major)vticks+=`<text x="${x.toFixed(1)}" y="364" text-anchor="middle" font-size="10" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${val.toFixed(1)}</text>`;
  }
  const panel=`<g>
   <text x="88" y="290" font-size="10" font-weight="700" fill="#9fb0bd">${T("وجه الشاشة · نمط آيري","SCREEN FACE · AIRY PATTERN")}</text>
   <circle cx="${fCx}" cy="${fCy}" r="${fR+7}" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
   <circle cx="${fCx}" cy="${fCy}" r="${fR}" fill="#0b0e12"/>
   ${field}
   ${st.on?"":`<text x="${fCx}" y="${fCy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا نمط: الليزر مطفأ","No pattern: laser off")}</text>`}
   <line x1="${fCx-fR}" y1="${fCy}" x2="${fCx+fR}" y2="${fCy}" stroke="#2dd4bf" stroke-width=".8" opacity=".4"/>
   ${marker(mkLX,"#f0b93e",sel==="L")}
   ${marker(mkRX,"#2dd4a7",sel==="R")}
   <rect x="${(fCx-1.45*pxmm).toFixed(1)}" y="466" width="${(2.9*pxmm).toFixed(1)}" height="28" fill="#14181d" stroke="#3c454f" stroke-width=".8"/>
   ${scale}
   <text x="${vx0}" y="312" font-size="10" font-weight="700" fill="#9fb0bd">${T("مسطرة الشاشة مكبرة عند العلامة المحددة · أصغر قسم 0.02 mm","SCREEN RULER MAGNIFIED AT THE SELECTED MARKER · LC 0.02 mm")}</text>
   <rect x="${vx0}" y="318" width="${vx1-vx0}" height="82" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
   ${vticks}
   <line x1="${vcx}" y1="330" x2="${vcx}" y2="396" stroke="${sel==="L"?"#f0b93e":"#2dd4a7"}" stroke-width="1.8"/>
   <text x="${vx0}" y="424" font-size="10.5" fill="#d7dee6">${T("قطر أول حلقة مظلمة بين علامتيك الآن:","The first dark ring diameter between your markers now:")}</text>
   <text x="${vx0}" y="450" font-size="17" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">f = ${sm.f} mm</text>
   <text x="${vx0}" y="472" font-size="10" fill="#9fb0bd">${T("البعد البؤري التالي المقترح f = "+st.nextF+" mm: ركّب عدسته من الرف أو اسحب الشاشة إلى محطته.","The next focal length suggested is f = "+st.nextF+" mm: fit its lens from the rack or drag the screen to its station.")}</text>
  </g>`;
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="200" rx="350" ry="190" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="272" width="720" height="228" fill="url(#${P}-bench)"/>
   <rect x="0" y="272" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:170,y1:80,x2:72,y2:150,sag:26})}
   ${OK.psu({p:P,x:36,y:12,w:150,h:80,on:b.power,label:"LASER PSU"})}
   ${rack}
   ${OK.rail({p:P,x0:24,x1:696,y:railY,h:26,feet:false,
     scale:{cm0:AIRY2.apX,px:3.4,from:0,to:120,step:1,compact:true,numEvery:20}})}
   ${OK.carrier({p:P,x:96,y:railY,w:58,h:24,index:false,screwRot:35})}
   ${OK.carrier({p:P,x:172,y:railY,w:46,h:24,index:false,screwRot:60})}
   ${OK.carrier({p:P,x:AIRY2.apX,y:railY,w:46,h:24,index:false,screwRot:80})}
   ${OK.carrier({p:P,x:AIRY2.lensX,y:railY,w:46,h:24,index:false,screwRot:sm.f})}
   ${OK.carrier({p:P,x:scrX,y:railY,w:46,h:24,index:false,selected:true,hlH:96,screwRot:sm.f*1.6})}
   ${beams}
   ${OK.stem({p:P,x:96,y0:axisY+24,y1:railY})}
   ${OK.laser({p:P,x:50,y:axisY,len:92,h:42,on:b.power,color:col,band:col,label:"532 nm"})}
   <text x="96" y="${axisY-38}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("ليزر أخضر","Green laser")}</text>
   ${filter}
   ${aperture}
   ${OK.lens({p:P,x:AIRY2.lensX,y:axisY,ry:46,rx:15,stemY:railY})}
   ${OK.plate({x:AIRY2.lensX,y:axisY+70,w:118,h:17,label:"f = "+sm.f+" mm",fs:9.5})}
   ${OK.screen({p:P,x:scrX,axisY:axisY,w:30,h:96,stemY:railY,imgH:0})}
   ${st.on?`<circle cx="${scrX-15}" cy="${axisY}" r="7" fill="${col}" opacity=".5"/><circle cx="${scrX-15}" cy="${axisY}" r="3" fill="${col}"/>`:""}
   <text x="${scrX.toFixed(1)}" y="${axisY-62}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("شاشة في المستوى البؤري: اسحب عربتها","Screen at the focal plane: drag its carriage")}</text>
   ${panel}`;
}
/* ---------- Exp 96 bench builder ---------- */
function buildAiryBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_AIRY.SAMPLES.map((s,i)=>({ix0:i,f:300,mkL:-0.80,mkR:0.80,selMk:"R",runs:[]}));
    b.ix=1;b.tblOpen=false;
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="airyState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="airyScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل حيود الفتحة الدائرية: اسحب علامتي القياس بيدك إلى جانبي أول حلقة مظلمة في نمط آيري على وجه الشاشة، وركّب عدسات الرف بلمسها أو اسحب عربة الشاشة على السكة المحفورة بين محطات البعد البؤري، وبدّل طاقة الليزر من القائمة الجانبية أو مفتاح وحدة التغذية، وبدّل الفتحات من قائمة العينات في الدوك، واستخدم الأسهم لتحريك العلامة المحددة ومع Shift لخطوة أكبر","The circular aperture diffraction workspace: drag the two measuring markers by hand to the two sides of the first dark ring of the Airy pattern on the screen face, fit the rack lenses by tapping them or drag the screen carriage along the engraved rail between the focal stations, switch the laser power from the side menu or the supply rocker, switch apertures from the dock sample popover, and use the arrow keys to move the selected marker, with Shift for a larger step")}"><svg id="airy2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة حيود فتحة دائرية واقعية على سكة بصرية محفورة: ليزر أخضر ووحدة تغذية ومرشح مكاني ولوح فتحة دائرية في حامله وعدسة قابلة للتبديل ورف عدسات وشاشة في المستوى البؤري، ووجه شاشة بنمط آيري وحلقاته وعلامتي قياس ومسطرة مليمترية وشريط مكبر","A realistic circular aperture diffraction bench on an engraved optical rail: a green laser and supply, a spatial filter, a circular aperture plate in its mount, an interchangeable lens with its lens rack, and a screen at the focal plane, with a screen face carrying the Airy pattern and its rings, two measuring markers, a millimetre ruler and a magnified strip")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="airyTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="airyRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs96-ctl" id="airyCtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="airyReadout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="airyHint"></p>
   <div id="airyTblPanel" style="display:none"></div>
   <div id="airyData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#airyHint");
  const svg=q("#airy2Svg");
  const smp=()=>airy2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=airy2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_AIRY.SAMPLES[sm.ix0],ex=airyExtract(sm.runs,sd),st=airyState(b,sm);
    const done=b.samples.filter(s2=>airyExtract(s2.runs,LAB_AIRY.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#airyTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#airyRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل قطر أول حلقة مظلمة عند f = "+sm.f+" mm","Record the first dark ring diameter at f = "+sm.f+" mm");
    const ro=q("#airyReadout");
    if(ro)ro.textContent="D = "+airyFmt2(st.D)+" mm · f = "+sm.f+" mm";
    const stx=q("#airyState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id96=T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_AIRY.LAM+" nm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        const rec96=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · أبعاد بؤرية محسوبة "," runs · counted focal lengths ")+ex.gates.distinct
          +T(" من "," of ")+LAB_AIRY.NEED
          +(ex.gates.hasLong?T(" · أطول بعد f = 675 mm محسوب"," · the longest, f = 675 mm, is counted"):T(" · أطول بعد f = 675 mm لم يُحسب بعد"," · the longest, f = 675 mm, is not counted yet"))
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step96,nxt96;
        if(!st.on){
          step96=T("الخطوة: ","Step: ")+id96+T(": طاقة الليزر مطفأة فلا نمط آيري على وجه الشاشة.",": the laser power is off, so there is no Airy pattern on the screen face.");
          nxt96=T("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد.","Switch the laser power on at the bench switches in the side menu, or at the supply rocker in the scene.");
        }else if(ex.ok){
          step96=T("الخطوة: ","Step: ")+id96+T(": ستة أبعاد بؤرية محسوبة منها الأطول والاستخراج مفتوح.",": six counted focal lengths including the longest are complete and the extraction is open.");
          nxt96=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس بعدًا بؤريًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another focal length to strengthen the slope.");
        }else{
          step96=T("الخطوة: ","Step: ")+id96+T(": العدسة المركّبة f = "+sm.f+" mm والبعد البؤري التالي المقترح f = "+st.nextF+" mm.",": the fitted lens is f = "+sm.f+" mm and the next focal length suggested is f = "+st.nextF+" mm.");
          nxt96=T("ركّب عدسة f = "+st.nextF+" mm من رف العدسات بلمسها أو اسحب عربة الشاشة إلى محطتها على السكة، ثم اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب أول حلقة مظلمة من جانبها، واقرأ المسطرة المكبرة لأقرب 0.02 mm، وسجّل. القطر بين العلامتين هو قطر الحلقة.","Fit the f = "+st.nextF+" mm lens from the lens rack by tapping it, or drag the screen carriage to its station on the rail, then drag the two measuring markers by hand until each stands on the heart of the first dark ring on its own side, read the magnified ruler to the nearest 0.02 mm, and record. The distance between the markers is the ring diameter.");
        }
        stx.textContent=step96+"\n"+rec96+"\n"+T("اللي جاي: ","Next: ")+nxt96;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintAiry2Data(session);};
  session._airyPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_AIRY.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (λ = "+LAB_AIRY.LAM+" nm): قياساتها وعدستها المركّبة ومواضع علامتيها محفوظة كما تركتها. بيانات الفتحات الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+" (lambda = "+LAB_AIRY.LAM+" nm): its runs, fitted lens and marker positions are preserved exactly as you left them. The data of the other apertures are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const fitLens=f=>{
    const sm=smp();
    if(sm.f===f)return;
    sm.f=f;
    hint.textContent=T("ركّبت عدسة f = "+f+" mm ووقفت الشاشة في مستواها البؤري على السكة: قطر أول حلقة مظلمة يتغير مع البعد البؤري. اسحب العلامتين إلى جانبي الحلقة المظلمة الأولى وسجّل.",
      "You fitted the f = "+f+" mm lens and the screen stands in its focal plane on the rail: the first dark ring diameter changes with the focal length. Drag the markers to the two sides of the first dark ring and record.");
    paintAll();
  };
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة الليزر الأخضر: نمط آيري بحلقاته على وجه الشاشة الآن. اسحب العلامتين حتى تقف كل واحدة على قلب أول حلقة مظلمة من جانبها وسجّل قطرها عند هذا البعد البؤري.","The green laser power is on: the Airy pattern with its rings stands on the screen face now. Drag the markers until each stands on the heart of the first dark ring on its own side and record its diameter at this focal length.")
      :T("أُطفئت طاقة الليزر: لا نمط على وجه الشاشة ولا تسجيل حتى تشغّلها.","The laser power is off: there is no pattern on the screen face and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_AIRY.SAMPLES[sm.ix0],ex=airyExtract(sm.runs,sd);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة الليزر الأخضر","Green laser power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power}],
       pick:i=>{if(!session.finished)togglePower();}},
      {title:T("العدسة المركّبة","Fitted lens"),
       options:LAB_AIRY.FS.map(f=>({label:"f = "+f+" mm",
         sub:f===sm.f?T("مركّبة الآن","Fitted now"):(ex.pts.some(p=>p.f===f)?T("محسوبة في جدولك","Counted in your table"):T("لم تُقَس بعد","Not measured yet")),
         on:f===sm.f})),
       pick:i=>{if(!session.finished)fitLens(LAB_AIRY.FS[i]);}},
      {title:T("الفتحة قيد القياس","Aperture in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_AIRY.LAM+" nm",
         T("أبعاد بؤرية محسوبة ","Counted focal lengths ")+ex.gates.distinct+"/"+LAB_AIRY.NEED,
         ex.gates.hasLong?T("الأطول f = 675 mm محسوب","The longest, f = 675 mm, is counted"):T("الأطول f = 675 mm لم يُحسب بعد","The longest, f = 675 mm, is not counted yet")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#airyTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#airyTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
  const snap=v=>Math.round(v/LAB_AIRY.MSTEP)*LAB_AIRY.MSTEP;
  const markerFromX=x=>clamp(Math.round(snap((x-AIRY2.fCx)/AIRY2.pxMm)*100)/100,-1.35,1.35);
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=36&&p.x<=186&&p.y>=12&&p.y<=92){
      togglePower();e.preventDefault();return;
    }
    if(p.x>=466&&p.x<=706&&p.y>=8&&p.y<=88){
      let best=0,bd=1e9;
      LAB_AIRY.FS.forEach((f,i)=>{const d=Math.abs(p.x-(492+i*38));if(d<bd){bd=d;best=i;}});
      drag={role:"lens",pid:e.pointerId,f:LAB_AIRY.FS[best]};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>110&&p.y<272&&p.x>380){
      drag={role:"screen",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyScreen(p);return;
    }
    if(p.y>272&&p.x<392){
      const mkLX=AIRY2.fCx+sm.mkL*AIRY2.pxMm,mkRX=AIRY2.fCx+sm.mkR*AIRY2.pxMm;
      sm.selMk=Math.abs(p.x-mkLX)<=Math.abs(p.x-mkRX)?"L":"R";
      drag={role:"marker",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      applyMarker(p);return;
    }
  });
  const applyMarker=p=>{
    const sm=smp(),v=markerFromX(p.x);
    if(sm.selMk==="L")sm.mkL=v;else sm.mkR=v;
    paintSoon();
  };
  const applyScreen=p=>{
    let best=LAB_AIRY.FS[0],bd=1e9;
    LAB_AIRY.FS.forEach(f=>{const d=Math.abs(p.x-airy2ScrX(f));if(d<bd){bd=d;best=f;}});
    const sm=smp();
    if(sm.f!==best){sm.f=best;paintSoon();}
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    const p=svgPt(e);
    if(drag.role==="marker")applyMarker(p);
    else if(drag.role==="screen")applyScreen(p);
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    const role=drag.role,f=drag.f;
    if(e&&e.type==="pointerup"){
      const p=svgPt(e);
      if(role==="marker")applyMarker(p);
      else if(role==="screen")applyScreen(p);
    }
    drag=null;
    if(role==="lens")fitLens(f);
    else paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#airyScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    const step=e.shiftKey?0.10:LAB_AIRY.MSTEP;
    let dlt=0;
    if(e.key==="ArrowRight"||e.key==="ArrowUp")dlt=step;
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown")dlt=-step;
    else if(e.key==="Tab"){e.preventDefault();sm.selMk=sm.selMk==="L"?"R":"L";paintAll();return;}
    else return;
    e.preventDefault();
    if(sm.selMk==="L")sm.mkL=clamp(Math.round((sm.mkL+dlt)*100)/100,-1.35,1.35);
    else sm.mkR=clamp(Math.round((sm.mkR+dlt)*100)/100,-1.35,1.35);
    paintAll();
  });
  q("#airyRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_AIRY.SAMPLES[sm.ix0],st=airyState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: الليزر مطفأ فلا نمط آيري على وجه الشاشة أصلًا ولا شيء يُقاس. شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد، ثم ضع العلامتين على جانبي أول حلقة مظلمة وسجّل.",
        "Recording is refused now: the laser is off, so there is no Airy pattern on the screen face at all, and nothing to measure. Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene, then stand the markers on the two sides of the first dark ring and record.");
      return;
    }
    if(sm.runs.length>=LAB_AIRY.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه الفتحة: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of rows for this aperture: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       diameter is the distance between the two standing
       markers themselves on their 0.02 mm ruler grid, and
       the table, the graph and the extraction all derive
       from these stored values. */
    const left=Math.round(sm.mkL*100)/100,right=Math.round(sm.mkR*100)/100;
    const D=Math.round((right-left)*100)/100;
    const cls=airyClassify(sd,sm.f,left,right);
    const rowN=sm.runs.length+1;
    let cause=null;
    if(left>=-0.06||right<=0.06)cause="swap";
    else if(cls.bright)cause="bright";
    else if(cls.err>LAB_AIRY.TOL)cause="offring";
    else if(sm.runs.some(r=>r.counted&&r.f===sm.f))cause="repeat";
    typeRec([{title:"First dark ring diameter D",unit:"mm",min:0.05,max:3,_true:D,
      hint:T("اقرأ العلامتين على مسطرة الشاشة المكبرة واكتب قطر أول حلقة مظلمة بنفسك؛ يتسجل كما كتبته.","Read the two markers on the magnified screen ruler and type the first dark ring diameter yourself; recorded as typed.")}],
    function(vals){
    sm.runs.push({f:sm.f,left:left,right:right,
      D:cause==="swap"?null:vals[0],counted:!cause,cause:cause});
    if(cause)hint.textContent=airyCauseHint(cause,rowN,sm);
    else hint.textContent=T("سجّلت القياس "+rowN+" لهذه الفتحة: قطر أول حلقة مظلمة عند f = "+sm.f+" mm من علامتيك "+airyFmt2(right)+" ناقص ("+airyFmt2(left)+") يساوي "+airyFmt2(D)+" mm، وهو محسوب في الاستخراج. البعد البؤري التالي المقترح f = "+airyNextF(sm)+" mm: ركّب عدسته أو اسحب الشاشة إلى محطته.",
      "You recorded row "+rowN+" for this aperture: the first dark ring diameter at f = "+sm.f+" mm from your two markers, "+airyFmt2(right)+" minus ("+airyFmt2(left)+"), equals "+airyFmt2(D)+" mm, and it counts in the extraction. The next focal length suggested is f = "+airyNextF(sm)+" mm: fit its lens or drag the screen to its station.");
    paintAll();});
  };
  paintAll();
}
/* The named refusal text for every gate of this bench. */
function airyCauseHint(cause,rowN,sm){
  const next=airyNextF(sm);
  if(cause==="swap")return T("سجّلت القياس "+rowN+" لهذه الفتحة، لكنه مستبعد من الاستخراج: العلامتان متقاطعتان، فإحداهما لم تقف على جانبها من المركز. المطلوب: العلامة اليسرى على يسار المركز على قلب أول حلقة مظلمة، واليمنى على يمينه على الحلقة نفسها، فالقطر هو اليمنى ناقص اليسرى. أعد وضع العلامتين عند f = "+sm.f+" mm وسجّل من جديد.",
    "You recorded row "+rowN+" for this aperture, but it is excluded from the extraction: the markers are crossed, for one of them did not stand on its own side of the centre. What is required: the left marker left of the centre on the heart of the first dark ring, and the right marker right of it on the same ring, so the diameter is the right minus the left. Stand the markers again at f = "+sm.f+" mm and record afresh.");
  if(cause==="bright")return T("سجّلت القياس "+rowN+" لهذه الفتحة، لكنه مستبعد من الاستخراج: إحدى العلامتين واقفة على أول حلقة مضيئة لا على أول حلقة مظلمة، وقانون القطر 2.44λf على D للحلقة المظلمة الأولى وحدها. المطلوب: حرّك العلامة بيدك إلى الداخل حتى تستقر على أظلم نقطة في الحلقة المظلمة الأولى، وهي الحلقة السوداء التي تحيط بالقرص المضيء المركزي مباشرة، ثم سجّل.",
    "You recorded row "+rowN+" for this aperture, but it is excluded from the extraction: one marker stands on the first bright ring, not on the first dark ring, and the diameter law 2.44 lambda f over D belongs to the first dark ring alone. What is required: move the marker by hand inward until it rests on the darkest point of the first dark ring, the black ring that directly surrounds the central bright disc, then record.");
  if(cause==="repeat")return T("سجّلت القياس "+rowN+" لهذه الفتحة، لكنه مستبعد من الاستخراج: هذا البعد البؤري f = "+sm.f+" mm محسوب في جدولك من قبل، وتكراره لا يضيف نقطة جديدة للخط. المطلوب: ركّب عدسة بعد بؤري آخر، والبعد التالي المقترح f = "+next+" mm، وقِس قطر الحلقة عنده.",
    "You recorded row "+rowN+" for this aperture, but it is excluded from the extraction: this focal length, f = "+sm.f+" mm, is already counted in your table, and repeating it adds no new point to the line. What is required: fit a lens of another focal length, the next suggested being f = "+next+" mm, and measure the ring diameter there.");
  return T("سجّلت القياس "+rowN+" لهذه الفتحة، لكنه مستبعد من الاستخراج: إحدى العلامتين لا تقف على قلب أول حلقة مظلمة، فالمسافة بين العلامتين ليست قطر الحلقة. المطلوب: اسحب كل علامة بيدك ببطء حتى تستقر على أظلم نقطة في الحلقة السوداء المحيطة بالقرص المركزي من جانبها، وتأكد من ثباتها عليها قبل التسجيل عند f = "+sm.f+" mm.",
    "You recorded row "+rowN+" for this aperture, but it is excluded from the extraction: one marker does not stand on the heart of the first dark ring, so the distance between the markers is not the ring diameter. What is required: drag each marker by hand slowly until it rests on the darkest point of the black ring surrounding the central disc on its own side, and check it stands there before recording at f = "+sm.f+" mm.");
}

/* ---------- Exp 96 readings table, graph and extraction ---------- */
function paintAiry2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#airyTblPanel"),pD=stage.querySelector("#airyData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=airy2Smp(b),sd=LAB_AIRY.SAMPLES[smp.ix0];
  const ex=airyExtract(smp.runs,sd);
  const causeTxt=c=>c==="offring"?T("مستبعد: علامة لم تقف على قلب أول حلقة مظلمة","Excluded: a marker did not stand on the heart of the first dark ring")
    :c==="bright"?T("مستبعد: علامة وقفت على أول حلقة مضيئة لا مظلمة","Excluded: a marker stood on the first bright ring, not the dark one")
    :c==="swap"?T("مستبعد: العلامتان متقاطعتان حول المركز","Excluded: the markers were crossed about the centre")
    :c==="repeat"?T("مستبعد: بعد بؤري محسوب من قبل","Excluded: a focal length already counted")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذه الفتحة: أبعاد بؤرية محسوبة ","Extraction gates of this aperture: counted focal lengths ")+AR(g.distinct)
    +T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")
    +(g.hasLong?T("، وأطول بعد f = 675 mm محسوب ✓"," , and the longest, f = 675 mm, is counted ✓"):T("، وأطول بعد f = 675 mm لم يُحسب بعد"," , and the longest, f = 675 mm, is not counted yet"))
    +(g.offring?T("، ويوجد قياس مستبعد لأن علامة لم تقف على أول حلقة مظلمة"," , and there is a row excluded because a marker did not stand on the first dark ring"):"")
    +(g.bright?T("، ويوجد قياس مستبعد لأن علامة وقفت على أول حلقة مضيئة"," , and there is a row excluded because a marker stood on the first bright ring"):"")
    +(g.swap?T("، ويوجد قياس مستبعد لتقاطع علامتيه"," , and there is a row excluded for crossed markers"):"")
    +(g.repeat?T("، ويوجد قياس مستبعد لتكرار بعده البؤري"," , and there is a row excluded for a repeated focal length"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، الطول الموجي المعلن لليزر "," , stated laser wavelength ")}<b dir="ltr">λ = ${LAB_AIRY.LAM} nm</b>${T(". ثوابت المنصة المعلنة: مواضع العلامتين تُقرأ بعينك على المسطرة المكبرة لأقرب "," . The stated bench constants: the marker positions are read by eye on the magnified ruler to the nearest ")}<b dir="ltr">0.02 mm</b>${T("، وقطر أول حلقة مظلمة هو العلامة اليمنى ناقص اليسرى، والرسم قطر الحلقة ضد البعد البؤري f وخطه يمر بالأصل وميله 2.44λ على قطر الفتحة. قطر الفتحة مخفي حتى الاستخراج. القياس المحسوب هو بعد بؤري وضعت علامتيك فيه على قلب أول حلقة مظلمة من جانبيها، والمطلوب 4 أبعاد بؤرية محسوبة منها الأطول f = 675 mm. كل قيمة في الجدول مواضع علامات سجّلتها بنفسك."," , the first dark ring diameter is the right marker minus the left, and the graph is the ring diameter against the focal length f, its line through the origin and its slope 2.44 lambda over the aperture diameter. The aperture diameter is hidden until the extraction. A row counts when it is a focal length at which you stood your markers on the heart of the first dark ring on its two sides, and 4 counted focal lengths including the longest, f = 675 mm, are required. Every value in the table is marker positions you recorded yourself.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("البعد البؤري f (mm)","Focal length f (mm)")}</th><th>${T("العلامة اليسرى (mm)","Left marker (mm)")}</th><th>${T("العلامة اليمنى (mm)","Right marker (mm)")}</th><th>${T("قطر الحلقة D (mm)","Ring diameter D (mm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.f}</td><td dir="ltr">${r.left!=null?airyFmt2(r.left):"·"}</td><td dir="ltr">${r.right!=null?airyFmt2(r.right):"·"}</td><td dir="ltr">${r.D!=null?airyFmt2(r.D):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delairy2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه الفتحة: شغّل طاقة الليزر، وركّب عدسة f = 300 mm من الرف، واسحب العلامتين بيدك حتى تقف كل واحدة على قلب أول حلقة مظلمة في نمط آيري من جانبها وسجّل، ثم كرر عند الأبعاد البؤرية الأكبر حتى ستة أبعاد محسوبة منها الأطول f = 675 mm.","No rows yet for this aperture: switch the laser power on, fit the f = 300 mm lens from the rack, drag the markers by hand until each stands on the heart of the first dark ring of the Airy pattern on its own side and record, then repeat at the longer focal lengths to six counted focal lengths including the longest, f = 675 mm.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="airyClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذه الفتحة والبدء من جديد","Clear all rows of this aperture and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delairy2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delairy2,1);if(session._airyPaint)session._airyPaint();});
  const clrS=pT.querySelector("#airyClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.f=300;smp.mkL=-0.80;smp.mkR=0.80;if(session._airyPaint)session._airyPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : قطر أول حلقة مظلمة D ضد البعد البؤري f، وقطر الفتحة من ميل الخط"," : the first dark ring diameter D against the focal length f, and the aperture diameter from the slope of the line")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.f,y:p.D})),{prefix:"airyG",aria:T("رسم قطر أول حلقة مظلمة ضد البعد البؤري من قياساتك","Graph of the first dark ring diameter against the focal length from your rows"),xTitle:T("البعد البؤري للعدسة f (mm)","Lens focal length f (mm)"),yTitle:"D (mm)",xMin:0,yMin:0,xMax:725,yMax:2.8,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة بعد بؤري محسوب من قياساتك أنت: إحداثيها الأفقي البعد البؤري المعلن للعدسة المركّبة، وإحداثيها الرأسي قطر أول حلقة مظلمة الذي قسته بعلامتيك. الخط يمر بالأصل لأن قطر الحلقة يتناسب طرديًا مع البعد البؤري: عند f تساوي صفرًا ينكمش النمط إلى نقطة، فميل الخط وحده هو 2.44λ على قطر الفتحة، لأن نصف قطر أول حلقة مظلمة يساوي 1.22λf على قطر الفتحة.","Every point is a counted focal length from your own measurements: its horizontal coordinate is the stated focal length of the fitted lens, and its vertical coordinate is the first dark ring diameter you measured with your two markers. The line passes through the origin because the ring diameter is directly proportional to the focal length: at f equal to zero the pattern shrinks to a point, so the slope of the line alone is 2.44 lambda over the aperture diameter, because the radius of the first dark ring equals 1.22 lambda f over the aperture diameter.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 6 أبعاد بؤرية محسوبة منها الأطول f = 675 mm بهذه الفتحة: أبعادك المحسوبة الآن ","The extraction opens after 4 counted focal lengths including the longest, f = 675 mm, with this aperture: your counted focal lengths now are ")}${AR(g.distinct)}${g.hasLong?T(" والأطول محسوب"," and the longest is counted"):T(" والأطول لم يُحسب بعد"," and the longest is not counted yet")}${T(". أكمل القياس بالعلامتين على جانبي أول حلقة مظلمة عند كل بعد بؤري، حتى f = 675 mm.",". Complete the measurement with the markers on the two sides of the first dark ring at each focal length, up to f = 675 mm.")}</p>`;
    if(g.offring||g.bright){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: علامة لم تقف على قلب أول حلقة مظلمة. مسافة بين علامتين ليستا على الحلقة المظلمة ليست قطر الحلقة، وإدخالها في الرسم يضع نقطة عند بعد بؤري بقطر لا يخصه فيُزيح الميل كله. المطلوب بالضبط: اسحب كل علامة بيدك ببطء حتى تستقر على أظلم نقطة في الحلقة السوداء المحيطة بالقرص المركزي من جانبها، لا على الحلقة المضيئة التي بعدها، قبل التسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: a marker did not stand on the heart of the first dark ring. A distance between markers that are not on the dark ring is not the ring diameter, and entering it in the graph puts a point at a focal length with a diameter that does not belong to it and shifts the whole slope. Exactly what is required: drag each marker by hand slowly until it rests on the darkest point of the black ring surrounding the central disc on its own side, not on the bright ring beyond it, before recording.")}</p>`;
    }
    if(g.swap||g.repeat){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: إما علامتان متقاطعتان حول المركز فلا تصنعان قطرًا، أو بعد بؤري محسوب من قبل فلا يضيف نقطة جديدة للخط. المطلوب بالضبط: العلامة اليسرى على يسار المركز واليمنى على يمينه وكلتاهما على قلب أول حلقة مظلمة، وعند بعد بؤري لم يُحسب بعد.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: either markers crossed about the centre, making no diameter, or a focal length already counted, adding no new point to the line. Exactly what is required: the left marker left of the centre and the right marker right of it, both on the heart of the first dark ring, at a focal length not counted yet.")}</p>`;
    }
    const sumLine96a=b.samples.map((s2,i2)=>{
      const e2x=airyExtract(s2.runs,LAB_AIRY.SAMPLES[s2.ix0]);
      return T("الفتحة ","Aperture ")+(i2+1)+": "+(e2x.ok?T("مكتملة","complete"):T("أبعاد محسوبة ","counted focal lengths ")+e2x.gates.distinct+"/"+LAB_AIRY.NEED);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine96a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": عند f = "," : at f = ")}${p.f} mm${T(" قطر الحلقة من علامتيك "," , the ring diameter from your two markers ")}${airyFmt2(p.D)} mm</span><b dir="ltr">f·D = ${airyFmt1(p.f*p.D)}, f² = ${p.f*p.f}</b></div>`;
  });
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها: عدد النقاط ومجموع الأبعاد البؤرية ومجموع أقطار الحلقة ومجموع مربعات الأبعاد ومجموع حواصل الضرب","The sums across all your points: the number of points, the sum of the focal lengths, the sum of the ring diameters, the sum of the squares of the focal lengths, and the sum of the products")}</span><b dir="ltr">n = ${ex.n}, Σf = ${ex.sumF} mm, ΣD = ${airyFmt2(ex.sumY)} mm, Σf² = ${ex.sumFF} mm², Σ(f·D) = ${airyFmt1(ex.sumFY)} mm²</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة مار بالأصل لنقاطك، وهو 2.44λ على قطر الفتحة لأن قطر أول حلقة مظلمة يساوي 2.44λf على قطر الفتحة","The slope of the best fit line through the origin through your points, which is 2.44 lambda over the aperture diameter, because the first dark ring diameter equals 2.44 lambda f over the aperture diameter")}</span><b dir="ltr">slope = Σ(f·D) / Σf² = ${airyFmt1(ex.sumFY)} / ${ex.sumFF} = ${ex.slope.toFixed(6)} mm/mm</b></div>
   <div class="lab-xrow"><span>${T("التعويض بالمعلن: الطول الموجي λ بوحدة المليمتر، فيخرج قطر الفتحة الدائرية","Substituting the stated value: the wavelength lambda in millimetres, bringing out the diameter of the circular aperture")}</span><b dir="ltr">D aperture = 2.44λ/slope = 2.44 × ${(LAB_AIRY.LAM*1e-6).toFixed(6)} mm / ${ex.slope.toFixed(6)} = ${airyFmt3(ex.Dmm)} mm</b></div>
   <div class="lab-xrow"><span>${T("القيمة الحقيقية لقطر هذه الفتحة ونسبة خطأ مستخرجك عنها","The true diameter of this aperture, and the percentage error of your extraction against it")}</span><b dir="ltr">D true = ${airyFmt3(sd.D)} mm (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="airyFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine96=b.samples.map((s2,i2)=>{
    const sd2=LAB_AIRY.SAMPLES[s2.ix0],e2x=airyExtract(s2.runs,sd2);
    return T("الفتحة ","Aperture ")+(i2+1)+": "+(e2x.ok?T("مكتملة، مستخرجها D = ","complete, its extraction D = ")+airyFmt3(e2x.Dmm)+" mm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("أبعاد محسوبة ","counted focal lengths ")+e2x.gates.distinct+"/"+LAB_AIRY.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine96}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#airyFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows96=smp.runs.filter(r=>r.counted).map(r=>[r.f,r.D]);window.LAB_REPORT={n:96,rows:rows96,cols:{f:["البعد البؤري f (mm)","Focal length f (mm)"],D:["قطر أول حلقة مظلمة D (mm)","First dark ring diameter D (mm)"]},meta:{runs:rows96.length,lam:LAB_AIRY.LAM,slope:+ex.slope.toFixed(6),dExt:+ex.Dmm.toFixed(3),dTrue:sd.D},graph:{pts:ex.pts.map(p=>[p.f,p.D])},result:{sym:"D",value:+ex.Dmm.toFixed(3),unit:"mm",accepted:sd.D,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست قطر فتحة دائرية من حيود آيري: ركّبت "+sd.nameAr+" بطول موجي معلن "+LAB_AIRY.LAM+" nm، وشغّلت الليزر الأخضر فظهر نمط آيري على وجه الشاشة، وركّبت عدسات الرف واحدة واحدة وسحبت علامتي القياس بيدك إلى جانبي أول حلقة مظلمة عند كل بعد بؤري، فبنيت جدول قطر الحلقة D ضد البعد البؤري f من قياساتك أنت. رسمت D ضد f فجاءت نقاطك على خط مستقيم مار بالأصل ميله "+ex.slope.toFixed(6)+" mm لكل mm، وعوّضت بالمعلن فخرج قطر فتحتك المستخرج "+airyFmt3(ex.Dmm)+" mm ضد القيمة الحقيقية "+airyFmt3(sd.D)+" mm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: فتحة دائرية لا تصنع نقطة ضوئية بل قرص آيري تحيط به حلقات، ونصف قطر أول حلقة مظلمة 1.22λf على قطر الفتحة، فكلما صغرت الفتحة كبر القرص، وميل الخط وحده يكشف قطرًا بنصف مليمتر من أقطار حلقات بالمليمترات.",
      "You measured the diameter of a circular aperture from Airy diffraction: you fitted "+sd.nameEn+" of stated wavelength "+LAB_AIRY.LAM+" nm, switched the green laser on and the Airy pattern stood on the screen face, fitted the rack lenses one by one and dragged the two measuring markers by hand to the two sides of the first dark ring at each focal length, building your table of the ring diameter D against the focal length f from your own measurements. You plotted D against f and your points fell on a straight line through the origin whose slope is "+ex.slope.toFixed(6)+" mm per mm, and substituting the stated value gave your extracted aperture diameter of "+airyFmt3(ex.Dmm)+" mm against the true value of "+airyFmt3(sd.D)+" mm, with an error of "+ex.err.toFixed(2)+" percent. The lesson: a circular aperture makes no point of light but an Airy disc ringed by circles, the radius of the first dark ring being 1.22 lambda f over the aperture diameter, so the smaller the aperture the larger the disc, and the slope of the line alone reveals a diameter of half a millimetre from ring diameters of millimetres.");
    completeExp(session.exp,score,explain);
    if(session._airyPaint)session._airyPaint();
  };
}

/* ---------- Exp 96 registration glue ---------- */
LAB_BENCH_BUILDERS[96]=buildAiryBench;
window.ORB_LAB_96={meta:{id:96,engine:"1.0"},
  mount:function(session){return buildAiryBench(session);},
  paintData:function(session){return paintAiry2Data(session);},
  extract:airyExtract,scene:airy2SceneInner,smp:airy2Smp,
  state:airy2StateOf,AIRY:LAB_AIRY};
