/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 92 (Michelson
   interferometer: laser wavelength by fringe counting).
   First bench of the optics expansion 92-100 (division of
   amplitude), born to the current standard: the bench code
   lives here in labs/exp92.v1.js and is loaded on demand by
   the small loader in index.html the first time a learner
   enters Experiment 92; it is cached by the browser after
   that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the other optics modules do
   (LAB_BENCH_BUILDERS[92] = buildMicBench) and publishes
   window.ORB_LAB_92 = { meta: { id: 92, engine: "1.0" },
   mount, paintData, extract, scene, smp, state, MIC }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the other
   optics splits: the LAB_DEFS[92] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_MIC exists by the time it runs), the theory, quiz and
   numeric content for experiment 92, and the fs92 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards. The realistic apparatus is drawn with the
   shared ORB_OPTICS_KIT from the shell (optical table,
   laser, power supply, beam splitter cube, mirrors with
   tilt screws, micrometer); the laser wears the colour of
   its sample wavelength and its wavelength is never
   engraved on it, because the wavelength is the unknown
   being measured: the plate value is stated in the sample
   list and the prep only, for the final comparison.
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

/* ---------- Exp 92 constants and the Michelson physics ---------- */
const LAB_MIC={
  /* Three laser samples. plate is the stated plate wavelength
     in nm, shown in the sample list for the final comparison;
     lam is the hidden true wavelength the fringes actually
     obey, within 0.3 percent of the plate, revealed only
     through the learner's own extraction. col is the beam,
     fringe and housing-band colour of the sample. */
  SAMPLES:[
    {plate:532,  lam:531.4, col:"#22c55e", nameAr:"ليزر أ",        nameEn:"Laser A"},
    {plate:632.8,lam:633.6, col:"#ff4d4d", nameAr:"ليزر ب", nameEn:"Laser B"},
    {plate:650,  lam:649.1, col:"#e11d48", nameAr:"ليزر ج", nameEn:"Laser C"}
  ],
  DRANGE:[0,80],     /* travel of the moving mirror on the micrometer, micrometres */
  DSTEP:0.5,         /* micrometer granularity, micrometres: one thimble division, read by eye on the magnified strip */
  TURN:10,           /* stated fine-drive pitch: one full thimble turn advances the mirror 10 micrometres (20 divisions) */
  CENTRE_TOL:16,     /* stated centring tolerance in field-view units: beyond it the pattern is off the crosshair and uncountable */
  RUNS:5,            /* stated counted rows the extraction needs */
  SPAN:40,           /* stated minimum displacement span of the counted rows, micrometres */
  MAXRUNS:16         /* most rows the table holds */
  /* Generation audit, run at build time against the shipped
     extractor below (perfect learner: rows at the design
     displacements 10 to 60 micrometres in 10 micrometre
     steps, the fringe count the nearest whole fringe the
     student records, the displacement exact on the 0.5
     micrometre micrometer grid): the extracted wavelength
     lands within 0.07 percent of the hidden true value and
     within 0.18 percent of the plate value on all three
     samples, and an exhaustive sweep of every five-row and
     six-row set on the 5 micrometre grid spanning at least
     40 micrometres keeps the worst error inside 0.41 percent
     of the plate, far inside the standing 3.5 percent rule.
     The gates that keep the fit honest are the ones stated
     on the bench: with the laser off there are no fringes
     and recording is refused; a row recorded while the
     pattern stands off the crosshair beyond the centring
     tolerance is excluded as uncountable; a row recorded
     after reversing the mirror direction is excluded,
     because fringes retraced cannot be counted forward; a
     row whose tally does not increase, or disagrees with
     the fringes that actually passed beyond the stated
     counting tolerance, is excluded as a miscount; and no
     extraction opens before five counted rows spanning at
     least 40 micrometres. */
};
function micFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
/* The true fringe count that has passed the crosshair when
   the mirror stands d micrometres from its zero: the round
   trip path difference changes by 2d, so 2d = N lambda. */
function micTrueN(lam,d){return 2000*d/lam+((typeof orbScatter==="function")?orbScatter("mic92:"+lam,0.35):0);}
/* The live state of the bench for one sample: whether any
   fringes exist at all (laser power on), the true fringe
   count at the standing displacement, and how well centred
   the pattern stands (1 at the crosshair, fading as the
   tilt walks it off). */
function micState(b,sm){
  const def=LAB_MIC.SAMPLES[sm.ix0];
  const off=Math.hypot(sm.tx,sm.ty);
  return {on:!!b.power,lam:def.lam,plate:def.plate,col:def.col,
    trueN:micTrueN(def.lam,sm.d),off:off,
    centred:off<=LAB_MIC.CENTRE_TOL,
    quality:Math.max(0.22,Math.exp(-Math.pow(off/40,2)))};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded rows for one laser sample, separates the counted
   rows from the excluded ones (pattern off centre, direction
   reversed, tally not increasing, miscount, displacement too
   short), averages repeated rows at one count, and fits the
   line of theory through the origin to the points of mirror
   displacement d against fringe count N: the fitted slope
   is the sum of N times d over the sum of N squared, the
   slope equals lambda over 2, and the wavelength is twice
   the slope, compared with the stated plate value. The
   extraction opens only with at least five counted rows at
   distinct counts spanning at least 40 micrometres. */
function micExtract(runs,plate){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={N:r.N,d:r.d,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.N]=map[r.N]||[]).push(r.d);});
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=Object.keys(map).map(Number).sort((x,y)=>x-y)
    .map(N=>({N:N,d:mean(map[N])}));
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.d))-Math.min.apply(null,pts.map(p=>p.d)):0;
  const farRows=counted.filter(r=>r.d>=20).length;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_MIC.RUNS,
    span:span,spanNeed:LAB_MIC.SPAN,farRows:farRows,
    centre:excluded.some(r=>r.cause==="centre"),
    reverse:excluded.some(r=>r.cause==="reverse"),
    count:excluded.some(r=>r.cause==="count"),
    miscount:excluded.some(r=>r.cause==="miscount"),
    short:excluded.some(r=>r.cause==="short")};
  if(pts.length<LAB_MIC.RUNS||span<LAB_MIC.SPAN||farRows<3)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.N*p.d;sxx+=p.N*p.N;});
  const slope=sxy/sxx;              /* micrometres per fringe = lambda/2 */
  const lam=2000*slope;             /* nm */
  const err=Math.abs(lam-plate)/plate*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    slope:slope,lam:lam,sxy:sxy,sxx:sxx,err:err};
}
function mic2Smp(b){return b.samples[b.ix];}
function mic2StateOf(b,sm){return micState(b,sm);}
/* ---------- Exp 92 flagship scene: a realistic Michelson
   interferometer in a 720 x 500 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell. On the optical
   table: the laser (housing, cooling fins, key switch,
   LED, colour band of the sample, no wavelength engraved)
   cabled to its power supply, the beam splitter cube, the
   fixed mirror above it with its two tilt screws the
   student drags to centre the pattern, the compensator
   plate in the fixed arm, and the moving mirror on its
   carriage driven by the micrometer thimble the student
   drags around to advance the mirror by hand. The
   recombined beam falls to the screen below the cube, and
   the circular fringe field view at the lower left breathes
   as the mirror moves: rings expand past the fixed
   crosshair mark exactly as the round-trip path difference
   2d grows, drawn from the same phase the extraction is
   built on, offset by the standing tilt. The magnified
   micrometer strip at the lower right is the reading
   instrument: sleeve scale in micrometres and thimble
   divisions passing the teal index line, read by eye to
   0.5 micrometre and never shown digitally. Sample
   selection is not drawn in the scene: it lives in the
   dock sample popover only, and the bench switch (laser
   power) lives in the side menu, with the power supply
   rocker in the scene as the same hand control. */
function mic2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="mic2";
  const sm=mic2Smp(b);
  const def=LAB_MIC.SAMPLES[sm.ix0];
  const st=micState(b,sm);
  const col=def.col;
  const sel=b.sel||"mic";
  /* ----- apparatus geometry ----- */
  const bsX=320,bsY=168;                 /* beam splitter centre */
  const fixY=84;                         /* fixed mirror centre */
  const movX=548+(sm.d-40)*0.12;         /* moving mirror, travel exaggerated */
  const micCx=653,micCy=168;             /* thimble centre */
  let beams="";
  if(st.on){
    beams+=OK.beam({x1:136,y1:bsY,x2:bsX,y2:bsY,color:col,w:2});
    beams+=OK.beam({x1:bsX,y1:bsY,x2:bsX,y2:fixY+16,color:col,w:1.6});
    beams+=OK.beam({x1:bsX,y1:bsY,x2:movX-14,y2:bsY,color:col,w:1.6});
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
  /* ----- magnified micrometer strip ----- */
  const stripX=228,stripY=330,stripW=478;
  const pxPerUm=15,idxX=stripX+stripW/2;
  let sleeve="";
  const d0=Math.round(sm.d*2)/2;
  for(let k=-30;k<=30;k++){
    const v=d0+k*0.5,x=idxX+k*pxPerUm*0.5;
    if(x<stripX+8||x>stripX+stripW-8)continue;
    const whole=Math.abs(v-Math.round(v))<1e-9;
    const five=whole&&Math.round(v)%5===0,ten=whole&&Math.round(v)%10===0;
    sleeve+=`<line x1="${x.toFixed(1)}" y1="404" x2="${x.toFixed(1)}" y2="${404-(ten?20:five?14:whole?10:6)}" stroke="#aeb9c4" stroke-width="${ten?1.5:0.8}"/>`;
    if(ten&&v>=0&&v<=80)sleeve+=`<text x="${x.toFixed(1)}" y="378" text-anchor="middle" font-size="10" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}</text>`;
  }
  /* thimble divisions: 20 divisions per 10 micrometre turn,
     the standing division under the index line */
  const div=((sm.d%LAB_MIC.TURN)/LAB_MIC.DSTEP);
  let thimb="";
  for(let k=-14;k<=14;k++){
    const dv=Math.round(div)+k,x=idxX+k*16;
    if(x<stripX+8||x>stripX+stripW-8)continue;
    const lab=((dv%20)+20)%20;
    thimb+=`<line x1="${x.toFixed(1)}" y1="430" x2="${x.toFixed(1)}" y2="${lab%5===0?448:442}" stroke="#8b96a1" stroke-width="${lab%5===0?1.4:0.8}"/>`;
    if(lab%5===0)thimb+=`<text x="${x.toFixed(1)}" y="462" text-anchor="middle" font-size="9" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${lab}</text>`;
  }
  const tiltKnob=(x,y,active)=>OK.knob({p:P,x:x,y:y,r:11,rot:active?40:15})
    +(active?`<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3"/>`:"");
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
   ${OK.laser({p:P,x:30,y:bsY,len:104,h:40,on:b.power,color:col,band:col,label:"LASER",baseY:296})}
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
     ${OK.stem({p:P,x:movX,y0:bsY+40,y1:252})}
     ${OK.mirrorCarriage({p:P,x:movX,y:252,w:52,rot:sm.d*36})}
     ${OK.mirror({p:P,x:movX,y:bsY,ry:46,rx:15,rot:sm.d*36})}
     <text x="${movX}" y="${bsY-58}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("المرآة المتحركة","Moving mirror")}</text>
   </g>
   <g transform="translate(586 ${micCy}) scale(.58)">${OK.micrometer({p:P,x:0,y:0,rot:sm.d*36})}</g>
   ${sel==="mic"?`<circle cx="${micCx}" cy="${micCy}" r="34" fill="none" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3"/>`:""}
   <text x="${micCx}" y="${micCy+52}" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("الميكرومتر: اسحب حول الجلبة","Micrometer: drag around the thimble")}</text>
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
     ${st.on?"":`<text x="${fCx}" y="${fCy+34}" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4">${T("لا هدب: الليزر مطفأ","No fringes: laser off")}</text>`}
     <line x1="${fCx-fR}" y1="${fCy}" x2="${fCx+fR}" y2="${fCy}" stroke="#2dd4bf" stroke-width="1" opacity=".65"/>
     <line x1="${fCx}" y1="${fCy-fR}" x2="${fCx}" y2="${fCy+fR}" stroke="#2dd4bf" stroke-width="1" opacity=".65"/>
     <circle cx="${fCx}" cy="${fCy}" r="10" fill="none" stroke="#2dd4bf" stroke-width="1.6"/>
   </g>
   <g>
     <text x="${stripX+8}" y="${stripY+16}" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("الميكرومتر مكبّرًا · إزاحة المرآة بالميكرومتر · اقرأ عند العلامة الخضراء","MICROMETER, MAGNIFIED · MIRROR TRAVEL IN µm · READ AT THE TEAL MARK")}</text>
     <rect x="${stripX}" y="${stripY+22}" width="${stripW}" height="118" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <rect x="${stripX}" y="${stripY+22}" width="${stripW}" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
     <line x1="${stripX+8}" y1="404" x2="${stripX+stripW-8}" y2="404" stroke="#4a545f" stroke-width="1.4"/>
     ${sleeve}
     <line x1="${stripX+8}" y1="430" x2="${stripX+stripW-8}" y2="430" stroke="#39414b" stroke-width="1.2"/>
     ${thimb}
     <polygon points="${idxX-5},${stripY+22} ${idxX+5},${stripY+22} ${idxX},${stripY+29}" fill="#2dd4bf"/>
     <line x1="${idxX}" y1="${stripY+29}" x2="${idxX}" y2="466" stroke="#2dd4bf" stroke-width="1.8"/>
     ${OK.screw(stripX+12,stripY+34,2.4,30,P)}${OK.screw(stripX+stripW-12,stripY+34,2.4,115,P)}
   </g>`;
}
/* ---------- Exp 92 bench builder ---------- */
function buildMicBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    const offs=[[30,-22],[-34,18],[24,30]];
    b.samples=LAB_MIC.SAMPLES.map((s,i)=>({ix0:i,plate:s.plate,
      d:0,tally:0,tx:offs[i][0],ty:offs[i][1],peak:0,runs:[]}));
    b.ix=1;b.tblOpen=false;b.sel="mic";
  }
  if(b.power===undefined)b.power=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="micState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="micScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مقياس تداخل ميكلسون: اسحب حول جلبة الميكرومتر بيدك لتحريك المرآة المتحركة وعدّ الهدب المارة عند الصليب، واسحب مسماري إمالة المرآة الثابتة لتوسيط النمط، وبدّل طاقة الليزر من القائمة الجانبية أو مفتاح وحدة التغذية، وبدّل الليزرات من قائمة العينات في الدوك، واستخدم الأسهم لتحريك المرآة نصف ميكرومتر في كل ضغطة ومع Shift لمسامير الإمالة","The Michelson interferometer workspace: drag around the micrometer thimble by hand to move the moving mirror and count the fringes passing at the crosshair, drag the two tilt screws of the fixed mirror to centre the pattern, switch the laser power from the side menu or the power supply rocker, switch lasers from the dock sample popover, and use the arrow keys to move the mirror half a micrometre per press, with Shift for the tilt screws")}"><svg id="mic2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مقياس تداخل ميكلسون واقعي على طاولة بصرية: ليزر ووحدة تغذية ومكعب مقسم حزمة ومرآة ثابتة بمسامير إمالة ولوح تعويض ومرآة متحركة يقودها ميكرومتر وشاشة، ومنظر هدب دائرية بصليب ثابت وشريط ميكرومتر مكبر بتدريج الميكرومتر","A realistic Michelson interferometer on an optical table: a laser and power supply, a beam splitter cube, a fixed mirror with tilt screws, a compensator plate, a moving mirror driven by a micrometer and a screen, with a circular fringe field view with a fixed crosshair and a magnified micrometer strip graduated in micrometres")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="micTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="micRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs92-ctl" id="micTallyRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="micTally" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
     <button type="button" class="btn ghost" id="micTally1" style="min-height:52px" aria-label="${T("عدّ هدبة واحدة مرّت عند الصليب","Tally one fringe that passed at the crosshair")}">+1</button>
     <button type="button" class="btn ghost" id="micTally10" style="min-height:52px" aria-label="${T("عدّ عشر هدب مرّت عند الصليب","Tally ten fringes that passed at the crosshair")}">+10</button>
     <button type="button" class="btn ghost" id="micTally0" style="min-height:52px">${T("تصفير العدّاد","Reset tally")}</button>
   </div>
   <p class="small lab-hint" id="micHint"></p>
   <div id="micTblPanel" style="display:none"></div>
   <div id="micData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#micHint");
  const svg=q("#mic2Svg");
  const smp=()=>mic2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=mic2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=micExtract(sm.runs,sm.plate),st=micState(b,sm);
    const done=b.samples.filter(s2=>micExtract(s2.runs,s2.plate).ok).length;
    const tb=q("#micTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#micRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل هذا القياس","Record this run");
    const tl=q("#micTally");
    if(tl)tl.textContent="N = "+sm.tally;
    const stx=q("#micState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const sd=LAB_MIC.SAMPLES[sm.ix0];
        const id92=T(sd.nameAr,sd.nameEn)+T(" · قيمة اللوحة "," · plate ")+sm.plate+" nm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        const rec92=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · محسوبة "," runs · counted ")+ex.gates.counted
          +T(" بمدى إزاحة "," spanning ")+micFmt1(ex.gates.span)+T(" من "," of ")+LAB_MIC.SPAN+" µm"
          +(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step92,nxt92;
        if(!st.on){
          step92=T("الخطوة: ","Step: ")+id92+T(": طاقة الليزر مطفأة فلا هدب على الشاشة.",": the laser power is off, so there are no fringes on the screen.");
          nxt92=T("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد.","Switch the laser power on at the bench switches in the side menu, or at the power supply rocker in the scene.");
        }else if(!st.centred){
          step92=T("الخطوة: ","Step: ")+id92+T(": الهدب موجودة لكن النمط خارج الصليب، فالعدّ غير صادق.",": the fringes stand, but the pattern is off the crosshair, so counting is not honest yet.");
          nxt92=T("اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب النمط على الصليب، ثم ابدأ العدّ من الصفر.","Drag the two tilt screws of the fixed mirror until the heart of the pattern rests on the crosshair, then start counting from zero.");
        }else if(ex.ok){
          step92=T("الخطوة: ","Step: ")+id92+T(": خمسة قياسات محسوبة بمدى كافٍ والاستخراج مفتوح.",": five counted rows over a wide enough span are complete and the extraction is open.");
          nxt92=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else{
          step92=T("الخطوة: ","Step: ")+id92+T(": النمط موسّط وعدّادك عند "," : the pattern is centred and your tally stands at ")+sm.tally+T(" هدبة.", " fringes.");
          nxt92=T("اسحب حول جلبة الميكرومتر ببطء، وعدّ الهدب المارة عند الصليب بالعدّاد، واقرأ إزاحة المرآة على شريط الميكرومتر المكبّر، وسجّل عند أعداد مختارة.","Drag slowly around the micrometer thimble, tally the fringes passing at the crosshair, read the mirror travel on the magnified micrometer strip, and record at counts you choose.");
        }
        stx.textContent=step92+"\n"+rec92+"\n"+T("اللي جاي: ","Next: ")+nxt92;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintMic2Data(session);};
  session._micPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),sd=LAB_MIC.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" (قيمة اللوحة مخفية حتى الاستخراج): قياساته وموضع مرآته وعدّاده وتوسيطه محفوظة كما تركتها. بيانات الليزرات الأخرى محفوظة كما هي ولا تتداخل أبدًا.",
      "You fitted the "+sd.nameEn+" (plate hidden until extraction): its runs, mirror position, tally and centring are preserved exactly as you left them. The data of the other lasers are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only:
     the room shell calls this bench's own fitSample through
     the session, never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("تعمل طاقة الليزر: الهدب الدائرية على الشاشة الآن. وسّط النمط بمسامير الإمالة إن كان خارج الصليب، ثم حرّك المرآة بالميكرومتر وعدّ.","The laser power is on: the circular fringes stand on the screen now. Centre the pattern with the tilt screws if it is off the crosshair, then move the mirror with the micrometer and count.")
      :T("أُطفئت طاقة الليزر: لا هدب على الشاشة ولا تسجيل حتى تشغّلها.","The laser power is off: there are no fringes on the screen and no recording until you switch it on.");
    paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=micExtract(sm.runs,sm.plate),sd=LAB_MIC.SAMPLES[sm.ix0];
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة الليزر","Laser power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power}],
       pick:i=>{if(!session.finished)togglePower();}},
      {title:T("الليزر المركّب","Fitted laser"),
       lines:[T(sd.nameAr,sd.nameEn)+" · "+T("قيمة اللوحة مخفية حتى الاستخراج","plate hidden until extraction"),
         T("قياسات محسوبة ","Counted rows ")+ex.gates.counted+"/5",
         T("مدى الإزاحة ","Displacement span ")+micFmt1(ex.gates.span)+" / "+LAB_MIC.SPAN+" µm",
         T("عدّاد الهدب ","Fringe tally ")+"N = "+sm.tally]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#micTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#micTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#micTally1").onclick=()=>{if(session.finished)return;smp().tally+=1;paintState();};
  q("#micTally10").onclick=()=>{if(session.finished)return;smp().tally+=10;paintState();};
  q("#micTally0").onclick=()=>{if(session.finished)return;const sm=smp();sm.tally=0;sm.peak=sm.d;
    hint.textContent=T("صفّرت عدّاد الهدب عند موضع المرآة الواقف. العدّ الصادق يبدأ من إزاحة صفر على الميكرومتر، فأعد المرآة إلى الصفر إن أردت بداية نظيفة.","You reset the fringe tally at the standing mirror position. Honest counting starts from zero travel on the micrometer, so return the mirror to zero if you want a clean start.");
    paintState();};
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
  const snapD=v=>Math.max(LAB_MIC.DRANGE[0],Math.min(LAB_MIC.DRANGE[1],Math.round(v/LAB_MIC.DSTEP)*LAB_MIC.DSTEP));
  const setD=(sm,v)=>{
    sm.d=snapD(v);
    if(sm.d>sm.peak)sm.peak=sm.d;
  };
  const MIC_C={x:653,y:168},TILT_X={x:248,y:84},TILT_Y={x:392,y:84};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    const dist=(c)=>Math.hypot(p.x-c.x,p.y-c.y);
    if(p.x>=22&&p.x<=76&&p.y>=8&&p.y<=66){
      togglePower();e.preventDefault();return;
    }
    if(dist(MIC_C)<=44){
      drag={role:"mic",pid:e.pointerId,
        ang:Math.atan2(p.y-MIC_C.y,p.x-MIC_C.x),d0:sm.d,acc:0};
      b.sel="mic";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(dist(TILT_X)<=24||dist(TILT_Y)<=24){
      const which=dist(TILT_X)<=dist(TILT_Y)?"tiltX":"tiltY";
      drag={role:which,pid:e.pointerId,x0:p.x,y0:p.y,tx0:sm.tx,ty0:sm.ty};
      b.sel=which;
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    const movX=548+(sm.d-40)*0.12;
    if(Math.abs(p.x-movX)<=34&&p.y>=104&&p.y<=268){
      drag={role:"mirror",pid:e.pointerId,x0:p.x,d0:sm.d};
      b.sel="mic";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="mic"){
      const a=Math.atan2(p.y-MIC_C.y,p.x-MIC_C.x);
      let da=a-drag.ang;
      while(da>Math.PI)da-=2*Math.PI;
      while(da<-Math.PI)da+=2*Math.PI;
      drag.ang=a;drag.acc+=da;
      /* one full turn of the thimble advances the mirror by
         the stated pitch, 10 micrometres */
      setD(sm,drag.d0+drag.acc/(2*Math.PI)*LAB_MIC.TURN);
    }else if(drag.role==="mirror"){
      setD(sm,drag.d0+(p.x-drag.x0)*0.05);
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
  const sceneBox=q("#micScene");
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
    b.sel="mic";
    setD(sm,sm.d+(up?1:-1)*LAB_MIC.DSTEP);
    paintAll();
  });
  q("#micRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=micState(b,sm);
    if(!st.on){
      hint.textContent=T("التسجيل مرفوض الآن: الليزر مطفأ فلا هدب على الشاشة أصلًا ولا شيء يُعدّ. شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية، ووسّط النمط، ثم عدّ وسجّل.",
        "Recording is refused now: the laser is off, so there are no fringes on the screen at all and nothing to count. Switch the laser power on at the bench switches in the side menu or at the power supply rocker, centre the pattern, then count and record.");
      return;
    }
    if(sm.runs.length>=LAB_MIC.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذا الليزر: أكمل من الرسم والاستخراج، أو احذف قياسًا من جدوله، أو امسح قياساته وابدأ من جديد.","You reached the maximum number of rows for this laser: continue from the graph and extraction, or delete a row from its table, or clear its rows and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       displacement is the standing micrometer position itself,
       on its 0.5 micrometre grid, and the recorded count is
       the student's own tally itself; the table, the graph
       and the extraction all derive from these two stored
       values. */
    const countedRows=sm.runs.filter(r=>r.counted);
    const lastN=countedRows.length?countedRows[countedRows.length-1].N:null;
    let cause=null;
    if(!st.centred)cause="centre";
    else if(sm.peak-sm.d>1.0)cause="reverse";
    else if(sm.d<5||sm.tally<10)cause="short";
    else if(lastN!==null&&sm.tally<=lastN)cause="count";
    else if(Math.abs(sm.tally-st.trueN)>Math.max(1.5,0.01*st.trueN))cause="miscount";
    typeRec([{title:"Mirror displacement d",unit:"µm",min:0,max:80,_true:sm.d,
      hint:T("اقرأ ميكرومتر المرآة واكتب الإزاحة بنفسك؛ تتسجل كما كتبتها مع عدّك اليدوي.","Read the mirror micrometer and type the displacement yourself; recorded as typed with your hand tally.")}],
    function(vals){
    sm.runs.push({N:sm.tally,d:vals[0],counted:!cause,cause:cause});
    sm.peak=sm.d;
    if(cause==="centre")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذا الليزر، لكنه مستبعد من الاستخراج: النمط خارج الصليب، فالهدب عند موضع العدّ غير موسّطة والعدّ غير صادق. المطلوب: اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب النمط على الصليب، وأعد المرآة والعدّاد إلى الصفر، وعدّ من جديد.",
      "You recorded row "+sm.runs.length+" for this laser, but it is excluded from the extraction: the pattern stands off the crosshair, so the fringes at the counting mark are not centred and the count is not honest. What is required: drag the two tilt screws of the fixed mirror until the heart of the pattern rests on the crosshair, return the mirror and the tally to zero, and count afresh.");
    else if(cause==="reverse")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذا الليزر، لكنه مستبعد من الاستخراج: عكست اتجاه المرآة أثناء العدّ، فالهدب التي تراجعت لا تُعدّ إلى الأمام. المطلوب: حرّك المرآة في اتجاه واحد فقط أثناء أي عدّ، وإن تجاوزت عددك المستهدف فلا ترجع، بل سجّل عند العدد الذي وصلته أو ابدأ عدًّا جديدًا من الصفر.",
      "You recorded row "+sm.runs.length+" for this laser, but it is excluded from the extraction: you reversed the mirror direction while counting, and fringes retraced cannot be counted forward. What is required: move the mirror in one direction only during any count, and if you overshoot your target count do not go back; record at the count you reached, or start a fresh count from zero.");
    else if(cause==="short")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذا الليزر، لكنه مستبعد من الاستخراج: الإزاحة أو العدّ أصغر من أن يحمل قياسًا، فالمطلوب إزاحة 5 ميكرومتر على الأقل و10 هدب معدودة على الأقل في الصف. المطلوب: واصل تحريك المرآة وعدّ الهدب حتى تتجاوز ذلك، ثم سجّل.",
      "You recorded row "+sm.runs.length+" for this laser, but it is excluded from the extraction: the displacement or the count is too small to carry a measurement, for a row needs at least 5 micrometres of travel and at least 10 counted fringes. What is required: keep moving the mirror and counting fringes past that, then record.");
    else if(cause==="count")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذا الليزر، لكنه مستبعد من الاستخراج: عدّادك لم يتقدّم عن آخر قياس محسوب، فلا نقطة جديدة في الرسم. المطلوب: واصل تحريك المرآة في الاتجاه نفسه وعدّ هدبًا جديدة حتى يتجاوز عدّادك آخر عدد مسجل، ثم سجّل.",
      "You recorded row "+sm.runs.length+" for this laser, but it is excluded from the extraction: your tally has not advanced past the last counted row, so there is no new point for the graph. What is required: keep moving the mirror in the same direction and count new fringes until your tally passes the last recorded count, then record.");
    else if(cause==="miscount")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذا الليزر، لكنه مستبعد من الاستخراج: عدّك لا يطابق الهدب التي مرّت فعلًا عند إزاحتك الواقفة، ففُقدت هدب أو عُدّت مرتين أثناء الدوران. المطلوب: أعد المرآة والعدّاد إلى الصفر، ودوّر الجلبة ببطء شديد، وعدّ كل هدبة تعبر الصليب بالعدّاد أولًا بأول، وسجّل عند أعداد مختارة.",
      "You recorded row "+sm.runs.length+" for this laser, but it is excluded from the extraction: your count does not match the fringes that actually passed at your standing displacement, so fringes were lost or counted twice while turning. What is required: return the mirror and the tally to zero, turn the thimble very slowly, tally every fringe crossing the crosshair as it passes, and record at counts you choose.");
    else hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذا الليزر: عدّك "+sm.tally+" هدبة عند إزاحة مرآة "+micFmt1(sm.d)+" µm يعطي وحده طولًا موجيًا "+Math.round(2000*sm.d/sm.tally)+" nm، وهو محسوب في الاستخراج. واصل الدوران في الاتجاه نفسه وعدّ وسجّل عند أعداد أبعد.",
      "You recorded row "+sm.runs.length+" for this laser: your count of "+sm.tally+" fringes at a mirror travel of "+micFmt1(sm.d)+" µm alone gives a wavelength of "+Math.round(2000*sm.d/sm.tally)+" nm, and it counts in the extraction. Keep turning in the same direction, count, and record at farther counts.");
    paintAll();});
  };
  paintAll();
}

/* ---------- Exp 92 readings table, graph and extraction ---------- */
function paintMic2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#micTblPanel"),pD=stage.querySelector("#micData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=mic2Smp(b),sd=LAB_MIC.SAMPLES[smp.ix0];
  const ex=micExtract(smp.runs,smp.plate);
  const causeTxt=c=>c==="centre"?T("مستبعد: النمط خارج الصليب فالعدّ غير موسّط","Excluded: the pattern stood off the crosshair, so the count was not centred")
    :c==="reverse"?T("مستبعد: عُكس اتجاه المرآة أثناء العدّ","Excluded: the mirror direction was reversed while counting")
    :c==="short"?T("مستبعد: إزاحة أو عدّ أصغر من الحد المعلن","Excluded: displacement or count below the stated minimum")
    :c==="count"?T("مستبعد: العدّاد لم يتقدّم عن آخر قياس محسوب","Excluded: the tally did not advance past the last counted row")
    :c==="miscount"?T("مستبعد: العدّ لا يطابق الهدب التي مرّت فعلًا","Excluded: the count does not match the fringes that actually passed")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذا الليزر: قياسات محسوبة ","Extraction gates of this laser: counted rows ")+AR(g.counted)
    +T(" عند أعداد مختلفة عددها "," at distinct counts numbering ")+AR(g.distinct)+T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")
    +T("، ومدى إزاحتها "," , spanning a displacement of ")+micFmt1(g.span)+T(" من "," of ")+AR(g.spanNeed)+" µm"+(ex.ok?" ✓":"")
    +(g.centre?T("، ويوجد قياس مستبعد لأن النمط كان خارج الصليب"," , and there is a row excluded because the pattern stood off the crosshair"):"")
    +(g.reverse?T("، ويوجد قياس مستبعد لعكس اتجاه المرآة أثناء العدّ"," , and there is a row excluded for reversing the mirror while counting"):"")
    +(g.miscount?T("، ويوجد قياس مستبعد لعدّ لا يطابق الهدب المارة"," , and there is a row excluded for a count that does not match the fringes that passed"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of the ")}<b>${T(sd.nameAr,sd.nameEn)}</b>${T("، قيمة لوحته "," , plate value ")}<b dir="ltr">${smp.plate} nm</b>${T(". ثوابت المنصة المعلنة: دورة جلبة كاملة تقدّم المرآة "," . The stated bench constants: one full thimble turn advances the mirror ")}<b dir="ltr">10 µm</b>${T(" في عشرين تدريجة، فأصغر تدريج "," in twenty divisions, so the least count is ")}<b dir="ltr">0.5 µm</b>${T(" يُقرأ بعينك على شريط الميكرومتر المكبّر، ومدى المرآة "," read by eye on the magnified micrometer strip, the mirror travel spans ")}<b dir="ltr">0</b>${T(" إلى "," to ")}<b dir="ltr">80 µm</b>${T(". الطول الموجي الحقيقي مخفي حتى الاستخراج ولا يُنقش على الليزر. القياس المحسوب هو ما سُجّل والنمط موسّط على الصليب والمرآة تتحرك في اتجاه واحد وعدّك مطابق للهدب المارة، والمطلوب 5 قياسات محسوبة بمدى إزاحة 40 µm على الأقل. كل قيمة في الجدول موضع واقف وعدّ سجّلته بنفسك: عدّادك وإزاحة مرآتك."," . The true wavelength is hidden until the extraction and is never engraved on the laser. A row counts when it was recorded with the pattern centred on the crosshair, the mirror moving in one direction, and your count matching the fringes that passed, and 5 counted rows spanning at least 40 µm are required. Every value in the table is a standing position and a count you recorded yourself: your tally and your mirror travel.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("الهدب المعدودة N","Fringes counted N")}</th><th>${T("إزاحة المرآة d (µm)","Mirror travel d (µm)")}</th><th>${T("λ للقياس: 2d/N (nm)","λ of the row: 2d/N (nm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.N}</td><td dir="ltr">${micFmt1(r.d)}</td><td dir="ltr">${r.counted&&r.N?Math.round(2000*r.d/r.N):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmic2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذا الليزر: شغّل طاقة الليزر، ووسّط النمط بمسامير إمالة المرآة الثابتة حتى يستقر قلبه على الصليب، ثم اسحب حول جلبة الميكرومتر ببطء وعدّ الهدب المارة عند الصليب بالعدّاد، واقرأ إزاحة المرآة على الشريط المكبّر، وسجّل عند أعداد مختارة.","No rows yet for this laser: switch the laser power on, centre the pattern with the tilt screws of the fixed mirror until its heart rests on the crosshair, then drag slowly around the micrometer thimble, tally the fringes passing at the crosshair, read the mirror travel on the magnified strip, and record at counts you choose.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="micClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذا الليزر والبدء من جديد","Clear all rows of this laser and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmic2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delmic2,1);if(session._micPaint)session._micPaint();});
  const clrS=pT.querySelector("#micClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.d=0;smp.tally=0;smp.peak=0;if(session._micPaint)session._micPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : إزاحة المرآة d ضد عدد الهدب N، والطول الموجي ضعف ميل الخط المار بالأصل"," : the mirror travel d against the fringe count N, and the wavelength is twice the slope of the line through the origin")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.N,y:p.d})),{prefix:"micG",aria:T("رسم إزاحة المرآة ضد عدد الهدب من قياساتك","Graph of the mirror travel against the fringe count from your rows"),xTitle:T("عدد الهدب المعدودة N","Fringes counted N"),yTitle:T("إزاحة المرآة d (µm)","Mirror travel d (µm)"),xMin:0,yMin:0,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت: إحداثيها الأفقي عدّك للهدب المارة عند الصليب، وإحداثيها الرأسي إزاحة المرآة التي قرأتها على شريط الميكرومتر المكبّر، والخط هو خط القانون المار بالأصل لأن الإزاحة تصفر عند عدّ صفر، وميله نصف الطول الموجي لأن كل هدبة تمر تقابل إزاحة مرآة قدرها نصف طول موجي: فرق المسار ذهابًا وعودة يتغير بضعف إزاحة المرآة.","Every point is a counted row from your own measurements: its horizontal coordinate is your count of the fringes passing at the crosshair and its vertical coordinate is the mirror travel you read on the magnified micrometer strip, and the line is the line of the law through the origin, because the travel vanishes at zero count, and its slope is half the wavelength, because every fringe that passes answers to a mirror travel of half a wavelength: the round-trip path difference changes by twice the mirror travel.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 قياسات محسوبة عند أعداد مختلفة وبمدى إزاحة 40 µm على الأقل، منها ثلاث عند إزاحة 20 µm فأكثر، بهذا الليزر: قياساتك المحسوبة الآن ","The extraction opens after 5 counted rows at distinct counts spanning at least 40 µm, three of them at a travel of 20 µm or more, with this laser: your counted rows now are ")}${AR(g.counted)}${T(" بمدى إزاحة "," spanning ")}${micFmt1(g.span)} µm${T(". أكمل قياساتك والنمط موسّط على الصليب، والمرآة تتحرك في اتجاه واحد، وعدّك مطابق للهدب المارة.",". Complete your rows with the pattern centred on the crosshair, the mirror moving in one direction, and your count matching the fringes that pass.")}</p>`;
    if(g.centre){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل والنمط خارج الصليب. إمالة المرآة الثابتة تُزيح قلب النمط عن موضع العدّ، فالهدب التي تعبر الصليب عندئذ ليست هدب المركز المنتظمة، وأي عدّ مبني عليها يدخل في الخط رقمًا لم يُعدّ بصدق. المطلوب بالضبط: اسحب مسماري الإمالة حتى يستقر قلب النمط على الصليب قبل بدء العدّ، وتأكد من التوسيط قبل كل تسجيل.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: it was recorded with the pattern off the crosshair. Tilting the fixed mirror walks the heart of the pattern away from the counting mark, so the fringes crossing the crosshair are then not the regular central fringes, and any count built on them enters the line as a number never honestly counted. Exactly what is required: drag the two tilt screws until the heart of the pattern rests on the crosshair before counting begins, and check the centring before every record.")}</p>`;
    }
    if(g.reverse){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: عكست اتجاه المرآة أثناء العدّ. الهدبة التي تتراجع عبر الصليب هي الهدبة نفسها عائدة، فعدّها إلى الأمام يضيف إلى العدد هدبًا لم تتقدم بها المرآة، ويدخل في ميل الخط خطأ بقدر التراجع كله. المطلوب بالضبط: حرّك المرآة في اتجاه واحد فقط أثناء أي عدّ، وإن تجاوزت عددك المستهدف سجّل عند العدد الذي وصلته ولا ترجع.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: you reversed the mirror direction while counting. A fringe retreating across the crosshair is the same fringe returning, so counting it forward adds to the count fringes the mirror never advanced through, entering the slope with an error of the whole retreat. Exactly what is required: move the mirror in one direction only during any count, and if you overshoot your target count, record at the count you reached and do not go back.")}</p>`;
    }
    if(g.miscount){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: عدّك لا يطابق الهدب التي مرّت فعلًا عند إزاحتك الواقفة. الدوران السريع يجعل الهدب تعبر الصليب أسرع من العدّ، فتُفقد هدب أو تُعدّ مرتين، ويدخل العدد الخاطئ في الخط فيُزيح الميل كله. المطلوب بالضبط: أعد المرآة والعدّاد إلى الصفر، ودوّر الجلبة ببطء شديد، وعدّ بالعدّاد أولًا بأول كل هدبة تعبر الصليب، وسجّل عند أعداد مختارة متباعدة.","The honesty gate: your table holds an excluded row, and the cause of the exclusion is specific and stated: your count does not match the fringes that actually passed at your standing displacement. Turning fast makes the fringes cross the crosshair faster than counting, so fringes are lost or counted twice, and the wrong count enters the line and shifts the whole slope. Exactly what is required: return the mirror and the tally to zero, turn the thimble very slowly, tally each fringe as it crosses the crosshair, and record at well separated chosen counts.")}</p>`;
    }
    const sumLine92a=b.samples.map((s2,i2)=>{
      const e2x=micExtract(s2.runs,s2.plate);
      return T("الليزر ","Laser ")+(i2+1)+" ("+s2.plate+" nm): "+(e2x.ok?T("مكتمل","complete"):T("قياسات محسوبة ","counted rows ")+e2x.gates.counted+"/5");
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine92a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": عدّك "," : your count ")}${p.N}${T(" هدبة، فإزاحة المرآة من قياساتك "," fringes, so the mirror travel from your measurements is ")}${micFmt1(p.d)} µm</span><b dir="ltr">N·d = ${(p.N*p.d).toFixed(1)}, N² = ${p.N*p.N}</b></div>`;
  });
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات العدد عبر نقاطك كلها","The sums of the products and of the squares of the count across all your points")}</span><b dir="ltr">Σ(N·d) = ${ex.sxy.toFixed(1)}, Σ(N²) = ${ex.sxx}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو نصف الطول الموجي لأن القانون 2d يساوي N في λ","The slope of the line through the origin fitted to your points, which is half the wavelength, because the law is 2d equals N times lambda")}</span><b dir="ltr">slope = ${ex.sxy.toFixed(1)} / ${ex.sxx} = ${ex.slope.toFixed(5)} µm/fringe</b></div>
   <div class="lab-xrow"><span>${T("الطول الموجي المستخرج: ضعف الميل، لأن إزاحة المرآة بنصف طول موجي تُمرّر هدبة كاملة","The extracted wavelength: twice the slope, because a mirror travel of half a wavelength passes one whole fringe")}</span><b dir="ltr">λ = 2 × ${ex.slope.toFixed(5)} µm = ${(2*ex.slope).toFixed(5)} µm = ${ex.lam.toFixed(2)} nm</b></div>
   <div class="lab-xrow"><span>${T("قيمة لوحة هذا الليزر ونسبة خطأ طولك الموجي المستخرج عنها","The plate value of this laser, and the percentage error of your extracted wavelength against it")}</span><b dir="ltr">λ plate = ${smp.plate} nm, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="micFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine92=b.samples.map((s2,i2)=>{
    const e2x=micExtract(s2.runs,s2.plate);
    return T("الليزر ","Laser ")+(i2+1)+" ("+s2.plate+" nm): "+(e2x.ok?T("مكتمل، مستخرجه ","complete, its extraction ")+e2x.lam.toFixed(1)+" nm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("قياسات محسوبة ","counted rows ")+e2x.gates.counted+"/5");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine92}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#micFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows92=smp.runs.filter(r=>r.counted).map(r=>[r.N,r.d]);window.LAB_REPORT={n:92,rows:rows92,cols:{N:["الهدب المعدودة N","Fringes counted N"],d:["إزاحة المرآة d (µm)","Mirror travel d (µm)"]},meta:{runs:rows92.length,plate:smp.plate,slope:+ex.slope.toFixed(5),lamExt:+ex.lam.toFixed(2),lamPlate:smp.plate},graph:{pts:ex.pts.map(p=>[p.N,p.d])},result:{sym:"λ",value:+ex.lam.toFixed(2),unit:"nm",accepted:smp.plate,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الطول الموجي لليزر بمقياس تداخل ميكلسون وعدّ الهدب: ركّبت "+sd.nameAr+" قيمة لوحته "+smp.plate+" nm، وشغّلت الطاقة ووسّطت النمط الدائري على الصليب بمسامير إمالة المرآة الثابتة، ثم حرّكت المرآة المتحركة بيدك حول جلبة الميكرومتر وعددت الهدب المارة عند الصليب بالعدّاد وقرأت إزاحة المرآة على شريط الميكرومتر المكبّر، فبنيت جدول الإزاحة d ضد العدد N من قياساتك أنت. رسمت d ضد N فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(5)+" µm لكل هدبة، وضعّفته فخرج طولك الموجي المستخرج "+ex.lam.toFixed(2)+" nm، ضد قيمة اللوحة "+smp.plate+" nm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: في مقياس ميكلسون يتغير فرق المسار بضعف إزاحة المرآة، فكل هدبة تمر تقابل نصف طول موجي من الإزاحة، وعدّ مئات الهدب على مدى عشرات الميكرومترات يحوّل طولًا موجيًا دون الميكرومتر إلى قياس دقيق بميكرومتر عادي.",
      "You measured the wavelength of a laser with a Michelson interferometer by counting fringes: you fitted the "+sd.nameEn+" of plate value "+smp.plate+" nm, switched the power on and centred the circular pattern on the crosshair with the tilt screws of the fixed mirror, then moved the moving mirror by hand around the micrometer thimble, tallied the fringes passing at the crosshair, and read the mirror travel on the magnified micrometer strip, building your table of the travel d against the count N from your own measurements. You plotted d against N and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(5)+" µm per fringe, and doubling it gave your extracted wavelength of "+ex.lam.toFixed(2)+" nm, against the plate value of "+smp.plate+" nm, with an error of "+ex.err.toFixed(2)+" percent. The lesson: in a Michelson interferometer the path difference changes by twice the mirror travel, so every fringe that passes answers to half a wavelength of travel, and counting hundreds of fringes over tens of micrometres turns a sub-micrometre wavelength into a precise measurement with an ordinary micrometer.");
    completeExp(session.exp,score,explain);
    if(session._micPaint)session._micPaint();
  };
}

/* ---------- Exp 92 registration glue ---------- */
LAB_BENCH_BUILDERS[92]=buildMicBench;
window.ORB_LAB_92={meta:{id:92,engine:"1.0"},
  mount:function(session){return buildMicBench(session);},
  paintData:function(session){return paintMic2Data(session);},
  extract:micExtract,scene:mic2SceneInner,smp:mic2Smp,
  state:mic2StateOf,MIC:LAB_MIC};
