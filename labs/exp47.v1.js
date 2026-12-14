/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 47 (laser beam
   divergence and temporal coherence length, redesigned
   2026-12-11 on Mohamed's optics audit: the spot diameter
   is measured by two hand markers at seven screen
   distances on the rail, the table is distance against
   diameter, the auto graph's slope is the divergence; then
   the fringe visibility is read at several Michelson
   mirror travels, the graph of visibility against travel
   falls to zero at the travel where the fringes wash out,
   and the coherence length is twice that intercept travel,
   never a single travel reading). This file is the bench
   code that used to live
   inline in index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 47; it is cached by
   the browser after that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[47] = buildLaserBench) and publishes
   window.ORB_LAB_47 = { meta: { id: 47, engine: "1.0" }, mount,
   paintData, extract, scene, unit, gen, D, V, mxMax }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31, 32, 45, 88 and 46
   splits: the LAB_DEFS[47] descriptor in the Batch 14
   descriptor block (its init is self-contained, carrying its
   own inline unit generator on the same shipped grids, and
   runs only through startBenchLab, which the loader wraps,
   so this module's functions exist by the time the bench is
   built), the theory, quiz and numeric content for
   experiment 47, and the fs47 workspace shell, the accordion
   prep contract and prediction, free play, sound and the
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards, exactly as
   the fs83, fs62, fs40, fs86, fs84, fs85, fs31, fs32, fs45,
   fs88 and fs46 shells read their modules' functions.
   Shared-helper check: one helper this bench uses IS called
   directly by other experiments' benches, so it stays in
   index.html as a shared primitive: b14Screw, the batch 14
   screw glyph, defined in the monolith directly above where
   the Experiment 46 bench used to live and drawn by
   Experiment 48's fibre scenes, Experiment 37's hydrogen
   spectrometer scenes and many later benches, as well as by
   this bench's own laser scenes; this module's scene
   (lz2SceneInner) likewise reads it at run time from the
   monolith global, exactly as the inline code did.
   filmScrew, the shared screw glyph other benches call, also
   stays in the monolith (the Exp 47 bench does not call it).
   No lz helper (lzGenUnit, lzUnit, lzMxMax, laserD, michV,
   lz2Extract, lz2SceneInner, buildLaserBench, paintLaserData)
   is called directly by any other experiment's bench: the
   only readers outside this module are Experiment 47's own
   fs47 shell and its Orbi guidance blocks in index.html, at
   run time behind their typeof guards, so nothing else had
   to stay behind for other benches. Everything else the
   bench needs from the platform (T, AR, ri, feedbackBox,
   labPlot12, typesetInlineTex, renderLabInstructions,
   completeExp, b14Screw, the session object) is likewise
   read at run time from the same globals as before.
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

/* ---------- Exp 47 constants and helpers ---------- */
/* One laser unit of the bench: its divergence th (mrad),
   starting diameter D0 (mm), best visibility micrometer
   position x0 (mm) and coherence travel T (mm), drawn from
   the shipped generator grids (th = 10.5 + 0.5k, k = 0..19;
   D0 in {3, 4, 5}; x0 = 3.0..4.4 in 0.1 steps; T = 3.0..5.5
   in 0.1 steps; Lc = 2T). The bench carries three units as
   its samples, each keeping its own preserved diameter
   rows, visibility rows, markers, screen distance and
   mirror position, and completing any one unit satisfies
   the goal. laserD and michV are the single source of
   truth: the drawn spot, the drawn fringe rings and every
   extraction number come from these two formulas.
   Visibility model, stated to the learner in prep: the
   fringe visibility falls linearly with mirror travel from
   the best-visibility position, reaching zero at travel
   T = Lc/2, so the graph of V against travel is a straight
   line whose travel-axis intercept is T. */
const LAB_LZ={
  LS:[0.50,1.00,1.50,2.00,2.50,3.00,3.50], /* screen stations, m */
  NEED_D:6,   /* counted diameter rows the extraction needs */
  NEED_V:6,   /* counted visibility rows the extraction needs */
  TOL:0.6,    /* stated marker alignment tolerance, mm */
  MSTEP:0.1   /* marker granularity, mm */
};
function lzGenUnit(){
  const th=10.5+0.5*ri(0,19),D0=[3,4,5][ri(0,2)],x0=(30+ri(0,14))/10,T=(30+ri(0,25))/10;
  return {th:th,D0:D0,x0:x0,T:T,Lc:2*T,L:0.50,mkL:-6.0,mkR:6.0,selMk:"L",rows:[],vrows:[],mx:x0};
}
function lzUnit(b){return b.units[b.ix||0];}
function lzMxMax(u){return +Math.min(9.95,u.x0+u.T+0.6).toFixed(2);}
/* Per-session reading scatter: the drawn spot diameter at a
   station and the fringe visibility at a travel carry small
   seeded offsets, so readings differ student to student
   around the true mean; scene, gate and record agree. */
function laserD(u,L){return (u.D0+u.th*L)*(1+((typeof orbScatter==="function")?orbScatter("lz47d:"+u.th+":"+u.D0+":"+L,0.004):0));}
function michV(u,x){
  const q=Math.max(0,x-u.x0)/u.T;
  const v=q>=1?0:1-q;
  const tr=Math.round((x-u.x0)*20)/20;
  const sc=(typeof orbScatter==="function")?orbScatter("lz47v:"+u.th+":"+u.x0+":"+tr,0.012):0;
  return Math.max(0,Math.min(1,v+sc));
}
function lzFit(pts){
  const n=pts.length;if(n<2)return null;
  let sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(p=>{sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  const den=n*sxx-sx*sx;if(!den)return null;
  const slope=(n*sxy-sx*sy)/den;
  return {slope:slope,inter:(sy-slope*sx)/n,n:n,sx:sx,sy:sy,sxx:sxx,sxy:sxy};
}
/* Pure extraction, counted rows only. Stage 1: least
   squares line of diameter D (mm) against screen distance
   L (m); its slope is the divergence in mrad and its
   intercept the starting diameter. Stage 2: least squares
   line of visibility V (percent) against mirror travel
   (mm); its travel-axis intercept is T and Lc = 2T.
   Perfect-learner audit at instrument granularity (markers
   to 0.1 mm at all seven stations, visibility to 1 percent
   at travels every 0.5 mm while V > 0), over the whole
   generator grid, 20000 seeds (2026-12-14 audit): worst
   divergence error 1.44 percent (six stations, first
   omitted), worst coherence length error 2.40 percent for
   the shortest compliant visibility table under the
   quarter-visibility gate, inside the standing 3.5
   percent rule. */
function lz2Extract(b,u){
  const dRows=(u.rows||[]).filter(r=>r.counted);
  const vRows=(u.vrows||[]).filter(r=>r.counted);
  const spanL=dRows.length?Math.max.apply(null,dRows.map(r=>r.L))-Math.min.apply(null,dRows.map(r=>r.L)):0;
  const spanV=vRows.length?Math.max.apply(null,vRows.map(r=>r.travel))-Math.min.apply(null,vRows.map(r=>r.travel)):0;
  const minV=vRows.length?Math.min.apply(null,vRows.map(r=>r.V)):null;
  const dPts=dRows.map(r=>({x:r.L,y:r.D}));
  const vPts=vRows.map(r=>({x:r.travel,y:r.V}));
  const dFit=lzFit(dPts),vFit=lzFit(vPts);
  const stage1Done=dRows.length>=LAB_LZ.NEED_D&&spanL>=2.0&&!!dFit&&dFit.slope>0;
  const stage2Done=vRows.length>=LAB_LZ.NEED_V&&spanV>=2.5&&minV!=null&&minV<=25&&!!vFit&&vFit.slope<0&&vFit.inter>0;
  const thHat=dFit?dFit.slope:null;
  const divErr=thHat==null?null:Math.abs(thHat-u.th)/u.th*100;
  const travelHat=(vFit&&vFit.slope<0)?-vFit.inter/vFit.slope:null;
  const LcHat=travelHat==null?null:2*travelHat;
  const lcErr=LcHat==null?null:Math.abs(LcHat-u.Lc)/u.Lc*100;
  const ok=stage1Done&&stage2Done;
  const score=ok?orbGradeB(Math.max(divErr,lcErr)):null;
  return {dRows:dRows,vRows:vRows,dCount:dRows.length,vCount:vRows.length,
    total:dRows.length+vRows.length,spanL:spanL,spanV:spanV,minV:minV,
    dPts:dPts,vPts:vPts,dFit:dFit,vFit:vFit,
    stage1Done:stage1Done,stage2Done:stage2Done,
    thHat:thHat,divErr:divErr,travelHat:travelHat,LcHat:LcHat,lcErr:lcErr,
    ok:ok,score:score};
}
/* ---------- Exp 47 flagship scene: a realistic laser and
   Michelson bench in a 720 x 640 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell (Optics Realism
   Batch 6, the final optics batch). The laser unit (its
   wavelength is never stated on this bench, so it wears the
   red HeNe default and no wavelength is engraved) stands
   cabled to its power supply at the top left, in the space
   the retired in-scene units tray and targets panel used
   to take: unit switching lives in the dock sample popover
   and target selection in the glass side menu, exposed
   through session._orbMenuControls with the bench's own
   handlers; the scene shows only the apparatus and its
   instruments. Stage 1: the laser on the metre rail, the
   screen riding its carrier between the two stated
   distances on the rail's engraved scale, and below it the
   front face of the screen with the spot drawn live from
   laserD itself, the printed millimetre ruler and the
   measuring cursor with its magnifier ring, dragged by
   hand in 0.1 mm steps. Stage 2: the Michelson
   interferometer on its optical table, beam splitter cube,
   fixed mirror, and the movable mirror on its carriage
   dragged by hand along the vertical rail, the fringe
   window whose ring visibility is michV itself, and the
   magnified micrometer strip along the bottom drawn at the
   standing mirror position. The analog meter at the top
   reads the standing marker in the spot stage and the
   fringe visibility in the Michelson stage. Every value
   comes from laserD and michV, the same formulas the
   extraction uses. Scene drawing only: hit areas, drag
   mapping, physics, gates and scoring live outside this
   function and are untouched (the pointer changes are that
   the retired tray and targets panel tap zones are gone
   with the panels; the dock switches units through the
   bench's own fitUnit, published as session._orbFitSample,
   and the side menu drives the target, wired in the
   builder below). */
function lz2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="lz2";
  const u=lzUnit(b),on=!!b.power;
  const Ld=u.L, D=laserD(u,Ld);
  const tgt=b.target||"E";
  const V=michV(u,u.mx);
  const col="#ef4444",unitNames=["A","B","C"];
  /* ----- stage 1 front view: spot from laserD (geometry
     unchanged) ----- */
  const pxMm=1.7,cxF=360,cyF=272,rPx=D/2*pxMm,mxL=cxF+u.mkL*pxMm,mxR=cxF+u.mkR*pxMm,width=u.mkR-u.mkL;
  let ruler="";
  for(let v=-45;v<=45;v++){
    const x=cxF+v*pxMm,h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="356" x2="${x.toFixed(1)}" y2="${356+h}" stroke="#39414b" stroke-width="${v%5===0?1:0.6}"/>`;
    if(v%20===0)ruler+=`<text x="${x.toFixed(1)}" y="380" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
  }
  /* ----- stage 2 fringe rings, visibility from michV ----- */
  let rings="";
  [10,19,28,37,46].forEach(r=>{rings+=`<circle cx="592" cy="486" r="${r}" fill="none" stroke="${col}" stroke-width="3.4"/>`;});
  rings+=`<circle cx="592" cy="486" r="3" fill="${col}"/>`;
  const mirY=452-(u.mx-u.x0)*6;
  let mrail="";
  for(let k=0;k<=10;k++){const y=452-k*4;mrail+=`<line x1="238" y1="${y}" x2="${k%5===0?230:234}" y2="${y}" stroke="#aeb9c4" stroke-width="0.8"/>`;}
  /* ----- micrometer strip ticks (geometry unchanged) ----- */
  let microTicks="";
  for(let k=-14;k<=14;k++){
    const val=u.mx+k*0.05, x=420+k*13, big=k%10===0, mid=k%5===0;
    microTicks+=`<line x1="${x}" y1="600" x2="${x}" y2="${big?622:(mid?616:610)}" stroke="#aeb9c4" stroke-width="${big?1.2:0.7}"/>`;
    if(big)microTicks+=`<text x="${x}" y="596" text-anchor="middle" font-size="8" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${val.toFixed(1)}</text>`;
  }
  const railX=L=>120+L*144, scrX=railX(Ld), halfSide=D/2*0.5;
  const meterE=tgt==="E";
  let stations="";
  LAB_LZ.LS.forEach(L=>{
    const x=railX(L),done=(u.rows||[]).some(r=>r.L===L&&r.counted);
    stations+=`<line x1="${x}" y1="156" x2="${x}" y2="164" stroke="${done?"#57c98a":"#f0b93e"}" stroke-width="2"/><text x="${x}" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="${done?"#57c98a":"#9fb0bd"}" font-family="ui-monospace,Menlo,Consolas,monospace">${L.toFixed(1)}</text>`;
  });
  return `
   ${OK.defs(P)}
   <defs>
    <radialGradient id="lz2spotG"><stop offset="0%" stop-color="${col}" stop-opacity="0.95"/><stop offset="78%" stop-color="${col}" stop-opacity="0.88"/><stop offset="92%" stop-color="${col}" stop-opacity="0.4"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></radialGradient>
    <clipPath id="lz2ViewClip"><circle cx="592" cy="486" r="58"/></clipPath>
   </defs>
   <rect x="0" y="0" width="720" height="640" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="330" rx="350" ry="300" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="566" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="566" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="566" width="720" height="74" fill="url(#${P}-bench)"/>
   <rect x="0" y="566" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:120,y1:94,x2:44,y2:130,sag:26})}
   ${OK.psu({p:P,x:20,y:14,w:150,h:80,on:on,label:"LASER PSU"})}
   ${OK.meter({p:P,x:186,y:14,w:514,h:96,
     value:meterE?Math.max(0,Math.min(80,width)):Math.round(V*100),max:meterE?80:100,
     label:meterE?T("قطر البقعة بين العلامتين","SPOT DIAMETER BETWEEN MARKERS"):T("رؤية الأهداب","FRINGE VISIBILITY"),
     zones:meterE?[[0,40,"#3d5a73"],[40,80,"#7a5a1e"]]:[[0,50,"#7a5a1e"],[50,100,"#2e6b4f"]],
     digital:meterE?"0-80 mm":"0-100 %",digCol:"#57e389",
     foot:meterE?("L = "+Ld.toFixed(2)+" m"):"x0 = "+u.x0.toFixed(2)+" mm",
     footCol:"#f0b93e"})}
   <text x="690" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#d7dee6">${T("المرحلة 1: انحراف الشعاع","Stage 1: beam divergence")}</text>
   ${on?`<polygon points="94,143.6 ${scrX.toFixed(1)},${(146-halfSide).toFixed(1)} ${scrX.toFixed(1)},${(146+halfSide).toFixed(1)} 94,148.4" fill="${col}" opacity="0.14"/>`:""}
   ${on?OK.beam({x1:94,y1:146,x2:scrX,y2:146,color:col,w:1.8}):""}
   ${OK.rail({p:P,x0:88,x1:716,y:164,h:26,feet:false,
     scale:{cm0:120,px:144,from:0,to:4,step:0.25,compact:true,numEvery:1}})}
   <text x="696" y="186" text-anchor="middle" font-size="9.5" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">4</text><text x="706" y="186" font-size="9" font-weight="700" fill="#d7dee6" dir="ltr">m</text>
   ${stations}
   ${OK.carrier({p:P,x:scrX,y:164,w:46,h:26,index:false,selected:meterE,hlH:56,screwRot:Ld*160})}
   <line x1="${scrX.toFixed(1)}" y1="164" x2="${scrX.toFixed(1)}" y2="190" stroke="#f0b93e" stroke-width="1.8"/>
   ${OK.laser({p:P,x:24,y:146,len:70,h:40,on:on,color:col,band:col,label:"LASER "+unitNames[b.ix||0],baseY:164})}
   ${OK.screen({p:P,x:scrX,axisY:146,w:30,h:56,stemY:164,imgH:0})}
   <text x="${scrX.toFixed(1)}" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">L = ${Ld.toFixed(2)} m</text>
   ${OK.screenFace({p:P,x:160,y:190,w:400,h:180,face:{x:185,y:198,w:350,h:150},faceCol:"#0b1a21"})}
   <text x="168" y="384" font-size="9.5" font-weight="700" fill="#9fd8bb">${T("الشاشة من الأمام","Screen, front view")}</text>
   ${on?`<circle cx="360" cy="272" r="${rPx.toFixed(1)}" fill="url(#lz2spotG)"/>`:`<text x="360" y="277" text-anchor="middle" font-size="13" font-weight="700" fill="#54707c">${T("الليزر مطفأ","LASER OFF")}</text>`}
   <rect x="268" y="354" width="184" height="14" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width=".8"/>
   ${ruler}
   ${on?`<circle cx="360" cy="272" r="${rPx.toFixed(1)}" fill="none" stroke="#fca5a5" stroke-width="1.1" stroke-dasharray="4 3" opacity=".8"/>`:""}
   ${OK.measuringCursor({p:P,x:mxL,top:192,bottom:370,col:"#f0b93e",ringY:272,ringR:17,selected:meterE&&u.selMk==="L",rot:u.mkL*24})}
   ${OK.measuringCursor({p:P,x:mxR,top:192,bottom:370,col:"#2dd4a7",ringY:272,ringR:17,selected:meterE&&u.selMk==="R",rot:u.mkR*24})}
   <text x="360" y="392" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">L = ${Ld.toFixed(2)} m</text>
   <text x="552" y="384" text-anchor="end" font-size="9" fill="#8b96a1">${T("مسطرة الشاشة · أصغر قراءة ","Screen ruler · LC ")}<tspan dir="ltr">0.1 mm</tspan></text>
   <text x="30" y="404" font-size="11" font-weight="700" fill="#d7dee6">${T("المرحلة 2: طول التماسك، مقياس تداخل مايكلسون","Stage 2: coherence length, Michelson interferometer")}</text>
   ${OK.opticalTable({p:P,x:20,y:412,w:450,h:140})}
   ${on?OK.beam({x1:88,y1:500,x2:254,y2:500,color:col,w:1.8}):""}
   ${on?OK.beam({x1:254,y1:500,x2:392,y2:500,color:col,w:1.8}):""}
   ${on?OK.beam({x1:254,y1:500,x2:254,y2:mirY+16,color:col,w:1.8}):""}
   ${on?OK.beam({x1:254,y1:500,x2:254,y2:530,color:col,w:1.8}):""}
   ${OK.laser({p:P,x:20,y:500,len:66,h:38,on:on,color:col,band:col,label:"LASER",baseY:540})}
   ${OK.beamSplitter({p:P,x:254,y:500,size:40,stemY:540})}
   <text x="292" y="486" font-size="9.5" fill="#aeb9c4">${T("مقسّم الشعاع","beam splitter")}</text>
   ${OK.stem({p:P,x:243,y0:418,y1:470})}
   ${mrail}
   <text x="150" y="428" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المرآة المتحركة (اسحب العربة)","movable mirror (drag the carriage)")}</text>
   ${OK.mirrorCarriage({p:P,x:254,y:mirY,w:44,railX:243,rot:u.mx*720})}
   ${OK.plate({x:336,y:mirY+7,w:104,h:17,label:"MICROMETER",fs:9.5})}
   ${OK.mirror({p:P,x:400,y:500,ry:26,rx:12,stemY:540,label:T("المرآة الثابتة","FIXED MIRROR"),labelW:118})}
   <g>
     <rect x="234" y="526" width="40" height="14" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
     <rect x="238" y="528" width="32" height="10" fill="url(#${P}-matte)" stroke="#0e1114" stroke-width=".8"/>
     <text x="254" y="548" text-anchor="middle" font-size="9" fill="#aeb9c4">${T("الشاشة","screen")}</text>
   </g>
   <text x="592" y="420" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("الأهداب على الشاشة","fringes on the screen")}</text>
   ${OK.eyepieceView({p:P,cx:592,cy:486,r:58,clipId:"lz2ViewClip",
     inner:`<g opacity="${(on?V:0).toFixed(3)}">${rings}</g>`})}
   <text x="592" y="562" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">V · Δx</text>
   <g>
    <rect x="30" y="576" width="660" height="52" rx="10" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <rect x="30" y="576" width="660" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
    <text x="42" y="594" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("ميكرومتر المرآة المتحركة (اسحبه يمينًا ويسارًا، خطوة 0.05 mm)","Movable mirror micrometer (drag it left and right, step 0.05 mm)")}</text>
    ${microTicks}
    <line x1="420" y1="598" x2="420" y2="624" stroke="#f0b93e" stroke-width="2.4"/>
    <text x="678" y="618" text-anchor="end" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">mm</text>
    <text x="42" y="618" font-size="9.5" fill="#aeb9c4">${T("أفضل رؤية عند ","best visibility at ")}x0 = ${u.x0.toFixed(2)} mm</text>
    ${OK.knob({p:P,x:664,y:602,r:9,rot:u.mx*720})}
    ${OK.screw(44,586,2.4,30,P)}${OK.screw(676,586,2.4,115,P)}
   </g>`;
}
function buildLaserBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate benches saved by earlier builds into the
     redesigned shape, preserving each unit's hidden values;
     readings from the old two-distance / single-travel
     method do not convert into diameter and visibility
     tables, so those tables start empty. */
  if(!Array.isArray(b.units)){
    const u0={th:b.th!=null?b.th:10.5,D0:b.D0!=null?b.D0:3,x0:b.x0!=null?b.x0:3,T:b.T!=null?b.T:3};
    u0.Lc=2*u0.T;
    b.units=[Object.assign(lzGenUnit(),u0),lzGenUnit(),lzGenUnit()];
    b.ix=0;
    delete b.th;delete b.D0;delete b.x0;delete b.T;delete b.Lc;delete b.dist;delete b.edge;delete b.marker;delete b.rec;delete b.mx;delete b.clearX;delete b.washX;delete b.tab;delete b.L1;delete b.L2;
  }
  b.units.forEach(u=>{
    if(!Array.isArray(u.rows))u.rows=[];
    if(!Array.isArray(u.vrows))u.vrows=[];
    if(u.L==null||LAB_LZ.LS.indexOf(u.L)<0)u.L=0.50;
    if(u.mkL==null)u.mkL=-6.0;
    if(u.mkR==null)u.mkR=6.0;
    if(!u.selMk)u.selMk="L";
    if(u.mx==null)u.mx=u.x0;
    delete u.dist;delete u.edge;delete u.marker;delete u.rec;delete u.clearX;delete u.washX;
  });
  delete b.L1;delete b.L2;
  if(b.power===undefined)b.power=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(b.target!=="E"&&b.target!=="V")b.target="E";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="lzState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="lzScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة الليزر والتماسك: اضغط جسم الليزر للطاقة، واسحب الشاشة على السكة بين محطات المسافة من 0.5 إلى 3.5 متر، واسحب علامتي القياس بيدك على حافتي البقعة في منظر الشاشة الأمامي وسجّل القطر عند كل مسافة، واسحب عربة مرآة مايكلسون أو شريط الميكرومتر المكبر وسجّل رؤية الأهداب عند انتقالات عدة، وبدّل الوحدة من قائمة العينات في الدوك واختر المرحلة والمسافة والعلامة من القائمة الجانبية، واستخدم الأسهم للضبط الدقيق","The laser and coherence workspace: tap the laser body for power, drag the screen on the rail between the distance stations from 0.5 to 3.5 metres, drag the two measuring markers by hand onto the two edges of the spot in the front view of the screen and record the diameter at each distance, drag the Michelson mirror carriage or the magnified micrometer strip and record the fringe visibility at several travels, switch the unit from the dock sample popover and choose the stage, distance and marker in the side menu, and use the arrow keys for fine adjustment")}"><svg id="lz2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة ليزر وتماسك واقعية: ليزر موصول بمصدر طاقته على سكة مدرجة بالمتر وشاشة منزلقة بين محطات مسافة معلّمة، ومنظر أمامي للشاشة ببقعة الليزر ومسطرة مليمترية وعلامتي قياس، ومقياس تداخل مايكلسون على طاولة بصرية بمقسّم شعاع ومرآة ثابتة ومرآة متحركة على عربة ونافذة أهداب رؤيتها هي رؤية النموذج نفسها، وعداد أنالوج، وشريط ميكرومتر مكبر عند موضع المرآة الواقف","A realistic laser and coherence bench: a laser cabled to its power supply on a rail graduated in metres with a screen sliding between marked distance stations, a front view of the screen with the laser spot, a millimetre ruler and two measuring markers, a Michelson interferometer on an optical table with a beam splitter cube, a fixed mirror, a movable mirror on a carriage and a fringe window whose visibility is the model visibility itself, an analog meter, and a magnified micrometer strip at the standing mirror position")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="lzTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="lzRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="lzHint"></p>
   <div id="lzTblPanel" style="display:none"></div>
   <div id="lzData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#lzHint");
  const svg=q("#lz2Svg");
  const unitNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=lz2SceneInner(b);};
  const paintState=()=>{
    const u=lzUnit(b),ex=lz2Extract(b,u),V=michV(u,u.mx);
    const done=b.units.filter(uu=>lz2Extract(b,uu).ok).length;
    const tb=q("#lzTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+ex.total+")";
    const rb=q("#lzRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.target==="V"?T("تسجيل رؤية الأهداب عند هذا الانتقال","Record the fringe visibility at this travel")
      :T("تسجيل قطر البقعة عند هذه المسافة","Record the spot diameter at this distance");
    const stx=q("#lzState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id47=T("وحدة الليزر ","laser unit ")+unitNames[b.ix||0]+"/3";
        const rec47=T("اتسجل: أقطار محسوبة ","Recorded: counted diameters ")+ex.dCount+"/"+LAB_LZ.NEED_D+T(" · رؤى محسوبة "," · counted visibilities ")+ex.vCount+"/"+LAB_LZ.NEED_V+T(" · وحدات مكتملة "," · completed units ")+done+"/3.";
        let step47,nxt47;
        if(ex.ok){
          step47=T("الخطوة: ","Step: ")+id47+T(": جدولاها مكتملان والرسمان والاستخراج مفتوحون.",": its two tables are complete and the graphs and extraction are open.");
          nxt47=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(!b.power){
          step47=T("الخطوة: ","Step: ")+id47+T("، انحرافها وطول تماسكها مخفيان حتى استخراجها · الليزر مطفأ.",", its divergence and coherence length hidden until its extraction · the laser is off.");
          nxt47=T("شغّل الليزر بضغط جسمه في المشهد.","Switch the laser on by tapping its body in the scene.");
        }else if(b.target==="V"){
          step47=T("الخطوة: ","Step: ")+id47+T(" · اقرأ انتقال مرآة مايكلسون من الميكرومتر والرؤية من إبرة العداد واكتبهما عند التسجيل"," · read the Michelson mirror travel on the micrometer and the visibility on the meter needle and type both when recording")+".";
          nxt47=T("سجّل الرؤية هنا، ثم حرّك المرآة إلى انتقال آخر وكرر: ست رؤى محسوبة على الأقل بمدى انتقال 2.5 mm على الأقل حتى تهبط الرؤية إلى الربع أو أقل، فميل خط الرؤية وتقاطعه يعطيان طول التماسك.","Record the visibility here, then move the mirror to another travel and repeat: at least six counted visibilities spanning at least 2.5 mm of travel, until the visibility falls to a quarter or less, for the slope and intercept of the visibility line give the coherence length.");
        }else{
          step47=T("الخطوة: ","Step: ")+id47+T(" · الشاشة عند "," · the screen stands at ")+"L = "+u.L.toFixed(2)+" m"+T("، اقرأ العلامتين على مسطرة الشاشة واكتب القطر عند التسجيل.",", read the two markers on the screen ruler and type the diameter when recording.");
          nxt47=T("حاذِ العلامتين على حافتي البقعة حيث يخبو التوهج وسجّل القطر، ثم اسحب الشاشة إلى محطة المسافة التالية وكرر حتى ستة أقطار محسوبة على الأقل، فميل خط القطر ضد المسافة هو الانحراف.","Align the two markers on the two edges of the spot, where the glow fades out, and record the diameter, then drag the screen to the next distance station and repeat until at least six counted diameters, for the slope of the line of diameter against distance is the divergence.");
        }
        stx.textContent=step47+"\n"+rec47+"\n"+T("اللي جاي: ","Next: ")+nxt47;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintLaserData(session);};
  session._lzPaint=paintAll;
  const fitUnit=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    paintAll();
    const u=lzUnit(b),ex=lz2Extract(b,u);
    hint.textContent=T("ركّبت وحدة الليزر ","You fitted laser unit ")+unitNames[ix]+T(": أقطارها المحسوبة "," : its counted diameters are ")+ex.dCount+T(" ورؤاها المحسوبة "," and its counted visibilities ")+ex.vCount+T(" كما تركتها، وتغيّرت البقعة والأهداب إلى قيم هذه الوحدة. قراءات الوحدات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , exactly as you left them, and the spot and the fringes moved to the values of this unit. The readings of the other units are preserved exactly as they are and never mix.");
  };
  session._orbFitSample=fitUnit;
  session._orbMenuControls=()=>{
    const u=lzUnit(b),ex=lz2Extract(b,u),V=michV(u,u.mx);
    return [
      {title:T("المرحلة","Stage"),
       options:[
         {label:T("قطر البقعة عند مسافة","Spot diameter at a distance"),
          sub:"L = "+u.L.toFixed(2)+" m · "+T("محسوب ","counted ")+ex.dCount+"/"+LAB_LZ.NEED_D,
          on:b.target==="E"},
         {label:T("رؤية الأهداب عند انتقال","Fringe visibility at a travel"),
          sub:T("محسوب ","counted ")+ex.vCount+"/"+LAB_LZ.NEED_V,
          on:b.target==="V"}],
       pick:i=>{
         if(session.finished)return;
         const k=i===0?"E":"V";
         if(k!==b.target){b.target=k;paintAll();}
       }},
      {title:T("مسافة الشاشة L","Screen distance L"),
       options:LAB_LZ.LS.map(L=>({label:L.toFixed(2)+" m",
         sub:u.rows.some(r=>r.L===L&&r.counted)?T("قطرها محسوب","diameter counted"):u.rows.some(r=>r.L===L)?T("مستبعد: أعد المحاذاة","excluded: realign"):"",
         on:u.L===L})),
       pick:i=>{if(session.finished)return;u.L=LAB_LZ.LS[i];b.target="E";paintAll();}},
      {title:T("علامة القياس","Measuring marker"),
       options:[
         {label:T("العلامة اليسرى","Left marker"),sub:T("على مسطرة الشاشة","on the screen ruler"),on:u.selMk==="L"},
         {label:T("العلامة اليمنى","Right marker"),sub:T("على مسطرة الشاشة","on the screen ruler"),on:u.selMk==="R"}],
       pick:i=>{if(session.finished)return;u.selMk=i===0?"L":"R";b.target="E";paintAll();}},
      {title:T("الوحدة المركّبة","Mounted unit"),
       lines:[T("ليزر ","Laser ")+unitNames[b.ix||0]+"/3",
         "x0 = "+u.x0.toFixed(2)+" mm · L = "+u.L.toFixed(2)+" m",
         T("أقطار محسوبة ","Counted diameters ")+ex.dCount+"/"+LAB_LZ.NEED_D+T(" · رؤى محسوبة "," · counted visibilities ")+ex.vCount+"/"+LAB_LZ.NEED_V]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#lzTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#lzTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*s)/2,oy=(r.height-640*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const setMarker=(side,x)=>{
    const u=lzUnit(b);
    const v=Math.max(-45,Math.min(45,Math.round(((x-360)/1.7)*10)/10));
    if(side==="L")u.mkL=v;else u.mkR=v;
    u.selMk=side;b.target="E";
  };
  const setMx=v=>{
    const u=lzUnit(b);
    u.mx=+Math.max(u.x0,Math.min(lzMxMax(u),Math.round(v/0.05)*0.05)).toFixed(2);
  };
  const nearestL=x=>{
    const raw=(x-120)/144;let best=LAB_LZ.LS[0];
    LAB_LZ.LS.forEach(L=>{if(Math.abs(L-raw)<Math.abs(best-raw))best=L;});
    return best;
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),u=lzUnit(b);
    if(p.x>=30&&p.x<=98&&p.y>=118&&p.y<=194){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("يعمل الليزر: الشعاع والبقعة والأهداب ظاهرة الآن، ويمكنك القياس والتسجيل.","The laser is on: the beam, the spot and the fringes are now showing, and you can measure and record.")
        :T("أُطفئ الليزر: لا شعاع ولا بقعة ولا أهداب، والتسجيل مرفوض حتى تشغّله من جديد. قراءاتك المسجلة محفوظة كما هي.","The laser is off: no beam, no spot and no fringes, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    const scrX=120+u.L*144;
    if(p.x>=scrX-26&&p.x<=scrX+26&&p.y>=104&&p.y<=196){
      drag={role:"screen",pid:e.pointerId,off:p.x-scrX};b.target="E";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
      return;
    }
    if(p.x>=110&&p.x<=690&&p.y>=136&&p.y<=196){
      u.L=nearestL(p.x);b.target="E";paintAll();
      return;
    }
    if(p.x>=185&&p.x<=535&&p.y>=192&&p.y<=388){
      const xL=360+u.mkL*1.7,xR=360+u.mkR*1.7;
      const side=Math.abs(p.x-xL)<=Math.abs(p.x-xR)?"L":"R";
      drag={role:"marker",side:side,pid:e.pointerId,off:p.x-(side==="L"?xL:xR)};
      u.selMk=side;b.target="E";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    const mirY=452-(u.mx-u.x0)*6;
    if(p.x>=214&&p.x<=294&&p.y>=Math.max(390,mirY-30)&&p.y<=mirY+28){
      drag={role:"mirror",pid:e.pointerId,y:p.y,mx:u.mx};b.target="V";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
      return;
    }
    if(p.x>=30&&p.x<=690&&p.y>=576&&p.y<=628){
      drag={role:"micro",pid:e.pointerId,x:p.x,mx:u.mx};b.target="V";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
      return;
    }
  });
  const applyDrag=p=>{
    const u=lzUnit(b);
    if(drag.role==="marker"){setMarker(drag.side,p.x-drag.off);paintSoon();}
    else if(drag.role==="screen"){u.L=nearestL(p.x-drag.off);paintSoon();}
    else if(drag.role==="mirror"){setMx(drag.mx-(p.y-drag.y)/6);paintSoon();}
    else if(drag.role==="micro"){setMx(drag.mx-(p.x-drag.x)/6*0.05);paintSoon();}
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyDrag(p);}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#lzScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const u=lzUnit(b),d=up?1:-1;
    if(b.target==="V")setMx(u.mx+d*0.05);
    else if(e.shiftKey){
      const i=LAB_LZ.LS.indexOf(u.L);
      u.L=LAB_LZ.LS[Math.max(0,Math.min(LAB_LZ.LS.length-1,i+d))];
    }else{
      const key=u.selMk==="L"?"mkL":"mkR";
      u[key]=Math.max(-45,Math.min(45,Math.round((u[key]+d*0.1)*10)/10));
    }
    paintAll();
  });
  q("#lzRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const u=lzUnit(b);
    if(!b.power){hint.textContent=T("الليزر مطفأ: لا بقعة ولا أهداب لتُقاس. شغّل الليزر بضغط جسمه في المشهد أولًا.","The laser is off: there is no spot and no fringes to measure. Switch the laser on by tapping its body in the scene first.");return;}
    if(b.target==="V"){
      typeRec([
        {title:"Mirror travel Δx",unit:"mm",min:0,max:10,_true:Math.round((u.mx-u.x0)*100)/100,
         hint:T("اقرأ ميكرومتر المرآة واطرح موضع أفضل رؤية المعلن x0 واكتب الانتقال بنفسك.","Read the mirror micrometer, subtract the stated best-visibility position x0, and type the travel yourself.")},
        {title:"Fringe visibility V",unit:"%",min:0,max:100,_true:Math.round(michV(u,u.mx)*100),
         hint:T("اقرأ إبرة عداد الرؤية واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the visibility meter needle and type it yourself; recorded as typed.")}],
      function(vals){
      const travel=vals[0],V=vals[1];
      const cause=(u.mx-u.x0)>=u.T-1e-9?"wash":null;
      const row={travel:travel,x:Math.round((u.x0+travel)*100)/100,V:V,counted:!cause,cause:cause};
      const ix=u.vrows.findIndex(r=>r.travel===travel);
      if(ix>=0)u.vrows[ix]=row;else u.vrows.push(row);
      u.vrows.sort((a,c)=>a.travel-c.travel);
      paintAll();
      const ex=lz2Extract(b,u);
      if(cause)hint.textContent=T("الأهداب منغسلة تمامًا هنا: رؤية صفر لا تحمل معلومة عن ميل خط الرؤية، فهي مسجلة ومستبعدة من الاستخراج. ارجع بالمرآة إلى انتقالات أصغر وسجّل الرؤية وهي تهبط.","The fringes are completely washed out here: a visibility of zero carries no information about the slope of the visibility line, so it is recorded and excluded from the extraction. Move the mirror back to smaller travels and record the visibility as it falls.");
      else hint.textContent=ex.stage2Done
        ?T("سُجّلت الرؤية عند انتقال "+travel.toFixed(2)+" mm واكتمل جدول الرؤية: رسم V ضد الانتقال مفتوح.","Visibility recorded at travel "+travel.toFixed(2)+" mm and the visibility table is complete: the graph of V against travel is open.")
        :T("سُجّلت الرؤية "+V+"٪ عند انتقال "+travel.toFixed(2)+" mm (رؤى محسوبة "+ex.vCount+" من "+LAB_LZ.NEED_V+"). حرّك المرآة إلى انتقال آخر وكرر حتى تهبط الرؤية إلى الربع أو أقل.","Visibility "+V+"% recorded at travel "+travel.toFixed(2)+" mm (counted visibilities "+ex.vCount+" of "+LAB_LZ.NEED_V+"). Move the mirror to another travel and repeat until the visibility falls to a quarter or less.");
      });
      return;
    }
    typeRec([{title:"Spot diameter D",unit:"mm",min:0.1,max:90,_true:Math.round((u.mkR-u.mkL)*10)/10,
      hint:T("اقرأ العلامتين على مسطرة الشاشة واكتب قطر البقعة بنفسك؛ يتسجل كما كتبته.","Read the two markers on the screen ruler and type the spot diameter yourself; recorded as typed.")}],
    function(vals){
    const D=vals[0];
    const trueR=laserD(u,u.L)/2;
    const cause=u.mkR<=u.mkL?"crossed"
      :(Math.abs(u.mkL+trueR)>LAB_LZ.TOL||Math.abs(u.mkR-trueR)>LAB_LZ.TOL)?"align":null;
    const row={L:u.L,D:D,mkL:u.mkL,mkR:u.mkR,counted:!cause,cause:cause};
    const ix=u.rows.findIndex(r=>r.L===u.L);
    if(ix>=0)u.rows[ix]=row;else u.rows.push(row);
    u.rows.sort((a,c)=>a.L-c.L);
    paintAll();
    const ex=lz2Extract(b,u);
    if(cause==="crossed")hint.textContent=T("العلامتان متقاطعتان: العلامة اليمنى يجب أن تقف يمين اليسرى على حافة البقعة اليمنى. القياس مستبعد من ميل الانحراف.","The markers are crossed: the right marker must stand to the right of the left one, on the right edge of the spot. The row is excluded from the divergence slope.");
    else if(cause==="align")hint.textContent=T("علامة خارج حافة البقعة: حاذِ كل علامة على حافة البقعة حيث يخبو التوهج بالضبط، فالقطر المقاس الآن ليس قطر البقعة. القياس مستبعد من ميل الانحراف.","A marker stands off the edge of the spot: align each marker exactly on the edge of the spot, where the glow fades out, for the diameter measured now is not the diameter of the spot. The row is excluded from the divergence slope.");
    else hint.textContent=ex.stage1Done
      ?T("سُجّل القطر عند L = "+u.L.toFixed(2)+" m واكتمل جدول الأقطار: رسم D ضد L مفتوح.","Diameter recorded at L = "+u.L.toFixed(2)+" m and the diameter table is complete: the graph of D against L is open.")
      :T("سُجّل القطر "+D.toFixed(1)+" mm عند L = "+u.L.toFixed(2)+" m (أقطار محسوبة "+ex.dCount+" من "+LAB_LZ.NEED_D+"). اسحب الشاشة إلى محطة المسافة التالية وحاذِ العلامتين وكرر.","Diameter "+D.toFixed(1)+" mm recorded at L = "+u.L.toFixed(2)+" m (counted diameters "+ex.dCount+" of "+LAB_LZ.NEED_D+"). Drag the screen to the next distance station, align the two markers and repeat.");
    });
  };
  paintAll();
}
function paintLaserData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#lzTblPanel"),pD=stage.querySelector("#lzData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.units))return;
  const u=lzUnit(b),ex=lz2Extract(b,u);
  const unitNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدولا وحدة الليزر ","Tables of laser unit ")}<b>${T("ليزر ","Laser ")}${unitNames[b.ix||0]}</b>${T(". علامتا الشاشة تُقرآن لأقرب "," . The two screen markers are read to the nearest ")}<b dir="ltr">0.1 mm</b>${T("، والميكرومتر أصغر قراءة له "," and the micrometer has a least count of ")}<b dir="ltr">0.05 mm</b>${T("، ورؤية الأهداب تُقرأ لأقرب واحد بالمئة على العداد. انحراف هذه الوحدة وطول تماسكها مخفيان. الاستخراج يحتاج ستة أقطار محسوبة بمدى مسافة مترين على الأقل، وست رؤى محسوبة بمدى انتقال 2.5 mm على الأقل تهبط فيها الرؤية إلى الربع أو أقل."," , and the fringe visibility is read to the nearest percent on the meter. The divergence and coherence length of this unit are hidden. The extraction needs six counted diameters spanning at least two metres of distance, and six counted visibilities spanning at least 2.5 mm of travel in which the visibility falls to a quarter or less.")}</p>`;
  th+=`<h3 style="margin-top:14px">${T("قطر البقعة ضد مسافة الشاشة","Spot diameter against screen distance")}</h3>
   <table class="tt"><thead><tr><th>${T("مسافة الشاشة L (m)","Screen distance L (m)")}</th><th>${T("العلامة اليسرى (mm)","Left marker (mm)")}</th><th>${T("العلامة اليمنى (mm)","Right marker (mm)")}</th><th>${T("قطر البقعة D (mm)","Spot diameter D (mm)")}</th><th>${T("الحالة","Status")}</th></tr></thead><tbody>`;
  if(!u.rows.length)th+=`<tr><td colspan="5">${T("لا أقطار بعد: حاذِ العلامتين على حافتي البقعة وسجّل عند كل محطة مسافة.","No diameters yet: align the two markers on the two edges of the spot and record at each distance station.")}</td></tr>`;
  u.rows.forEach(r=>{
    const stat=r.counted?T("محسوب","counted"):r.cause==="crossed"?T("مستبعد: علامتان متقاطعتان","excluded: markers crossed"):T("مستبعد: علامة خارج حافة البقعة","excluded: a marker off the spot edge");
    th+=`<tr><td dir="ltr">${r.L.toFixed(2)}</td><td dir="ltr">${r.mkL.toFixed(1)}</td><td dir="ltr">${r.mkR.toFixed(1)}</td><td dir="ltr">${r.D.toFixed(1)}</td><td>${stat}</td></tr>`;
  });
  th+=`</tbody></table>`;
  th+=`<h3 style="margin-top:14px">${T("رؤية الأهداب ضد انتقال المرآة","Fringe visibility against mirror travel")}</h3>
   <table class="tt"><thead><tr><th>${T("قراءة الميكرومتر x (mm)","Micrometer reading x (mm)")}</th><th>${T("الانتقال Δx من أفضل رؤية (mm)","Travel Δx from best visibility (mm)")}</th><th>${T("رؤية الأهداب V (٪)","Fringe visibility V (%)")}</th><th>${T("الحالة","Status")}</th></tr></thead><tbody>`;
  if(!u.vrows.length)th+=`<tr><td colspan="4">${T("لا رؤى بعد: سجّل الرؤية عند أفضل رؤية (انتقال صفر، V = 100٪) ثم عند انتقالات متزايدة وهي تهبط.","No visibilities yet: record the visibility at best visibility (zero travel, V = 100%), then at increasing travels as it falls.")}</td></tr>`;
  u.vrows.forEach(r=>{
    const stat=r.counted?T("محسوب","counted"):T("مستبعد: انغسال تام، رؤية صفر","excluded: fully washed out, zero visibility");
    th+=`<tr><td dir="ltr">${r.x.toFixed(2)}</td><td dir="ltr">${r.travel.toFixed(2)}</td><td dir="ltr">${r.V}</td><td>${stat}</td></tr>`;
  });
  th+=`</tbody></table>
   <p class="small" style="margin:6px 0 0">${T("موضع أفضل رؤية المعلن لهذه الوحدة: ","The stated best visibility position of this unit: ")}<b dir="ltr">x0 = ${u.x0.toFixed(2)} mm</b></p>`;
  if((u.rows.length||u.vrows.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="lzClearUnit" style="margin-top:8px;min-height:44px">${T("مسح قراءات هذه الوحدة والبدء من جديد","Clear the readings of this unit and start afresh")}</button>`;
  pT.innerHTML=th;
  const clrU=pT.querySelector("#lzClearUnit");
  if(clrU)clrU.onclick=()=>{u.rows=[];u.vrows=[];if(session._lzPaint)session._lzPaint();};
  /* ----- graphs and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسمان والاستخراج","Graphs and extraction")} · ${T("ليزر ","Laser ")}${unitNames[b.ix||0]}${T(" : قطر البقعة ضد المسافة وميله الانحراف، ورؤية الأهداب ضد الانتقال وتقاطعها طول التماسك"," : spot diameter against distance, its slope the divergence, and fringe visibility against travel, its intercept the coherence length")}</h3>`;
  if(ex.dPts.length){
    out+=labPlot12(ex.dPts,{prefix:"lzG",aria:T("رسم قطر البقعة المحسوب مقابل مسافة الشاشة من قراءاتك، مع خط أفضل مطابقة وميله انحرافك","Graph of your counted spot diameter against screen distance, from your own readings, with the best fit line whose slope is your divergence"),xTitle:T("مسافة الشاشة L (m)","Screen distance L (m)"),yTitle:T("قطر البقعة D (mm)","Spot diameter D (mm)"),xMin:0,xMax:4,yMin:0,yMax:80,fit:(ex.stage1Done&&ex.dFit)?{slope:ex.dFit.slope,inter:ex.dFit.inter}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("النقاط أقطارك المحسوبة عند محطات المسافة، والخط أفضل مطابقة لها: ميله انحرافك، وتقاطعه مع محور القطر هو قطر البقعة الابتدائي عند فتحة الليزر، فالخط لا يُجبَر على المرور بنقطة الأصل.","The points are your counted diameters at the distance stations, and the line is their best fit: its slope is your divergence, and where it meets the diameter axis is the starting diameter of the spot at the laser aperture, so the line is not forced through the origin.")}</p>`;
  }
  if(ex.vPts.length){
    out+=labPlot12(ex.vPts,{prefix:"lzV",aria:T("رسم رؤية الأهداب المحسوبة مقابل انتقال المرآة من قراءاتك، مع خط أفضل مطابقة الهابط إلى الصفر عند انتقال الانغسال","Graph of your counted fringe visibility against mirror travel, from your own readings, with the best fit line falling to zero at the washout travel"),xTitle:T("انتقال المرآة Δx (mm)","Mirror travel Δx (mm)"),yTitle:T("رؤية الأهداب V (٪)","Fringe visibility V (%)"),xMin:0,xMax:6.5,yMin:0,yMax:110,fit:(ex.stage2Done&&ex.vFit)?{slope:ex.vFit.slope,inter:ex.vFit.inter}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("النقاط رؤاك المحسوبة عند انتقالاتك، والخط أفضل مطابقة لهبوطها: تقاطعه مع محور الانتقال هو انتقال الانغسال، وضعفه طول تماسكك.","The points are your counted visibilities at your travels, and the line is the best fit of their falloff: where it meets the travel axis is the washout travel, and twice that is your coherence length.")}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(!ex.stage1Done)miss.push(T("أقطار محسوبة ","counted diameters ")+ex.dCount+"/"+LAB_LZ.NEED_D+T(" بمدى "," spanning ")+ex.spanL.toFixed(1)+" m");
    if(!ex.stage2Done)miss.push(T("رؤى محسوبة ","counted visibilities ")+ex.vCount+"/"+LAB_LZ.NEED_V+T(" بمدى انتقال "," spanning ")+ex.spanV.toFixed(2)+" mm"+(ex.minV!=null?T(" وأدنى رؤية "," with lowest visibility ")+ex.minV+"%":""));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين يكتمل الجدولان لهذه الوحدة. الناقص الآن: ","The extraction opens when both tables are complete for this unit. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=`<h3 style="margin-top:14px">${T("الاستخراج","Extraction")}</h3>
   <div class="lab-extract">`;
  ex.dRows.forEach((r,i)=>{
    out+=`<div class="lab-xrow"><span>${T("نقطة القطر ","Diameter point ")}${i+1}${T(": عند L = "," : at L = ")}${r.L.toFixed(2)} m${T(" علامتاك عند "," your markers stood at ")}${r.mkL.toFixed(1)} / ${r.mkR.toFixed(1)} mm</span><b dir="ltr">D = ${r.mkR.toFixed(1)} − (${r.mkL.toFixed(1)}) = ${r.D.toFixed(1)} mm</b></div>`;
  });
  out+=`<div class="lab-xrow"><span>${T("ميل خط القطر ضد المسافة بأفضل مطابقة عبر نقاطك كلها، وهو الانحراف لأن D تساوي D0 زائد θL","The slope of the line of diameter against distance, best fitted through all your points, which is the divergence because D equals D0 plus theta L")}</span><b dir="ltr">θ = slope = ${ex.thHat.toFixed(2)} mm/m = ${ex.thHat.toFixed(2)} mrad</b></div>
     <div class="lab-xrow"><span>${T("تقاطع الخط مع محور القطر: قطر البقعة الابتدائي عند الفتحة","Where the line meets the diameter axis: the starting diameter of the spot at the aperture")}</span><b dir="ltr">D0 = ${ex.dFit.inter.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("الانحراف المقبول ونسبة خطأ انحرافك","Accepted divergence and the percentage error of your divergence")}</span><b dir="ltr">${u.th.toFixed(1)} mrad · ${ex.divErr.toFixed(2)}%</b></div>`;
  ex.vRows.forEach((r,i)=>{
    out+=`<div class="lab-xrow"><span>${T("نقطة الرؤية ","Visibility point ")}${i+1}${T(": عند انتقال "," : at travel ")}Δx = ${r.travel.toFixed(2)} mm</span><b dir="ltr">V = ${r.V}%</b></div>`;
  });
  out+=`<div class="lab-xrow"><span>${T("ميل خط الرؤية ضد الانتقال بأفضل مطابقة عبر نقاطك كلها","The slope of the line of visibility against travel, best fitted through all your points")}</span><b dir="ltr">slope = ${ex.vFit.slope.toFixed(2)} %/mm, V(0) = ${ex.vFit.inter.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("انتقال الانغسال: تقاطع خط الرؤية مع محور الانتقال حيث تبلغ الرؤية صفرًا","The washout travel: where the visibility line meets the travel axis, at zero visibility")}</span><b dir="ltr">Δx = ${ex.vFit.inter.toFixed(1)} / ${Math.abs(ex.vFit.slope).toFixed(2)} = ${ex.travelHat.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("طول تماسكك: ضعف انتقال الانغسال، لذهاب الضوء إلى المرآة وعودته","Your coherence length: twice the washout travel, for the round trip of the light to the mirror and back")}</span><b dir="ltr">Lc = 2 × ${ex.travelHat.toFixed(2)} = ${ex.LcHat.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("طول التماسك المقبول ونسبة خطأ طول تماسكك","Accepted coherence length and the percentage error of your coherence length")}</span><b dir="ltr">${u.Lc.toFixed(1)} mm · ${ex.lcErr.toFixed(2)}%</b></div>
   </div>
   <button class="btn primary block" id="laserFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine47=b.units.map((uu,i2)=>{
    const e2x=lz2Extract(b,uu);
    return T("ليزر ","Laser ")+unitNames[i2]+": "+(e2x.ok?T("مكتملة، انحرافها ","complete, its divergence ")+e2x.thHat.toFixed(2)+" mrad"+T(" بخطأ "," with an error of ")+e2x.divErr.toFixed(2)+"%":T("أقطار ","diameters ")+e2x.dCount+"/"+LAB_LZ.NEED_D+T(" · رؤى "," · visibilities ")+e2x.vCount+"/"+LAB_LZ.NEED_V);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الوحدات: ","Units progress: ")}${sumLine47}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#laserFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:47,rows:ex.dRows.map(r=>[r.L,r.D]),cols:{L:["مسافة الشاشة L (m)","Screen distance L (m)"],D:["قطر البقعة D (mm)","Spot diameter D (mm)"]},meta:{unit:unitNames[b.ix||0],diameters:ex.dCount,visibilities:ex.vCount,slope:+ex.thHat.toFixed(3),thExt:+ex.thHat.toFixed(2),thAcc:u.th,LcExt:+ex.LcHat.toFixed(1),LcAcc:u.Lc},graph:{pts:ex.dPts.map(p=>[p.x,p.y])},result:{sym:"θ",value:+ex.thHat.toFixed(2),unit:"mrad",accepted:u.th,errPct:ex.divErr}};}catch(e){}
    const explain=T(
      "قست صفتي تماسك الليزر بنفسك على وحدة الليزر "+unitNames[b.ix||0]+". في مرحلة الانحراف سحبت الشاشة على السكة بين محطات المسافة، وعند كل مسافة حاذيت علامتي القياس بيدك على حافتي البقعة وسجلت قطرها، فجاءت أقطارك المحسوبة "+AR(ex.dCount)+" أقطار بمدى مسافة "+AR(ex.spanL.toFixed(1))+" متر، ورسم القطر ضد المسافة استقام على خط ميله "+AR(ex.thHat.toFixed(2))+" مليمتر لكل متر، وهو انحرافك "+AR(ex.thHat.toFixed(2))+" ملي راديان مقابل المقبول "+AR(u.th.toFixed(1))+" ملي راديان، بنسبة خطأ "+AR(ex.divErr.toFixed(2))+"٪، وتقاطع الخط أعطى قطر البقعة الابتدائي "+AR(ex.dFit.inter.toFixed(1))+" مليمتر. وفي مرحلة التماسك سجلت رؤية الأهداب عند "+AR(ex.vCount)+" انتقالات للمرآة وهي تهبط من أفضل رؤية، فرسم الرؤية ضد الانتقال هبط على خط تقاطعه مع محور الانتقال "+AR(ex.travelHat.toFixed(2))+" مليمتر، وهو انتقال الانغسال، فجاء طول تماسكك بضعفه "+AR(ex.LcHat.toFixed(1))+" مليمتر مقابل المقبول "+AR(u.Lc.toFixed(1))+" مليمتر، بنسبة خطأ "+AR(ex.lcErr.toFixed(2))+"٪. الدرس: الانحراف تماسك مكاني تراه في نمو البقعة وميله أصدق من أي قطرين، وطول التماسك تماسك زمني تراه في هبوط الرؤية كله لا في موضع انغسال وحيد، والضعف فيه لأن الضوء يذهب إلى المرآة ويعود.",
      "You measured both coherence properties of the laser yourself, on laser unit "+unitNames[b.ix||0]+". In the divergence stage you dragged the screen along the rail between the distance stations, and at each distance you aligned the two measuring markers by hand on the two edges of the spot and recorded its diameter, giving "+ex.dCount+" counted diameters spanning "+ex.spanL.toFixed(1)+" metres; the graph of diameter against distance straightened onto a line of slope "+ex.thHat.toFixed(2)+" mm per metre, your divergence of "+ex.thHat.toFixed(2)+" mrad against the accepted "+u.th.toFixed(1)+" mrad, a percentage error of "+ex.divErr.toFixed(2)+"%, and where the line meets the diameter axis gave the starting diameter "+ex.dFit.inter.toFixed(1)+" mm. In the coherence stage you recorded the fringe visibility at "+ex.vCount+" mirror travels as it fell from best visibility, and the graph of visibility against travel fell along a line meeting the travel axis at "+ex.travelHat.toFixed(2)+" mm, the washout travel, so your coherence length, twice that, came out as "+ex.LcHat.toFixed(1)+" mm against the accepted "+u.Lc.toFixed(1)+" mm, a percentage error of "+ex.lcErr.toFixed(2)+"%. The lesson: divergence is spatial coherence seen in the growth of the spot, and its slope is more honest than any two diameters; the coherence length is temporal coherence seen in the whole falloff of the visibility, not in a single washout position, and the factor of two is because the light goes to the mirror and comes back.");
    completeExp(session.exp,ex.score,explain);
    if(session._lzPaint)session._lzPaint();
  };
}

/* ---------- Exp 47 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[47]=buildLaserBench;
window.ORB_LAB_47={meta:{id:47,engine:"2.0"},
  mount:function(session){return buildLaserBench(session);},
  paintData:function(session){return paintLaserData(session);},
  extract:lz2Extract,scene:lz2SceneInner,unit:lzUnit,gen:lzGenUnit,
  D:laserD,V:michV,mxMax:lzMxMax,LZ:LAB_LZ};
