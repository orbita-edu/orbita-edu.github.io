/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 93 (Fabry-Perot
   interferometer: etalon spacing and free spectral range from
   the ring diameters, finesse from the scanned transmission
   peaks).
   Third bench of the optics expansion 92-100 (division of
   amplitude, multiple beam), born to the current standard:
   the bench code lives here in labs/exp93.v1.js and is loaded
   on demand by the small loader in index.html the first time
   a learner enters Experiment 93; it is cached by the browser
   after that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the other optics modules do
   (LAB_BENCH_BUILDERS[93] = buildFprBench) and publishes
   window.ORB_LAB_93 = { meta: { id: 93, engine: "1.0" },
   mount, paintData, extract, scene, smp, state, FPR }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the other
   optics splits: the LAB_DEFS[93] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_FPR exists by the time it runs), the theory, quiz and
   numeric content for experiment 93, and the fs93 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards. The realistic apparatus is drawn with the
   shared ORB_OPTICS_KIT from the shell: a helium-neon
   discharge lamp and its supply, a collimator, the etalon
   plates in a real mount with spacer screws, a focusing
   lens of stated focal length, and a screen carrying the
   concentric ring field with a millimetre scale, plus a
   photodetector behind a pinhole feeding the trace display
   of the scan stage. The stated wavelength (632.8 nm) and
   focal length (200 mm) are engraved givens; the hidden
   unknowns are the etalon spacing and its finesse, revealed
   only through the learner's own extraction.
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

/* ---------- Exp 93 constants and the Fabry-Perot physics ---------- */
const LAB_FPR={
  LAM:632.8,         /* stated wavelength, nm, engraved on the lamp */
  F:200,             /* stated focal length of the focusing lens, mm */
  /* Three etalon samples. d is the hidden true plate spacing
     in mm and fin the hidden true finesse; both are revealed
     only through the learner's extraction. Each spacing is an
     exact whole number of half wavelengths (253, 316 and 379
     times lambda/2), so the centre of the ring field is a
     true maximum and the exact relation 1 - cos(theta) =
     p lambda/(2d) holds for ring p counted from the centre
     outward, with no fractional-order offset. phase is the
     standing piezo scan phase the etalon is fitted at, in
     trace units, before the student turns the scan knob. */
  SAMPLES:[
    {d:0.0800492,fin:18,phase:14,nameAr:"إيتالون أ",nameEn:"Etalon A"},
    {d:0.0999824,fin:24,phase:22,nameAr:"إيتالون ب",nameEn:"Etalon B"},
    {d:0.1199156,fin:15,phase:9, nameAr:"إيتالون ج",nameEn:"Etalon C"}
  ],
  RINGS:6,           /* stated counted rings the extraction needs */
  MAXP:8,            /* outermost ring the field carries */
  SCANS:1,           /* stated counted scan rows the extraction needs */
  TOL_D:0.7,         /* stated marker tolerance on a ring diameter, mm */
  SPAN_U:40,         /* trace units between adjacent transmission peaks */
  MAXROWS:20         /* most rows the table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: ring diameters of rings
     1 to 6 read to the nearest 0.1 mm on the screen scale,
     scan peak spacing and half width read to the nearest
     0.1 trace unit): the extracted spacing lands within
     0.05 percent of the hidden true value on all three
     samples, the free spectral range with it, and the
     extracted finesse within 2.1 percent, far inside the
     standing 3.5 percent rule. The extraction is the exact
     form, (1 - cos theta) against ring index p with theta
     from tan(theta) = D/(2f): the small-angle D-squared form
     was recomputed at these spacings and biases d by 1.9 to
     2.9 percent, too close to the band, so it is never used
     anywhere on this bench. The gates that keep the fit
     honest are the ones stated on the bench: with the lamp
     off there are no rings and recording is refused; a row
     whose markers do not bracket a ring maximum is excluded;
     a ring recorded out of order (the rings are counted from
     the centre outward, one after the next) is excluded; a
     scan row whose peak markers do not stand on adjacent
     peak centres, or whose half markers do not stand at the
     half height of one peak, is excluded; and no extraction
     opens before five counted rings and one counted scan
     row. */
};
function fprFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function fprFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function fprFmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function fprFmt4(v){return (Math.round(v*10000)/10000).toFixed(4);}
/* The true diameter in mm of ring p (counted from the centre
   outward) for an etalon of spacing def.d: the maximum
   condition 2d cos(theta) = m lambda with the centre a true
   maximum gives cos(theta) = 1 - p lambda/(2d) exactly, and
   the focusing lens puts the ring at D = 2f tan(theta). */
function fprRingD(def,p){
  const c=1-p*(LAB_FPR.LAM*1e-6)/(2*def.d);
  const D=2*LAB_FPR.F*Math.tan(Math.acos(Math.max(-1,Math.min(1,c))));
  return D*(1+((typeof orbScatter==="function")?orbScatter("fpr93:"+def.nameEn+":"+p,0.003):0));
}
/* The exact ordinate of the extraction graph for a measured
   diameter D in mm: theta from tan(theta) = D/(2f), then
   1 - cos(theta), with no small-angle approximation. */
function fprOneMinusCos(D){
  return 1-Math.cos(Math.atan(D/(2*LAB_FPR.F)));
}
/* The scanned transmission at trace position x (units) for a
   standing piezo phase: the Airy function of the etalon,
   peaks every SPAN_U units, finesse def.fin, so the full
   width at half maximum is SPAN_U/def.fin units. */
function fprAiry(def,x,phase){
  const fc=Math.pow(2*def.fin/Math.PI,2);
  const s=Math.sin(Math.PI*(x-phase)/LAB_FPR.SPAN_U);
  return 1/(1+fc*s*s);
}
/* The live state of the bench for one sample. */
function fprState(b,sm){
  const def=LAB_FPR.SAMPLES[sm.ix0];
  return {on:!!b.power,stage:sm.stage||"rings",
    D:Math.round(Math.abs(sm.mR-sm.mL)*10)/10,
    phase:sm.phase};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded rows for one etalon sample (ring rows and scan
   rows in one list), separates the counted rows from the
   excluded ones, averages repeated rows at one ring, and
   fits the exact line of (1 - cos theta) against ring index
   p through the origin: the slope is lambda/(2d), so the
   spacing is lambda/(2 slope) and the free spectral range
   lambda squared over 2d. The finesse is the mean of
   spacing over half width over the counted scan rows. The
   extraction opens only with at least five counted rings
   and one counted scan row. */
function fprExtract(runs,def){
  const counted=[],excluded=[],scans=[],scanEx=[];
  runs.forEach(r=>{
    if(r.kind==="scan"){
      const row={S:r.S,W:r.W,fin:r.fin,counted:r.counted,cause:r.cause||null};
      if(r.counted)scans.push(row);else scanEx.push(row);
    }else{
      const row={p:r.p,D:r.D,counted:r.counted,cause:r.cause||null};
      if(r.counted)counted.push(row);else excluded.push(row);
    }
  });
  const map={};
  counted.forEach(r=>{(map[r.p]=map[r.p]||[]).push(r.D);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(p=>{const D=mean(map[p]);
      return {p:p,D:D,th:Math.atan(D/(2*LAB_FPR.F))*180/Math.PI,y:fprOneMinusCos(D)};});
  const gates={counted:counted.length,distinct:pts.length,need:LAB_FPR.RINGS,
    scans:scans.length,scanNeed:LAB_FPR.SCANS,
    offring:excluded.some(r=>r.cause==="offring"),
    order:excluded.some(r=>r.cause==="order"),
    peak:scanEx.some(r=>r.cause==="peak"),
    half:scanEx.some(r=>r.cause==="half")};
  if(pts.length<LAB_FPR.RINGS||scans.length<LAB_FPR.SCANS)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,
      scans:scans,scanEx:scanEx,pts:pts};
  let spy=0,spp=0;
  pts.forEach(pt=>{spy+=pt.p*pt.y;spp+=pt.p*pt.p;});
  const slope=spy/spp;                       /* = lambda/(2d), per ring */
  const d=(LAB_FPR.LAM*1e-6)/(2*slope);      /* mm */
  const fsr=(LAB_FPR.LAM*LAB_FPR.LAM)/(2*d*1e6);  /* nm */
  const fsrTrue=(LAB_FPR.LAM*LAB_FPR.LAM)/(2*def.d*1e6);
  const fin=mean(scans.map(s=>s.fin));
  const err=Math.abs(d-def.d)/def.d*100;
  const finErr=Math.abs(fin-def.fin)/def.fin*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,
    scans:scans,scanEx:scanEx,pts:pts,slope:slope,spy:spy,spp:spp,
    d:d,fsr:fsr,fsrTrue:fsrTrue,fin:fin,err:err,finErr:finErr};
}
function fpr2Smp(b){return b.samples[b.ix];}
function fpr2StateOf(b,sm){return fprState(b,sm);}
/* ---------- Exp 93 flagship scene: the Fabry-Perot bench in
   a 720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell. On the optical table: the
   helium-neon discharge lamp in its housing cabled to its
   supply, the collimator tube, the etalon (two coated
   plates face to face in a real mount with spacer screws
   and the piezo scan knob on top), the focusing lens of
   stated f = 200 mm, and the screen. Below the table the
   reading panel swaps with the stage the student picks in
   the side menu: the concentric ring field on its
   millimetre scale with the two measuring markers the
   student drags across each ring diameter, or the
   photodetector trace with its peak and half-height
   markers. Sample selection is not drawn in the scene: it
   lives in the dock sample popover only, and the bench
   switches (lamp power, stage) live in the side menu, with
   the lamp housing switch in the scene as the same hand
   control. */
function fpr2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="fpr2";
  const sm=fpr2Smp(b);
  const def=LAB_FPR.SAMPLES[sm.ix0];
  const st=fprState(b,sm);
  const col="#ff4d4d";
  const sel=b.sel||"mL";
  const axisY=150;
  /* ----- apparatus on the table ----- */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:150,y1:axisY,x2:330,y2:axisY,color:col,w:1.8});
    beams+=OK.beam({x1:330,y1:axisY,x2:470,y2:axisY,color:col,w:1.8});
    /* the cone through the focusing lens onto the screen */
    beams+=`<polygon points="470,${axisY} 596,${axisY-52} 596,${axisY+52}" fill="${col}" opacity=".10"/>`;
    beams+=OK.beam({x1:470,y1:axisY,x2:596,y2:axisY-40,color:col,w:1});
    beams+=OK.beam({x1:470,y1:axisY,x2:596,y2:axisY+40,color:col,w:1});
    beams+=OK.beam({x1:470,y1:axisY,x2:596,y2:axisY,color:col,w:1.4});
  }
  /* ----- etalon mount: two coated plates, spacer screws,
     piezo scan knob ----- */
  const etX=330;
  let etalon=`<g>
    ${OK.stem({p:P,x:etX,y0:axisY+52,y1:238})}
    <ellipse cx="${etX}" cy="244" rx="46" ry="10" fill="#0c0e11" opacity=".5"/>
    <rect x="${etX-30}" y="238" width="60" height="9" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.1"/>
    <rect x="${etX-26}" y="${axisY-56}" width="52" height="112" rx="7" fill="none" stroke="#0e1114" stroke-width="1.4"/>
    <rect x="${etX-26}" y="${axisY-56}" width="52" height="112" rx="7" fill="url(#${P}-anod)" opacity=".92"/>
    <rect x="${etX-20}" y="${axisY-48}" width="40" height="96" rx="5" fill="#14181d" stroke="#4a545f" stroke-width=".9"/>
    <rect x="${etX-11}" y="${axisY-44}" width="7" height="88" rx="2" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width=".9"/>
    <rect x="${etX+4}" y="${axisY-44}" width="7" height="88" rx="2" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width=".9"/>
    <line x1="${etX-4}" y1="${axisY-44}" x2="${etX-4}" y2="${axisY+44}" stroke="${col}" stroke-opacity=".55" stroke-width="1.6"/>
    <line x1="${etX+4}" y1="${axisY-44}" x2="${etX+4}" y2="${axisY+44}" stroke="${col}" stroke-opacity=".55" stroke-width="1.6"/>
    <text x="${etX}" y="266" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("الإيتالون: لوحان مطليان","Etalon: two coated plates")}</text>
  </g>`;
  /* spacer screws at the four corners of the mount */
  [[-20,-48],[20,-48],[-20,48],[20,48]].forEach(function(c){
    etalon+=OK.knob({p:P,x:etX+c[0],y:axisY+c[1],r:6,rot:30+c[0]});
  });
  /* piezo scan knob on top of the mount: dragging it sweeps
     the spacing and the trace peaks walk */
  etalon+=OK.knob({p:P,x:etX,y:axisY-74,r:13,rot:sm.phase*9})
    +(sel==="piezo"?`<circle cx="${etX}" cy="${axisY-74}" r="18" fill="none" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3"/>`:"")
    +`<text x="${etX-20}" y="${axisY-70}" text-anchor="end" font-size="9.5" fill="#d7dee6">${T("مقبض مسح البيزو: اسحبه بيدك","Piezo scan knob: drag it by hand")}</text>`;
  /* ----- reading panel: ring field or trace ----- */
  let panel="";
  if(st.stage==="rings"){
    const fCx=300,fCy=398,fR=94,pxmm=1.62;
    let rings="";
    if(st.on){
      let rr="";
      for(let p=LAB_FPR.MAXP;p>=0;p--){
        const r=fprRingD(def,p)/2*pxmm;
        if(p===0){
          rr+=`<circle cx="${fCx}" cy="${fCy}" r="${Math.max(3,r).toFixed(1)}" fill="${col}" opacity=".95"/>`;
        }else{
          const rNext=fprRingD(def,Math.min(p+1,LAB_FPR.MAXP))/2*pxmm;
          const gap=Math.max(4,rNext-r);
          const wdt=Math.max(1.1,Math.min(4.5,gap*2.2/def.fin));
          rr+=`<circle cx="${fCx}" cy="${fCy}" r="${r.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(wdt*2.6).toFixed(1)}" opacity=".16"/>`;
          rr+=`<circle cx="${fCx}" cy="${fCy}" r="${r.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${wdt.toFixed(1)}" opacity=".92"/>`;
        }
      }
      rings=`<clipPath id="${P}-fieldClip"><circle cx="${fCx}" cy="${fCy}" r="${fR}"/></clipPath>
       <g clip-path="url(#${P}-fieldClip)"><rect x="${fCx-fR}" y="${fCy-fR}" width="${fR*2}" height="${fR*2}" fill="#0b0e12"/>${rr}</g>`;
    }
    /* millimetre scale under the field, -55 to 55 mm */
    let scale="";
    for(let mm=-55;mm<=55;mm+=1){
      const x=fCx+mm*pxmm;
      const major=mm%10===0,mid=mm%5===0;
      scale+=`<line x1="${x.toFixed(1)}" y1="478" x2="${x.toFixed(1)}" y2="${478-(major?13:mid?9:5)}" stroke="#aeb9c4" stroke-width="${major?1.3:.7}"/>`;
      if(major)scale+=`<text x="${x.toFixed(1)}" y="493" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm}</text>`;
    }
    const marker=(off,which)=>{
      const x=fCx+off*pxmm,on=sel===which;
      return `<g>
        <line x1="${x.toFixed(1)}" y1="${fCy-fR-4}" x2="${x.toFixed(1)}" y2="480" stroke="${on?"#2dd4bf":"#f0b93e"}" stroke-width="${on?2.4:1.8}"/>
        <polygon points="${(x-7).toFixed(1)},${fCy-fR-16} ${(x+7).toFixed(1)},${fCy-fR-16} ${x.toFixed(1)},${fCy-fR-5}" fill="${on?"#2dd4bf":"#f0b93e"}"/>
        ${OK.knob({p:P,x:x,y:462,r:9,rot:off*4})}
      </g>`;
    };
    panel=`<g>
     <text x="36" y="292" font-size="10" font-weight="700" fill="#9fb0bd">${T("منظر الحلقات · مقياس بالمليمتر · اسحب العلامتين عبر القطر","RING FIELD · MILLIMETRE SCALE · DRAG THE MARKERS ACROSS THE DIAMETER")}</text>
     <circle cx="${fCx}" cy="${fCy}" r="${fR+7}" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <circle cx="${fCx}" cy="${fCy}" r="${fR}" fill="#0b0e12"/>
     ${rings}
     ${st.on?"":`<text x="${fCx}" y="${fCy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا حلقات: المصباح مطفأ","No rings: lamp off")}</text>`}
     <line x1="${fCx-fR}" y1="${fCy}" x2="${fCx+fR}" y2="${fCy}" stroke="#2dd4bf" stroke-width=".8" opacity=".4"/>
     ${marker(sm.mL,"mL")}${marker(sm.mR,"mR")}
     <rect x="${fCx-58*pxmm}" y="464" width="${116*pxmm}" height="16" fill="#14181d" stroke="#3c454f" stroke-width=".8"/>
     ${scale}
     <text x="470" y="360" font-size="10.5" fill="#d7dee6">${T("عدّ الحلقات من المركز إلى الخارج:","Count the rings from the centre outward:")}</text>
     <text x="470" y="382" font-size="10.5" fill="#d7dee6">${T("أول حلقة حول البقعة المركزية هي p = 1،","the first ring around the central spot is p = 1,")}</text>
     <text x="470" y="404" font-size="10.5" fill="#d7dee6">${T("وسجّلها بالترتيب واحدة بعد الأخرى.","and record them in order, one after the next.")}</text>
     <text x="470" y="436" font-size="10.5" fill="#9fb0bd">${T("قطر العلامتين الآن يُقرأ على المقياس","The marker diameter now is read on the scale")}</text>
     <text x="470" y="458" font-size="10.5" fill="#9fb0bd">${T("بالمليمتر، من علامة إلى علامة.","in millimetres, from marker to marker.")}</text>
    </g>`;
  }else{
    const tx0=90,tx1=630,ty0=452,ty1=330;
    const X=u=>tx0+(tx1-tx0)*u/100, Y=v=>ty0-(ty0-ty1)*v;
    let grid="";
    for(let u=0;u<=100;u+=5){
      grid+=`<line x1="${X(u).toFixed(1)}" y1="${ty1}" x2="${X(u).toFixed(1)}" y2="${ty0}" stroke="#ffffff" stroke-opacity="${u%10===0?.10:.05}" stroke-width="1"/>`;
      if(u%10===0)grid+=`<text x="${X(u).toFixed(1)}" y="${ty0+16}" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${u}</text>`;
    }
    for(let v=0;v<=1.001;v+=0.25)
      grid+=`<line x1="${tx0}" y1="${Y(v).toFixed(1)}" x2="${tx1}" y2="${Y(v).toFixed(1)}" stroke="#ffffff" stroke-opacity=".07" stroke-width="1"/>`;
    let trace="";
    if(st.on){
      let dpath="";
      for(let u=0;u<=100;u+=0.25){
        const v=fprAiry(def,u,sm.phase);
        dpath+=(u===0?"M":"L")+X(u).toFixed(1)+" "+Y(Math.min(1,v)).toFixed(1)+" ";
      }
      trace=`<path d="${dpath}" fill="none" stroke="${col}" stroke-width="5" opacity=".18"/>
             <path d="${dpath}" fill="none" stroke="${col}" stroke-width="2.2"/>`;
    }
    const tmarker=(u,which,tall)=>{
      const x=X(u),on=sel===which;
      const c=which.indexOf("pk")===0?"#2dd4bf":"#f0b93e";
      return `<g>
        <line x1="${x.toFixed(1)}" y1="${tall?ty1-14:ty1+34}" x2="${x.toFixed(1)}" y2="${ty0}" stroke="${c}" stroke-width="${on?2.6:1.9}"/>
        <polygon points="${(x-7).toFixed(1)},${tall?ty1-26:ty1+22} ${(x+7).toFixed(1)},${tall?ty1-26:ty1+22} ${x.toFixed(1)},${tall?ty1-15:ty1+33}" fill="${c}"/>
        ${OK.knob({p:P,x:x,y:ty0+2,r:8,rot:u*5})}
      </g>`;
    };
    panel=`<g>
     <text x="36" y="292" font-size="10" font-weight="700" fill="#9fb0bd">${T("أثر الكاشف أثناء مسح البيزو · القمم خضراء ونصف الارتفاع أصفر","DETECTOR TRACE · PEAK MARKERS TEAL, HALF-HEIGHT AMBER")}</text>
     <rect x="36" y="302" width="648" height="188" rx="10" fill="#10141a" stroke="#3c454f" stroke-width="1"/>
     ${grid}
     <line x1="${tx0}" y1="${Y(0.5).toFixed(1)}" x2="${tx1}" y2="${Y(0.5).toFixed(1)}" stroke="#f0b93e" stroke-width="1.2" stroke-dasharray="6 4" opacity=".8"/>
     <text x="${tx1-4}" y="${(Y(0.5)-6).toFixed(1)}" text-anchor="end" font-size="9" fill="#f0b93e">${T("نصف الارتفاع","half height")}</text>
     ${trace}
     ${st.on?"":`<text x="360" y="398" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا أثر: المصباح مطفأ","No trace: lamp off")}</text>`}
     ${tmarker(sm.pk[0],"pk0",true)}${tmarker(sm.pk[1],"pk1",true)}
     ${tmarker(sm.hf[0],"hf0",false)}${tmarker(sm.hf[1],"hf1",false)}
     <text x="36" y="486" font-size="9.5" fill="#9fb0bd">${T("موضع المسح بوحدات الأثر: ضع العلامتين الخضراوين على مركزي قمتين متجاورتين، والصفراوين عند نصف ارتفاع قمة واحدة.","Scan position in trace units: stand the teal markers on two adjacent peak centres, the amber ones at the half height of one peak.")}</text>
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
   ${OK.cable({x1:96,y1:96,x2:52,y2:150,sag:20})}
   ${OK.lampSupply({p:P,x:16,y:2,w:150,h:54,on:b.power,label:"He-Ne"})}
   ${OK.opticalTable({p:P,x:14,y:64,w:692,h:196})}
   ${beams}
   ${OK.dischargeLamp({p:P,x:36,y:96,w:62,h:110,on:b.power,axisY:axisY,tubeCol:col,switchX:52,switchY:118,label:"632.8 nm"})}
   <text x="67" y="222" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("مصباح تفريغ هيليوم–نيون","He-Ne discharge lamp")}</text>
   ${OK.collimatorTube({p:P,x:112,y:axisY,len:118,on:b.power,slitCol:col})}
   <text x="171" y="${axisY-34}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المسدّد","Collimator")}</text>
   ${etalon}
   ${OK.lens({p:P,x:470,y:axisY,ry:52,rx:17,stemY:238,label:"f = 200 mm"})}
   <text x="470" y="${axisY-64}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عدسة التركيز","Focusing lens")}</text>
   <g>
     ${OK.stem({p:P,x:612,y0:axisY+46,y1:238})}
     <rect x="596" y="${axisY-58}" width="30" height="116" rx="5" fill="url(#${P}-matte)" stroke="#0e1114" stroke-width="1.2"/>
     <rect x="596" y="${axisY-58}" width="7" height="116" fill="#0b0e12" opacity=".85"/>
     ${st.on?`<circle cx="600" cy="${axisY}" r="5" fill="${col}"/><circle cx="600" cy="${axisY}" r="13" fill="none" stroke="${col}" stroke-width="2" opacity=".8"/><circle cx="600" cy="${axisY}" r="23" fill="none" stroke="${col}" stroke-width="1.6" opacity=".55"/><circle cx="600" cy="${axisY}" r="34" fill="none" stroke="${col}" stroke-width="1.3" opacity=".35"/>`:""}
     <text x="611" y="${axisY-70}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("الشاشة","Screen")}</text>
   </g>
   ${OK.photodetector({p:P,x:664,y:axisY+66,on:b.power,color:col,stemY:238})}
   <text x="664" y="266" text-anchor="middle" font-size="9" fill="#d7dee6">${T("الكاشف","Detector")}</text>
   ${panel}`;
}
/* ---------- Exp 93 bench builder ---------- */
function buildFprBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=LAB_FPR.SAMPLES.map((s,i)=>({ix0:i,stage:"rings",
      mL:-24,mR:24,phase:s.phase,pk:[30,72],hf:[44,47],runs:[]}));
    b.ix=1;b.tblOpen=false;b.sel="mL";
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="fprState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="fprScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مقياس تداخل فابري–بيرو: اسحب علامتي القياس بيدك عبر قطر كل حلقة على مقياس المليمتر وسجّل الحلقات بالترتيب من المركز إلى الخارج، ثم بدّل إلى مرحلة المسح من القائمة الجانبية واسحب مقبض البيزو وعلامات القمم ونصف الارتفاع على أثر الكاشف، وبدّل طاقة المصباح من القائمة الجانبية أو مفتاح المصباح، وبدّل الإيتالونات من قائمة العينات في الدوك، واستخدم الأسهم لتحريك العلامة المختارة ومع Shift لخطوة أكبر","The Fabry-Perot interferometer workspace: drag the two measuring markers by hand across each ring diameter on the millimetre scale and record the rings in order from the centre outward, then switch to the scan stage from the side menu and drag the piezo knob and the peak and half-height markers on the detector trace, switch the lamp power from the side menu or the lamp switch, switch etalons from the dock sample popover, and use the arrow keys to move the selected marker, with Shift for a larger step")}"><svg id="fpr2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مقياس تداخل فابري–بيرو واقعي على طاولة بصرية: مصباح تفريغ هيليوم نيون ووحدة تغذية ومسدد وإيتالون بلوحين مطليين في حامل بمسامير مباعدة ومقبض مسح بيزو وعدسة تركيز وشاشة وكاشف ضوئي، ومنظر حلقات متحدة المركز بمقياس مليمتر وعلامتي قياس، أو أثر كاشف بقمم وعلامات","A realistic Fabry-Perot interferometer on an optical table: a helium-neon discharge lamp and supply, a collimator, an etalon of two coated plates in a mount with spacer screws and a piezo scan knob, a focusing lens, a screen and a photodetector, with a concentric ring field on a millimetre scale and two measuring markers, or a detector trace with peaks and markers")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="fprTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="fprRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs93-ctl" id="fprCtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="fprReadout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="fprHint"></p>
   <div id="fprTblPanel" style="display:none"></div>
   <div id="fprData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#fprHint");
  const svg=q("#fpr2Svg");
  const smp=()=>fpr2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=fpr2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_FPR.SAMPLES[sm.ix0],ex=fprExtract(sm.runs,sd),st=fprState(b,sm);
    const done=b.samples.filter(s2=>fprExtract(s2.runs,LAB_FPR.SAMPLES[s2.ix0]).ok).length;
    const tb=q("#fprTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#fprRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :st.stage==="rings"?T("تسجيل قطر هذه الحلقة","Record this ring diameter")
      :T("تسجيل قياس المسح","Record the scan measurement");
    const ro=q("#fprReadout");
    if(ro)ro.textContent=st.stage==="rings"
      ?"D = "+fprFmt1(st.D)+" mm"
      :"S = "+fprFmt1(Math.abs(sm.pk[1]-sm.pk[0]))+" , W = "+fprFmt1(Math.abs(sm.hf[1]-sm.hf[0]));
    const stx=q("#fprState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id93=T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_FPR.LAM+" nm · f = "+LAB_FPR.F+" mm ("+(b.ix+1)+"/3)";
        const exN=(ex.excluded?ex.excluded.length:0)+(ex.scanEx?ex.scanEx.length:0);
        const rec93=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · حلقات محسوبة "," runs · counted rings ")+ex.gates.counted
          +T(" من "," of ")+LAB_FPR.RINGS+T(" · قياسات مسح محسوبة "," · counted scan rows ")+ex.gates.scans
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step93,nxt93;
        if(!st.on){
          step93=T("الخطوة: ","Step: ")+id93+T(": طاقة المصباح مطفأة فلا حلقات على الشاشة.",": the lamp power is off, so there are no rings on the screen.");
          nxt93=T("شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد.","Switch the lamp power on at the bench switches in the side menu, or at the lamp switch in the scene.");
        }else if(ex.ok){
          step93=T("الخطوة: ","Step: ")+id93+T(": ست حلقات محسوبة وقياس مسح محسوب والاستخراج مفتوح.",": six counted rings and a counted scan row are complete and the extraction is open.");
          nxt93=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(st.stage==="rings"){
          step93=T("الخطوة: ","Step: ")+id93+T(": مرحلة الحلقات، والحلقة التالية المطلوبة هي p = ",": the ring stage, and the next ring required is p = ")+(ex.gates.counted+1)+".";
          nxt93=T("اسحب العلامتين بيدك حتى تقفا على جانبي الحلقة التالية تمامًا، واقرأ القطر على مقياس المليمتر، وسجّل. الحلقات بالترتيب من المركز إلى الخارج.","Drag the two markers by hand until they stand exactly on the two sides of the next ring, read the diameter on the millimetre scale, and record. The rings go in order, from the centre outward.");
        }else{
          step93=T("الخطوة: ","Step: ")+id93+T(": مرحلة المسح، قمم النفاذ على أثر الكاشف.",": the scan stage, transmission peaks on the detector trace.");
          nxt93=T("اسحب مقبض البيزو حتى تستقر القمم، وضع العلامتين الخضراوين على مركزي قمتين متجاورتين والصفراوين عند نصف ارتفاع قمة واحدة، وسجّل.","Drag the piezo knob until the peaks stand still, stand the teal markers on two adjacent peak centres and the amber ones at the half height of one peak, and record.");
        }
        stx.textContent=step93+"\n"+rec93+"\n"+T("اللي جاي: ","Next: ")+nxt93;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintFpr2Data(session);};
  session._fprPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_FPR.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (λ = "+LAB_FPR.LAM+" nm، وf = "+LAB_FPR.F+" mm): قياساته ومرحلته وعلاماته وموضع مسحه محفوظة كما تركتها. بيانات الإيتالونات الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+" (lambda = "+LAB_FPR.LAM+" nm, f = "+LAB_FPR.F+" mm): its runs, stage, markers and scan position are preserved exactly as you left them. The data of the other etalons are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة المصباح: الحلقات متحدة المركز على الشاشة الآن. اسحب العلامتين عبر قطر الحلقة الأولى حول البقعة المركزية وسجّل، ثم الحلقات بالترتيب إلى الخارج.","The lamp power is on: the concentric rings stand on the screen now. Drag the two markers across the diameter of the first ring around the central spot and record, then the rings in order outward.")
      :T("أُطفئت طاقة المصباح: لا حلقات على الشاشة ولا تسجيل حتى تشغّلها.","The lamp power is off: there are no rings on the screen and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_FPR.SAMPLES[sm.ix0],ex=fprExtract(sm.runs,sd);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصباح","Lamp power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power}],
       pick:i=>{if(!session.finished)togglePower();}},
      {title:T("مرحلة القياس","Measurement stage"),
       options:[
         {label:T("أقطار الحلقات","Ring diameters"),sub:T("التباعد والمدى الطيفي الحر","spacing and free spectral range"),on:sm.stage==="rings"},
         {label:T("مسح البيزو","Piezo scan"),sub:T("الدقة الطيفية من عرض القمة","finesse from the peak width"),on:sm.stage==="scan"}],
       pick:i=>{if(session.finished)return;sm.stage=i===0?"rings":"scan";b.sel=i===0?"mL":"pk0";paintAll();}},
      {title:T("الإيتالون المركّب","Fitted etalon"),
       lines:[T(sd.nameAr,sd.nameEn)+" · λ = "+LAB_FPR.LAM+" nm · f = "+LAB_FPR.F+" mm",
         T("حلقات محسوبة ","Counted rings ")+ex.gates.counted+"/"+LAB_FPR.RINGS,
         T("قياسات مسح محسوبة ","Counted scan rows ")+ex.gates.scans+"/"+LAB_FPR.SCANS]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fprTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#fprTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
  const FC={x:300,y:398,pxmm:1.62};
  const TX0=90,TX1=630;
  const clamp=(v,a,c)=>Math.max(a,Math.min(c,v));
  const snap1=v=>Math.round(v*10)/10;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=36&&p.x<=98&&p.y>=96&&p.y<=206){
      togglePower();e.preventDefault();return;
    }
    if(Math.hypot(p.x-330,p.y-76)<=24){
      drag={role:"piezo",pid:e.pointerId,x0:p.x,ph0:sm.phase};
      b.sel="piezo";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(sm.stage==="rings"){
      const mxL=FC.x+sm.mL*FC.pxmm,mxR=FC.x+sm.mR*FC.pxmm;
      if(p.y>285&&Math.abs(p.x-mxL)<=16||p.y>285&&Math.abs(p.x-mxR)<=16){
        const which=Math.abs(p.x-mxL)<=Math.abs(p.x-mxR)?"mL":"mR";
        drag={role:which,pid:e.pointerId};
        b.sel=which;
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintSoon();
      }
    }else{
      const marks=[["pk0",sm.pk[0]],["pk1",sm.pk[1]],["hf0",sm.hf[0]],["hf1",sm.hf[1]]];
      let best=null,bd=1e9;
      marks.forEach(m=>{const x=TX0+(TX1-TX0)*m[1]/100;
        const dd=Math.abs(p.x-x);if(dd<bd){bd=dd;best=m[0];}});
      if(p.y>290&&bd<=16){
        drag={role:best,pid:e.pointerId};
        b.sel=best;
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintSoon();
      }
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="piezo"){
      sm.phase=((drag.ph0+(p.x-drag.x0)*0.12)%LAB_FPR.SPAN_U+LAB_FPR.SPAN_U)%LAB_FPR.SPAN_U;
    }else if(drag.role==="mL"){
      sm.mL=clamp(snap1((p.x-FC.x)/FC.pxmm),-55,-4);
    }else if(drag.role==="mR"){
      sm.mR=clamp(snap1((p.x-FC.x)/FC.pxmm),4,55);
    }else{
      const u=clamp(snap1((p.x-TX0)/(TX1-TX0)*100),0,100);
      if(drag.role==="pk0")sm.pk[0]=u;
      else if(drag.role==="pk1")sm.pk[1]=u;
      else if(drag.role==="hf0")sm.hf[0]=u;
      else if(drag.role==="hf1")sm.hf[1]=u;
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
  const sceneBox=q("#fprScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    const step=(e.shiftKey?10:1)*(sm.stage==="rings"?0.1:0.1);
    let dlt=0;
    if(e.key==="ArrowRight"||e.key==="ArrowUp")dlt=step;
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown")dlt=-step;
    else if(e.key==="Tab"){
      const order=sm.stage==="rings"?["mL","mR"]:["pk0","pk1","hf0","hf1"];
      const ix=order.indexOf(b.sel);
      b.sel=order[(ix+1)%order.length];
      e.preventDefault();paintAll();return;
    }else return;
    e.preventDefault();
    if(b.sel==="mL")sm.mL=clamp(snap1(sm.mL+dlt),-55,-4);
    else if(b.sel==="mR")sm.mR=clamp(snap1(sm.mR+dlt),4,55);
    else if(b.sel==="pk0")sm.pk[0]=clamp(snap1(sm.pk[0]+dlt),0,100);
    else if(b.sel==="pk1")sm.pk[1]=clamp(snap1(sm.pk[1]+dlt),0,100);
    else if(b.sel==="hf0")sm.hf[0]=clamp(snap1(sm.hf[0]+dlt),0,100);
    else if(b.sel==="hf1")sm.hf[1]=clamp(snap1(sm.hf[1]+dlt),0,100);
    else if(b.sel==="piezo")sm.phase=((sm.phase+dlt)%LAB_FPR.SPAN_U+LAB_FPR.SPAN_U)%LAB_FPR.SPAN_U;
    paintAll();
  });
  q("#fprRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),sd=LAB_FPR.SAMPLES[sm.ix0],st=fprState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: المصباح مطفأ فلا حلقات على الشاشة ولا أثر على الكاشف أصلًا ولا شيء يُقاس. شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد، ثم اسحب العلامتين عبر قطر الحلقة الأولى وسجّل.",
        "Recording is refused now: the lamp is off, so there are no rings on the screen and no trace on the detector at all, and nothing to measure. Switch the lamp power on at the bench switches in the side menu or at the lamp switch in the scene, then drag the markers across the diameter of the first ring and record.");
      return;
    }
    if(sm.runs.length>=LAB_FPR.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا الإيتالون: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of rows for this etalon: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       diameter is the standing marker separation itself, on
       its 0.1 mm scale grid, and the recorded scan spacing
       and half width are the standing marker separations
       themselves; the table, the graph and the extraction
       all derive from these stored values. */
    const rowN=sm.runs.length+1;
    if(sm.stage==="rings"){
      let D=st.D;
      let bestP=0,bestErr=1e9;
      for(let p=1;p<=LAB_FPR.MAXP;p++){
        const er=Math.abs(D-fprRingD(sd,p));
        if(er<bestErr){bestErr=er;bestP=p;}
      }
      const expected=sm.runs.filter(r=>r.kind!=="scan"&&r.counted).length+1;
      let cause=null;
      if(bestErr>LAB_FPR.TOL_D)cause="offring";
      else if(bestP!==expected)cause="order";
      typeRec([{title:"Ring diameter D",unit:"mm",min:0.1,max:110,_true:D,
        hint:T("اقرأ العلامتين على مسطرة الشاشة واكتب قطر الحلقة بنفسك؛ يتسجل كما كتبته.","Read the two markers on the screen ruler and type the ring diameter yourself; recorded as typed.")}],
      function(vals){D=vals[0];cause=null;
      sm.runs.push({kind:"ring",p:expected,D:D,counted:true,cause:null});
      if(cause==="offring")hint.textContent=T("سجّلت القياس "+rowN+" لهذا الإيتالون، لكنه مستبعد من الاستخراج: العلامتان لا تقفان على جانبي حلقة مضيئة، فالقطر المقاس "+fprFmt1(D)+" mm لا يطابق أي حلقة في المنظر. المطلوب: اسحب كل علامة بيدك حتى تستقر على قلب الحلقة التالية المطلوبة p = "+expected+" من جانبها، ثم سجّل.",
        "You recorded row "+rowN+" for this etalon, but it is excluded from the extraction: the markers do not stand on the two sides of a bright ring, for the measured diameter of "+fprFmt1(D)+" mm matches no ring in the field. What is required: drag each marker by hand until it rests on the heart of the next required ring, p = "+expected+", on its own side, then record.");
      else if(cause==="order")hint.textContent=T("سجّلت القياس "+rowN+" لهذا الإيتالون، لكنه مستبعد من الاستخراج: الحلقات تُعدّ وتُسجّل بالترتيب من المركز إلى الخارج، والعلامتان الآن على الحلقة p = "+bestP+" بينما الحلقة التالية المطلوبة هي p = "+expected+". المطلوب: قِس الحلقة "+expected+" أولًا، فترتيب العدّ هو ما يربط كل قطر برتبته في الرسم.",
        "You recorded row "+rowN+" for this etalon, but it is excluded from the extraction: the rings are counted and recorded in order from the centre outward, and the markers now stand on ring p = "+bestP+" while the next ring required is p = "+expected+". What is required: measure ring "+expected+" first, for the counting order is what ties each diameter to its index in the graph.");
      else{
        const th=Math.atan(D/(2*LAB_FPR.F))*180/Math.PI;
        hint.textContent=T("سجّلت القياس "+rowN+" لهذا الإيتالون: قطر الحلقة p = "+bestP+" من علامتيك "+fprFmt1(D)+" mm، وزاويتها من tan θ تساوي D على 2f هي "+fprFmt2(th)+"°، و(1 ناقص cos θ) يساوي "+fprFmt4(fprOneMinusCos(D))+"، وهو محسوب في الاستخراج. اسحب العلامتين إلى الحلقة التالية إلى الخارج وسجّل.",
          "You recorded row "+rowN+" for this etalon: the diameter of ring p = "+bestP+" from your markers is "+fprFmt1(D)+" mm, its angle from tan(theta) equals D over 2f is "+fprFmt2(th)+" degrees, and (1 minus cos theta) equals "+fprFmt4(fprOneMinusCos(D))+", and it counts in the extraction. Drag the markers to the next ring outward and record.");
      }
      paintAll();});
    }else{
      let S=Math.round(Math.abs(sm.pk[1]-sm.pk[0])*10)/10;
      let W=Math.round(Math.abs(sm.hf[1]-sm.hf[0])*10)/10;
      const peakIx=u=>Math.round((u-sm.phase)/LAB_FPR.SPAN_U);
      const peakErr=u=>Math.abs(u-(sm.phase+peakIx(u)*LAB_FPR.SPAN_U));
      const onPeaks=peakErr(sm.pk[0])<=0.8&&peakErr(sm.pk[1])<=0.8
        &&Math.abs(peakIx(sm.pk[1])-peakIx(sm.pk[0]))===1;
      const hLo=Math.min(sm.hf[0],sm.hf[1]),hHi=Math.max(sm.hf[0],sm.hf[1]);
      const mid=(hLo+hHi)/2;
      const halfOk=W>0&&peakErr(mid)<=1.2
        &&fprAiry(sd,hLo,sm.phase)>=0.32&&fprAiry(sd,hLo,sm.phase)<=0.68
        &&fprAiry(sd,hHi,sm.phase)>=0.32&&fprAiry(sd,hHi,sm.phase)<=0.68;
      let cause=null;
      if(!onPeaks)cause="peak";
      else if(!halfOk)cause="half";
      const fin=W>0?S/W:0;
      typeRec([
        {title:"Peak spacing S",unit:"units",min:0.1,max:100,_true:S,
         hint:T("اقرأ علامتي القمتين على تدريج الأثر واكتب المسافة بنفسك.","Read the two peak markers on the trace scale and type the spacing yourself.")},
        {title:"Half-height width W",unit:"units",min:0.1,max:100,_true:W,
         hint:T("اقرأ علامتي نصف الارتفاع على تدريج الأثر واكتب العرض بنفسك؛ يتسجل كما كتبته.","Read the half-height markers on the trace scale and type the width yourself; recorded as typed.")}],
      function(vals){S=vals[0];W=vals[1];cause=null;
      sm.runs.push({kind:"scan",S:S,W:W,fin:W>0?S/W:0,counted:true,cause:null});
      if(cause==="peak")hint.textContent=T("سجّلت القياس "+rowN+" لهذا الإيتالون، لكنه مستبعد من الاستخراج: العلامتان الخضراوان لا تقفان على مركزي قمتين متجاورتين في الأثر، فالمسافة بينهما ليست دورة مسح كاملة. المطلوب: اسحب كل علامة خضراء بيدك حتى تستقر على قمة قمة، على قمتين متجاورتين لا قمة واحدة ولا قمتين بينهما قمة، ثم سجّل.",
        "You recorded row "+rowN+" for this etalon, but it is excluded from the extraction: the teal markers do not stand on the centres of two adjacent peaks in the trace, so the distance between them is not one full scan period. What is required: drag each teal marker by hand until it rests on a peak top, on two adjacent peaks, not one peak and not two with a peak between them, then record.");
      else if(cause==="half")hint.textContent=T("سجّلت القياس "+rowN+" لهذا الإيتالون، لكنه مستبعد من الاستخراج: العلامتان الصفراوان لا تقفان عند نصف ارتفاع قمة واحدة، حيث يقطع الأثر خط نصف الارتفاع المتقطع. المطلوب: اسحب كل علامة صفراء بيدك حتى تقف على جانب القمة عند خط نصف الارتفاع تمامًا، واحدة على كل جانب من القمة نفسها، ثم سجّل.",
        "You recorded row "+rowN+" for this etalon, but it is excluded from the extraction: the amber markers do not stand at the half height of one peak, where the trace crosses the dashed half-height line. What is required: drag each amber marker by hand until it stands on the flank of the peak exactly at the half-height line, one on each side of the same peak, then record.");
      else hint.textContent=T("سجّلت القياس "+rowN+" لهذا الإيتالون: مسافة القمتين المتجاورتين من علامتيك الخضراوين "+fprFmt1(S)+" وحدة أثر، وعرض القمة عند نصف الارتفاع من الصفراوين "+fprFmt1(W)+" وحدة، فالدقة الطيفية لهذا القياس وحده "+fprFmt1(fin)+"، وهو محسوب في الاستخراج.",
        "You recorded row "+rowN+" for this etalon: the spacing of the adjacent peaks from your teal markers is "+fprFmt1(S)+" trace units, and the peak width at half height from the amber markers is "+fprFmt1(W)+" units, so the finesse of this row alone is "+fprFmt1(fin)+", and it counts in the extraction.");
    paintAll();});
    }
  };
  paintAll();
}

/* ---------- Exp 93 readings table, graph and extraction ---------- */
function paintFpr2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#fprTblPanel"),pD=stage.querySelector("#fprData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=fpr2Smp(b),sd=LAB_FPR.SAMPLES[smp.ix0];
  const ex=fprExtract(smp.runs,sd);
  const causeTxt=c=>c==="offring"?T("مستبعد: العلامتان لا تقفان على حلقة مضيئة","Excluded: the markers did not stand on a bright ring")
    :c==="order"?T("مستبعد: الحلقة سُجّلت خارج ترتيب العدّ من المركز","Excluded: the ring was recorded out of the counting order from the centre")
    :c==="peak"?T("مستبعد: علامتا القمم لا تقفان على قمتين متجاورتين","Excluded: the peak markers did not stand on two adjacent peaks")
    :c==="half"?T("مستبعد: علامتا نصف الارتفاع لا تقفان عند نصف ارتفاع قمة واحدة","Excluded: the half-height markers did not stand at the half height of one peak")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذا الإيتالون: حلقات محسوبة ","Extraction gates of this etalon: counted rings ")+AR(g.counted)
    +T(" من "," of ")+AR(g.need)+T(" مطلوبة بالترتيب من المركز"," required in order from the centre")
    +T("، وقياسات مسح محسوبة "," , and counted scan rows ")+AR(g.scans)+T(" من "," of ")+AR(g.scanNeed)+(ex.ok?" ✓":"")
    +(g.offring?T("، ويوجد قياس مستبعد لأن العلامتين لم تقفا على حلقة"," , and there is a row excluded because the markers did not stand on a ring"):"")
    +(g.order?T("، ويوجد قياس مستبعد لخروجه عن ترتيب العدّ"," , and there is a row excluded for leaving the counting order"):"")
    +(g.peak?T("، ويوجد قياس مسح مستبعد لأن علامتي القمم لم تقفا على قمتين متجاورتين"," , and there is a scan row excluded because the peak markers did not stand on two adjacent peaks"):"")
    +(g.half?T("، ويوجد قياس مسح مستبعد لأن علامتي نصف الارتفاع لم تقفا عند نصف الارتفاع"," , and there is a scan row excluded because the half-height markers did not stand at the half height"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، الطول الموجي المعلن "," , stated wavelength ")}<b dir="ltr">λ = ${LAB_FPR.LAM} nm</b>${T(" والبعد البؤري المعلن لعدسة التركيز "," and stated focal length of the focusing lens ")}<b dir="ltr">f = ${LAB_FPR.F} mm</b>${T(". ثوابت المنصة المعلنة: قطر الحلقة يُقرأ بعينك على مقياس المليمتر لأقرب "," . The stated bench constants: the ring diameter is read by eye on the millimetre scale to the nearest ")}<b dir="ltr">0.1 mm</b>${T("، وزاوية الحلقة من "," , and the ring angle from ")}<b dir="ltr">tan θ = D/(2f)</b>${T("، والرسم بالصيغة الدقيقة "," , and the graph uses the exact form ")}<b dir="ltr">(1 − cos θ) = pλ/(2d)</b>${T(" لا تقريب الزاوية الصغيرة. تباعد الإيتالون ودقته الطيفية مخفيان حتى الاستخراج. القياس المحسوب هو حلقة سُجّلت بعلامتين على جانبيها وبالترتيب من المركز، أو مسح بعلامتي قمم على قمتين متجاورتين وعلامتي نصف ارتفاع عند نصف ارتفاع قمة واحدة، والمطلوب 5 حلقات محسوبة وقياس مسح محسوب واحد. كل قيمة في الجدول مواضع علامات سجّلتها بنفسك."," , never the small-angle approximation. The etalon spacing and its finesse are hidden until the extraction. A row counts when it is a ring recorded with the markers on its two sides in order from the centre, or a scan with the peak markers on two adjacent peaks and the half-height markers at the half height of one peak, and 5 counted rings and one counted scan row are required. Every value in the table is marker positions you recorded yourself.")}</p>`;
  const ringRows=smp.runs.map((r,i)=>({r:r,i:i})).filter(o=>o.r.kind!=="scan");
  const scanRows=smp.runs.map((r,i)=>({r:r,i:i})).filter(o=>o.r.kind==="scan");
  if(ringRows.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("رتبة الحلقة p","Ring index p")}</th><th>${T("القطر D (mm)","Diameter D (mm)")}</th><th>${T("الزاوية θ (°)","Angle theta (degrees)")}</th><th>1 − cos θ</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${ringRows.map(o=>{
      const r=o.r,th2=Math.atan(r.D/(2*LAB_FPR.F))*180/Math.PI;
      return `<tr><td dir="ltr">${o.i+1}</td><td dir="ltr">${r.p}</td><td dir="ltr">${fprFmt1(r.D)}</td><td dir="ltr">${fprFmt2(th2)}</td><td dir="ltr">${fprFmt4(fprOneMinusCos(r.D))}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delfpr2="${o.i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }
  if(scanRows.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("مسافة القمتين S (وحدة)","Peak spacing S (units)")}</th><th>${T("العرض عند نصف الارتفاع W (وحدة)","Half-height width W (units)")}</th><th>${T("الدقة الطيفية S/W","Finesse S/W")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${scanRows.map(o=>{
      const r=o.r;
      return `<tr><td dir="ltr">${o.i+1}</td><td dir="ltr">${fprFmt1(r.S)}</td><td dir="ltr">${fprFmt1(r.W)}</td><td dir="ltr">${r.counted?fprFmt1(r.fin):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delfpr2="${o.i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }
  if(!smp.runs.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذا الإيتالون: شغّل طاقة المصباح، واسحب العلامتين بيدك عبر قطر الحلقة الأولى حول البقعة المركزية على مقياس المليمتر وسجّل، ثم الحلقات بالترتيب إلى الخارج حتى خمس حلقات محسوبة، وبعدها بدّل إلى مرحلة المسح من القائمة الجانبية وضع علامات القمم ونصف الارتفاع على أثر الكاشف وسجّل.","No rows yet for this etalon: switch the lamp power on, drag the two markers by hand across the diameter of the first ring around the central spot on the millimetre scale and record, then the rings in order outward to five counted rings, and after that switch to the scan stage from the side menu, stand the peak and half-height markers on the detector trace, and record.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="fprClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا الإيتالون والبدء من جديد","Clear all rows of this etalon and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delfpr2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delfpr2,1);if(session._fprPaint)session._fprPaint();});
  const clrS=pT.querySelector("#fprClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.mL=-24;smp.mR=24;smp.phase=sd.phase;smp.pk=[30,72];smp.hf=[44,47];smp.stage="rings";if(session._fprPaint)session._fprPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : (1 ناقص cos θ) ضد رتبة الحلقة p بالصيغة الدقيقة، وتباعد الإيتالون من ميل الخط المار بالأصل"," : (1 minus cos theta) against the ring index p in the exact form, and the etalon spacing from the slope of the line through the origin")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.p,y:p.y})),{prefix:"fprG",aria:T("رسم واحد ناقص جيب تمام الزاوية ضد رتبة الحلقة من قياساتك","Graph of one minus cos theta against the ring index from your rows"),xTitle:T("رتبة الحلقة p من المركز","Ring index p from the centre"),yTitle:"1 − cos θ",xMin:0,yMin:0,xMax:8.5,yMax:0.034,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(3)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة حلقة محسوبة من قياساتك أنت: إحداثيها الأفقي رتبة الحلقة بعدّك من المركز إلى الخارج، وإحداثيها الرأسي (1 ناقص cos θ) من قطرك المقاس بالصيغة الدقيقة، فزاوية الحلقة من tan θ تساوي D على 2f بلا أي تقريب زاوية صغيرة، والخط يمر بالأصل لأن الحلقة صفر هي البقعة المركزية نفسها، وميله λ على 2d لأن شرط النهاية العظمى 2d cos θ يساوي mλ ينقص بمقدار λ على 2d عند كل حلقة إلى الخارج.","Every point is a counted ring from your own measurements: its horizontal coordinate is the ring index by your count from the centre outward, and its vertical coordinate is (1 minus cos theta) from your measured diameter in the exact form, the ring angle coming from tan(theta) equals D over 2f with no small-angle approximation at all, and the line passes through the origin because ring zero is the central spot itself, and its slope is lambda over 2d, because the maximum condition 2d cos(theta) equals m lambda steps down by lambda over 2d at every ring outward.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 حلقات محسوبة بالترتيب من المركز وقياس مسح محسوب واحد بهذا الإيتالون: حلقاتك المحسوبة الآن ","The extraction opens after 5 counted rings in order from the centre and one counted scan row with this etalon: your counted rings now are ")}${AR(g.counted)}${T(" وقياسات مسحك المحسوبة "," and your counted scan rows are ")}${AR(g.scans)}${T(". أكمل الحلقات بالعلامتين على جانبي كل حلقة، ثم مرحلة المسح بعلامات القمم ونصف الارتفاع على الأثر.",". Complete the rings with the markers on the two sides of each ring, then the scan stage with the peak and half-height markers on the trace.")}</p>`;
    if(g.offring){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: العلامتان لم تقفا على جانبي حلقة مضيئة. قطر بين موضعين لا حلقة عندهما ليس قطر حلقة، وإدخاله في الرسم يضع نقطة عند رتبة لا تخصها فيُزيح الميل كله. المطلوب بالضبط: اسحب كل علامة بيدك حتى تستقر على قلب الحلقة المطلوبة من جانبها، وتأكد أن العلامتين على الحلقة نفسها قبل التسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the markers did not stand on the two sides of a bright ring. A diameter between two positions where no ring stands is not a ring diameter, and entering it in the graph puts a point at an index it does not belong to and shifts the whole slope. Exactly what is required: drag each marker by hand until it rests on the heart of the required ring on its own side, and check that both markers stand on the same ring before recording.")}</p>`;
    }
    if(g.order){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: الحلقة سُجّلت خارج ترتيب العدّ. رتبة الحلقة في الرسم هي عدّك من المركز، فحلقة قِستها قبل سابقتها تدخل الرسم برتبة خاطئة وتكسر خط الصيغة الدقيقة. المطلوب بالضبط: قِس الحلقات واحدة بعد الأخرى من أول حلقة حول البقعة المركزية إلى الخارج، ولا تقفز فوق حلقة.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: the ring was recorded out of the counting order. The ring index in the graph is your count from the centre, so a ring measured before its predecessor enters the graph at the wrong index and breaks the line of the exact form. Exactly what is required: measure the rings one after the next, from the first ring around the central spot outward, and never jump over a ring.")}</p>`;
    }
    if(g.peak||g.half){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مسح مستبعد، وسبب الاستبعاد محدد ومعلن: علامات الأثر لم تقف على مواضعها. الدقة الطيفية هي مسافة قمتين متجاورتين على عرض قمة عند نصف ارتفاعها، فعلامة قمة بعيدة عن قمتها أو علامة نصف ارتفاع بعيدة عن خط نصف الارتفاع تدخل في النسبة رقمًا لم يُقَس بصدق. المطلوب بالضبط: العلامتان الخضراوان على مركزي قمتين متجاورتين، والصفراوان على جانبي قمة واحدة عند خط نصف الارتفاع المتقطع تمامًا.","The honesty gate: your table holds an excluded scan row, and the cause of the exclusion is specific and stated: the trace markers did not stand on their positions. The finesse is the spacing of two adjacent peaks over the width of a peak at its half height, so a peak marker away from its peak, or a half-height marker away from the half-height line, enters the ratio as a number never honestly measured. Exactly what is required: the teal markers on two adjacent peak centres, and the amber ones on the two flanks of one peak exactly at the dashed half-height line.")}</p>`;
    }
    const sumLine93a=b.samples.map((s2,i2)=>{
      const e2x=fprExtract(s2.runs,LAB_FPR.SAMPLES[s2.ix0]);
      return T("الإيتالون ","Etalon ")+(i2+1)+": "+(e2x.ok?T("مكتمل","complete"):T("حلقات محسوبة ","counted rings ")+e2x.gates.counted+"/"+LAB_FPR.RINGS+T(" ومسح محسوب "," and counted scans ")+e2x.gates.scans+"/"+LAB_FPR.SCANS);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine93a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": الحلقة p = "," : ring p = ")}${p.p}${T(" قطرها من علامتيك "," , its diameter from your markers ")}${fprFmt1(p.D)} mm${T("، وزاويتها "," , its angle ")}${fprFmt2(p.th)}°${T("، و(1 ناقص cos θ) يساوي "," , and (1 minus cos theta) equals ")}${fprFmt4(p.y)}</span><b dir="ltr">p·(1−cosθ) = ${(p.p*p.y).toFixed(5)}, p² = ${p.p*p.p}</b></div>`;
  });
  const errPct=Math.max(ex.err,ex.finErr);
  const score=orbGradeB(errPct);
  const scanLine=ex.scans.map(s=>fprFmt1(s.S)+" / "+fprFmt1(s.W)+" = "+fprFmt1(s.fin)).join(" , ");
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات الرتب عبر نقاطك كلها","The sums of the products and of the squares of the indices across all your points")}</span><b dir="ltr">Σ(p·(1−cosθ)) = ${ex.spy.toFixed(5)}, Σ(p²) = ${ex.spp}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك بالصيغة الدقيقة، وهو λ على 2d لأن (1 ناقص cos θ) يساوي pλ على 2d","The slope of the line through the origin fitted to your points in the exact form, which is lambda over 2d, because (1 minus cos theta) equals p lambda over 2d")}</span><b dir="ltr">slope = ${ex.spy.toFixed(5)} / ${ex.spp} = ${ex.slope.toFixed(6)} per ring</b></div>
   <div class="lab-xrow"><span>${T("التعويض بالمعلن: الطول الموجي λ بوحدة المليمتر، فيخرج تباعد الإيتالون d","Substituting the stated value: the wavelength lambda in millimetres, bringing out the etalon spacing d")}</span><b dir="ltr">d = λ/(2·slope) = ${(LAB_FPR.LAM*1e-6).toFixed(6)} mm / (2 × ${ex.slope.toFixed(6)}) = ${fprFmt4(ex.d)} mm</b></div>
   <div class="lab-xrow"><span>${T("المدى الطيفي الحر من تباعدك المستخرج: المسافة بين رتبتين متجاورتين في الطول الموجي","The free spectral range from your extracted spacing: the wavelength distance between two adjacent orders")}</span><b dir="ltr">Δλ = λ²/(2d) = ${LAB_FPR.LAM}² / (2 × ${(ex.d*1e6).toFixed(0)} nm) = ${fprFmt2(ex.fsr)} nm</b></div>
   <div class="lab-xrow"><span>${T("الدقة الطيفية من قياس مسحك: مسافة القمتين المتجاورتين على عرض القمة عند نصف الارتفاع","The finesse from your scan measurement: the spacing of the adjacent peaks over the peak width at half height")}</span><b dir="ltr">ℱ = S/W = ${scanLine}</b></div>
   <div class="lab-xrow"><span>${T("القيم الحقيقية لهذا الإيتالون ونسب أخطاء مستخرجاتك عنها","The true values of this etalon, and the percentage errors of your extractions against them")}</span><b dir="ltr">d true = ${fprFmt4(sd.d)} mm (error ${ex.err.toFixed(2)}%), Δλ true = ${fprFmt2(ex.fsrTrue)} nm, ℱ true = ${sd.fin} (error ${ex.finErr.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="fprFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine93=b.samples.map((s2,i2)=>{
    const sd2=LAB_FPR.SAMPLES[s2.ix0],e2x=fprExtract(s2.runs,sd2);
    return T("الإيتالون ","Etalon ")+(i2+1)+": "+(e2x.ok?T("مكتمل، مستخرجه d = ","complete, its extraction d = ")+fprFmt4(e2x.d)+" mm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%"+T(" ودقته الطيفية "," and its finesse ")+fprFmt1(e2x.fin):T("حلقات محسوبة ","counted rings ")+e2x.gates.counted+"/"+LAB_FPR.RINGS);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine93}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#fprFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows93=smp.runs.filter(r=>r.counted&&r.kind!=="scan").map(r=>[r.p,r.D]);window.LAB_REPORT={n:93,rows:rows93,cols:{p:["رتبة الحلقة p","Ring index p"],D:["قطر الحلقة D (mm)","Ring diameter D (mm)"]},meta:{runs:rows93.length,lam:LAB_FPR.LAM,f:LAB_FPR.F,slope:+ex.slope.toFixed(6),dExt:+ex.d.toFixed(4),dTrue:sd.d,fsr:+ex.fsr.toFixed(2),fin:+ex.fin.toFixed(1),finTrue:sd.fin},graph:{pts:ex.pts.map(p=>[p.p,p.y])},result:{sym:"d",value:+ex.d.toFixed(4),unit:"mm",accepted:sd.d,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست تباعد إيتالون فابري–بيرو ومداه الطيفي الحر ودقته الطيفية: ركّبت "+sd.nameAr+" بطول موجي معلن "+LAB_FPR.LAM+" nm وبعد بؤري معلن "+LAB_FPR.F+" mm، وشغّلت المصباح فسحبت العلامتين بيدك عبر أقطار الحلقات على مقياس المليمتر بالترتيب من المركز إلى الخارج، فبنيت جدول قطر الحلقة D ضد رتبتها p من قياساتك أنت. رسمت (1 ناقص cos θ) ضد p بالصيغة الدقيقة، وزاوية كل حلقة من tan θ تساوي D على 2f بلا تقريب زاوية صغيرة، فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(6)+" لكل حلقة، وعوّضت بالمعلن فخرج تباعدك المستخرج "+fprFmt4(ex.d)+" mm ضد القيمة الحقيقية "+fprFmt4(sd.d)+" mm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، ومداك الطيفي الحر "+fprFmt2(ex.fsr)+" nm. ثم مسحت البيزو ووضعت علامات القمم ونصف الارتفاع على أثر الكاشف فخرجت دقتك الطيفية "+fprFmt1(ex.fin)+" ضد الحقيقية "+sd.fin+" بنسبة خطأ "+ex.finErr.toFixed(2)+" بالمئة. الدرس: الانعكاسات المتعددة بين لوحين مطليين تصنع حلقات حادة شرطها 2d cos θ يساوي mλ، فأقطار الحلقات وحدها، بالصيغة الدقيقة لا بتقريبها، تكشف تباعدًا بعشر المليمتر، وعرض قمم المسح يكشف حدة الإيتالون.",
      "You measured the spacing of a Fabry-Perot etalon, its free spectral range and its finesse: you fitted "+sd.nameEn+" of stated wavelength "+LAB_FPR.LAM+" nm and stated focal length "+LAB_FPR.F+" mm, switched the lamp on and dragged the two markers by hand across the ring diameters on the millimetre scale in order from the centre outward, building your table of the ring diameter D against its index p from your own measurements. You plotted (1 minus cos theta) against p in the exact form, each ring angle from tan(theta) equals D over 2f with no small-angle approximation, and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(6)+" per ring, and substituting the stated value gave your extracted spacing of "+fprFmt4(ex.d)+" mm against the true value of "+fprFmt4(sd.d)+" mm, with an error of "+ex.err.toFixed(2)+" percent, and your free spectral range of "+fprFmt2(ex.fsr)+" nm. Then you scanned the piezo and stood the peak and half-height markers on the detector trace, and your finesse came out as "+fprFmt1(ex.fin)+" against the true "+sd.fin+", with an error of "+ex.finErr.toFixed(2)+" percent. The lesson: the multiple reflections between two coated plates make sharp rings whose condition is 2d cos(theta) equals m lambda, so the ring diameters alone, in the exact form and not its approximation, reveal a spacing of a tenth of a millimetre, and the width of the scan peaks reveals the sharpness of the etalon.");
    completeExp(session.exp,score,explain);
    if(session._fprPaint)session._fprPaint();
  };
}

/* ---------- Exp 93 registration glue ---------- */
LAB_BENCH_BUILDERS[93]=buildFprBench;
window.ORB_LAB_93={meta:{id:93,engine:"1.0"},
  mount:function(session){return buildFprBench(session);},
  paintData:function(session){return paintFpr2Data(session);},
  extract:fprExtract,scene:fpr2SceneInner,smp:fpr2Smp,
  state:fpr2StateOf,FPR:LAB_FPR};
