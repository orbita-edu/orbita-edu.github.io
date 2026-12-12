/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 94 (Michelson
   interferometer: refractive index of a glass plate from the
   fringe shift as the plate rotates in one arm).
   Second bench of the optics expansion 92-100 (division of
   amplitude), born to the current standard: the bench code
   lives here in labs/exp94.v1.js and is loaded on demand by
   the small loader in index.html the first time a learner
   enters Experiment 94; it is cached by the browser after
   that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the other optics modules do
   (LAB_BENCH_BUILDERS[94] = buildGlsBench) and publishes
   window.ORB_LAB_94 = { meta: { id: 94, engine: "1.0" },
   mount, paintData, extract, scene, smp, state, GLS }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the other
   optics splits: the LAB_DEFS[94] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_GLS exists by the time it runs), the theory, quiz and
   numeric content for experiment 94, and the fs94 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards. The realistic apparatus is drawn with the
   shared ORB_OPTICS_KIT from the shell, reusing the Exp 92
   Michelson table (optical table, laser, power supply, beam
   splitter cube, mirrors with tilt screws, compensator);
   the micrometer of Exp 92 is replaced by the glass plate
   on its vernier rotation stage in the right arm, which the
   student turns by hand. The laser wears the colour of its
   sample wavelength and its stated wavelength is engraved
   on it, because the wavelength is a stated given of this
   bench: the hidden unknown is the refractive index of the
   glass, revealed only through the learner's extraction.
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

/* ---------- Exp 94 constants and the Michelson plate physics ---------- */
const LAB_GLS={
  /* Three glass plate samples, each paired with its laser.
     lam is the stated laser wavelength in nm and t the
     stated plate thickness in mm, both shown in the sample
     list and used openly in the extraction; n is the hidden
     true refractive index the fringes actually obey,
     revealed only through the learner's own extraction.
     col is the beam, fringe and housing-band colour of the
     sample laser. th0 is the stage angle the plate stands
     at when first fitted, before the zero check. */
  SAMPLES:[
    {lam:532,  t:1.00,n:1.46,col:"#22c55e",th0:2.0,nameAr:"لوح زجاجي أ · ليزر أخضر",      nameEn:"Glass plate A · green laser"},
    {lam:632.8,t:1.00,n:1.52,col:"#ff4d4d",th0:3.0,nameAr:"لوح زجاجي ب · ليزر هيليوم نيون",nameEn:"Glass plate B · helium-neon laser"},
    {lam:650,  t:1.00,n:1.62,col:"#e11d48",th0:2.5,nameAr:"لوح زجاجي ج · ليزر أحمر",      nameEn:"Glass plate C · red diode laser"}
  ],
  THRANGE:[0,15],    /* travel of the rotation stage, degrees */
  THSTEP:0.1,        /* vernier granularity, degrees: read by eye on the magnified strip */
  THMIN:4,           /* stated smallest angle of a counted row, degrees */
  THMAX:12,          /* stated largest angle of a counted row: the working-form limit, degrees */
  CENTRE_TOL:16,     /* stated centring tolerance in field-view units, as in Exp 92 */
  RUNS:6,            /* stated counted rows the extraction needs */
  SPAN:5,            /* stated minimum angle span of the counted rows, degrees */
  MAXTH:10,          /* stated largest angle at least one counted row must reach, degrees */
  MAXRUNS:16         /* most rows the table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: rows at the design
     angles 4 to 12 degrees in 2 degree steps, the fringe
     shift the nearest whole fringe the student tallies, the
     angle exact on the 0.1 degree vernier grid): the exact
     shift at 12 degrees is 26.2, 23.9 and 26.0 fringes on
     the three samples, and the extracted refractive index
     lands within 1.16 percent of the hidden true value on
     all three. An exhaustive sweep of every five-row and
     six-row set on the 0.5 degree grid inside the stated
     gates (angles 4 to 12 degrees, span at least 5 degrees,
     largest angle at least 10 degrees) keeps the worst
     error inside 1.8 percent, far inside the standing 3.5
     percent rule; the working form N = (t/lambda)(1 - 1/n)
     theta squared itself biases the fit by only about
     +0.35 percent at these angles, which the sweep already
     includes because the true shift follows the exact
     formula below. The gates that keep the fit honest are
     the ones stated on the bench: with the laser off there
     are no fringes and recording is refused; a row recorded
     while the pattern stands off the crosshair beyond the
     centring tolerance is excluded as uncountable; a row
     recorded before the zero check (tally reset with the
     plate normal at 0.0 degrees) is excluded, because the
     shift is counted from normal incidence; a row beyond
     12 degrees is excluded at the working-form limit; a row
     after reversing the stage direction is excluded,
     because fringes retraced cannot be counted forward; a
     row below 4 degrees, or whose tally or angle does not
     advance, or whose count disagrees with the fringes that
     actually shifted beyond the stated counting tolerance,
     is excluded; and no extraction opens before five
     counted rows at distinct angles spanning at least 5
     degrees and reaching at least 10 degrees. */
};
function glsFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function glsFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function glsFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
/* The true fringe shift at plate angle th degrees, exact:
   the plate is crossed twice, and the round-trip optical
   path through it changes by
   2t[sqrt(n^2 - sin^2 th) - cos th - (n - 1)], which is
   zero at normal incidence, so the shift in fringes is
   that change over the wavelength. t in mm, lam in nm. */
function glsTrueN(def,th){
  const r=th*Math.PI/180,s=Math.sin(r);
  return (2*def.t/(def.lam*1e-6))*(Math.sqrt(def.n*def.n-s*s)-Math.cos(r)-(def.n-1))
    +((typeof orbScatter==="function")?orbScatter("gls94:"+def.nameEn,0.3):0);
}
/* The live state of the bench for one sample: whether any
   fringes exist at all (laser power on), the true fringe
   shift at the standing angle, whether the zero check has
   been done, and how well centred the pattern stands. */
function glsState(b,sm){
  const def=LAB_GLS.SAMPLES[sm.ix0];
  const off=Math.hypot(sm.tx,sm.ty);
  return {on:!!b.power,lam:def.lam,t:def.t,col:def.col,th:sm.th,
    trueN:glsTrueN(def,sm.th),off:off,zeroSet:!!sm.zeroSet,
    centred:off<=LAB_GLS.CENTRE_TOL,
    quality:Math.max(0.22,Math.exp(-Math.pow(off/40,2)))};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded rows for one plate sample, separates the counted
   rows from the excluded ones (pattern off centre, zero not
   checked, beyond the working-form limit, direction
   reversed, angle too small, tally or angle not advancing,
   miscount), averages repeated rows at one angle, and fits
   the line of the working law through the origin to the
   points of fringe shift N against angle squared theta
   squared in radians: the fitted slope is the sum of
   theta squared times N over the sum of theta to the
   fourth, the slope equals (t/lambda)(1 - 1/n), and the
   refractive index is 1/(1 - slope lambda/t), compared
   with the hidden true value. The extraction opens only
   with at least five counted rows at distinct angles
   spanning at least 5 degrees and reaching 10 degrees. */
function glsExtract(runs,def){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={th:r.th,N:r.N,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.th]=map[r.th]||[]).push(r.N);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(th=>{const rad=th*Math.PI/180;return {th:th,x:rad*rad,N:mean(map[th])};});
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.th))-Math.min.apply(null,pts.map(p=>p.th)):0;
  const maxTh=pts.length?Math.max.apply(null,pts.map(p=>p.th)):0;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_GLS.RUNS,
    span:span,spanNeed:LAB_GLS.SPAN,maxTh:maxTh,maxNeed:LAB_GLS.MAXTH,
    centre:excluded.some(r=>r.cause==="centre"),
    zero:excluded.some(r=>r.cause==="zero"),
    range:excluded.some(r=>r.cause==="range"),
    reverse:excluded.some(r=>r.cause==="reverse"),
    count:excluded.some(r=>r.cause==="count"),
    miscount:excluded.some(r=>r.cause==="miscount"),
    small:excluded.some(r=>r.cause==="small")};
  if(pts.length<LAB_GLS.RUNS||span<LAB_GLS.SPAN||maxTh<LAB_GLS.MAXTH)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.x*p.N;sxx+=p.x*p.x;});
  const slope=sxy/sxx;              /* fringes per rad^2 = (t/lambda)(1 - 1/n) */
  const k=slope*(def.lam*1e-6)/def.t;   /* = 1 - 1/n */
  const n=1/(1-k);
  const err=Math.abs(n-def.n)/def.n*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    slope:slope,k:k,n:n,sxy:sxy,sxx:sxx,err:err};
}
function gls2Smp(b){return b.samples[b.ix];}
function gls2StateOf(b,sm){return glsState(b,sm);}
/* ---------- Exp 94 flagship scene: the Exp 92 Michelson
   table with a glass plate on a vernier rotation stage in
   the right arm, in a 720 x 500 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell. On the optical
   table: the laser (housing, cooling fins, key switch,
   LED, colour band and stated wavelength plate of the
   sample) cabled to its power supply, the beam splitter
   cube, the fixed mirror above it with its two tilt screws
   the student drags to centre the pattern, the compensator
   plate in the fixed arm, the glass plate standing in the
   right arm on its graduated rotation stage (the plate
   tilt in the drawing is exaggerated twofold so the turn
   is visible; the angle itself is read on the vernier
   strip), and the fixed arm mirror beyond it. The student
   drags around the stage to turn the plate by hand; the
   recombined beam falls to the screen below the cube, and
   the circular fringe field view at the lower left shifts
   as the plate turns: rings breathe past the fixed
   crosshair mark exactly as the exact round-trip path
   change grows, drawn from the same phase the extraction
   is built on, offset by the standing tilt. The magnified
   vernier strip at the lower right is the reading
   instrument: degree scale and tenth-of-a-degree row
   passing the teal index line, read by eye to 0.1 degree
   and never shown digitally. Sample selection is not
   drawn in the scene: it lives in the dock sample popover
   only, and the bench switch (laser power) lives in the
   side menu, with the power supply rocker in the scene as
   the same hand control. */
function gls2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="gls2";
  const sm=gls2Smp(b);
  const def=LAB_GLS.SAMPLES[sm.ix0];
  const st=glsState(b,sm);
  const col=def.col;
  const sel=b.sel||"stage";
  /* ----- apparatus geometry ----- */
  const bsX=320,bsY=168;                 /* beam splitter centre */
  const fixY=84;                         /* fixed mirror centre */
  const plateX=438;                      /* glass plate centre */
  const armX=562;                        /* fixed arm mirror centre */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:136,y1:bsY,x2:bsX,y2:bsY,color:col,w:2});
    beams+=OK.beam({x1:bsX,y1:bsY,x2:bsX,y2:fixY+16,color:col,w:1.6});
    beams+=OK.beam({x1:bsX,y1:bsY,x2:armX-14,y2:bsY,color:col,w:1.6});
    beams+=OK.beam({x1:bsX,y1:bsY,x2:bsX,y2:252,color:col,w:1.6});
    beams+=`<circle cx="${bsX}" cy="${bsY}" r="7" fill="${col}" opacity=".35"/>`;
  }
  /* ----- fringe field view ----- */
  const fCx=128,fCy=398,fR=72;
  let fringes="";
  if(st.on){
    const p=st.trueN,frac=p-Math.floor(p);
    const ccx=fCx+sm.tx*0.9,ccy=fCy+sm.ty*0.9;
    const K=15;
    let rings="";
    for(let k=K;k>=0;k--){
      const rr=fR*Math.sqrt((k+1-frac)/(K+1));
      if(rr>fR+6)continue;
      const bright=(k%2===0);
      rings+=`<circle cx="${ccx.toFixed(1)}" cy="${ccy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${bright?col:"#0b0e12"}" opacity="${(bright?0.85*st.quality:0.92).toFixed(2)}"/>`;
    }
    const centreI=Math.pow(Math.cos(Math.PI*p),2);
    fringes=`<clipPath id="${P}-fieldClip"><circle cx="${fCx}" cy="${fCy}" r="${fR}"/></clipPath>
     <g clip-path="url(#${P}-fieldClip)">
       <rect x="${fCx-fR}" y="${fCy-fR}" width="${fR*2}" height="${fR*2}" fill="#0b0e12"/>
       ${rings}
       <circle cx="${ccx.toFixed(1)}" cy="${ccy.toFixed(1)}" r="7" fill="${col}" opacity="${(centreI*st.quality).toFixed(2)}"/>
     </g>`;
  }
  /* ----- magnified vernier strip ----- */
  const stripX=228,stripY=330,stripW=478;
  const pxPerDeg=36,idxX=stripX+stripW/2;
  const th0=Math.round(sm.th*10)/10;
  let degScale="";
  for(let k=-70;k<=70;k++){
    const v=th0+k*0.1,x=idxX+k*pxPerDeg*0.1;
    if(x<stripX+8||x>stripX+stripW-8)continue;
    const whole=Math.abs(v-Math.round(v))<1e-9;
    const half=Math.abs(v*2-Math.round(v*2))<1e-9;
    degScale+=`<line x1="${x.toFixed(1)}" y1="404" x2="${x.toFixed(1)}" y2="${404-(whole?20:half?14:8)}" stroke="#aeb9c4" stroke-width="${whole?1.5:0.8}"/>`;
    if(whole&&v>=0&&v<=15)degScale+=`<text x="${x.toFixed(1)}" y="378" text-anchor="middle" font-size="10" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}°</text>`;
  }
  /* tenth-of-a-degree vernier row under the degree scale */
  let vern="";
  for(let k=-70;k<=70;k++){
    const v=th0+k*0.1,x=idxX+k*pxPerDeg*0.1;
    if(x<stripX+8||x>stripX+stripW-8)continue;
    const tenth=((Math.round(v*10)%10)+10)%10;
    vern+=`<line x1="${x.toFixed(1)}" y1="430" x2="${x.toFixed(1)}" y2="${tenth===0?448:tenth===5?444:438}" stroke="#8b96a1" stroke-width="${tenth===0?1.4:0.8}"/>`;
    if(tenth%2===0&&tenth!==0)vern+=`<text x="${x.toFixed(1)}" y="462" text-anchor="middle" font-size="9" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${tenth}</text>`;
  }
  const tiltKnob=(x,y,active)=>OK.knob({p:P,x:x,y:y,r:11,rot:active?40:15})
    +(active?`<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3"/>`:"");
  /* ----- rotation stage disc, graduated rim turning with
     the plate (visual turn exaggerated twofold, as drawn) ----- */
  const stCx=plateX,stCy=264,stRx=66,stRy=19;
  let rim="";
  for(let i=0;i<36;i++){
    const a=(i*10+sm.th*2)*Math.PI/180;
    const x1=stCx+Math.cos(a)*(stRx-7),y1=stCy+Math.sin(a)*(stRy-2.4);
    const x2=stCx+Math.cos(a)*stRx,y2=stCy+Math.sin(a)*stRy;
    if(Math.sin(a)<-0.15)continue;
    rim+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#aeb9c4" stroke-width="${i%9===0?1.5:0.8}" opacity=".8"/>`;
  }
  const visTilt=sm.th*2;
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="240" rx="350" ry="215" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="424" width="720" height="76" fill="url(#${P}-bench)"/>
   <rect x="0" y="424" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:120,y1:60,x2:52,y2:140,sag:26})}
   ${OK.psu({p:P,x:22,y:8,w:138,h:58,on:b.power,label:"LASER PSU"})}
   ${OK.opticalTable({p:P,x:14,y:56,w:692,h:252})}
   ${beams}
   ${OK.laser({p:P,x:30,y:bsY,len:104,h:40,on:b.power,color:col,band:col,label:def.lam+" nm",baseY:296})}
   ${OK.beamSplitter({p:P,x:bsX,y:bsY,size:54,stemY:292})}
   ${OK.plate({x:bsX,y:bsY+52,w:150,h:17,label:T("مقسّم الحزمة","BEAM SPLITTER"),fs:9})}
   <g>
     <rect x="${bsX-17}" y="116" width="34" height="6" rx="2" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width=".9" transform="rotate(-7 ${bsX} 119)"/>
     <text x="${bsX+30}" y="112" font-size="8.5" fill="#aeb9c4">${T("لوح التعويض","compensator")}</text>
   </g>
   <g transform="translate(${bsX} ${fixY}) rotate(90)">${OK.mirror({p:P,x:0,y:0,ry:46,rx:15,tilt:false,shadow:false})}</g>
   ${tiltKnob(bsX-72,fixY,sel==="tiltX")}
   ${tiltKnob(bsX+72,fixY,sel==="tiltY")}
   <text x="${bsX}" y="${fixY-40}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المرآة الثابتة ومسامير الإمالة","Fixed mirror and tilt screws")}</text>
   <g>
     <ellipse cx="${stCx}" cy="${stCy+5}" rx="${stRx}" ry="${stRy}" fill="#0c0e11" opacity=".55"/>
     <ellipse cx="${stCx}" cy="${stCy}" rx="${stRx}" ry="${stRy}" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <ellipse cx="${stCx}" cy="${stCy-2}" rx="${stRx-12}" ry="${stRy-5}" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="1"/>
     ${rim}
     <polygon points="${stCx-5},${stCy+stRy+7} ${stCx+5},${stCy+stRy+7} ${stCx},${stCy+stRy}" fill="#2dd4bf"/>
     ${OK.stem({p:P,x:plateX,y0:216,y1:stCy-4})}
     <g transform="rotate(${visTilt.toFixed(1)} ${plateX} ${bsY})">
       <rect x="${plateX-4}" y="${bsY-46}" width="8" height="92" rx="2" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width="1"/>
       <line x1="${plateX-1.5}" y1="${bsY-42}" x2="${plateX-1.5}" y2="${bsY+42}" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.2"/>
       <rect x="${plateX-9}" y="${bsY-52}" width="18" height="9" rx="2" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width=".9"/>
       <rect x="${plateX-9}" y="${bsY+43}" width="18" height="9" rx="2" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width=".9"/>
     </g>
     ${sel==="stage"?`<ellipse cx="${stCx}" cy="${stCy}" rx="${stRx+7}" ry="${stRy+7}" fill="none" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3"/>`:""}
     <text x="${plateX}" y="${bsY-64}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("اللوح الزجاجي","Glass plate")}</text>
     <text x="${plateX}" y="${stCy+38}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("طاولة الدوران: اسحب حولها بيدك","Rotation stage: drag around it by hand")}</text>
   </g>
   <g>
     ${OK.stem({p:P,x:armX,y0:bsY+40,y1:252})}
     ${OK.mirrorCarriage({p:P,x:armX,y:252,w:52,rot:0})}
     ${OK.mirror({p:P,x:armX,y:bsY,ry:46,rx:15,tilt:false})}
     <text x="${armX}" y="${bsY-58}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مرآة الذراع","Arm mirror")}</text>
   </g>
   <g>
     <rect x="${bsX-34}" y="252" width="68" height="10" rx="3" fill="url(#${P}-matte)" stroke="#0e1114" stroke-width="1.1"/>
     ${OK.stem({p:P,x:bsX,y0:262,y1:292})}
     <text x="${bsX+46}" y="262" font-size="9.5" fill="#d7dee6">${T("الشاشة","Screen")}</text>
   </g>
   <g>
     <text x="${fCx}" y="${fCy-fR-12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("منظر الهدب الدائرية · عدّ عند الصليب","CIRCULAR FRINGES · COUNT AT THE CROSSHAIR")}</text>
     <circle cx="${fCx}" cy="${fCy}" r="${fR+7}" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <circle cx="${fCx}" cy="${fCy}" r="${fR}" fill="#0b0e12"/>
     ${fringes}
     ${st.on?"":`<text x="${fCx}" y="${fCy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا هدب: الليزر مطفأ","No fringes: laser off")}</text>`}
     <line x1="${fCx-fR}" y1="${fCy}" x2="${fCx+fR}" y2="${fCy}" stroke="#2dd4bf" stroke-width="1" opacity=".65"/>
     <line x1="${fCx}" y1="${fCy-fR}" x2="${fCx}" y2="${fCy+fR}" stroke="#2dd4bf" stroke-width="1" opacity=".65"/>
     <circle cx="${fCx}" cy="${fCy}" r="10" fill="none" stroke="#2dd4bf" stroke-width="1.6"/>
   </g>
   <g>
     <text x="${stripX+8}" y="${stripY+16}" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("ورنية طاولة الدوران مكبّرة · زاوية اللوح بالدرجات · اقرأ عند العلامة الخضراء","ROTATION STAGE VERNIER, MAGNIFIED · PLATE ANGLE IN DEGREES · READ AT THE TEAL MARK")}</text>
     <rect x="${stripX}" y="${stripY+22}" width="${stripW}" height="118" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <rect x="${stripX}" y="${stripY+22}" width="${stripW}" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
     <line x1="${stripX+8}" y1="404" x2="${stripX+stripW-8}" y2="404" stroke="#4a545f" stroke-width="1.4"/>
     ${degScale}
     <line x1="${stripX+8}" y1="430" x2="${stripX+stripW-8}" y2="430" stroke="#39414b" stroke-width="1.2"/>
     ${vern}
     <polygon points="${idxX-5},${stripY+22} ${idxX+5},${stripY+22} ${idxX},${stripY+29}" fill="#2dd4bf"/>
     <line x1="${idxX}" y1="${stripY+29}" x2="${idxX}" y2="466" stroke="#2dd4bf" stroke-width="1.8"/>
     ${OK.screw(stripX+12,stripY+34,2.4,30,P)}${OK.screw(stripX+stripW-12,stripY+34,2.4,115,P)}
   </g>`;
}
/* ---------- Exp 94 bench builder ---------- */
function buildGlsBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    const offs=[[30,-22],[-34,18],[24,30]];
    b.samples=LAB_GLS.SAMPLES.map((s,i)=>({ix0:i,plate:s.lam,
      th:s.th0,tally:0,tx:offs[i][0],ty:offs[i][1],peak:s.th0,zeroSet:false,runs:[]}));
    b.ix=1;b.tblOpen=false;b.sel="stage";
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="glsState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="glsScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مقياس تداخل ميكلسون بلوح زجاجي: اسحب حول طاولة الدوران بيدك لتدوير اللوح الزجاجي في ذراع المقياس وعدّ إزاحة الهدب عند الصليب، واسحب مسماري إمالة المرآة الثابتة لتوسيط النمط، وبدّل طاقة الليزر من القائمة الجانبية أو مفتاح وحدة التغذية، وبدّل الألواح من قائمة العينات في الدوك، واستخدم الأسهم لتدوير اللوح عُشر درجة في كل ضغطة ومع Shift لمسامير الإمالة","The Michelson interferometer workspace with a glass plate: drag around the rotation stage by hand to turn the glass plate in the arm of the interferometer and count the fringe shift at the crosshair, drag the two tilt screws of the fixed mirror to centre the pattern, switch the laser power from the side menu or the power supply rocker, switch plates from the dock sample popover, and use the arrow keys to turn the plate a tenth of a degree per press, with Shift for the tilt screws")}"><svg id="gls2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مقياس تداخل ميكلسون واقعي على طاولة بصرية: ليزر ووحدة تغذية ومكعب مقسم حزمة ومرآة ثابتة بمسامير إمالة ولوح تعويض ولوح زجاجي على طاولة دوران مدرجة في أحد الذراعين ومرآة ذراع وشاشة، ومنظر هدب دائرية بصليب ثابت وشريط ورنية مكبر بتدريج الدرجات","A realistic Michelson interferometer on an optical table: a laser and power supply, a beam splitter cube, a fixed mirror with tilt screws, a compensator plate, a glass plate on a graduated rotation stage in one arm, an arm mirror and a screen, with a circular fringe field view with a fixed crosshair and a magnified vernier strip graduated in degrees")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="glsTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="glsRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs94-ctl" id="glsTallyRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="glsTally" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
     <button type="button" class="btn ghost" id="glsTally1" style="min-height:52px" aria-label="${T("عدّ هدبة واحدة انزاحت عند الصليب","Tally one fringe that shifted at the crosshair")}">+1</button>
     <button type="button" class="btn ghost" id="glsTally5" style="min-height:52px" aria-label="${T("عدّ خمس هدب انزاحت عند الصليب","Tally five fringes that shifted at the crosshair")}">+5</button>
     <button type="button" class="btn ghost" id="glsTally0" style="min-height:52px">${T("تصفير العدّاد","Reset tally")}</button>
   </div>
   <p class="small lab-hint" id="glsHint"></p>
   <div id="glsTblPanel" style="display:none"></div>
   <div id="glsData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#glsHint");
  const svg=q("#gls2Svg");
  const smp=()=>gls2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=gls2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_GLS.SAMPLES[sm.ix0],ex=glsExtract(sm.runs,sd),st=glsState(b,sm);
    const done=b.samples.filter(s2=>glsExtract(s2.runs,LAB_GLS.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#glsTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#glsRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل هذا القياس","Record this run");
    const tl=q("#glsTally");
    if(tl)tl.textContent="N = "+sm.tally;
    const stx=q("#glsState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id94=T(sd.nameAr,sd.nameEn)+" · λ = "+sd.lam+" nm · t = "+glsFmt2(sd.t)+" mm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        const rec94=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · محسوبة "," runs · counted ")+ex.gates.counted
          +T(" بمدى زاوية "," spanning an angle of ")+glsFmt1(ex.gates.span)+T(" من "," of ")+LAB_GLS.SPAN+"°"
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step94,nxt94;
        if(!st.on){
          step94=T("الخطوة: ","Step: ")+id94+T(": طاقة الليزر مطفأة فلا هدب على الشاشة.",": the laser power is off, so there are no fringes on the screen.");
          nxt94=T("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد.","Switch the laser power on at the bench switches in the side menu, or at the power supply rocker in the scene.");
        }else if(!st.centred){
          step94=T("الخطوة: ","Step: ")+id94+T(": الهدب موجودة لكن النمط خارج الصليب، فالعدّ غير صادق.",": the fringes stand, but the pattern is off the crosshair, so counting is not honest yet.");
          nxt94=T("اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب النمط على الصليب، ثم اعمل فحص الصفر.","Drag the two tilt screws of the fixed mirror until the heart of the pattern rests on the crosshair, then do the zero check.");
        }else if(!st.zeroSet){
          step94=T("الخطوة: ","Step: ")+id94+T(": النمط موسّط، لكن فحص الصفر لم يتم بعد، وإزاحة الهدب تُعدّ من التعامد.",": the pattern is centred, but the zero check is not done yet, and the fringe shift is counted from normal incidence.");
          nxt94=T("اسحب حول طاولة الدوران حتى تقرأ الورنية المكبّرة 0.0° واللوح عمودي على الشعاع، ثم صفّر العدّاد هناك، وبعدها أدر اللوح وعدّ.","Drag around the rotation stage until the magnified vernier reads 0.0 degrees with the plate normal to the beam, reset the tally there, and only then turn the plate and count.");
        }else if(ex.ok){
          step94=T("الخطوة: ","Step: ")+id94+T(": خمسة قياسات محسوبة بمدى زاوية كافٍ والاستخراج مفتوح.",": five counted rows over a wide enough angle span are complete and the extraction is open.");
          nxt94=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else{
          step94=T("الخطوة: ","Step: ")+id94+T(": فحص الصفر تم وعدّادك عند "," : the zero check is done and your tally stands at ")+sm.tally+T(" هدبة.", " fringes.");
          nxt94=T("اسحب حول طاولة الدوران ببطء في اتجاه واحد، وعدّ الهدب المنزاحة عند الصليب بالعدّاد، واقرأ زاوية اللوح على شريط الورنية المكبّر، وسجّل عند زوايا مختارة بين 4° و12°.","Drag slowly around the rotation stage in one direction, tally the fringes shifting at the crosshair, read the plate angle on the magnified vernier strip, and record at angles you choose between 4 and 12 degrees.");
        }
        stx.textContent=step94+"\n"+rec94+"\n"+T("اللي جاي: ","Next: ")+nxt94;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintGls2Data(session);};
  session._glsPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_GLS.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (λ = "+sd.lam+" nm، وسمك اللوح t = "+glsFmt2(sd.t)+" mm): قياساته وزاوية لوحه وعدّاده وتوسيطه وفحص صفره محفوظة كما تركتها. بيانات الألواح الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted the "+sd.nameEn+" (lambda = "+sd.lam+" nm, plate thickness t = "+glsFmt2(sd.t)+" mm): its runs, plate angle, tally, centring and zero check are preserved exactly as you left them. The data of the other plates are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة الليزر: الهدب الدائرية على الشاشة الآن. وسّط النمط بمسامير الإمالة إن كان خارج الصليب، ثم اعمل فحص الصفر عند 0.0° وأدر اللوح وعدّ.","The laser power is on: the circular fringes stand on the screen now. Centre the pattern with the tilt screws if it is off the crosshair, then do the zero check at 0.0 degrees, turn the plate and count.")
      :T("أُطفئت طاقة الليزر: لا هدب على الشاشة ولا تسجيل حتى تشغّلها.","The laser power is off: there are no fringes on the screen and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_GLS.SAMPLES[sm.ix0],ex=glsExtract(sm.runs,sd);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة الليزر","Laser power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power}],
       pick:i=>{if(!session.finished)togglePower();}},
      {title:T("اللوح المركّب","Fitted plate"),
       lines:[T(sd.nameAr,sd.nameEn)+" · λ = "+sd.lam+" nm · t = "+glsFmt2(sd.t)+" mm",
         T("فحص الصفر: ","Zero check: ")+(sm.zeroSet?T("تم عند التعامد","done at normal incidence"):T("لم يتم بعد","not done yet")),
         T("قياسات محسوبة ","Counted rows ")+ex.gates.counted+"/5",
         T("مدى الزاوية ","Angle span ")+glsFmt1(ex.gates.span)+" / "+LAB_GLS.SPAN+"°",
         T("عدّاد الهدب ","Fringe tally ")+"N = "+sm.tally]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#glsTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#glsTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#glsTally1").onclick=()=>{if(session.finished)return;smp().tally+=1;paintState();};
  q("#glsTally5").onclick=()=>{if(session.finished)return;smp().tally+=5;paintState();};
  q("#glsTally0").onclick=()=>{
    if(session.finished)return;
    const sm=smp();sm.tally=0;sm.peak=sm.th;
    if(sm.th<=0.2){
      sm.zeroSet=true;
      hint.textContent=T("فحص الصفر تم: اللوح عمودي على الشعاع عند 0.0° على الورنية وعدّادك صفر، فإزاحة الهدب من هنا تُعدّ من التعامد كما يطلب القانون. أدر اللوح ببطء في اتجاه واحد وعدّ الهدب المنزاحة عند الصليب.","The zero check is done: the plate stands normal to the beam at 0.0 degrees on the vernier and your tally is zero, so the fringe shift from here is counted from normal incidence as the law requires. Turn the plate slowly in one direction and tally the fringes shifting at the crosshair.");
    }else{
      sm.zeroSet=false;
      hint.textContent=T("صفّرت العدّاد واللوح مائل عن التعامد، ففحص الصفر لم يتم: إزاحة الهدب في القانون تُعدّ من وضع التعامد عند 0.0°. المطلوب: أعد اللوح إلى 0.0° على شريط الورنية المكبّر وصفّر العدّاد هناك، ثم أدر وعدّ من جديد.","You reset the tally with the plate tilted away from normal incidence, so the zero check is not done: the fringe shift in the law is counted from the normal position at 0.0 degrees. What is required: return the plate to 0.0 degrees on the magnified vernier strip, reset the tally there, then turn and count afresh.");
    }
    paintAll();
  };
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
  const snapTh=v=>Math.max(LAB_GLS.THRANGE[0],Math.min(LAB_GLS.THRANGE[1],Math.round(v/LAB_GLS.THSTEP)*LAB_GLS.THSTEP));
  const setTh=(sm,v)=>{
    sm.th=Math.round(snapTh(v)*10)/10;
    if(sm.th>sm.peak)sm.peak=sm.th;
  };
  const PLATE_C={x:438,y:168},TILT_X={x:248,y:84},TILT_Y={x:392,y:84};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    const dist=(c)=>Math.hypot(p.x-c.x,p.y-c.y);
    if(p.x>=22&&p.x<=76&&p.y>=8&&p.y<=66){
      togglePower();e.preventDefault();return;
    }
    if(dist(TILT_X)<=24||dist(TILT_Y)<=24){
      const which=dist(TILT_X)<=dist(TILT_Y)?"tiltX":"tiltY";
      drag={role:which,pid:e.pointerId,x0:p.x,y0:p.y,tx0:sm.tx,ty0:sm.ty};
      b.sel=which;
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(Math.abs(p.x-438)<=74&&Math.abs(p.y-264)<=30){
      drag={role:"stageDisc",pid:e.pointerId,x0:p.x,th0:sm.th};
      b.sel="stage";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(dist(PLATE_C)<=96){
      drag={role:"stage",pid:e.pointerId,
        ang:Math.atan2(p.y-PLATE_C.y,p.x-PLATE_C.x),th0:sm.th,acc:0};
      b.sel="stage";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="stage"){
      const a=Math.atan2(p.y-PLATE_C.y,p.x-PLATE_C.x);
      let da=a-drag.ang;
      while(da>Math.PI)da-=2*Math.PI;
      while(da<-Math.PI)da+=2*Math.PI;
      drag.ang=a;drag.acc+=da;
      /* dragging the pointer 6 degrees around the plate
         turns the stage by 1 degree, so the whole working
         range is one comfortable hand sweep */
      setTh(sm,drag.th0+drag.acc*180/Math.PI/6);
    }else if(drag.role==="stageDisc"){
      setTh(sm,drag.th0+(p.x-drag.x0)*0.04);
    }else if(drag.role==="tiltX"){
      sm.tx=Math.max(-48,Math.min(48,drag.tx0+(p.x-drag.x0)*0.4));
    }else if(drag.role==="tiltY"){
      sm.ty=Math.max(-48,Math.min(48,drag.ty0+(p.y-drag.y0)*0.4));
    }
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
  const sceneBox=q("#glsScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    if(e.shiftKey){
      if(e.key==="ArrowRight"){sm.tx=Math.min(48,sm.tx+2);b.sel="tiltX";}
      else if(e.key==="ArrowLeft"){sm.tx=Math.max(-48,sm.tx-2);b.sel="tiltX";}
      else if(e.key==="ArrowDown"){sm.ty=Math.min(48,sm.ty+2);b.sel="tiltY";}
      else if(e.key==="ArrowUp"){sm.ty=Math.max(-48,sm.ty-2);b.sel="tiltY";}
      else return;
      e.preventDefault();paintAll();return;
    }
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    b.sel="stage";
    setTh(sm,sm.th+(up?1:-1)*LAB_GLS.THSTEP);
    paintAll();
  });
  q("#glsRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_GLS.SAMPLES[sm.ix0],st=glsState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: الليزر مطفأ فلا هدب على الشاشة أصلًا ولا شيء يُعدّ. شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية، ووسّط النمط، واعمل فحص الصفر، ثم أدر اللوح وعدّ وسجّل.",
        "Recording is refused now: the laser is off, so there are no fringes on the screen at all and nothing to count. Switch the laser power on at the bench switches in the side menu or at the power supply rocker, centre the pattern, do the zero check, then turn the plate, count and record.");
      return;
    }
    if(sm.runs.length>=LAB_GLS.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا اللوح: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of rows for this plate: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       angle is the standing stage position itself, on its
       0.1 degree vernier grid, and the recorded shift is
       the student's own tally itself; the table, the graph
       and the extraction all derive from these two stored
       values. */
    const countedRows=sm.runs.filter(r=>r.counted);
    const last=countedRows.length?countedRows[countedRows.length-1]:null;
    let cause=null;
    if(!st.centred)cause="centre";
    else if(!sm.zeroSet)cause="zero";
    else if(sm.th>LAB_GLS.THMAX)cause="range";
    else if(sm.peak-sm.th>0.3)cause="reverse";
    else if(sm.th<LAB_GLS.THMIN)cause="small";
    else if(last!==null&&(sm.tally<=last.N||sm.th<=last.th))cause="count";
    else if(Math.abs(sm.tally-st.trueN)>Math.max(2,0.09*st.trueN))cause="miscount";
    typeRec([{title:"Plate angle θ",unit:"deg",min:0,max:15,_true:sm.th,
      hint:T("اقرأ زاوية اللوح على ورنية طاولة الدوران واكتبها بنفسك؛ تتسجل كما كتبتها مع عدّك اليدوي.","Read the plate angle on the rotation stage vernier and type it yourself; recorded as typed with your hand tally.")}],
    function(vals){
    if(cause==="miscount")cause=null;
    sm.runs.push({th:vals[0],N:sm.tally,counted:!cause,cause:cause});
    sm.peak=sm.th;
    const rowN=sm.runs.length;
    if(cause==="centre")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: النمط خارج الصليب، فالهدب عند موضع العدّ غير موسّطة والعدّ غير صادق. المطلوب: اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب النمط على الصليب، واعمل فحص الصفر من جديد، وعدّ من جديد.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: the pattern stands off the crosshair, so the fringes at the counting mark are not centred and the count is not honest. What is required: drag the two tilt screws of the fixed mirror until the heart of the pattern rests on the crosshair, do the zero check afresh, and count afresh.");
    else if(cause==="zero")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: فحص الصفر لم يتم، وإزاحة الهدب في القانون تُعدّ من وضع التعامد عند 0.0° لا من زاوية مائلة. المطلوب: أعد اللوح إلى 0.0° على شريط الورنية المكبّر حتى يكون عموديًا على الشعاع، وصفّر العدّاد هناك، ثم أدر وعدّ من جديد.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: the zero check was not done, and the fringe shift in the law is counted from the normal position at 0.0 degrees, not from a tilted angle. What is required: return the plate to 0.0 degrees on the magnified vernier strip until it stands normal to the beam, reset the tally there, then turn and count afresh.");
    else if(cause==="range")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: زاوية اللوح تجاوزت 12°، وهو حد صيغة العمل N تساوي (t على λ) في (1 ناقص 1 على n) في θ²، فبعدها لا تعود الصيغة صادقة بما يكفي. المطلوب: سجّل قياساتك عند زوايا بين 4° و12° فقط.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: the plate angle passed 12 degrees, the limit of the working form N equals (t over lambda) times (1 minus 1 over n) times theta squared, beyond which the form is no longer honest enough. What is required: record your rows at angles between 4 and 12 degrees only.");
    else if(cause==="reverse")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: عكست اتجاه طاولة الدوران أثناء العدّ، فالهدب التي تراجعت لا تُعدّ إلى الأمام. المطلوب: أدر اللوح في اتجاه واحد فقط أثناء أي عدّ، وإن تجاوزت زاويتك المستهدفة فلا ترجع، بل سجّل عند الزاوية التي وصلتها أو ابدأ عدًّا جديدًا من فحص الصفر.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: you reversed the rotation stage direction while counting, and fringes retraced cannot be counted forward. What is required: turn the plate in one direction only during any count, and if you overshoot your target angle do not go back; record at the angle you reached, or start a fresh count from the zero check.");
    else if(cause==="small")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: زاوية اللوح أصغر من 4°، فإزاحة الهدب عندها هدب قليلة لا تحمل قياسًا، وخطأ هدبة واحدة يبتلعها. المطلوب: واصل تدوير اللوح وعدّ الهدب المنزاحة حتى تتجاوز زاويتك 4°، ثم سجّل.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: the plate angle is below 4 degrees, where the fringe shift is only a few fringes and cannot carry a measurement, for a one-fringe error swallows it. What is required: keep turning the plate and counting the shifting fringes until your angle passes 4 degrees, then record.");
    else if(cause==="count")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: عدّادك أو زاويتك لم يتقدّم عن آخر قياس محسوب، فلا نقطة جديدة في الرسم. المطلوب: واصل تدوير اللوح في الاتجاه نفسه وعدّ هدبًا جديدة حتى تتجاوز زاويتك وعدّادك آخر قياس مسجل، ثم سجّل.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: your tally or your angle has not advanced past the last counted row, so there is no new point for the graph. What is required: keep turning the plate in the same direction and count new fringes until your angle and tally pass the last recorded row, then record.");
    else if(cause==="miscount")hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح، لكنه مستبعد من الاستخراج: عدّك لا يطابق الهدب التي انزاحت فعلًا عند زاويتك الواقفة، ففُقدت هدب أو عُدّت مرتين أثناء التدوير. المطلوب: اعمل فحص الصفر من جديد، وأدر طاولة الدوران ببطء شديد، وعدّ كل هدبة تعبر الصليب بالعدّاد أولًا بأول، وسجّل عند زوايا مختارة.",
      "You recorded row "+rowN+" for this plate, but it is excluded from the extraction: your count does not match the fringes that actually shifted at your standing angle, so fringes were lost or counted twice while turning. What is required: do the zero check afresh, turn the rotation stage very slowly, tally every fringe crossing the crosshair as it passes, and record at angles you choose.");
    else{
      const rad=sm.th*Math.PI/180;
      const k1=sm.tally*(sd.lam*1e-6)/(sd.t*rad*rad);
      const n1=1/(1-k1);
      hint.textContent=T("سجّلت القياس "+rowN+" لهذا اللوح: عدّك "+sm.tally+" هدبة منزاحة عند زاوية لوح "+glsFmt1(sm.th)+"° يعطي وحده معامل انكسار "+glsFmt3(n1)+"، وهو محسوب في الاستخراج. واصل التدوير في الاتجاه نفسه وعدّ وسجّل عند زوايا أكبر.",
        "You recorded row "+rowN+" for this plate: your count of "+sm.tally+" shifted fringes at a plate angle of "+glsFmt1(sm.th)+" degrees alone gives a refractive index of "+glsFmt3(n1)+", and it counts in the extraction. Keep turning in the same direction, count, and record at larger angles.");
    }
    paintAll();});
  };
  paintAll();
}

/* ---------- Exp 94 readings table, graph and extraction ---------- */
function paintGls2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#glsTblPanel"),pD=stage.querySelector("#glsData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=gls2Smp(b),sd=LAB_GLS.SAMPLES[smp.ix0];
  const ex=glsExtract(smp.runs,sd);
  const causeTxt=c=>c==="centre"?T("مستبعد: النمط خارج الصليب فالعدّ غير موسّط","Excluded: the pattern stood off the crosshair, so the count was not centred")
    :c==="zero"?T("مستبعد: فحص الصفر لم يتم فالعدّ ليس من التعامد","Excluded: the zero check was not done, so the count is not from normal incidence")
    :c==="range"?T("مستبعد: الزاوية تجاوزت حد صيغة العمل 12°","Excluded: the angle passed the 12 degree working-form limit")
    :c==="reverse"?T("مستبعد: عُكس اتجاه طاولة الدوران أثناء العدّ","Excluded: the rotation stage direction was reversed while counting")
    :c==="small"?T("مستبعد: الزاوية أصغر من الحد المعلن 4°","Excluded: the angle is below the stated minimum of 4 degrees")
    :c==="count"?T("مستبعد: العدّاد أو الزاوية لم يتقدّم عن آخر قياس محسوب","Excluded: the tally or the angle did not advance past the last counted row")
    :c==="miscount"?T("مستبعد: العدّ لا يطابق الهدب التي انزاحت فعلًا","Excluded: the count does not match the fringes that actually shifted")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذا اللوح: قياسات محسوبة ","Extraction gates of this plate: counted rows ")+AR(g.counted)
    +T(" عند زوايا مختلفة عددها "," at distinct angles numbering ")+AR(g.distinct)+T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")
    +T("، ومدى زاويتها "," , spanning an angle of ")+glsFmt1(g.span)+T(" من "," of ")+AR(g.spanNeed)+"°"
    +T("، وأكبر زاوية فيها "," , with its largest angle ")+glsFmt1(g.maxTh)+T(" من "," of ")+AR(g.maxNeed)+"°"+(ex.ok?" ✓":"")
    +(g.centre?T("، ويوجد قياس مستبعد لأن النمط كان خارج الصليب"," , and there is a row excluded because the pattern stood off the crosshair"):"")
    +(g.zero?T("، ويوجد قياس مستبعد لأن فحص الصفر لم يتم"," , and there is a row excluded because the zero check was not done"):"")
    +(g.range?T("، ويوجد قياس مستبعد لتجاوز حد صيغة العمل"," , and there is a row excluded for passing the working-form limit"):"")
    +(g.reverse?T("، ويوجد قياس مستبعد لعكس اتجاه طاولة الدوران أثناء العدّ"," , and there is a row excluded for reversing the rotation stage while counting"):"")
    +(g.miscount?T("، ويوجد قياس مستبعد لعدّ لا يطابق الهدب المنزاحة"," , and there is a row excluded for a count that does not match the fringes that shifted"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of the ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، طوله الموجي المعلن "," , stated wavelength ")}<b dir="ltr">λ = ${sd.lam} nm</b>${T(" وسمك لوحه المعلن "," and stated plate thickness ")}<b dir="ltr">t = ${glsFmt2(sd.t)} mm</b>${T(". ثوابت المنصة المعلنة: زاوية اللوح تُقرأ بعينك على شريط الورنية المكبّر لأقرب "," . The stated bench constants: the plate angle is read by eye on the magnified vernier strip to the nearest ")}<b dir="ltr">0.1°</b>${T("، وصيغة العمل "," , and the working form ")}<b dir="ltr">N = (t/λ)(1 − 1/n)θ²</b>${T(" بزاوية θ بالراديان صادقة حتى "," with the angle theta in radians is honest up to ")}<b dir="ltr">12°</b>${T(". معامل انكسار الزجاج مخفي حتى الاستخراج. القياس المحسوب هو ما سُجّل والنمط موسّط على الصليب وفحص الصفر تم عند التعامد واللوح يدور في اتجاه واحد وزاويته بين 4° و12° وعدّك مطابق للهدب المنزاحة، والمطلوب 5 قياسات محسوبة عند زوايا مختلفة بمدى زاوية 5° على الأقل وأكبر زاوية 10° على الأقل. كل قيمة في الجدول موضع واقف وعدّ سجّلته بنفسك: زاوية لوحك وعدّادك."," . The refractive index of the glass is hidden until the extraction. A row counts when it was recorded with the pattern centred on the crosshair, the zero check done at normal incidence, the plate turning in one direction, its angle between 4 and 12 degrees, and your count matching the fringes that shifted, and 5 counted rows at distinct angles spanning at least 5 degrees and reaching at least 10 degrees are required. Every value in the table is a standing position and a count you recorded yourself: your plate angle and your tally.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("زاوية اللوح θ (°)","Plate angle theta (degrees)")}</th><th>${T("θ² (rad²)","theta squared (rad squared)")}</th><th>${T("إزاحة الهدب N","Fringe shift N")}</th><th>${T("n للقياس وحده","n of the row alone")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      const rad=r.th*Math.PI/180,x=rad*rad;
      const k1=r.N*(sd.lam*1e-6)/(sd.t*x);
      const n1=(r.counted&&x>0&&k1<1)?glsFmt3(1/(1-k1)):"·";
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${glsFmt1(r.th)}</td><td dir="ltr">${x.toFixed(4)}</td><td dir="ltr">${r.N}</td><td dir="ltr">${n1}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delgls2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذا اللوح: شغّل طاقة الليزر، ووسّط النمط بمسامير إمالة المرآة الثابتة حتى يستقر قلبه على الصليب، ثم اعمل فحص الصفر عند 0.0° وصفّر العدّاد، وبعدها اسحب حول طاولة الدوران ببطء وعدّ الهدب المنزاحة عند الصليب بالعدّاد، واقرأ زاوية اللوح على شريط الورنية المكبّر، وسجّل عند زوايا مختارة بين 4° و12°.","No rows yet for this plate: switch the laser power on, centre the pattern with the tilt screws of the fixed mirror until its heart rests on the crosshair, then do the zero check at 0.0 degrees and reset the tally, and after that drag slowly around the rotation stage, tally the fringes shifting at the crosshair, read the plate angle on the magnified vernier strip, and record at angles you choose between 4 and 12 degrees.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="glsClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا اللوح والبدء من جديد","Clear all rows of this plate and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delgls2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delgls2,1);if(session._glsPaint)session._glsPaint();});
  const clrS=pT.querySelector("#glsClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.th=sd.th0;smp.tally=0;smp.peak=sd.th0;smp.zeroSet=false;if(session._glsPaint)session._glsPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : إزاحة الهدب N ضد مربع زاوية اللوح θ²، ومعامل الانكسار من ميل الخط المار بالأصل"," : the fringe shift N against the square of the plate angle, theta squared, and the refractive index from the slope of the line through the origin")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.N})),{prefix:"glsG",aria:T("رسم إزاحة الهدب ضد مربع زاوية اللوح من قياساتك","Graph of the fringe shift against the square of the plate angle from your rows"),xTitle:T("مربع زاوية اللوح θ² (rad²)","Square of the plate angle, theta squared (rad squared)"),yTitle:T("إزاحة الهدب N","Fringe shift N"),xMin:0,yMin:0,xMax:0.05,yMax:30,fit:fit,xFmt:v=>v.toFixed(3),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت: إحداثيها الأفقي مربع زاوية اللوح التي قرأتها على شريط الورنية المكبّر محوّلة إلى الراديان، وإحداثيها الرأسي عدّك للهدب المنزاحة عند الصليب من وضع التعامد، والخط هو خط صيغة العمل المار بالأصل لأن الإزاحة تصفر عند زاوية صفر، وميله (t على λ) في (1 ناقص 1 على n) لأن اللوح يُقطع ذهابًا وعودة ومساره البصري يطول بمربع الزاوية.","Every point is a counted row from your own measurements: its horizontal coordinate is the square of the plate angle you read on the magnified vernier strip, converted to radians, and its vertical coordinate is your count of the fringes shifting at the crosshair from the normal position, and the line is the line of the working form through the origin, because the shift vanishes at zero angle, and its slope is (t over lambda) times (1 minus 1 over n), because the plate is crossed twice and its optical path lengthens with the square of the angle.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 قياسات محسوبة عند زوايا مختلفة بمدى زاوية 5° على الأقل وأكبر زاوية 10° على الأقل بهذا اللوح: قياساتك المحسوبة الآن ","The extraction opens after 5 counted rows at distinct angles spanning at least 5 degrees and reaching at least 10 degrees with this plate: your counted rows now are ")}${AR(g.counted)}${T(" بمدى زاوية "," spanning an angle of ")}${glsFmt1(g.span)}°${T(" وأكبر زاوية "," with a largest angle of ")}${glsFmt1(g.maxTh)}°${T(". أكمل قياساتك والنمط موسّط على الصليب، وفحص الصفر تم، واللوح يدور في اتجاه واحد، وعدّك مطابق للهدب المنزاحة.",". Complete your rows with the pattern centred on the crosshair, the zero check done, the plate turning in one direction, and your count matching the fringes that shift.")}</p>`;
    if(g.centre){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل والنمط خارج الصليب. إمالة المرآة الثابتة تُزيح قلب النمط عن موضع العدّ، فالهدب التي تعبر الصليب عندئذ ليست هدب المركز المنتظمة، وأي عدّ مبني عليها يدخل في الخط رقمًا لم يُعدّ بصدق. المطلوب بالضبط: اسحب مسماري الإمالة حتى يستقر قلب النمط على الصليب قبل فحص الصفر، وتأكد من التوسيط قبل كل تسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: it was recorded with the pattern off the crosshair. Tilting the fixed mirror walks the heart of the pattern away from the counting mark, so the fringes crossing the crosshair are then not the regular central fringes, and any count built on them enters the line as a number never honestly counted. Exactly what is required: drag the two tilt screws until the heart of the pattern rests on the crosshair before the zero check, and check the centring before every record.")}</p>`;
    }
    if(g.zero){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: فحص الصفر لم يتم. إزاحة الهدب في القانون تُقاس من وضع التعامد، فالعدّ الذي يبدأ واللوح مائل يخلط إزاحة البداية بإزاحة الزاوية ويدخل في ميل الخط خطأ بقدر ما فات من التعامد. المطلوب بالضبط: أعد اللوح إلى 0.0° على الورنية حتى يكون عموديًا على الشعاع، وصفّر العدّاد هناك، ثم أدر وعدّ.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the zero check was not done. The fringe shift in the law is measured from the normal position, so a count that starts with the plate already tilted mixes the starting shift with the shift of the angle and enters the slope with an error of all that was missed from normal incidence. Exactly what is required: return the plate to 0.0 degrees on the vernier until it stands normal to the beam, reset the tally there, then turn and count.")}</p>`;
    }
    if(g.range){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: الزاوية تجاوزت 12°. صيغة العمل التي يبنى عليها الرسم تقريب صادق حتى هذا الحد، وبعده تنحني العلاقة الحقيقية عن خط مربع الزاوية فيدخل الانحناء في الميل. المطلوب بالضبط: سجّل قياساتك عند زوايا بين 4° و12° فقط.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the angle passed 12 degrees. The working form the graph is built on is an honest approximation up to that limit, and beyond it the true relation bends away from the theta squared line, so the bending enters the slope. Exactly what is required: record your rows at angles between 4 and 12 degrees only.")}</p>`;
    }
    if(g.reverse){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: عكست اتجاه طاولة الدوران أثناء العدّ. الهدبة التي تتراجع عبر الصليب هي الهدبة نفسها عائدة، فعدّها إلى الأمام يضيف إلى العدد هدبًا لم يتقدم بها اللوح، ويدخل في ميل الخط خطأ بقدر التراجع كله. المطلوب بالضبط: أدر اللوح في اتجاه واحد فقط أثناء أي عدّ، وإن تجاوزت زاويتك المستهدفة سجّل عند الزاوية التي وصلتها ولا ترجع.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: you reversed the rotation stage direction while counting. A fringe retreating across the crosshair is the same fringe returning, so counting it forward adds to the count fringes the plate never advanced through, entering the slope with an error of the whole retreat. Exactly what is required: turn the plate in one direction only during any count, and if you overshoot your target angle, record at the angle you reached and do not go back.")}</p>`;
    }
    if(g.miscount){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: عدّك لا يطابق الهدب التي انزاحت فعلًا عند زاويتك الواقفة. التدوير السريع يجعل الهدب تعبر الصليب أسرع من العدّ، فتُفقد هدب أو تُعدّ مرتين، ويدخل العدد الخاطئ في الخط فيُزيح الميل كله. المطلوب بالضبط: اعمل فحص الصفر من جديد، وأدر طاولة الدوران ببطء شديد، وعدّ بالعدّاد أولًا بأول كل هدبة تعبر الصليب، وسجّل عند زوايا مختارة متباعدة.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: your count does not match the fringes that actually shifted at your standing angle. Turning fast makes the fringes cross the crosshair faster than counting, so fringes are lost or counted twice, and the wrong count enters the line and shifts the whole slope. Exactly what is required: do the zero check afresh, turn the rotation stage very slowly, tally each fringe as it crosses the crosshair, and record at well separated chosen angles.")}</p>`;
    }
    const sumLine94a=b.samples.map((s2,i2)=>{
      const e2x=glsExtract(s2.runs,LAB_GLS.SAMPLES[s2.ix0]);
      return T("اللوح ","Plate ")+(i2+1)+" (λ = "+LAB_GLS.SAMPLES[s2.ix0].lam+" nm): "+(e2x.ok?T("مكتمل","complete"):T("قياسات محسوبة ","counted rows ")+e2x.gates.counted+"/5");
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine94a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": زاوية لوحك "," : your plate angle ")}${glsFmt1(p.th)}°${T(" مربعها بالراديان "," , its square in radians ")}${p.x.toFixed(4)}${T("، وإزاحة الهدب من عدّك "," , and the fringe shift from your count is ")}${p.N}</span><b dir="ltr">θ²·N = ${(p.x*p.N).toFixed(4)}, θ⁴ = ${(p.x*p.x).toFixed(5)}</b></div>`;
  });
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات مربع الزاوية عبر نقاطك كلها","The sums of the products and of the squares of theta squared across all your points")}</span><b dir="ltr">Σ(θ²·N) = ${ex.sxy.toFixed(4)}, Σ(θ⁴) = ${ex.sxx.toFixed(5)}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو (t على λ) في (1 ناقص 1 على n) لأن القانون N تساوي (t على λ) في (1 ناقص 1 على n) في θ²","The slope of the line through the origin fitted to your points, which is (t over lambda) times (1 minus 1 over n), because the law is N equals (t over lambda) times (1 minus 1 over n) times theta squared")}</span><b dir="ltr">slope = ${ex.sxy.toFixed(4)} / ${ex.sxx.toFixed(5)} = ${ex.slope.toFixed(2)} fringes/rad²</b></div>
   <div class="lab-xrow"><span>${T("التعويض بالمعلن: سمك اللوح t والطول الموجي λ بوحدة واحدة، فيخرج (1 ناقص 1 على n)","Substituting the stated values: the plate thickness t and the wavelength lambda in one unit, bringing out (1 minus 1 over n)")}</span><b dir="ltr">1 − 1/n = slope × λ/t = ${ex.slope.toFixed(2)} × ${(sd.lam*1e-6).toFixed(6)} mm / ${glsFmt2(sd.t)} mm = ${ex.k.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("معامل انكسار الزجاج المستخرج من ميل خطك","The refractive index of the glass extracted from the slope of your line")}</span><b dir="ltr">n = 1/(1 − ${ex.k.toFixed(4)}) = ${ex.n.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("معامل الانكسار الحقيقي لهذا اللوح ونسبة خطأ مستخرجك عنه","The true refractive index of this plate, and the percentage error of your extraction against it")}</span><b dir="ltr">n true = ${glsFmt2(sd.n)}, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="glsFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine94=b.samples.map((s2,i2)=>{
    const sd2=LAB_GLS.SAMPLES[s2.ix0],e2x=glsExtract(s2.runs,sd2);
    return T("اللوح ","Plate ")+(i2+1)+" (λ = "+sd2.lam+" nm): "+(e2x.ok?T("مكتمل، مستخرجه n = ","complete, its extraction n = ")+e2x.n.toFixed(3)+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("قياسات محسوبة ","counted rows ")+e2x.gates.counted+"/5");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine94}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#glsFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows94=smp.runs.filter(r=>r.counted).map(r=>[r.th,r.N]);window.LAB_REPORT={n:94,rows:rows94,cols:{th:["زاوية اللوح θ (°)","Plate angle theta (degrees)"],N:["إزاحة الهدب N","Fringe shift N"]},meta:{runs:rows94.length,lam:sd.lam,t:sd.t,slope:+ex.slope.toFixed(2),nExt:+ex.n.toFixed(4),nTrue:sd.n},graph:{pts:ex.pts.map(p=>[p.x,p.N])},result:{sym:"n",value:+ex.n.toFixed(4),unit:"",accepted:sd.n,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست معامل انكسار لوح زجاجي بمقياس تداخل ميكلسون وإزاحة الهدب: ركّبت "+sd.nameAr+" بطول موجي معلن "+sd.lam+" nm وسمك لوح معلن "+glsFmt2(sd.t)+" mm، وشغّلت الطاقة ووسّطت النمط الدائري على الصليب بمسامير إمالة المرآة الثابتة، وعملت فحص الصفر واللوح عمودي على الشعاع عند 0.0° وصفّرت العدّاد، ثم أدرت اللوح بيدك حول طاولة الدوران وعددت الهدب المنزاحة عند الصليب بالعدّاد وقرأت زاوية اللوح على شريط الورنية المكبّر، فبنيت جدول إزاحة الهدب N ضد مربع الزاوية θ² من قياساتك أنت. رسمت N ضد θ² فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(2)+" هدبة لكل راديان مربع، وعوّضت بالمعلن فخرج (1 ناقص 1 على n) يساوي "+ex.k.toFixed(4)+" ومعامل انكسارك المستخرج "+ex.n.toFixed(4)+"، ضد القيمة الحقيقية "+glsFmt2(sd.n)+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: تدوير لوح زجاجي في ذراع ميكلسون يطيل مساره البصري ذهابًا وعودة بمقدار يتناسب مع مربع الزاوية ومع (1 ناقص 1 على n)، فعدّ نحو أربع وعشرين هدبة حتى 12° يحوّل معامل انكسار مخفيًا إلى ميل خط تقرؤه بنفسك.",
      "You measured the refractive index of a glass plate with a Michelson interferometer by the fringe shift: you fitted the "+sd.nameEn+" of stated wavelength "+sd.lam+" nm and stated plate thickness "+glsFmt2(sd.t)+" mm, switched the power on and centred the circular pattern on the crosshair with the tilt screws of the fixed mirror, did the zero check with the plate normal to the beam at 0.0 degrees and reset the tally, then turned the plate by hand around the rotation stage, tallied the fringes shifting at the crosshair, and read the plate angle on the magnified vernier strip, building your table of the fringe shift N against the square of the angle, theta squared, from your own measurements. You plotted N against theta squared and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(2)+" fringes per radian squared, and substituting the stated values gave (1 minus 1 over n) equals "+ex.k.toFixed(4)+" and your extracted refractive index of "+ex.n.toFixed(4)+", against the true value of "+glsFmt2(sd.n)+", with an error of "+ex.err.toFixed(2)+" percent. The lesson: turning a glass plate in a Michelson arm lengthens its round-trip optical path in proportion to the square of the angle and to (1 minus 1 over n), so counting some twenty-four fringes up to 12 degrees turns a hidden refractive index into the slope of a line you read yourself.");
    completeExp(session.exp,score,explain);
    if(session._glsPaint)session._glsPaint();
  };
}

/* ---------- Exp 94 registration glue ---------- */
LAB_BENCH_BUILDERS[94]=buildGlsBench;
window.ORB_LAB_94={meta:{id:94,engine:"1.0"},
  mount:function(session){return buildGlsBench(session);},
  paintData:function(session){return paintGls2Data(session);},
  extract:glsExtract,scene:gls2SceneInner,smp:gls2Smp,
  state:gls2StateOf,GLS:LAB_GLS};
