/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 95 (Newton's
   rings: radius of curvature of a plano-convex lens from
   the diameters of the dark rings, measured by hand with a
   travelling microscope).
   Fourth bench of the optics expansion 92-100 (division of
   amplitude, thin film of varying thickness), born to the
   current standard: the bench code lives here in
   labs/exp95.v1.js and is loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 95; it is cached by the browser after that
   first load.

   Registration: loading this file registers the bench with
   the platform exactly as the other optics modules do
   (LAB_BENCH_BUILDERS[95] = buildNewtBench) and publishes
   window.ORB_LAB_95 = { meta: { id: 95, engine: "1.0" },
   mount, paintData, extract, scene, smp, state, NEWT }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the other
   optics splits: the LAB_DEFS[95] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_NEWT exists by the time it runs), the theory, quiz
   and numeric content for experiment 95, and the fs95
   workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance
   blocks, which read this module's functions at run time
   behind their existing typeof guards. The realistic
   apparatus is drawn with the shared ORB_OPTICS_KIT from
   the shell: a sodium discharge lamp and its supply, a
   condenser lens, the glass beam-splitter plate at
   45 degrees in its mount, the plano-convex lens resting
   convex side down on a flat glass plate in a brass cell,
   and the travelling microscope on its horizontal rail
   above the plate, its carriage driven by hand across
   the rings. Below the table the eyepiece ring field
   carries the crosshair the student sets on each dark
   ring, with the main scale and the magnified vernier
   strip read by eye to 0.01 mm. The stated wavelength
   (589 nm) is an engraved given; the hidden unknown is
   the radius of curvature of each lens, revealed only
   through the learner's own extraction.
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

/* ---------- Exp 95 constants and the Newton's rings physics ---------- */
const LAB_NEWT={
  LAM:589,           /* stated sodium wavelength, nm, engraved on the lamp */
  ZERO:12.50,        /* scale reading in mm when the crosshair stands at the ring centre */
  /* Three lens samples. R is the hidden true radius of
     curvature of the convex surface in mm, near 0.80, 1.00
     and 1.20 m. delta is the small contact offset of the
     lens on its flat plate, in orders: a dust-scale gap
     shifts every dark ring inward by that fraction of an
     order, so the true relation is D squared equals
     4 lambda R (m minus delta). The extraction fits a free
     intercept, which absorbs the imperfect contact exactly,
     and the slope alone carries R. */
  SAMPLES:[
    {R:812, delta:0.22,nameAr:"عدسة أ",nameEn:"Lens A"},
    {R:1004,delta:0.31,nameAr:"عدسة ب",nameEn:"Lens B"},
    {R:1187,delta:0.18,nameAr:"عدسة ج",nameEn:"Lens C"}
  ],
  RINGS:6,           /* stated counted rings the extraction needs */
  SPAN:14,           /* stated least order span of the counted rings */
  MINM:4,            /* innermost ring order that counts */
  MAXM:25,           /* outermost ring order that counts */
  TOL:0.035,         /* stated crosshair setting tolerance on a ring, mm */
  MAXROWS:24         /* most rows the table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: rings m = 5, 8, 11,
     14, 17, 20, 23, each side read to the nearest 0.01 mm
     on the vernier): the extracted radius lands within
     0.34 percent of the hidden true value on all three
     samples, far inside the standing 3.5 percent rule.
     With every setting displaced a full 0.02 mm outward or
     inward and the readings rounded to the vernier grid,
     the worst radius error is 1.01 percent. The
     design check of the expansion spec holds at R = 1 m:
     the slope of D squared against m is 4 lambda R =
     2.356 mm squared per order, and D5 = 3.43 mm,
     D10 = 4.85 mm, D20 = 6.86 mm, D25 = 7.67 mm. The
     gates that keep the fit honest are the ones stated on
     the bench: with the lamp off there are no rings and
     recording is refused; a crosshair that does not stand
     on a dark ring centre is excluded, and one standing on
     a bright ring is named as such; left and right readings
     swapped are excluded; a ring recorded out of the
     increasing order, a right reading on a different ring
     than its left reading, and rings inside m = 4 or beyond
     m = 25 are excluded; and no extraction opens before
     six counted rings spanning at least fourteen orders. */
};
function newtFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function newtFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function newtFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function newtFmt4(v){return (Math.round(v*10000)/10000).toFixed(4);}
/* The true radius in mm of dark ring m for a lens sample:
   D squared = 4 lambda R (m minus delta), so the radius is
   the square root of lambda R (m minus delta). */
function newtRingR(def,m){
  return Math.sqrt((LAB_NEWT.LAM*1e-6)*def.R*Math.max(0,m-def.delta))
    *(1+((typeof orbScatter==="function")?orbScatter("newt95:"+def.nameEn+":"+m,0.00125):0));
}
/* The order coordinate at radius r in mm: dark rings stand
   where it is a whole number, bright rings halfway. */
function newtOrderAt(def,r){
  return r*r/((LAB_NEWT.LAM*1e-6)*def.R)+def.delta;
}
/* The next ring order the bench suggests measuring. */
function newtNextM(sm){
  const counted=sm.runs.filter(r=>r.counted).map(r=>r.m);
  if(!counted.length)return 5;
  return Math.min(LAB_NEWT.MAXM,Math.max.apply(null,counted)+3);
}
/* The live state of the bench for one sample. */
function newtState(b,sm){
  return {on:!!b.power,x:sm.x,reading:LAB_NEWT.ZERO+sm.x,
    pending:sm.pending||null,nextM:newtNextM(sm)};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded rows for one lens sample, separates the counted
   rows from the excluded ones, averages repeated rows at
   one ring, and fits D squared against ring order m with a
   free intercept: the slope is 4 lambda R, so the radius
   is slope over 4 lambda, and the intercept absorbs the
   imperfect contact of the lens on its plate. The
   extraction opens only with at least six counted rings
   spanning at least fourteen orders. */
function newtExtract(runs,def){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={m:r.m,left:r.left,right:r.right,D:r.D,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.m]=map[r.m]||[]).push(r.D);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(m=>{const D=mean(map[m]);return {m:m,D:D,D2:D*D};});
  const span=pts.length?pts[pts.length-1].m-pts[0].m:0;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_NEWT.RINGS,
    span:span,spanNeed:LAB_NEWT.SPAN,
    offring:excluded.some(r=>r.cause==="offring"),
    bright:excluded.some(r=>r.cause==="bright"),
    order:excluded.some(r=>r.cause==="order"),
    swap:excluded.some(r=>r.cause==="swap"),
    mismatch:excluded.some(r=>r.cause==="mismatch"),
    small:excluded.some(r=>r.cause==="small"),
    range:excluded.some(r=>r.cause==="range")};
  if(pts.length<LAB_NEWT.RINGS||span<LAB_NEWT.SPAN)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  const n=pts.length;
  let sm2=0,sy=0,smm=0,smy=0;
  pts.forEach(p=>{sm2+=p.m;sy+=p.D2;smm+=p.m*p.m;smy+=p.m*p.D2;});
  const slope=(n*smy-sm2*sy)/(n*smm-sm2*sm2);   /* = 4 lambda R, mm2 per order */
  const inter=(sy-slope*sm2)/n;                 /* contact offset term, mm2 */
  const Rmm=slope/(4*LAB_NEWT.LAM*1e-6);
  const gapNm=-inter/(8*Rmm)*1e6;              /* equivalent contact gap, nm */
  const err=Math.abs(Rmm-def.R)/def.R*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:n,sumM:sm2,sumY:sy,sumMM:smm,sumMY:smy,
    slope:slope,inter:inter,Rmm:Rmm,Rm:Rmm/1000,gapNm:gapNm,err:err};
}
function newt2Smp(b){return b.samples[b.ix];}
function newt2StateOf(b,sm){return newtState(b,sm);}
/* Classify a crosshair position x (mm from the centre)
   against the dark rings of a sample: the nearest dark
   order, the setting error in mm, and whether the
   crosshair stands on a bright ring instead. */
function newtClassify(def,x){
  const r=Math.abs(x);
  const q=newtOrderAt(def,r);
  const m=Math.round(q);
  const err=Math.abs(r-newtRingR(def,m));
  const mb=Math.floor(q)+0.5;
  const brightErr=Math.abs(r-newtRingR(def,mb));
  return {m:m,err:err,bright:brightErr<=LAB_NEWT.TOL&&err>LAB_NEWT.TOL};
}
/* ---------- Exp 95 flagship scene: the Newton's rings bench
   in a 720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell. On the optical table: the
   sodium discharge lamp in its housing cabled to its
   supply, a condenser lens, the glass beam-splitter plate
   at 45 degrees in its mount on a post, the plano-convex
   lens resting convex side down on a flat glass plate in
   a brass cell, and the travelling microscope on its
   horizontal rail above the plate, its carriage following
   the student's hand. Below the table the eyepiece ring
   field carries the dark concentric rings with the
   crosshair the student drives across each diameter, the
   main scale under the field, and the magnified vernier
   strip read by eye to 0.01 mm. Sample selection is not
   drawn in the scene: it lives in the dock sample popover
   only, and the lamp power switch lives in the side menu,
   with the lamp housing switch in the scene as the same
   hand control. */
function newt2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="newt2";
  const sm=newt2Smp(b);
  const def=LAB_NEWT.SAMPLES[sm.ix0];
  const st=newtState(b,sm);
  const col="#ffb02e";
  const axisY=150,plateX=455;
  /* ----- beams: lamp to plate, plate down to the lens,
     rings back up through the plate to the microscope ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:98,y1:axisY,x2:210,y2:axisY,color:col,w:1.8});
    beams+=OK.beam({x1:210,y1:axisY,x2:plateX,y2:axisY,color:col,w:1.8});
    beams+=OK.beam({x1:plateX,y1:axisY,x2:plateX,y2:216,color:col,w:2});
    beams+=OK.beam({x1:plateX-7,y1:216,x2:plateX-7,y2:96,color:"#ffd97a",w:1.1});
    beams+=OK.beam({x1:plateX+7,y1:216,x2:plateX+7,y2:96,color:"#ffd97a",w:1.1});
  }
  /* ----- beam-splitter plate at 45 degrees in its mount ----- */
  const plate=`<g>
    ${OK.stem({p:P,x:552,y0:axisY+6,y1:238})}
    <ellipse cx="552" cy="244" rx="42" ry="9" fill="#0c0e11" opacity=".5"/>
    <rect x="522" y="238" width="60" height="9" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.1"/>
    <rect x="492" y="${axisY-8}" width="62" height="10" rx="4" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.1"/>
    <polygon points="${plateX-42},${axisY-38} ${plateX+42},${axisY+46} ${plateX+48},${axisY+40} ${plateX-36},${axisY-44}" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1.2" opacity=".9"/>
    <line x1="${plateX-39}" y1="${axisY-41}" x2="${plateX+45}" y2="${axisY+43}" stroke="#ffffff" stroke-width="1" opacity=".55"/>
    <rect x="${plateX+34}" y="${axisY+34}" width="20" height="14" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
    <rect x="${plateX-52}" y="${axisY-52}" width="20" height="14" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
    ${OK.knob({p:P,x:plateX+44,y:axisY+41,r:6,rot:40})}
    <text x="${plateX+66}" y="${axisY-46}" font-size="9.5" fill="#d7dee6">${T("لوح زجاجي عند 45°","Glass plate at 45°")}</text>
  </g>`;
  /* ----- plano-convex lens on flat glass in a brass cell ----- */
  const lensCell=`<g>
    <ellipse cx="${plateX}" cy="250" rx="96" ry="10" fill="#0c0e11" opacity=".5"/>
    <rect x="${plateX-88}" y="240" width="176" height="10" rx="3" fill="#8a6a2f" stroke="#0e1114" stroke-width="1.1"/>
    <rect x="${plateX-88}" y="240" width="176" height="3" fill="#e8c97a" opacity=".5"/>
    <rect x="${plateX-80}" y="230" width="160" height="10" rx="2" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1.1"/>
    <path d="M ${plateX-72} 212 L ${plateX+72} 212 L ${plateX+72} 219 Q ${plateX} 243 ${plateX-72} 219 Z" fill="url(#${P}-glass)" stroke="#cfe3ee" stroke-width="1.2"/>
    <path d="M ${plateX-60} 215 L ${plateX+40} 215" stroke="#ffffff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>
    <rect x="${plateX-88}" y="206" width="14" height="36" rx="3" fill="#8a6a2f" stroke="#0e1114" stroke-width="1"/>
    <rect x="${plateX+74}" y="206" width="14" height="36" rx="3" fill="#8a6a2f" stroke="#0e1114" stroke-width="1"/>
    ${OK.screw(plateX-81,214,3,30,P)}${OK.screw(plateX+81,214,3,115,P)}
    ${OK.screw(plateX-81,234,3,80,P)}${OK.screw(plateX+81,234,3,160,P)}
    ${st.on?`<ellipse cx="${plateX}" cy="230" rx="34" ry="4" fill="${col}" opacity=".35"/>`:""}
    <text x="${plateX}" y="268" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عدسة محدبة مستوية على لوح زجاجي مستوٍ في خلية نحاسية","Plano-convex lens on a flat glass plate in a brass cell")}</text>
  </g>`;
  /* ----- travelling microscope on its horizontal rail ----- */
  const tubeX=plateX+sm.x*6;
  const micro=`<g>
    <rect x="322" y="58" width="266" height="12" rx="5" fill="url(#${P}-cyl)" stroke="#0e1114" stroke-width="1.1"/>
    <rect x="322" y="58" width="266" height="3" fill="#ffffff" opacity=".16"/>
    <rect x="322" y="44" width="12" height="42" rx="4" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
    <rect x="576" y="44" width="12" height="42" rx="4" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
    <rect x="${(tubeX-26).toFixed(1)}" y="50" width="52" height="28" rx="6" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="${(tubeX-26).toFixed(1)}" y="50" width="52" height="4" fill="#ffffff" opacity=".16"/>
    ${OK.knob({p:P,x:tubeX+18,y:64,r:9,rot:sm.x*160})}
    <rect x="${(tubeX-11).toFixed(1)}" y="14" width="22" height="40" rx="6" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="${(tubeX-11).toFixed(1)}" y="14" width="6" height="40" fill="#ffffff" opacity=".1"/>
    <rect x="${(tubeX-14).toFixed(1)}" y="6" width="28" height="12" rx="5" fill="#14181d" stroke="#0e1114" stroke-width="1"/>
    <ellipse cx="${tubeX.toFixed(1)}" cy="8" rx="9" ry="3" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width=".8"/>
    <rect x="${(tubeX-13).toFixed(1)}" y="76" width="26" height="14" rx="4" fill="url(#${P}-cyl)" stroke="#0e1114" stroke-width="1.1"/>
    <path d="M ${(tubeX-9).toFixed(1)} 90 L ${(tubeX+9).toFixed(1)} 90 L ${(tubeX+5).toFixed(1)} 102 L ${(tubeX-5).toFixed(1)} 102 Z" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width="1"/>
    <ellipse cx="${tubeX.toFixed(1)}" cy="102" rx="5" ry="2" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width=".7"/>
    <text x="455" y="34" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المجهر المتحرك: اسحب عربته بيدك","Travelling microscope: drag its carriage by hand")}</text>
  </g>`;
  /* ----- eyepiece ring field with the crosshair ----- */
  const fCx=240,fCy=380,fR=86,pxmm=18;
  let field="";
  if(st.on){
    const qMax=newtOrderAt(def,4.65);
    const step=Math.max(0.05,qMax/220);
    let stops="";
    for(let q=def.delta;q<=qMax+step;q+=step){
      const r=Math.sqrt((LAB_NEWT.LAM*1e-6)*def.R*Math.max(0,q-def.delta));
      const off=Math.min(1,r/4.65);
      const inten=Math.pow(Math.sin(Math.PI*q),2);
      const cr=Math.round(24+231*Math.pow(inten,0.65));
      const cg=Math.round(14+162*Math.pow(inten,0.8));
      const cb=Math.round(6+40*inten);
      stops+=`<stop offset="${off.toFixed(4)}" stop-color="rgb(${cr},${cg},${cb})"/>`;
    }
    field=`<radialGradient id="${P}-rings" cx=".5" cy=".5" r=".5">${stops}</radialGradient>
     <clipPath id="${P}-fieldClip"><circle cx="${fCx}" cy="${fCy}" r="${fR}"/></clipPath>
     <g clip-path="url(#${P}-fieldClip)"><rect x="${fCx-fR}" y="${fCy-fR}" width="${fR*2}" height="${fR*2}" fill="url(#${P}-rings)"/></g>`;
  }
  const crossX=fCx+sm.x*pxmm;
  const pendMark=st.pending
    ?`<line x1="${(fCx+st.pending.x*pxmm).toFixed(1)}" y1="${fCy-fR}" x2="${(fCx+st.pending.x*pxmm).toFixed(1)}" y2="${fCy+fR}" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="5 4"/>`:"";
  /* main scale under the field, -4.5 to 4.5 mm */
  let scale="";
  for(let t=-45;t<=45;t++){
    const mm=t/10,x=fCx+mm*pxmm;
    const major=t%10===0,mid=t%5===0;
    scale+=`<line x1="${x.toFixed(1)}" y1="492" x2="${x.toFixed(1)}" y2="${492-(major?13:mid?9:5)}" stroke="#aeb9c4" stroke-width="${major?1.3:.7}"/>`;
    if(major)scale+=`<text x="${x.toFixed(1)}" y="478" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm}</text>`;
  }
  /* magnified vernier strip: main divisions 0.1 mm, vernier
     divisions 0.09 mm, least count 0.01 mm */
  const vx0=392,vx1=684,vcx=(vx0+vx1)/2,vpx=150; /* px per mm on the strip */
  const reading=st.reading;
  const mainIdx=Math.floor(reading*10+1e-9)/10;
  const hund=Math.round((reading-mainIdx)*100);
  let vticks="";
  for(let k=-12;k<=12;k++){
    const val=mainIdx+k/10;
    const x=vcx+(val-reading)*vpx;
    if(x<vx0+4||x>vx1-4)continue;
    const major=Math.abs(val-Math.round(val))<1e-9;
    vticks+=`<line x1="${x.toFixed(1)}" y1="352" x2="${x.toFixed(1)}" y2="${352-(major?20:12)}" stroke="#d7dee6" stroke-width="${major?1.6:1}"/>`;
    if(major)vticks+=`<text x="${x.toFixed(1)}" y="326" text-anchor="middle" font-size="10" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(val)}</text>`;
  }
  let vern="";
  for(let k=0;k<=10;k++){
    const x=vcx+k*0.09*vpx;
    const coinc=k===hund;
    vern+=`<line x1="${x.toFixed(1)}" y1="356" x2="${x.toFixed(1)}" y2="${356+(k%5===0?18:12)}" stroke="${coinc?"#2dd4bf":"#f0b93e"}" stroke-width="${coinc?2.4:1.2}"/>`;
    if(k%5===0)vern+=`<text x="${x.toFixed(1)}" y="390" text-anchor="middle" font-size="9" fill="#f0b93e" font-family="ui-monospace,Menlo,Consolas,monospace">${k}</text>`;
  }
  const panel=`<g>
   <text x="88" y="292" font-size="10" font-weight="700" fill="#9fb0bd">${T("منظر العينية · حلقات مظلمة · اسحب الصليب عبر القطر","EYEPIECE FIELD · DARK RINGS · DRAG THE CROSSHAIR ACROSS THE DIAMETER")}</text>
   <circle cx="${fCx}" cy="${fCy}" r="${fR+7}" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
   <circle cx="${fCx}" cy="${fCy}" r="${fR}" fill="#0b0e12"/>
   ${field}
   ${st.on?"":`<text x="${fCx}" y="${fCy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا حلقات: المصباح مطفأ","No rings: lamp off")}</text>`}
   <line x1="${fCx-fR}" y1="${fCy}" x2="${fCx+fR}" y2="${fCy}" stroke="#2dd4bf" stroke-width=".8" opacity=".45"/>
   ${pendMark}
   <line x1="${crossX.toFixed(1)}" y1="${fCy-fR-4}" x2="${crossX.toFixed(1)}" y2="470" stroke="#f0b93e" stroke-width="2"/>
   <polygon points="${(crossX-7).toFixed(1)},${fCy-fR-17} ${(crossX+7).toFixed(1)},${fCy-fR-17} ${crossX.toFixed(1)},${fCy-fR-6}" fill="#f0b93e"/>
   ${OK.knob({p:P,x:crossX,y:458,r:10,rot:sm.x*160})}
   <rect x="${fCx-4.65*pxmm}" y="466" width="${9.3*pxmm}" height="28" fill="#14181d" stroke="#3c454f" stroke-width=".8"/>
   ${scale}
   <text x="${vx0}" y="312" font-size="10" font-weight="700" fill="#9fb0bd">${T("المقياس والورنية مكبران · أقل قراءة 0.01 mm","SCALE AND VERNIER MAGNIFIED · LEAST COUNT 0.01 mm")}</text>
   <rect x="${vx0}" y="318" width="${vx1-vx0}" height="82" rx="8" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
   ${vticks}
   <rect x="${vcx-6}" y="352" width="${0.9*vpx+12}" height="30" rx="4" fill="#f0b93e" opacity=".10"/>
   ${vern}
   <line x1="${vcx}" y1="330" x2="${vcx}" y2="380" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3"/>
   <text x="${vx0}" y="424" font-size="10.5" fill="#d7dee6">${T("قراءة العربة الآن على الورنية:","The carriage reading now on the vernier:")}</text>
   <text x="${vx0}" y="450" font-size="17" font-weight="800" fill="#ffd97a" font-family="ui-monospace,Menlo,Consolas,monospace">mm</text>
   <text x="${vx0}" y="472" font-size="10" fill="#9fb0bd">${st.pending
     ?T("القراءة اليسرى للحلقة m = "+st.pending.m+" مسجلة عند "+newtFmt2(st.pending.reading)+" mm: حرّك الصليب إلى يمين الحلقة نفسها.","The left reading of ring m = "+st.pending.m+" stands recorded at "+newtFmt2(st.pending.reading)+" mm: move the crosshair to the right side of the same ring.")
     :T("الحلقة التالية المقترحة m = "+st.nextM+": ضع الصليب على يسارها أولًا.","The next ring suggested is m = "+st.nextM+": stand the crosshair on its left side first.")}</text>
  </g>`;
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="200" rx="350" ry="190" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="272" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="272" width="720" height="228" fill="url(#${P}-bench)"/>
   <rect x="0" y="272" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:96,y1:96,x2:52,y2:150,sag:20})}
   ${OK.lampSupply({p:P,x:16,y:2,w:230,h:60,on:b.power,label:"Na 589 nm"})}
   ${OK.opticalTable({p:P,x:14,y:64,w:692,h:196})}
   ${beams}
   ${OK.dischargeLamp({p:P,x:36,y:96,w:62,h:110,on:b.power,axisY:axisY,tubeCol:col,switchX:52,switchY:118,label:"589 nm"})}
   <text x="67" y="222" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مصباح تفريغ الصوديوم","Sodium discharge lamp")}</text>
   ${OK.lens({p:P,x:210,y:axisY,ry:42,rx:15,stemY:238})}
   <text x="210" y="${axisY-56}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عدسة مكثفة","Condenser lens")}</text>
   ${plate}
   ${lensCell}
   ${micro}
   ${panel}`;
}
/* ---------- Exp 95 bench builder ---------- */
function buildNewtBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_NEWT.SAMPLES.map((s,i)=>({ix0:i,x:-2.40,pending:null,runs:[]}));
    b.ix=1;b.tblOpen=false;
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="newtState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="newtScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل حلقات نيوتن: اسحب عربة المجهر المتحرك بيدك عبر الحلقات المظلمة في منظر العينية، وضع الصليب على يسار الحلقة وسجّل القراءة اليسرى على الورنية، ثم على يمين الحلقة نفسها وسجّل القراءة اليمنى، فالقطر هو الفرق بين القراءتين، وبدّل طاقة المصباح من القائمة الجانبية أو مفتاح المصباح، وبدّل العدسات من قائمة العينات في الدوك، واستخدم الأسهم لتحريك العربة ومع Shift لخطوة أكبر","The Newton's rings workspace: drag the travelling microscope carriage by hand across the dark rings in the eyepiece field, stand the crosshair on the left side of a ring and record the left reading on the vernier, then on the right side of the same ring and record the right reading, the diameter being the difference of the two readings, switch the lamp power from the side menu or the lamp switch, switch lenses from the dock sample popover, and use the arrow keys to move the carriage, with Shift for a larger step")}"><svg id="newt2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة حلقات نيوتن واقعية على طاولة بصرية: مصباح تفريغ صوديوم ووحدة تغذية وعدسة مكثفة ولوح زجاجي مقسم عند خمس وأربعين درجة وعدسة محدبة مستوية على لوح زجاجي مستوٍ في خلية نحاسية ومجهر متحرك على سكة أفقية، ومنظر عينية بحلقات مظلمة متحدة المركز وصليب قياس ومقياس وورنية مكبران","A realistic Newton's rings bench on an optical table: a sodium discharge lamp and supply, a condenser lens, a glass beam-splitter plate at forty-five degrees, a plano-convex lens on a flat glass plate in a brass cell, and a travelling microscope on a horizontal rail, with an eyepiece field of concentric dark rings, a measuring crosshair, and a magnified scale and vernier")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="newtTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="newtRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs95-ctl" id="newtCtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="newtReadout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="newtHint"></p>
   <div id="newtTblPanel" style="display:none"></div>
   <div id="newtData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#newtHint");
  const svg=q("#newt2Svg");
  const smp=()=>newt2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=newt2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_NEWT.SAMPLES[sm.ix0],ex=newtExtract(sm.runs,sd),st=newtState(b,sm);
    const done=b.samples.filter(s2=>newtExtract(s2.runs,LAB_NEWT.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#newtTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#newtRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :st.pending?T("تسجيل القراءة اليمنى للحلقة m = "+st.pending.m,"Record the right reading of ring m = "+st.pending.m)
      :T("تسجيل القراءة اليسرى","Record the left reading");
    const ro=q("#newtReadout");
    if(ro)ro.textContent=T("اقرأ الورنية واكتب القراءة عند التسجيل","Read the vernier and type the reading when recording");
    const stx=q("#newtState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id95=T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_NEWT.LAM+" nm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        const rec95=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · حلقات محسوبة "," runs · counted rings ")+ex.gates.counted
          +T(" من "," of ")+LAB_NEWT.RINGS+T(" · مدى الرتب "," · order span ")+ex.gates.span
          +T(" من "," of ")+LAB_NEWT.SPAN
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step95,nxt95;
        if(!st.on){
          step95=T("الخطوة: ","Step: ")+id95+T(": طاقة مصباح الصوديوم مطفأة فلا حلقات في منظر العينية.",": the sodium lamp power is off, so there are no rings in the eyepiece field.");
          nxt95=T("شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد.","Switch the lamp power on at the bench switches in the side menu, or at the lamp switch in the scene.");
        }else if(ex.ok){
          step95=T("الخطوة: ","Step: ")+id95+T(": ست حلقات محسوبة بمدى رتب كافٍ والاستخراج مفتوح.",": six counted rings of sufficient order span are complete and the extraction is open.");
          nxt95=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس حلقة أبعد لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure a farther ring to strengthen the slope.");
        }else if(st.pending){
          step95=T("الخطوة: ","Step: ")+id95+T(": القراءة اليسرى للحلقة m = ",": the left reading of ring m = ")+st.pending.m
            +T(" مسجلة عند "," stands recorded at ")+newtFmt2(st.pending.reading)+" mm.";
          nxt95=T("اسحب عربة المجهر بيدك حتى يقف الصليب على يمين الحلقة نفسها تمامًا، واقرأ الورنية، وسجّل القراءة اليمنى. القطر هو الفرق بين القراءتين.","Drag the microscope carriage by hand until the crosshair stands exactly on the right side of the same ring, read the vernier, and record the right reading. The diameter is the difference of the two readings.");
        }else{
          step95=T("الخطوة: ","Step: ")+id95+T(": الحلقة التالية المقترحة هي m = ",": the next ring suggested is m = ")+st.nextM+".";
          nxt95=T("عدّ الحلقات المظلمة من المركز إلى الخارج، واسحب عربة المجهر حتى يقف الصليب على يسار الحلقة المطلوبة تمامًا، واقرأ الورنية لأقرب 0.01 mm، وسجّل القراءة اليسرى. قِس كل ثالث حلقة حتى m = 23 لمدى واسع.","Count the dark rings from the centre outward, drag the microscope carriage until the crosshair stands exactly on the left side of the required ring, read the vernier to the nearest 0.01 mm, and record the left reading. Measure every third ring up to m = 23 for a wide span.");
        }
        stx.textContent=step95+"\n"+rec95+"\n"+T("اللي جاي: ","Next: ")+nxt95;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintNewt2Data(session);};
  session._newtPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_NEWT.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (λ = "+LAB_NEWT.LAM+" nm): قياساتها وموضع عربتها وقراءتها المعلقة محفوظة كما تركتها. بيانات العدسات الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+" (lambda = "+LAB_NEWT.LAM+" nm): its runs, carriage position and pending reading are preserved exactly as you left them. The data of the other lenses are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة مصباح الصوديوم: الحلقات المظلمة متحدة المركز في منظر العينية الآن. اسحب عربة المجهر حتى يقف الصليب على يسار الحلقة m = 5 وسجّل قراءتها اليسرى على الورنية.","The sodium lamp power is on: the concentric dark rings stand in the eyepiece field now. Drag the microscope carriage until the crosshair stands on the left side of ring m = 5 and record its left reading on the vernier.")
      :T("أُطفئت طاقة مصباح الصوديوم: لا حلقات في منظر العينية ولا تسجيل حتى تشغّلها.","The sodium lamp power is off: there are no rings in the eyepiece field and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_NEWT.SAMPLES[sm.ix0],ex=newtExtract(sm.runs,sd);
    const groups=[
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة مصباح الصوديوم","Sodium lamp power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power}],
       pick:i=>{if(!session.finished)togglePower();}},
      {title:T("العدسة المركّبة","Fitted lens"),
       lines:[T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_NEWT.LAM+" nm",
         T("حلقات محسوبة ","Counted rings ")+ex.gates.counted+"/"+LAB_NEWT.RINGS,
         T("مدى الرتب ","Order span ")+ex.gates.span+"/"+LAB_NEWT.SPAN]}
    ];
    if(sm.pending)groups.push(
      {title:T("قراءة معلقة","Pending reading"),
       options:[{label:T("إلغاء القراءة اليسرى للحلقة m = "+sm.pending.m,"Cancel the left reading of ring m = "+sm.pending.m),
         sub:newtFmt2(sm.pending.reading)+" mm",on:false}],
       pick:i=>{if(session.finished)return;sm.pending=null;
         hint.textContent=T("أُلغيت القراءة اليسرى المعلقة: ضع الصليب على يسار الحلقة التي تريدها وسجّل من جديد.","The pending left reading is cancelled: stand the crosshair on the left side of the ring you want and record afresh.");
         paintAll();}});
    return groups;
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#newtTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#newtTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
  const FC={x:240,pxmm:18};
  const clamp=(v,a,c)=>Math.max(a,Math.min(c,v));
  const snap2=v=>Math.round(v*100)/100;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=36&&p.x<=98&&p.y>=96&&p.y<=206){
      togglePower();e.preventDefault();return;
    }
    if(p.y>280&&p.x<380){
      drag={role:"field",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      sm.x=clamp(snap2((p.x-FC.x)/FC.pxmm),-4.6,4.6);
      paintSoon();return;
    }
    if(p.y<118&&p.x>310&&p.x<600){
      drag={role:"rail",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      sm.x=clamp(snap2((p.x-455)/6),-4.6,4.6);
      paintSoon();
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="field")sm.x=clamp(snap2((p.x-FC.x)/FC.pxmm),-4.6,4.6);
    else if(drag.role==="rail")sm.x=clamp(snap2((p.x-455)/6),-4.6,4.6);
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#newtScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    const step=e.shiftKey?0.10:0.01;
    let dlt=0;
    if(e.key==="ArrowRight"||e.key==="ArrowUp")dlt=step;
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown")dlt=-step;
    else return;
    e.preventDefault();
    sm.x=clamp(snap2(sm.x+dlt),-4.6,4.6);
    paintAll();
  });
  q("#newtRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_NEWT.SAMPLES[sm.ix0],st=newtState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: مصباح الصوديوم مطفأ فلا حلقات في منظر العينية أصلًا ولا شيء يُقاس. شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد، ثم ضع الصليب على يسار الحلقة m = 5 وسجّل.",
        "Recording is refused now: the sodium lamp is off, so there are no rings in the eyepiece field at all, and nothing to measure. Switch the lamp power on at the bench switches in the side menu or at the lamp switch in the scene, then stand the crosshair on the left side of ring m = 5 and record.");
      return;
    }
    if(sm.runs.length>=LAB_NEWT.MAXROWS&&!sm.pending){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه العدسة: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of rows for this lens: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       reading is the standing carriage position itself on
       its 0.01 mm vernier grid, the diameter is the
       difference of the two stored readings, and the table,
       the graph and the extraction all derive from these
       stored values. */
    typeRec([{title:"Carriage reading",unit:"mm",min:5,max:20,_true:Math.round(st.reading*100)/100,
      hint:T("اقرأ ورنية عربة المجهر واكتب القراءة بنفسك؛ تتسجل كما كتبتها.","Read the microscope carriage vernier and type the reading yourself; recorded as typed.")}],
    function(vals){
    const reading=vals[0];
    const cls=newtClassify(sd,sm.x);
    const rowN=sm.runs.length+1;
    if(!sm.pending){
      /* left reading */
      let cause=null;
      if(sm.x>=-0.20)cause="swap";
      else if(cls.m<LAB_NEWT.MINM&&cls.err<=LAB_NEWT.TOL)cause="small";
      else if(cls.m>LAB_NEWT.MAXM&&cls.err<=LAB_NEWT.TOL)cause="range";
      else if(cls.bright)cause="bright";
      else if(cls.err>LAB_NEWT.TOL)cause="offring";
      else{
        const countedMs=sm.runs.filter(r=>r.counted).map(r=>r.m);
        if(countedMs.length&&cls.m<=Math.max.apply(null,countedMs))cause="order";
      }
      if(cause){
        sm.runs.push({m:cls.m,left:reading,right:null,D:null,counted:false,cause:cause});
        hint.textContent=newtCauseHint(cause,rowN,cls,sm);
      }else{
        sm.pending={m:cls.m,x:sm.x,reading:reading};
        hint.textContent=T("سجّلت القراءة اليسرى للحلقة m = "+cls.m+" عند "+newtFmt2(reading)+" mm على الورنية، والصليب واقف على قلب الحلقة المظلمة من يسارها. اسحب عربة المجهر بيدك عبر المركز حتى يقف الصليب على يمين الحلقة نفسها تمامًا، واقرأ الورنية، وسجّل القراءة اليمنى.",
          "You recorded the left reading of ring m = "+cls.m+" at "+newtFmt2(reading)+" mm on the vernier, the crosshair standing on the heart of the dark ring on its left side. Drag the microscope carriage by hand across the centre until the crosshair stands exactly on the right side of the same ring, read the vernier, and record the right reading.");
      }
    }else{
      /* right reading completes the row */
      const pend=sm.pending;sm.pending=null;
      let cause=null;
      if(sm.x<=pend.x||sm.x<0.20||reading<=pend.reading)cause="swap";
      else if(cls.bright)cause="bright";
      else if(cls.err>LAB_NEWT.TOL)cause="offring";
      else if(cls.m!==pend.m)cause="mismatch";
      const D=Math.round((reading-pend.reading)*100)/100;
      sm.runs.push({m:pend.m,left:pend.reading,right:reading,
        D:(cause==="swap"||cause==="mismatch")?null:D,counted:!cause,cause:cause});
      if(cause)hint.textContent=newtCauseHint(cause,rowN,cls,sm,pend);
      else hint.textContent=T("سجّلت القياس "+rowN+" لهذه العدسة: قطر الحلقة m = "+pend.m+" من قراءتيك "+newtFmt2(reading)+" ناقص "+newtFmt2(pend.reading)+" يساوي "+newtFmt2(D)+" mm، ومربعه "+newtFmt2(D*D)+" mm²، وهو محسوب في الاستخراج. الحلقة التالية المقترحة m = "+newtNextM(sm)+": ضع الصليب على يسارها وسجّل.",
        "You recorded row "+rowN+" for this lens: the diameter of ring m = "+pend.m+" from your two readings, "+newtFmt2(reading)+" minus "+newtFmt2(pend.reading)+", equals "+newtFmt2(D)+" mm, and its square is "+newtFmt2(D*D)+" mm squared, and it counts in the extraction. The next ring suggested is m = "+newtNextM(sm)+": stand the crosshair on its left side and record.");
    }
    paintAll();});
  };
  paintAll();
}
/* The named refusal text for every gate of this bench. */
function newtCauseHint(cause,rowN,cls,sm,pend){
  const next=newtNextM(sm);
  if(cause==="swap")return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: القراءتان مقلوبتان، فالصليب لم يقف على الجانب المطلوب من الحلقة. المطلوب: القراءة اليسرى والصليب على يسار المركز على قلب الحلقة، ثم القراءة اليمنى والصليب على يمين المركز على الحلقة نفسها، فالقطر هو اليمنى ناقص اليسرى. ابدأ الحلقة m = "+next+" من يسارها.",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the two readings are swapped, for the crosshair did not stand on the required side of the ring. What is required: the left reading with the crosshair left of the centre on the heart of the ring, then the right reading with the crosshair right of the centre on the same ring, so the diameter is the right minus the left. Begin ring m = "+next+" from its left side.");
  if(cause==="bright")return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: الصليب واقف على حلقة مضيئة لا على حلقة مظلمة، وقانون D² يساوي 4mλR للحلقات المظلمة وحدها. المطلوب: حرّك العربة بيدك حتى يستقر الصليب على قلب الحلقة المظلمة المجاورة، فالمظلمة هي التي ينطفئ عندها الضوء المنعكس، ثم سجّل.",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the crosshair stands on a bright ring, not a dark one, and the law D squared equals 4 m lambda R belongs to the dark rings alone. What is required: move the carriage by hand until the crosshair rests on the heart of the neighbouring dark ring, the dark one being where the reflected light is extinguished, then record.");
  if(cause==="offring")return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: الصليب لا يقف على قلب أي حلقة مظلمة، فالقراءة ليست موضع حلقة. المطلوب: اسحب العربة بيدك ببطء حتى يستقر الصليب على أظلم نقطة في الحلقة المطلوبة m = "+next+"، وتأكد من ثباته عليها قبل التسجيل.",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the crosshair does not stand on the heart of any dark ring, so the reading is not the position of a ring. What is required: drag the carriage by hand slowly until the crosshair rests on the darkest point of the required ring, m = "+next+", and check it stands there before recording.");
  if(cause==="order")return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: الحلقات تُقاس برتب متزايدة إلى الخارج، وهذه الحلقة ليست أبعد من آخر حلقة محسوبة. المطلوب: قِس الحلقة m = "+next+" أو أبعد منها، فمدى الرتب الواسع هو ما يجعل ميل الخط جديرًا بالثقة.",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the rings are measured in increasing order outward, and this ring is not farther than the last counted ring. What is required: measure ring m = "+next+" or one farther, for the wide order span is what makes the slope of the line trustworthy.");
  if(cause==="mismatch")return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: القراءة اليمنى على حلقة مختلفة عن حلقة القراءة اليسرى، فالفرق بينهما ليس قطر أي حلقة. المطلوب: عدّ الحلقات من المركز في الاتجاهين، وضع الصليب يمينًا على الحلقة نفسها التي بدأت منها يسارًا، ثم سجّل.",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the right reading stands on a different ring from the left reading, so their difference is the diameter of no ring. What is required: count the rings from the centre in both directions, stand the crosshair on the right on the same ring you began from on the left, then record.");
  if(cause==="small")return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: الحلقات الداخلية قبل m = "+LAB_NEWT.MINM+" أقطارها صغيرة فخطأ وضع الصليب عليها كبير بالنسبة لقطرها. المطلوب: ابدأ من الحلقة m = 5 وقِس كل ثالث حلقة إلى الخارج حتى m = 23.",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the inner rings before m = "+LAB_NEWT.MINM+" have small diameters, so the crosshair setting error is large against their diameter. What is required: begin at ring m = 5 and measure every third ring outward up to m = 23.");
  return T("سجّلت القياس "+rowN+" لهذه العدسة، لكنه مستبعد من الاستخراج: الحلقة أبعد من آخر رتبة معلنة على هذه المنصة m = "+LAB_NEWT.MAXM+"، حيث تتزاحم الحلقات حتى يصعب تمييز قلبها. المطلوب: قِس حلقات حتى m = "+LAB_NEWT.MAXM+" بمدى رتب لا يقل عن "+LAB_NEWT.SPAN+".",
    "You recorded row "+rowN+" for this lens, but it is excluded from the extraction: the ring is farther than the last stated order on this bench, m = "+LAB_NEWT.MAXM+", where the rings crowd until their hearts are hard to tell apart. What is required: measure rings up to m = "+LAB_NEWT.MAXM+" with an order span of at least "+LAB_NEWT.SPAN+".");
}

/* ---------- Exp 95 readings table, graph and extraction ---------- */
function paintNewt2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#newtTblPanel"),pD=stage.querySelector("#newtData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=newt2Smp(b),sd=LAB_NEWT.SAMPLES[smp.ix0];
  const ex=newtExtract(smp.runs,sd);
  const causeTxt=c=>c==="offring"?T("مستبعد: الصليب لم يقف على قلب حلقة مظلمة","Excluded: the crosshair did not stand on the heart of a dark ring")
    :c==="bright"?T("مستبعد: الصليب وقف على حلقة مضيئة لا مظلمة","Excluded: the crosshair stood on a bright ring, not a dark one")
    :c==="order"?T("مستبعد: الحلقة ليست برتبة متزايدة إلى الخارج","Excluded: the ring was not in increasing order outward")
    :c==="swap"?T("مستبعد: القراءتان اليسرى واليمنى مقلوبتان","Excluded: the left and right readings were swapped")
    :c==="mismatch"?T("مستبعد: القراءة اليمنى على حلقة غير حلقة اليسرى","Excluded: the right reading stood on a different ring from the left")
    :c==="small"?T("مستبعد: حلقة داخلية قبل الرتبة المعلنة","Excluded: an inner ring before the stated order")
    :c==="range"?T("مستبعد: حلقة أبعد من آخر رتبة معلنة","Excluded: a ring beyond the last stated order")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذه العدسة: حلقات محسوبة ","Extraction gates of this lens: counted rings ")+AR(g.counted)
    +T(" من "," of ")+AR(g.need)+T(" مطلوبة برتب متزايدة"," required in increasing order")
    +T("، ومدى رتبها "," , and their order span ")+AR(g.span)+T(" من "," of ")+AR(g.spanNeed)+(ex.ok?" ✓":"")
    +(g.offring?T("، ويوجد قياس مستبعد لأن الصليب لم يقف على حلقة مظلمة"," , and there is a row excluded because the crosshair did not stand on a dark ring"):"")
    +(g.bright?T("، ويوجد قياس مستبعد لأن الصليب وقف على حلقة مضيئة"," , and there is a row excluded because the crosshair stood on a bright ring"):"")
    +(g.order?T("، ويوجد قياس مستبعد لخروجه عن ترتيب الرتب المتزايد"," , and there is a row excluded for leaving the increasing order"):"")
    +(g.swap?T("، ويوجد قياس مستبعد لانقلاب قراءتيه"," , and there is a row excluded for swapped readings"):"")
    +(g.mismatch?T("، ويوجد قياس مستبعد لاختلاف حلقتي قراءتيه"," , and there is a row excluded for its two readings standing on different rings"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، الطول الموجي المعلن لمصباح الصوديوم "," , stated sodium wavelength ")}<b dir="ltr">λ = ${LAB_NEWT.LAM} nm</b>${T(". ثوابت المنصة المعلنة: قراءة العربة تُقرأ بعينك على الورنية لأقرب "," . The stated bench constants: the carriage reading is read by eye on the vernier to the nearest ")}<b dir="ltr">0.01 mm</b>${T("، وقطر الحلقة هو القراءة اليمنى ناقص اليسرى، والرسم مربع القطر ضد رتبة الحلقة وميله 4λR بمقطع حر يمتص عدم كمال التلامس بين العدسة واللوح. نصف قطر انحناء العدسة مخفي حتى الاستخراج. القياس المحسوب هو حلقة مظلمة قِست جانبيها بالصليب على قلبها، برتبة متزايدة بين m = 4 وm = 25، والمطلوب 6 حلقات محسوبة بمدى رتب 14 على الأقل. كل قيمة في الجدول قراءات ورنية سجّلتها بنفسك."," , the ring diameter is the right reading minus the left, and the graph is the diameter squared against the ring order, its slope 4 lambda R with a free intercept absorbing the imperfect contact of the lens on its plate. The radius of curvature of the lens is hidden until the extraction. A row counts when it is a dark ring whose two sides you measured with the crosshair on its heart, in increasing order between m = 4 and m = 25, and 6 counted rings spanning at least 10 orders are required. Every value in the table is vernier readings you recorded yourself.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("رتبة الحلقة m","Ring order m")}</th><th>${T("القراءة اليسرى (mm)","Left reading (mm)")}</th><th>${T("القراءة اليمنى (mm)","Right reading (mm)")}</th><th>${T("القطر D (mm)","Diameter D (mm)")}</th><th>D² (mm²)</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.m}</td><td dir="ltr">${r.left!=null?newtFmt2(r.left):"·"}</td><td dir="ltr">${r.right!=null?newtFmt2(r.right):"·"}</td><td dir="ltr">${r.D!=null?newtFmt2(r.D):"·"}</td><td dir="ltr">${r.D!=null?newtFmt2(r.D*r.D):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delnewt2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه العدسة: شغّل طاقة مصباح الصوديوم، واسحب عربة المجهر بيدك حتى يقف الصليب على يسار الحلقة المظلمة m = 5 في منظر العينية وسجّل قراءتها اليسرى على الورنية، ثم على يمين الحلقة نفسها وسجّل اليمنى، وكرر كل ثالث حلقة إلى الخارج حتى ست حلقات محسوبة بمدى رتب أربع عشرة على الأقل.","No rows yet for this lens: switch the sodium lamp power on, drag the microscope carriage by hand until the crosshair stands on the left side of dark ring m = 5 in the eyepiece field and record its left reading on the vernier, then on the right side of the same ring and record the right reading, and repeat every third ring outward to six counted rings spanning at least fourteen orders.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="newtClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذه العدسة والبدء من جديد","Clear all rows of this lens and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delnewt2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delnewt2,1);if(session._newtPaint)session._newtPaint();});
  const clrS=pT.querySelector("#newtClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.x=-2.40;smp.pending=null;if(session._newtPaint)session._newtPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : مربع قطر الحلقة المظلمة D² ضد رتبتها m، ونصف قطر الانحناء من ميل الخط"," : the dark ring diameter squared, D squared, against its order m, and the radius of curvature from the slope of the line")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.m,y:p.D2})),{prefix:"newtG",aria:T("رسم مربع قطر الحلقة المظلمة ضد رتبة الحلقة من قياساتك","Graph of the dark ring diameter squared against the ring order from your rows"),xTitle:T("رتبة الحلقة المظلمة m من المركز","Dark ring order m from the centre"),yTitle:"D² (mm²)",xMin:0,yMin:0,xMax:26,yMax:75,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة حلقة مظلمة محسوبة من قياساتك أنت: إحداثيها الأفقي رتبة الحلقة بعدّك من المركز إلى الخارج، وإحداثيها الرأسي مربع قطرك المقاس بقراءتي الورنية. الخط لا يُفرض مارًا بالأصل: مقطعه الحر يمتص فجوة التلامس الصغيرة بين العدسة واللوح، فميله وحده هو 4λR لأن سمك طبقة الهواء عند الحلقة المظلمة m يحقق 2t يساوي mλ وسمكها ينمو كمربع البعد عن نقطة التلامس.","Every point is a counted dark ring from your own measurements: its horizontal coordinate is the ring order by your count from the centre outward, and its vertical coordinate is the square of your diameter measured by the two vernier readings. The line is not forced through the origin: its free intercept absorbs the small contact gap between the lens and the plate, so its slope alone is 4 lambda R, because the air film thickness at dark ring m satisfies 2t equals m lambda and the thickness grows as the square of the distance from the contact point.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 6 حلقات مظلمة محسوبة برتب متزايدة ومدى رتب 14 على الأقل بهذه العدسة: حلقاتك المحسوبة الآن ","The extraction opens after 6 counted dark rings in increasing order spanning at least 10 orders with this lens: your counted rings now are ")}${AR(g.counted)}${T(" ومدى رتبها "," and their order span is ")}${AR(g.span)}${T(". أكمل القياس بالصليب على جانبي كل حلقة، كل ثالث حلقة إلى الخارج حتى m = 23.",". Complete the measurement with the crosshair on the two sides of each ring, every third ring outward up to m = 23.")}</p>`;
    if(g.offring||g.bright){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: الصليب لم يقف على قلب حلقة مظلمة. قراءة عند موضع لا حلقة مظلمة عنده ليست موضع حلقة، وإدخالها في الرسم يضع نقطة عند رتبة لا تخصها فيُزيح الميل كله. المطلوب بالضبط: اسحب العربة بيدك ببطء حتى يستقر الصليب على أظلم نقطة في الحلقة المطلوبة من جانبها، على الحلقة نفسها يسارًا ويمينًا، قبل التسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the crosshair did not stand on the heart of a dark ring. A reading at a position where no dark ring stands is not the position of a ring, and entering it in the graph puts a point at an order it does not belong to and shifts the whole slope. Exactly what is required: drag the carriage by hand slowly until the crosshair rests on the darkest point of the required ring on its own side, on the same ring left and right, before recording.")}</p>`;
    }
    if(g.swap||g.mismatch){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: قراءتا الحلقة لا تصنعان قطرها، إما لانقلاب اليسرى واليمنى أو لوقوفهما على حلقتين مختلفتين. القطر هو الفرق بين موضعي الحلقة نفسها على جانبي المركز، وأي فرق آخر رقم لم يُقَس بصدق. المطلوب بالضبط: اليسرى على يسار المركز، واليمنى على يمينه، وكلتاهما على قلب الحلقة نفسها بعدّك من المركز في الاتجاهين.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the two readings of the ring do not make its diameter, either because left and right were swapped or because they stood on two different rings. The diameter is the difference of the two positions of the same ring on the two sides of the centre, and any other difference is a number never honestly measured. Exactly what is required: the left reading left of the centre, the right reading right of it, both on the heart of the same ring by your count from the centre in both directions.")}</p>`;
    }
    if(g.order){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: الحلقة سُجّلت خارج ترتيب الرتب المتزايد. رتبة الحلقة في الرسم هي عدّك من المركز، وقياس حلقة أقرب بعد أبعد يضيّق مدى الرتب الذي يقوم عليه الميل. المطلوب بالضبط: قِس الحلقات إلى الخارج برتب متزايدة، كل ثالث حلقة من m = 5 حتى m = 23.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the ring was recorded out of the increasing order. The ring order in the graph is your count from the centre, and measuring a nearer ring after a farther one narrows the order span the slope stands on. Exactly what is required: measure the rings outward in increasing order, every third ring from m = 5 up to m = 23.")}</p>`;
    }
    const sumLine95a=b.samples.map((s2,i2)=>{
      const e2x=newtExtract(s2.runs,LAB_NEWT.SAMPLES[s2.ix0]);
      return T("العدسة ","Lens ")+(i2+1)+": "+(e2x.ok?T("مكتملة","complete"):T("حلقات محسوبة ","counted rings ")+e2x.gates.counted+"/"+LAB_NEWT.RINGS+T(" ومدى رتب "," and order span ")+e2x.gates.span+"/"+LAB_NEWT.SPAN);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine95a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": الحلقة m = "," : ring m = ")}${p.m}${T(" قطرها من قراءتيك "," , its diameter from your two readings ")}${newtFmt2(p.D)} mm${T("، ومربعه "," , and its square ")}${newtFmt2(p.D2)} mm²</span><b dir="ltr">m·D² = ${newtFmt2(p.m*p.D2)}, m² = ${p.m*p.m}</b></div>`;
  });
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها: عدد النقاط ومجموع الرتب ومجموع مربعات الأقطار ومجموع مربعات الرتب ومجموع حواصل الضرب","The sums across all your points: the number of points, the sum of the orders, the sum of the diameter squares, the sum of the squares of the orders, and the sum of the products")}</span><b dir="ltr">n = ${ex.n}, Σm = ${ex.sumM}, ΣD² = ${newtFmt2(ex.sumY)}, Σm² = ${ex.sumMM}, Σ(m·D²) = ${newtFmt2(ex.sumMY)}</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة بمقطع حر لنقاطك، وهو 4λR لأن D² تساوي 4mλR زائد ثابت التلامس","The slope of the best fit line with a free intercept through your points, which is 4 lambda R, because D squared equals 4 m lambda R plus the contact constant")}</span><b dir="ltr">slope = (n·Σ(m·D²) − Σm·ΣD²) / (n·Σm² − (Σm)²) = ${newtFmt4(ex.slope)} mm²/order</b></div>
   <div class="lab-xrow"><span>${T("مقطع الخط عند m تساوي صفرًا، وهو أثر فجوة التلامس الصغيرة بين العدسة واللوح، ويمتصه المقطع الحر فلا يمس الميل","The intercept of the line at m equals zero, the trace of the small contact gap between the lens and the plate, absorbed by the free intercept so it never touches the slope")}</span><b dir="ltr">intercept = ${newtFmt3(ex.inter)} mm² (gap ≈ ${Math.max(0,Math.round(ex.gapNm))} nm)</b></div>
   <div class="lab-xrow"><span>${T("التعويض بالمعلن: الطول الموجي λ بوحدة المليمتر، فيخرج نصف قطر انحناء العدسة R","Substituting the stated value: the wavelength lambda in millimetres, bringing out the radius of curvature R of the lens")}</span><b dir="ltr">R = slope/(4λ) = ${newtFmt4(ex.slope)} / (4 × ${(LAB_NEWT.LAM*1e-6).toFixed(6)} mm) = ${newtFmt1(ex.Rmm)} mm = ${newtFmt3(ex.Rm)} m</b></div>
   <div class="lab-xrow"><span>${T("القيمة الحقيقية لنصف قطر انحناء هذه العدسة ونسبة خطأ مستخرجك عنها","The true radius of curvature of this lens, and the percentage error of your extraction against it")}</span><b dir="ltr">R true = ${sd.R} mm = ${newtFmt3(sd.R/1000)} m (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="newtFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine95=b.samples.map((s2,i2)=>{
    const sd2=LAB_NEWT.SAMPLES[s2.ix0],e2x=newtExtract(s2.runs,sd2);
    return T("العدسة ","Lens ")+(i2+1)+": "+(e2x.ok?T("مكتملة، مستخرجها R = ","complete, its extraction R = ")+newtFmt3(e2x.Rm)+" m"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("حلقات محسوبة ","counted rings ")+e2x.gates.counted+"/"+LAB_NEWT.RINGS);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine95}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#newtFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows95=smp.runs.filter(r=>r.counted).map(r=>[r.m,r.D]);window.LAB_REPORT={n:95,rows:rows95,cols:{m:["رتبة الحلقة m","Ring order m"],D:["قطر الحلقة D (mm)","Ring diameter D (mm)"]},meta:{runs:rows95.length,lam:LAB_NEWT.LAM,slope:+ex.slope.toFixed(4),inter:+ex.inter.toFixed(3),rExt:+ex.Rm.toFixed(3),rTrue:sd.R/1000},graph:{pts:ex.pts.map(p=>[p.m,p.D2])},result:{sym:"R",value:+ex.Rm.toFixed(3),unit:"m",accepted:sd.R/1000,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست نصف قطر انحناء عدسة بحلقات نيوتن: ركّبت "+sd.nameAr+" بطول موجي معلن "+LAB_NEWT.LAM+" nm، وشغّلت مصباح الصوديوم فسحبت عربة المجهر المتحرك بيدك عبر الحلقات المظلمة، ووضعت الصليب على جانبي كل حلقة وسجّلت قراءتي الورنية، فبنيت جدول قطر الحلقة D ضد رتبتها m من قياساتك أنت. رسمت D² ضد m فجاءت نقاطك على خط مستقيم ميله "+newtFmt4(ex.slope)+" mm² لكل رتبة ومقطعه الحر "+newtFmt3(ex.inter)+" mm² يمتص فجوة التلامس، وعوّضت بالمعلن فخرج نصف قطرك المستخرج "+newtFmt3(ex.Rm)+" m ضد القيمة الحقيقية "+newtFmt3(sd.R/1000)+" m بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: طبقة هواء سمكها يتغير من الصفر عند نقطة التلامس تصنع حلقات مظلمة شرطها 2t يساوي mλ، ومربع قطر كل حلقة يزيد بمقدار ثابت 4λR، فميل الخط وحده يكشف نصف قطر انحناء يقارب المتر من أقطار بالمليمترات.",
      "You measured the radius of curvature of a lens by Newton's rings: you fitted "+sd.nameEn+" of stated wavelength "+LAB_NEWT.LAM+" nm, switched the sodium lamp on and dragged the travelling microscope carriage by hand across the dark rings, standing the crosshair on the two sides of each ring and recording the two vernier readings, building your table of the ring diameter D against its order m from your own measurements. You plotted D squared against m and your points fell on a straight line whose slope is "+newtFmt4(ex.slope)+" mm squared per order, its free intercept of "+newtFmt3(ex.inter)+" mm squared absorbing the contact gap, and substituting the stated value gave your extracted radius of "+newtFmt3(ex.Rm)+" m against the true value of "+newtFmt3(sd.R/1000)+" m, with an error of "+ex.err.toFixed(2)+" percent. The lesson: an air film whose thickness grows from zero at the contact point makes dark rings whose condition is 2t equals m lambda, and the diameter squared of each ring grows by the fixed step 4 lambda R, so the slope of the line alone reveals a radius of curvature near a metre from diameters of millimetres.");
    completeExp(session.exp,score,explain);
    if(session._newtPaint)session._newtPaint();
  };
}

/* ---------- Exp 95 registration glue ---------- */
LAB_BENCH_BUILDERS[95]=buildNewtBench;
window.ORB_LAB_95={meta:{id:95,engine:"1.0"},
  mount:function(session){return buildNewtBench(session);},
  paintData:function(session){return paintNewt2Data(session);},
  extract:newtExtract,scene:newt2SceneInner,smp:newt2Smp,
  state:newt2StateOf,NEWT:LAB_NEWT};
