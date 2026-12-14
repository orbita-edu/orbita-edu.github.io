/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 88 (single slit:
   laser wavelength from the width of the central maximum).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 88; it is cached by
   the browser after that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[88] = buildSldBench) and publishes
   window.ORB_LAB_88 = { meta: { id: 88, engine: "1.0" }, mount,
   paintData, extract, scene, smp, state, SLD }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31, 32 and 45 splits:
   the LAB_DEFS[88] descriptor in the Batch 49 descriptor
   block (its init runs only through startBenchLab, which the
   loader wraps, so LAB_SLD exists by the time it runs), the
   theory, quiz and numeric content for experiment 88, and
   the fs88 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind
   their existing typeof guards, exactly as the fs83, fs62,
   fs40, fs86, fs84, fs85, fs31, fs32 and fs45 shells read
   their modules' functions. Shared-helper check: the shared
   primitive filmScrew stays in index.html, as it is called
   directly by other experiments' benches (Experiment 31's
   film scenes, Experiment 32's wedge scenes and their
   flagship rebuilds, and later benches); the Exp 88 bench
   does not call it. No sld helper (LAB_SLD, sldX1, sldWTrue,
   sldFmt2, sldState, sldI, sldExtract, sldSceneSVG, sld2Smp,
   sld2StateOf, sld2IOf, sld2SceneInner, buildSldBench,
   paintSld2Data) is called directly by any other
   experiment's bench; the only readers outside this module
   are Experiment 88's own LAB_DEFS[88] init (through the
   wrapped startBenchLab), its fs88 shell and its Orbi
   guidance blocks in index.html, at run time behind their
   typeof guards, so nothing else had to stay behind for
   other benches. Everything else the bench needs from the
   platform (T, AR, feedbackBox, labPlot12, typesetInlineTex,
   completeExp, LAB_REPORT, the session object) is likewise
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

/* ---------- Exp 88 constants and the single-slit diffraction physics ---------- */
const LAB_SLD={
  LAM:632.8,              /* accepted helium-neon wavelength, nm; hidden from the learner until the extraction */
  SLITS:[0.04,0.08,0.16], /* slit cartridge widths a, mm, stated on the cartridges */
  LRANGE:[1.50,2.00],     /* travel of the screen along the optical rail, m */
  LSTEP:0.01,             /* rail step, m: the distance L is read on the rail scale to the nearest centimetre */
  CSTEP:0.05,             /* cursor step on the screen millimetre ruler, mm */
  TOL:0.05,               /* stated placement tolerance, mm: a cursor counts as standing on a first-minimum edge only within this of it, one cursor step */
  SECOND_TOL:0.3,         /* recognition window, mm, for cursors standing on the second minima instead of the first */
  RUNS:6,                 /* stated counted runs at distinct distances with one fixed slit that the extraction needs */
  MAXRUNS:16              /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below (the space
     crosses all three slit cartridges with all 51 reachable
     rail distances and every cursor reading at the 0.05 mm
     instrument granularity that a perfect learner could record,
     both steps at an exact tie): the worst extraction error of
     a perfect learner over every set of five or more distinct
     distances is 0.335 percent (slit 0.16 mm, confirmed both by
     an exact subset optimiser and by brute force over all
     2,349,060 five-distance subsets per slit); a learner whose
     every cursor stands at one edge of the stated 0.05 mm
     tolerance, all pushed the same way, stays within 2.495
     percent on the fit and 2.528 percent on any single run, all
     inside the standing 3.5 percent rule. The gates that keep
     the fit honest are the ones stated on the bench: at least
     five counted runs at five different distances with one
     fixed slit; a run recorded with the room lights on is
     excluded, because the washed-out pattern has no honestly
     locatable minima; a run whose cursors stand on the second
     minima is excluded as a misidentified central maximum; a
     run with a cursor off its first-minimum edge beyond the
     tolerance is excluded with the misplaced cursor named; and
     with the laser off or its shutter closed there is no
     pattern at all, so recording is impossible. */
};
/* Half width of the central maximum: the position of a first
   minimum on the screen, in mm, for slit a (mm) and screen
   distance L (m): x1 = lambda L / a with lambda in mm. */
function sldX1(a,L){return LAB_SLD.LAM*1e-6*(L*1000)/a;}
function sldWTrue(a,L){return 2*sldX1(a,L);}
function sldFmt2(v){return (Math.round(v*100)/100).toFixed(2);}
/* The live state of the bench: whether any pattern exists at
   all (laser power on and shutter open), the true positions of
   the first and second minima for the mounted slit and the
   standing screen distance, and the sinc-squared intensity at
   any point x of the screen. With the room lights on the
   pattern is washed out: its contrast collapses onto a bright
   background, so no minimum can be located honestly. */
function sldState(b){
  const on=b.power&&b.shutter;
  /* Per-session reading scatter: the first minimum at a
     distance stands a small seeded factor from its true
     place, per slit and distance; the drawn pattern, the
     cursor gate and the record all read this one width. */
  const x1=sldX1(b.slit,b.L)*(1+((typeof orbScatter==="function")?orbScatter("sld88:"+b.slit+":"+b.L,0.004):0));
  return {on:on,x1:x1,x2:2*x1,W:2*x1};
}
function sldI(b,x){
  const beta=Math.PI*x/sldState(b).x1;
  if(Math.abs(beta)<1e-9)return 1;
  const s=Math.sin(beta)/beta;return s*s;
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (recorded with the room lights on, recorded with the
   cursors on the second minima, or recorded with a cursor off
   its first-minimum edge), groups the counted runs by the slit
   they were taken with, keeps the slit group holding the most
   distinct distances, averages repeated runs at one distance,
   and fits the line of theory through the origin to the points
   of the central maximum width W against the distance L: the
   fitted slope is the sum of W times L over the sum of L
   squared, the slope equals 2 lambda over a, and the
   wavelength is the slope times a over 2, compared with the
   accepted helium-neon value, 632.8 nm. */
function sldExtract(runs){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={a:r.a,L:r.L,W:r.W,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const bySlit={};
  counted.forEach(r=>{(bySlit[r.a]=bySlit[r.a]||[]).push(r);});
  let bestA=null,bestPts=null;
  Object.keys(bySlit).map(Number).forEach(a=>{
    const map={};
    bySlit[a].forEach(r=>{(map[r.L]=map[r.L]||[]).push(r.W);});
    const Ls=Object.keys(map).map(Number).sort((x,y)=>x-y);
    const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
    const pts=Ls.map(L=>({L:L,W:mean(map[L])}));
    if(!bestPts||pts.length>bestPts.length||(pts.length===bestPts.length&&bySlit[a].length>bySlit[bestA].length)){bestA=a;bestPts=pts;}
  });
  const gates={counted:counted.length,distinct:bestPts?bestPts.length:0,need:LAB_SLD.RUNS,slit:bestA,
    lights:excluded.some(r=>r.cause==="lights"),second:excluded.some(r=>r.cause==="second"),edge:excluded.some(r=>r.cause==="edge")};
  if(!bestPts||bestPts.length<LAB_SLD.RUNS)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:bestPts||[]};
  let sxy=0,sxx=0;
  bestPts.forEach(p=>{sxy+=p.W*p.L;sxx+=p.L*p.L;});
  const slope=sxy/sxx;
  const lam=500*slope*bestA;
  const err=Math.abs(lam-LAB_SLD.LAM)/LAB_SLD.LAM*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:bestPts,slope:slope,lam:lam,sxy:sxy,sxx:sxx,err:err};
}
/* The bench scene, in two parts. Above: the optical rail from
   the side, the helium-neon laser, the mounted slit cartridge,
   the light cone and the screen carriage the learner drags
   along the rail, with a magnified strip of the rail scale in
   centimetres under it, the distance read by eye and never
   shown digitally. Below: the face of the screen, the live
   sinc-squared diffraction pattern drawn from the real
   profile (minima exactly where the physics puts them), the
   intensity curve above it, the two draggable cursors, and the
   millimetre ruler the width is read from. */
function sldSceneSVG(b){
  const st=sldState(b);
  const pxPerMm=328/140, pxS=mm=>180+mm*pxPerMm;
  const sx=150+(b.L-LAB_SLD.LRANGE[0])*360;
  const railX=L=>16+(L-1.40)/0.70*328;
  let status="";
  if(!b.power){
    status=T("الليزر مطفأ من زر «الطاقة»: لا نمط على الشاشة أصلًا والتسجيل مستحيل في هذه الحالة. شغّل طاقة الليزر أولًا.","The laser is off at the power button: there is no pattern on the screen at all and recording is impossible in this state. Switch the laser power on first.");
  }else if(!b.shutter){
    status=T("مصراع الليزر مغلق من زر «مصراع الليزر»: الشعاع محجوب فلا نمط على الشاشة والتسجيل مستحيل في هذه الحالة. افتح المصراع أولًا.","The laser shutter is closed at the laser shutter button: the beam is blocked, so there is no pattern on the screen and recording is impossible in this state. Open the shutter first.");
  }else if(b.lights){
    status=T("إضاءة الغرفة مضاءة: النمط على وجه الشاشة باهت مغسول، وحافتا الصفرين الأولين غير قابلتين للتحديد بصدق، وأي قياس تسجّله الآن يُستبعد من الاستخراج بهذا السبب المعلن. أطفئ إضاءة الغرفة من زر «إضاءة الغرفة» ثم حدّد الحافتين بالمؤشرين.","The room lights are on: the pattern on the face of the screen is washed out and faded, and the edges of the two first minima cannot be located honestly, and any run you record now is excluded from the extraction for this stated cause. Switch the room lights off at the room lights button, then locate the two edges with the cursors.");
  }else{
    status=T("النمط حي على وجه الشاشة: اسحب الشاشة على السكة إلى مسافة L من اختيارك واقرأها بعينك من مسطرة السكة المكبرة، ثم اسحب المؤشرين حتى يقف كل منهما على حافة صفر أول من صفرَي النطاق المركزي العريض، واقرأ العرض W بينهما من مسطرة الملليمتر أسفل النمط، واكتب قراءتيك وسجّل.","The pattern is live on the face of the screen: drag the screen along the rail to a distance L of your choice and read it with your eye from the magnified rail scale, then drag the two cursors until each stands on the edge of a first minimum of the broad central maximum, read the width W between them from the millimetre ruler under the pattern, type your two readings, and record.");
  }
  /* side view */
  let side="";
  side+=`<rect x="14" y="44" width="34" height="32" rx="3" fill="${b.power?"#e5484d":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.4"/>`;
  side+=`<circle cx="48" cy="60" r="3.4" fill="${b.power?"#ff6b6b":"var(--muted)"}"/>`;
  side+=`<text class="ins-num-sm" x="31" y="92" text-anchor="middle" style="font-size:9px">${T("ليزر هيليوم نيون","He-Ne laser")}</text>`;
  if(st.on){
    const hy=Math.max(6,Math.min(30,st.x1*0.9));
    side+=`<polygon points="66,57 66,63 ${sx.toFixed(1)},${(60-hy).toFixed(1)} ${sx.toFixed(1)},${(60+hy).toFixed(1)}" fill="#e5484d" opacity="0.13"/>`;
    side+=`<line x1="48" y1="60" x2="${sx.toFixed(1)}" y2="60" stroke="#e5484d" stroke-width="1.2" opacity="0.55"/>`;
  }
  side+=`<rect x="62" y="36" width="8" height="48" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.4"/>`;
  side+=`<rect x="64.6" y="55" width="2.8" height="10" fill="var(--surface)"/>`;
  side+=`<text class="ins-num-sm" x="66" y="100" text-anchor="middle" style="font-size:9px">${T("الشق ","Slit ")}<tspan dir="ltr">a = ${sldFmt2(b.slit)} mm</tspan></text>`;
  side+=`<line x1="56" y1="106" x2="348" y2="106" stroke="var(--ink)" stroke-width="2"/>`;
  for(let cm=150;cm<=200;cm+=5){const x=150+(cm/100-LAB_SLD.LRANGE[0])*360;side+=`<line x1="${x.toFixed(1)}" y1="106" x2="${x.toFixed(1)}" y2="${cm%10===0?114:111}" stroke="var(--ink)" stroke-width="0.9"/>`;}
  side+=`<rect x="${(sx-4).toFixed(1)}" y="38" width="8" height="68" fill="#f4f6f8" stroke="var(--ink)" stroke-width="1.6"/>`;
  side+=`<rect id="sldScrHit" x="${(sx-17).toFixed(1)}" y="30" width="34" height="82" fill="rgba(0,0,0,0)" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="${T("الشاشة على السكة: اسحبها بيدك يمينًا ويسارًا على السكة لتغيير مسافتها L عن الشق، أو ركّز عليها واستخدم الأسهم لتحريكها سنتيمترًا في كل ضغطة","The screen on the rail: drag it by hand right and left along the rail to change its distance L from the slit, or focus it and use the arrow keys to move it one centimetre per press")}"/>`;
  const sxLbl=Math.max(70,Math.min(290,sx));
  side+=`<text class="ins-num-sm" x="${sxLbl.toFixed(1)}" y="26" text-anchor="middle" style="font-size:9px">${T("الشاشة: اسحبها على السكة","Screen: drag it along the rail")}</text>`;
  /* magnified rail scale */
  let rail=`<text class="ins-num-sm" x="16" y="132">${T("مسطرة السكة مكبرة (بالسنتيمتر): اقرأ موضع الشاشة عند العلامة الخضراء","The rail scale, magnified (in centimetres): read the position of the screen at the teal mark")}</text>`;
  rail+=`<line x1="16" y1="148" x2="344" y2="148" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let cm=140;cm<=210;cm++){
    const x=railX(cm/100),h=cm%10===0?11:(cm%5===0?8:5);
    rail+=`<line x1="${x.toFixed(1)}" y1="148" x2="${x.toFixed(1)}" y2="${148+h}" stroke="var(--ink)" stroke-width="${cm%10===0?1.2:0.8}"/>`;
    if(cm%10===0)rail+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="172" text-anchor="middle" style="font-size:9px" dir="ltr">${cm}</text>`;
  }
  const mx=railX(b.L);
  rail+=`<line x1="${mx.toFixed(1)}" y1="138" x2="${mx.toFixed(1)}" y2="162" stroke="var(--teal)" stroke-width="1.8"/><polygon points="${(mx-5).toFixed(1)},138 ${(+mx+5).toFixed(1)},138 ${mx.toFixed(1)},145" fill="var(--teal)"/>`;
  /* screen face */
  let face=`<text class="ins-num-sm" x="16" y="192">${T("وجه الشاشة: نمط الحيود الحي ومنحنى شدته ومسطرة الملليمتر","Face of the screen: the live diffraction pattern, its intensity curve and the millimetre ruler")}</text>`;
  let curve="";
  if(st.on){
    let d="";
    for(let mm=-70;mm<=70;mm+=1){
      const I=b.lights?0.30*sldI(b,mm):sldI(b,mm);
      const X=pxS(mm),Y=238-I*34;
      d+=(mm===-70?"M":"L")+X.toFixed(1)+" "+Y.toFixed(1)+" ";
    }
    curve=`<path d="${d}" fill="none" stroke="#e5484d" stroke-width="1.6" opacity="${b.lights?0.45:0.9}"/>`;
  }
  face+=`<line x1="16" y1="238" x2="344" y2="238" stroke="var(--ink)" stroke-width="0.9"/>${curve}`;
  face+=`<rect x="16" y="244" width="328" height="30" fill="${b.lights?"#d7dde2":"#191114"}"/>`;
  if(st.on){
    let slices="";
    for(let px=16;px<344;px+=2){
      const mm=(px+1-180)/pxPerMm;
      const I=sldI(b,mm);
      const op=b.lights?0.10+0.30*I:I;
      slices+=`<rect x="${px}" y="244" width="2" height="30" fill="#ff4d4d" opacity="${op.toFixed(3)}"/>`;
    }
    face+=slices;
  }else{
    face+=`<text class="ins-num-sm" x="180" y="263" text-anchor="middle" style="fill:#8a929c">${T("لا نمط: الليزر مطفأ أو مصراعه مغلق","No pattern: the laser is off or its shutter is closed")}</text>`;
  }
  let ruler=`<line x1="16" y1="282" x2="344" y2="282" stroke="var(--ink)" stroke-width="1.4"/>`;
  for(let mm=-70;mm<=70;mm++){
    const x=pxS(mm),h=mm%10===0?10:(mm%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="282" x2="${x.toFixed(1)}" y2="${282+h}" stroke="var(--ink)" stroke-width="${mm%10===0?1.1:0.7}"/>`;
    if(mm%10===0)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="306" text-anchor="middle" style="font-size:8px" dir="ltr">${mm}</text>`;
  }
  ruler+=`<text class="ins-num-sm" x="344" y="272" text-anchor="end" style="font-size:9px" dir="ltr">mm</text>`;
  const cur=(c,col,id,lab)=>`<line x1="${pxS(c).toFixed(1)}" y1="200" x2="${pxS(c).toFixed(1)}" y2="296" stroke="${col}" stroke-width="1.8"/><polygon points="${(pxS(c)-5).toFixed(1)},200 ${(pxS(c)+5).toFixed(1)},200 ${pxS(c).toFixed(1)},207" fill="${col}"/><rect id="${id}" x="${(pxS(c)-7).toFixed(1)}" y="196" width="14" height="104" fill="rgba(0,0,0,0)" style="cursor:ew-resize;touch-action:none" tabindex="0" role="button" aria-label="${lab}"/>`;
  face+=ruler;
  face+=cur(b.c1,"var(--teal)","sldCur1Hit",T("المؤشر الأيسر: اسحبه بيدك حتى يقف على حافة الصفر الأول اليسرى للنطاق المركزي، أو ركّز عليه واستخدم الأسهم لتحريكه 0.05 mm في كل ضغطة","The left cursor: drag it by hand until it stands on the left first-minimum edge of the central maximum, or focus it and use the arrow keys to move it 0.05 mm per press"));
  face+=cur(b.c2,"#d97706","sldCur2Hit",T("المؤشر الأيمن: اسحبه بيدك حتى يقف على حافة الصفر الأول اليمنى للنطاق المركزي، أو ركّز عليه واستخدم الأسهم لتحريكه 0.05 mm في كل ضغطة","The right cursor: drag it by hand until it stands on the right first-minimum edge of the central maximum, or focus it and use the arrow keys to move it 0.05 mm per press"));
  return `<svg viewBox="0 0 360 316" role="img" aria-label="${T("منصة حيود الشق المفرد: ليزر هيليوم نيون وخرطوشة شق وشاشة منزلقة على سكة بصرية بمسطرة سنتيمتر مكبرة، ووجه الشاشة بنمط حيود حقيقي بمنحنى دالة سنك تربيع ومؤشرين قابلين للسحب ومسطرة ملليمتر","The single-slit diffraction bench: a helium-neon laser, a slit cartridge and a screen sliding on an optical rail with a magnified centimetre scale, and the face of the screen with a real diffraction pattern of the sinc-squared profile, two draggable cursors and a millimetre ruler")}">
   <text class="ins-num-sm" x="180" y="16" text-anchor="middle">${T("منصة بصرية: ليزر وشق مفرد وشاشة على سكة","Optical bench: a laser, a single slit and a screen on a rail")}</text>
   ${side}
   ${rail}
   ${face}
  </svg>
  <p class="small" style="margin:2px 0 0;text-align:center">${status}</p>`;
}

/* ---------- Exp 88 flagship helpers ---------- */
function sld2Smp(b){return b.samples[b.ix];}
function sld2StateOf(b,smp){return sldState({power:b.power,shutter:b.shutter,slit:smp.a,L:smp.L});}
function sld2IOf(smp,x){return sldI({slit:smp.a,L:smp.L},x);}
/* ---------- Exp 88 flagship scene: a realistic optical
   bench in a 720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell (Optics Realism Batch 4),
   in the manner of experiment 45. The helium-neon laser
   (housing, cooling fins, key switch, LED, shutter blade
   at its aperture) stands on a carrier on the optical
   rail, cabled to its power supply at the top left, whose
   rocker and LED follow the bench power state; the mounted
   single-slit plate in its adjustable mount carries its
   engraved width; the screen rides its own carrier along
   the rail's engraved centimetre scale and is dragged by
   hand, its distance read on the magnified rail scale
   strip along the bottom, drawn at the standing screen
   position itself. Sample selection is not drawn in the
   scene (Mohamed's correction, 2026-12-11): it lives in
   the dock sample popover only, and the space the retired
   cartridge tray took now holds the power supply, the
   analog pattern-intensity meter and its photodetector.
   The bench switches (laser power, laser shutter, room
   lights) and the mounted slit's data live in the side
   menu (Mohamed's menu direction, 2026-12-11), exposed
   through session._orbMenuControls with the bench's own
   handlers; the scene shows only the apparatus and its
   instruments. The intensity meter reads the pattern state
   itself (sharp, washed out, or absent), never a cursor
   position. Below the
   rail, the front face of the screen: the live
   sinc-squared diffraction pattern drawn from sldI, the
   very function the extraction is built on, its intensity
   curve above it, the two draggable measuring cursors with
   their magnifier rings, and the millimetre ruler the
   width is read from. With the room lights on the room
   itself brightens and the pattern is drawn washed out,
   exactly the state the record gate judges. The laser's
   wavelength is never engraved or named. Scene drawing
   only: hit areas, drag mapping, physics, gates and
   scoring live outside this function and are untouched
   (the one pointer change of this batch is that the
   retired cartridge tray's tap zone is gone with the tray;
   the dock switches samples through the bench's own
   fitSample, wired in the builder below). */
function sld2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="sld2";
  const smp=sld2Smp(b);
  const st=sld2StateOf(b,smp);
  const railX=L=>110+(L-1.40)*820;
  /* ----- side view of the rail (geometry unchanged) ----- */
  const railY=196,sx=railX(smp.L);
  let beam="";
  if(st.on){
    const hy=Math.max(6,Math.min(30,st.x1*0.9));
    beam=`<polygon points="158,${railY-3} 158,${railY+3} ${sx.toFixed(1)},${(railY-hy).toFixed(1)} ${sx.toFixed(1)},${(railY+hy).toFixed(1)}" fill="#e5484d" opacity="0.13"/>`
      +OK.beam({x1:118,y1:railY,x2:sx,y2:railY,color:"#e5484d",w:1.2});
  }
  const scrLblX=Math.max(90,Math.min(630,sx));
  /* ----- face of the screen (pattern geometry unchanged) ----- */
  const pxPerMm=4,cxF=360,pxS=mm=>cxF+mm*pxPerMm;
  let curve="";
  if(st.on){
    let d="";
    for(let mm=-70;mm<=70;mm+=1){
      const I=b.lights?0.30*sld2IOf(smp,mm):sld2IOf(smp,mm);
      const X=pxS(mm),Y=300-I*34;
      d+=(mm===-70?"M":"L")+X.toFixed(1)+" "+Y.toFixed(1)+" ";
    }
    curve=`<path d="${d}" fill="none" stroke="#ff6b6b" stroke-width="1.6" opacity="${b.lights?0.45:0.9}"/>`;
  }
  let slices="";
  if(st.on){
    for(let px=80;px<640;px+=2){
      const mm=(px+1-cxF)/pxPerMm;
      const I=sld2IOf(smp,mm);
      const op=b.lights?0.10+0.30*I:I;
      slices+=`<rect x="${px}" y="308" width="2" height="32" fill="#ff4d4d" opacity="${op.toFixed(3)}"/>`;
    }
  }
  let rulerF="";
  for(let mm=-70;mm<=70;mm++){
    const x=pxS(mm),h=mm%10===0?10:(mm%5===0?7:4);
    rulerF+=`<line x1="${x.toFixed(1)}" y1="348" x2="${x.toFixed(1)}" y2="${348+h}" stroke="#39414b" stroke-width="${mm%5===0?1.1:0.7}"/>`;
    if(mm%10===0)rulerF+=`<text x="${x.toFixed(1)}" y="372" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm}</text>`;
  }
  /* ----- magnified rail scale strip (tick geometry
     unchanged) ----- */
  const baseCm=Math.round(smp.L*100);
  let stripTicks="";
  for(let k=-22;k<=22;k++){
    const cm=baseCm+k,x=360+k*14.5;
    const isTen=cm%10===0,isFive=cm%5===0;
    stripTicks+=`<line x1="${x.toFixed(1)}" y1="466" x2="${x.toFixed(1)}" y2="${466-(isTen?17:isFive?12:8)}" stroke="#aeb9c4" stroke-width="${isTen?1.4:0.8}"/>`;
    if(isTen)stripTicks+=`<text x="${x.toFixed(1)}" y="444" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${cm}</text>`;
  }
  const sel=b.sel||"screen";
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="252" rx="350" ry="210" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   ${b.lights?`<rect x="0" y="0" width="720" height="424" fill="#f5e6c4" opacity=".13"/>`:""}
   <rect x="0" y="424" width="720" height="76" fill="url(#${P}-bench)"/>
   <rect x="0" y="424" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:150,y1:96,x2:42,y2:188,sag:30})}
   ${OK.psu({p:P,x:20,y:22,w:150,h:80,on:b.power,label:"He-Ne PSU"})}
   ${OK.meter({p:P,x:186,y:14,w:368,h:120,value:st.on?(b.lights?30:100):0,
     label:T("شدة النمط على الشاشة","PATTERN INTENSITY"),
     zones:[[0,20,"#c94f4f"],[21,60,"#e0a83e"],[61,100,"#57c98a"]],
     digital:(st.on?(b.lights?30:100):0)+" %",
     digCol:st.on?(b.lights?"#e0a83e":"#57e389"):"#8b96a1",
     foot:!st.on?T("لا نمط","NO PATTERN"):b.lights?T("نمط مغسول","WASHED OUT"):T("نمط حاد","SHARP PATTERN"),
     footCol:"#aeb9c4"})}
   ${OK.cable({x1:560,y1:110,x2:612,y2:104,sag:14})}
   ${OK.photodetector({p:P,x:626,y:72,stemY:132,on:st.on,color:"#ff6b6b",label:"Si PD"})}
   <text x="108" y="239" font-size="9" font-weight="700" fill="#d7dee6" dir="ltr">cm</text>
   ${beam}
   ${OK.rail({p:P,x0:24,x1:696,y:220,h:26,feet:false,
     scale:{cm0:110-140*8.2,px:8.2,from:140,to:210,step:1,compact:true,numEvery:10}})}
   ${OK.carrier({p:P,x:73,y:220,w:58,h:24,index:false,screwRot:35})}
   ${OK.carrier({p:P,x:150,y:220,w:46,h:24,index:false,screwRot:80})}
   ${OK.carrier({p:P,x:sx,y:220,w:46,h:24,index:false,selected:sel==="screen",hlH:80,screwRot:smp.L*160})}
   <line x1="${sx.toFixed(1)}" y1="220" x2="${sx.toFixed(1)}" y2="246" stroke="#2dd4bf" stroke-width="1.8"/>
   ${OK.stem({p:P,x:73,y0:214,y1:220})}
   ${OK.laser({p:P,x:26,y:railY,len:94,h:42,on:b.power,color:"#e5484d",band:"#e5484d",label:"He-Ne"})}
   <g>
    <rect x="124" y="${b.shutter?railY-40:railY-16}" width="5" height="32" rx="2" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
    ${OK.knob({p:P,x:126.5,y:b.shutter?railY-44:railY-20,r:5.5,rot:b.shutter?20:75})}
   </g>
   ${OK.slitPlate({p:P,x:150,axisY:railY,h:72,stemY:220,slits:1,glow:"#ff6b6b",on:st.on,adjustable:true})}
   ${OK.plate({x:150,y:158,w:150,h:18,label:T("شق مفرد","SINGLE SLIT")+" · a = "+sldFmt2(smp.a)+" mm",fs:9.5})}
   ${OK.screen({p:P,x:sx,axisY:railY,w:30,h:88,stemY:220,imgH:0})}
   <text x="${scrLblX.toFixed(1)}" y="${railY-54}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("الشاشة","Screen")}</text>
   ${OK.screenFace({p:P,x:54,y:256,w:612,h:150,face:{x:60,y:262,w:600,h:122},faceCol:b.lights&&st.on?"#394048":"#14100f"})}
   <line x1="70" y1="300" x2="650" y2="300" stroke="#5b6672" stroke-width="0.9"/>
   ${curve}
   <rect x="80" y="308" width="560" height="32" fill="${b.lights?"#4a4038":"#191114"}"/>
   ${slices}
   ${st.on?"":`<text x="360" y="330" text-anchor="middle" font-size="11" font-weight="700" fill="#aeb9c4" stroke="#14100f" stroke-width="3" paint-order="stroke">${T("لا نمط: الليزر مطفأ أو مصراعه مغلق","No pattern: the laser is off or its shutter is closed")}</text>`}
   <rect x="80" y="348" width="560" height="14" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width=".8"/>
   ${rulerF}
   <text x="650" y="342" text-anchor="end" font-size="9" font-weight="700" fill="#aeb9c4" dir="ltr">mm</text>
   ${OK.measuringCursor({p:P,x:pxS(smp.c1),top:260,bottom:362,col:"#2dd4bf",ringY:324,ringR:15,selected:sel==="c1",rot:smp.c1*24})}
   ${OK.measuringCursor({p:P,x:pxS(smp.c2),top:260,bottom:362,col:"#d97706",ringY:324,ringR:15,selected:sel==="c2",rot:smp.c2*24})}
   <text x="180" y="398" text-anchor="middle" font-size="9" fill="${sel==="c1"?"#2dd4bf":"#8b96a1"}" font-weight="${sel==="c1"?700:400}">${T("المؤشر الأيسر","left cursor")}</text>
   <text x="540" y="398" text-anchor="middle" font-size="9" fill="${sel==="c2"?"#d97706":"#8b96a1"}" font-weight="${sel==="c2"?700:400}">${T("المؤشر الأيمن","right cursor")}</text>
   <g>
    <text x="40" y="436" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("مسطرة السكة مكبرة · سم · اقرأ عند العلامة الخضراء","RAIL SCALE, MAGNIFIED · cm · READ AT THE TEAL MARK")}</text>
    <rect x="32" y="440" width="656" height="56" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <rect x="32" y="440" width="656" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
    <line x1="40" y1="466" x2="680" y2="466" stroke="#4a545f" stroke-width="1.4"/>
    ${stripTicks}
    <polygon points="355,440 365,440 360,447" fill="#2dd4bf"/>
    <line x1="360" y1="447" x2="360" y2="490" stroke="#2dd4bf" stroke-width="1.8"/>
    ${OK.screw(44,449,2.4,30,P)}${OK.screw(676,449,2.4,115,P)}
   </g>`;
}
/* ---------- Exp 88 bench builder ---------- */
function buildSldBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one shared run table across the slits, with
     typed readings) into the samples shape: the three slit
     cartridges become three samples, every recorded run
     moves to the sample of its own slit width, and the
     mounted cartridge keeps the standing screen distance
     and cursor positions. */
  if(!Array.isArray(b.samples)){
    const oldRuns=Array.isArray(b.runs)?b.runs:[];
    b.samples=LAB_SLD.SLITS.map(a=>({a:a,L:1.70,c1:-8,c2:8,runs:oldRuns.filter(r=>Math.abs(r.a-a)<1e-9)}));
    b.ix=Math.max(0,LAB_SLD.SLITS.indexOf(b.slit!=null?b.slit:0.08));
    const cur=b.samples[b.ix];
    if(b.L!=null)cur.L=b.L;
    if(b.c1!=null)cur.c1=b.c1;
    if(b.c2!=null)cur.c2=b.c2;
    b.tblOpen=false;b.sel="screen";
    delete b.tab;delete b.runs;delete b.slit;delete b.L;delete b.c1;delete b.c2;
  }
  if(b.power===undefined)b.power=false;
  if(b.shutter===undefined)b.shutter=true;
  if(b.lights===undefined)b.lights=true;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="sldState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="sldScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منصة حيود الشق المفرد: اسحب الشاشة بيدك على السكة، واسحب المؤشرين بيدك على وجه الشاشة، وبدّل الطاقة والمصراع وإضاءة الغرفة من القائمة الجانبية، وبدّل خراطيش الشق من قائمة العينات في الدوك، واستخدم الأسهم لتحريك الجزء المحدد","The single-slit diffraction bench workspace: drag the screen by hand along the rail, drag the two cursors by hand on the face of the screen, switch the power, shutter and room lights from the side menu, and switch slit cartridges from the dock sample popover, and use the arrow keys to move the selected part")}"><svg id="sld2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة حيود شق مفرد واقعية: ليزر هيليوم نيون بمفتاح طاقة ومصراع، وخرطوشة شق، وشاشة تنزلق على سكة بصرية بمسطرة سنتيمتر مكبرة، ووجه شاشة بنمط حيود سنك تربيع حي ومنحنى شدته ومؤشرين قابلين للسحب ومسطرة ملليمتر، ومفتاح إضاءة غرفة","A realistic single-slit diffraction bench: a helium-neon laser with a power switch and a shutter, a slit cartridge, a screen sliding on an optical rail with a magnified centimetre scale, the face of the screen with a live sinc-squared diffraction pattern, its intensity curve, two draggable cursors and a millimetre ruler, and a room lights switch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="sldTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="sldRec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <p class="small lab-hint" id="sldHint"></p>
   <div id="sldTblPanel" style="display:none"></div>
   <div id="sldData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#sldHint");
  const svg=q("#sld2Svg");
  const smp=()=>sld2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=sld2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=sldExtract(sm.runs),st=sld2StateOf(b,sm);
    const done=b.samples.filter(s2=>sldExtract(s2.runs).ok).length;
    const tb=q("#sldTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#sldRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل هذا القياس","Record this run");
    const stx=q("#sldState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same sldExtract as before. The screen
           distance stays unnamed in figures, exactly as the bench
           keeps it: it is read by eye on the rail scale. */
        let step88,rec88,nxt88;
        const id88=T("خرطوشة شق a = ","slit cartridge of a = ")+sldFmt2(sm.a)+" mm ("+(b.ix+1)+"/3)";
        const exN=ex.excluded?ex.excluded.length:0;
        rec88=T("اتسجل: ","Recorded: ")+sm.runs.length+T(" قياسات · محسوبة عند "," runs · counted at ")+ex.gates.distinct+T(" من "," of ")+LAB_SLD.RUNS+T(" مسافات مختلفة"," distinct distances")+(exN?T(" · مستبعدة "," · excluded ")+exN+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        if(!st.on){
          step88=T("الخطوة: ","Step: ")+id88+T(": "," : ")+(!b.power?T("طاقة الليزر مطفأة فلا نمط على الشاشة.","the laser power is off, so there is no pattern on the screen."):T("مصراع الليزر مغلق والشعاع محجوب فلا نمط على الشاشة.","the laser shutter is closed and the beam is blocked, so there is no pattern on the screen."));
          nxt88=!b.power?T("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية وتأكد أن مصراعه مفتوح.","Switch the laser power on at the bench switches in the side menu and make sure its shutter is open.")
            :T("افتح مصراع الليزر من مفاتيح المنصة في القائمة الجانبية.","Open the laser shutter at the bench switches in the side menu.");
        }else if(b.lights){
          step88=T("الخطوة: ","Step: ")+id88+T(": إضاءة الغرفة مضاءة والنمط مغسول، فلا حافتين صادقتين.",": the room lights are on and the pattern is washed out, so it has no honest edges.");
          nxt88=T("أظلم الغرفة من مفتاح إضاءتها، ثم حدّد حافتي الصفرين الأولين بالمؤشرين وسجّل.","Darken the room at its lights switch, then locate the two edges of the first minima with the cursors and record.");
        }else if(ex.ok){
          step88=T("الخطوة: ","Step: ")+id88+T(": ست مسافات محسوبة مكتملة والاستخراج مفتوح.",": the six counted distances are complete and the extraction is open.");
          nxt88=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else{
          step88=T("الخطوة: ","Step: ")+id88+T(": النمط حي، اقرأ المؤشرين على مسطرة الشاشة ومسافة الشاشة على السكة واكتبهما عند التسجيل.",": the pattern is live; read the two cursors on the screen ruler and the screen distance on the rail and type both when recording.");
          nxt88=T("اسحب الشاشة إلى مسافة جديدة تقرؤها بعينك على مسطرة السكة، وحاذِ المؤشرين على حافتي الصفرين الأولين وسجّل.","Drag the screen to a new distance you read with your eye on the rail scale, align the cursors on the two edges of the first minima and record.");
        }
        stx.textContent=step88+"\n"+rec88+"\n"+T("اللي جاي: ","Next: ")+nxt88;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSld2Data(session);};
  session._sldPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp();
    hint.textContent=T("ركّبت خرطوشة الشق "+sldFmt2(sm.a)+" mm: قياساتها ومسافة شاشتها وموضعا مؤشريها محفوظة كما تركتها. بيانات الخراطيش الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You mounted the slit cartridge of "+sldFmt2(sm.a)+" mm: its runs, its screen distance and its cursor positions are preserved exactly as you left them. The data of the other cartridges are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only
     (Mohamed's correction, 2026-12-11): the room shell calls
     this bench's own fitSample through the session, never a
     tap zone inside the scene. */
  session._orbFitSample=fitSample;
  /* The bench switches (laser power, laser shutter, room
     lights): the exact handler the retired in-scene switch
     panel called, now driven from the side menu (Mohamed's
     menu direction). */
  const toggleBenchSwitch=row=>{
if(row===0){b.power=!b.power;hint.textContent=b.power?T("تعمل طاقة الليزر: الشعاع يخرج الآن إن كان المصراع مفتوحًا.","The laser power is on: the beam now leaves if the shutter is open."):T("أُطفئت طاقة الليزر: لا نمط على الشاشة ولا تسجيل حتى تشغّلها.","The laser power is off: there is no pattern on the screen and no recording until you switch it on.");}
else if(row===1){b.shutter=!b.shutter;hint.textContent=b.shutter?T("فُتح مصراع الليزر: الشعاع يصل إلى الشق والشاشة.","The laser shutter is open: the beam reaches the slit and the screen."):T("أُغلق مصراع الليزر: الشعاع محجوب فلا نمط على الشاشة ولا تسجيل وهو مغلق.","The laser shutter is closed: the beam is blocked, so there is no pattern on the screen and no recording while it is closed.");}
else{b.lights=!b.lights;hint.textContent=b.lights?T("أُضيئت الغرفة: النمط على وجه الشاشة باهت مغسول، وأي قياس تسجّله الآن يُستبعد من الاستخراج.","The room lights are on: the pattern on the face of the screen is washed out and faded, and any run you record now is excluded from the extraction."):T("أُظلمت الغرفة: النمط حاد على وجه الشاشة وحافتا الصفرين الأولين قابلتان للتحديد.","The room is dark: the pattern is sharp on the face of the screen and the edges of the two first minima can be located.");}
paintAll();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=sldExtract(sm.runs);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة الليزر","Laser power"),sub:b.power?T("تعمل","ON"):T("مطفأة","OFF"),on:b.power},
         {label:T("مصراع الليزر","Laser shutter"),sub:b.shutter?T("مفتوح","OPEN"):T("مغلق","CLOSED"),on:b.shutter},
         {label:T("إضاءة الغرفة","Room lights"),sub:b.lights?T("مضاءة","ON"):T("مطفأة","OFF"),on:b.lights}],
       pick:i=>{if(!session.finished)toggleBenchSwitch(i);}},
      {title:T("الشق المركّب","Mounted slit"),
       lines:["a = "+sldFmt2(sm.a)+" mm",
         T("مسافات محسوبة ","Counted distances ")+ex.gates.distinct+"/5",
         T("قياسات ","Runs ")+sm.runs.length]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#sldTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#sldTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. Taps on the bench switches act
     at pointerdown themselves. Drag state
     is tracked by pointerId and cleared on that pointer's
     pointerup or pointercancel; a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const railX=L=>110+(L-1.40)*820,pxS=mm=>360+mm*4;
  const snapL=v=>Math.max(LAB_SLD.LRANGE[0],Math.min(LAB_SLD.LRANGE[1],Math.round(v*100)/100));
  const snapC=v=>Math.max(-70,Math.min(70,Math.round(v*20)/20));
  const setCursor=(sm,which,v)=>{
    v=snapC(v);
    if(which===1)sm.c1=Math.min(v,sm.c2-0.5);else sm.c2=Math.max(v,sm.c1+0.5);
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(Math.abs(p.x-railX(sm.L))<=30&&p.y>=140&&p.y<=262){
      /* Both drags keep their grab offset (Round 5 drag audit):
         the screen band is 30 units wide around the standing
         position, and the cursor region grab used to snap the
         nearer cursor onto the pointer at the press itself. */
      drag={role:"screen",pid:e.pointerId,off:p.x-railX(sm.L)};b.sel="screen";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=60&&p.x<=660&&p.y>=252&&p.y<=410){
      const mm=(p.x-360)/4;
      const which=Math.abs(mm-sm.c1)<=Math.abs(mm-sm.c2)?1:2;
      drag={role:which===1?"c1":"c2",pid:e.pointerId,offMm:mm-(which===1?sm.c1:sm.c2)};b.sel=drag.role;
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
    }
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup. The drag is tracked by pointerId
     (SWEEP FIX ROUND 8): moves from other pointers are ignored
     and a move never cancels the drag. */
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="screen")sm.L=snapL(1.40+(p.x-drag.off-110)/820);
    else setCursor(sm,drag.role==="c1"?1:2,(p.x-360)/4-drag.offMm);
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
  const sceneBox=q("#sldScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const sm=smp(),d=up?1:-1;
    if(b.sel==="c1")setCursor(sm,1,sm.c1+d*0.05);
    else if(b.sel==="c2")setCursor(sm,2,sm.c2+d*0.05);
    else sm.L=snapL(sm.L+d*0.01);
    paintAll();
  });
  q("#sldRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=sld2StateOf(b,sm);
    if(!st.on){
      hint.textContent=!b.power
        ?T("التسجيل مستحيل الآن: الليزر مطفأ فلا نمط على الشاشة أصلًا. شغّل الليزر من مفتاح «طاقة الليزر» في القائمة الجانبية أولًا، وتأكد أن مصراعه مفتوح، ثم حدّد الحافتين وسجّل.","Recording is impossible now: the laser is off, so there is no pattern on the screen at all. Switch the laser on at the laser power switch in the side menu first, make sure its shutter is open, then locate the two edges and record.")
        :T("التسجيل مستحيل الآن: مصراع الليزر مغلق فالشعاع محجوب ولا نمط على الشاشة. افتح المصراع من مفتاحه في القائمة الجانبية أولًا، ثم حدّد الحافتين وسجّل.","Recording is impossible now: the laser shutter is closed, so the beam is blocked and there is no pattern on the screen. Open the shutter at its switch in the side menu first, then locate the two edges and record.");
      return;
    }
    if(sm.runs.length>=LAB_SLD.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه الخرطوشة: أكمل من الرسم والاستخراج أسفل مساحة العمل، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of runs of this cartridge: continue from the graph and extraction below the workspace, or delete a run from its table, or clear its runs and start afresh.");return;}
    /* Displayed equals stored equals scored: the recorded
       distance is the standing screen position itself, on
       the rail's own centimetre grid, and the recorded width
       is the standing separation of the two cursors itself,
       on their 0.05 mm grid; the table, the graph and the
       extraction all derive from these two stored values. */
    typeRec([
      {title:"Screen distance L",unit:"m",min:1.5,max:2,_true:sm.L,
       hint:T("اقرأ مسافة الشاشة على مسطرة السكة واكتبها بنفسك.","Read the screen distance on the rail scale and type it yourself.")},
      {title:"Central maximum width W",unit:"mm",min:0.1,max:70,_true:Math.round((sm.c2-sm.c1)*100)/100,
       hint:T("اقرأ المؤشرين على مسطرة الشاشة واكتب عرض النطاق المركزي بنفسك؛ يتسجل كما كتبته.","Read the two cursors on the screen ruler and type the central maximum width yourself; recorded as typed.")}],
    function(vals){
    const Wact=vals[1];
    let cause=null;
    if(b.lights)cause="lights";
    else if(Math.abs(sm.c1+st.x2)<=LAB_SLD.SECOND_TOL&&Math.abs(sm.c2-st.x2)<=LAB_SLD.SECOND_TOL)cause="second";
    else if(Math.abs(sm.c1+st.x1)>LAB_SLD.TOL+1e-9||Math.abs(sm.c2-st.x1)>LAB_SLD.TOL+1e-9)cause="edge";
    sm.runs.push({a:sm.a,L:vals[0],W:Wact,counted:!cause,cause:cause});
    if(cause==="lights")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذه الخرطوشة، لكنه مستبعد من الاستخراج: سُجّل وإضاءة الغرفة مضاءة، فالنمط المغسول لا حافتين صادقتين له وأي عرض يُقرأ منه تخمين لا قياس. المطلوب: أطفئ إضاءة الغرفة من مفتاحها في القائمة الجانبية، ثم حدّد حافتي الصفرين الأولين بالمؤشرين وسجّل من جديد.","You recorded run "+sm.runs.length+" for this cartridge, but it is excluded from the extraction: it was recorded with the room lights on, and the washed-out pattern has no honest edges, so any width read from it is a guess, not a measurement. What is required: switch the room lights off at their switch in the side menu, then locate the edges of the two first minima with the cursors and record afresh.");
    else if(cause==="second")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذه الخرطوشة، لكنه مستبعد من الاستخراج: المؤشران واقفان على الصفرين الثانيين لا الأولين، فالعرض الذي قسته ضعف عرض النطاق المركزي، والنطاق المركزي مُعرَّف خطأً. المطلوب: حرّك المؤشرين إلى الداخل حتى يقف كل منهما على أول صفر يقابل المركز من جهته، فالنطاق المركزي هو العريض الوحيد بين صفرين متجاورين للمركز، وسجّل من جديد.","You recorded run "+sm.runs.length+" for this cartridge, but it is excluded from the extraction: the cursors stand on the second minima, not the first, so the width you measured is twice the width of the central maximum, and the central maximum is misidentified. What is required: move the cursors inward until each stands on the first minimum met from the centre on its side, for the central maximum is the one broad band between the two minima adjacent to the centre, then record afresh.");
    else if(cause==="edge")hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذه الخرطوشة، لكنه مستبعد من الاستخراج: مؤشر أو كلاهما لا يقف على حافة صفر أول في حدود التسامح المعلن 0.05 mm، فالعرض المسجل ليس عرض ما بين الصفرين الأولين. المطلوب: حرّك المؤشرين ببطء بيدك أو بأسهم لوحة المفاتيح حتى يقف كل منهما في قلب الصفر الداكن عند حافة النطاق المركزي تمامًا، وسجّل من جديد.","You recorded run "+sm.runs.length+" for this cartridge, but it is excluded from the extraction: a cursor, or both, does not stand on the edge of a first minimum within the stated tolerance of 0.05 mm, so the recorded width is not the width between the first minima. What is required: move the cursors slowly by hand or with the keyboard arrow keys until each stands in the heart of the dark minimum exactly at the edge of the central maximum, then record afresh.");
    else hint.textContent=T("سجّلت القياس "+sm.runs.length+" لهذه الخرطوشة: عرضك "+sldFmt2(Wact)+" mm عند مسافة "+Math.round(sm.L*100)+" cm بشق "+sldFmt2(sm.a)+" mm يعطي وحده طولًا موجيًا "+Math.round(500*(Wact/sm.L)*sm.a)+" nm، وهو محسوب في الاستخراج. غيّر المسافة بسحب الشاشة، وأعد مطاردة الحافتين، وسجّل من جديد.","You recorded run "+sm.runs.length+" for this cartridge: your width of "+sldFmt2(Wact)+" mm at a distance of "+Math.round(sm.L*100)+" cm with the "+sldFmt2(sm.a)+" mm slit alone gives a wavelength of "+Math.round(500*(Wact/sm.L)*sm.a)+" nm, and it counts in the extraction. Change the distance by dragging the screen, hunt the two edges again, and record afresh.");
    paintAll();});
  };
  paintAll();
}

/* ---------- Exp 88 readings table, graph and extraction ---------- */
function paintSld2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#sldTblPanel"),pD=stage.querySelector("#sldData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=sld2Smp(b);
  const ex=sldExtract(smp.runs);
  const causeTxt=c=>c==="lights"?T("مستبعد: سُجّل وإضاءة الغرفة مضاءة فالنمط مغسول بلا حافتين صادقتين","Excluded: recorded with the room lights on, so the pattern is washed out with no honest edges")
    :c==="second"?T("مستبعد: المؤشران على الصفرين الثانيين لا الأولين، فالنطاق المركزي مُعرَّف خطأً والعرض مضاعف","Excluded: the cursors stand on the second minima, not the first, so the central maximum is misidentified and the width is doubled")
    :c==="edge"?T("مستبعد: مؤشر لا يقف على حافة صفر أول في حدود التسامح 0.05 mm","Excluded: a cursor does not stand on the edge of a first minimum within the 0.05 mm tolerance")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج هذه الخرطوشة: قياسات محسوبة ","Extraction gates of this cartridge: counted runs ")+AR(g.counted)+T(" عند مسافات مختلفة عددها "," at distinct distances numbering ")+AR(g.distinct)+T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")+(ex.ok?" ✓":"")
    +(g.lights?T("، ويوجد قياس مستبعد لأنه سُجّل وإضاءة الغرفة مضاءة"," , and there is a run excluded because it was recorded with the room lights on"):"")
    +(g.second?T("، ويوجد قياس مستبعد لتعريف النطاق المركزي خطأً عند الصفرين الثانيين"," , and there is a run excluded for misidentifying the central maximum at the second minima"):"")
    +(g.edge?T("، ويوجد قياس مستبعد لمؤشر خارج حافة صفره الأول"," , and there is a run excluded for a cursor off the edge of its first minimum"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول خرطوشة الشق ","Table of the slit cartridge ")}<b dir="ltr">a = ${sldFmt2(smp.a)} mm</b>${T(". ثوابت المنصة المعلنة: سكة بصرية مداها "," . The stated bench constants: an optical rail spanning ")}<b dir="ltr">150</b>${T(" إلى "," to ")}<b dir="ltr">200 cm</b>${T(" تُقرأ لأقرب سنتيمتر على مسطرتها المكبرة، ومسطرة شاشة بالمليمتر خطوة مؤشرها "," read to the nearest centimetre on its magnified scale, a screen millimetre ruler whose cursor step is ")}<b dir="ltr">0.05 mm</b>${T("، وتسامح وقوف المؤشر على حافة الصفر الأول "," , and a cursor placement tolerance on the edge of a first minimum of ")}<b dir="ltr">0.05 mm</b>${T(". الطول الموجي لليزر مخفي حتى الاستخراج. القياس المحسوب هو ما سُجّل والغرفة مظلمة والمؤشران على الصفرين الأولين في حدود التسامح، والمطلوب 6 قياسات محسوبة عند ست مسافات مختلفة بهذه الخرطوشة. كل قيمة في الجدول هي موضع واقف سجّلته بنفسك: مسافة الشاشة على السكة وعرض ما بين مؤشريك."," . The wavelength of the laser is hidden until the extraction. A run counts when it was recorded with the room dark and the cursors on the two first minima within the tolerance, and 6 counted runs at six different distances with this cartridge are required. Every value in the table is a standing position you recorded yourself: the distance of the screen on the rail and the width between your two cursors.")}</p>`;
  if(smp.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("المسافة L (m)","Distance L (m)")}</th><th>${T("العرض W (mm)","Width W (mm)")}</th><th>${T("λ للقياس: W·a/(2L) (nm)","λ of the run: W a/(2L) (nm)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.L.toFixed(2)}</td><td dir="ltr">${sldFmt2(r.W)}</td><td dir="ltr">${r.counted?Math.round(500*(r.W/r.L)*r.a):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delsld2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه الخرطوشة: شغّل الليزر وافتح مصراعه من مفاتيح المنصة في القائمة الجانبية، وأطفئ إضاءة الغرفة، واسحب الشاشة إلى مسافة من اختيارك، وحدّد حافتي الصفرين الأولين بالمؤشرين، وسجّل.","No runs yet for this cartridge: switch the laser on and open its shutter at the bench switches in the side menu, switch the room lights off, drag the screen to a distance of your choice, locate the edges of the two first minima with the cursors, and record.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="sldClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل قياسات هذه الخرطوشة والبدء من جديد","Clear all runs of this cartridge and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delsld2]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delsld2,1);if(session._sldPaint)session._sldPaint();});
  const clrS=pT.querySelector("#sldClearSmp");
  if(clrS)clrS.onclick=()=>{smp.runs=[];smp.L=1.70;smp.c1=-8;smp.c2=8;if(session._sldPaint)session._sldPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("خرطوشة شق ","slit cartridge ")}<span dir="ltr">a = ${sldFmt2(smp.a)} mm</span>${T(" : العرض W ضد المسافة L، والطول الموجي هو ميل الخط المار بالأصل في عرض الشق على 2"," : the width W against the distance L, and the wavelength is the slope of the line through the origin times the slit width over 2")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.L,y:p.W})),{prefix:"sldG",aria:T("رسم العرض ضد المسافة من قياساتك","Graph of the width against the distance from your runs"),xTitle:T("المسافة L (m)","Distance L (m)"),yTitle:T("عرض النطاق المركزي W (mm)","Central maximum width W (mm)"),xMin:1.4,xMax:2.1,yMin:0,yMax:70,fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت: إحداثيها الأفقي المسافة التي اخترتها وقرأتها على مسطرة السكة المكبرة، وإحداثيها الرأسي العرض بين مؤشريك على مسطرة الشاشة، والخط هو خط القانون المار بالأصل لأن عرض النطاق يصفر عند مسافة صفرية، وميله هو ضعف الطول الموجي على عرض الشق.","Every point is a counted run from your own measurements: its horizontal coordinate is the distance you chose and read on the magnified rail scale and its vertical coordinate is the width between your cursors on the screen ruler, and the line is the line of the law through the origin, because the width of the maximum vanishes at zero distance, and its slope is twice the wavelength over the slit width.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 6 قياسات محسوبة عند ست مسافات مختلفة بهذه الخرطوشة: قياساتك المحسوبة الآن ","The extraction opens after 6 counted runs at six different distances with this cartridge: your counted runs now are ")}${AR(g.counted)}${T(" عند مسافات مختلفة عددها "," at distinct distances numbering ")}${AR(g.distinct)}${T(". أكمل قياساتك والغرفة مظلمة، والمؤشران على الصفرين الأولين في حدود 0.05 mm، وبشق واحد لا تبدّله.",". Complete your runs with the room dark, the cursors on the two first minima within 0.05 mm, and with one slit you do not swap.")}</p>`;
    if(g.lights){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل وإضاءة الغرفة مضاءة. الإضاءة العامة ترفع إضاءة وجه الشاشة كله فتنهار تباينات النمط، وتبدو الأصفار أخاديد ضحلة في ضوء باهت لا قيعانًا حقيقية، فمواضع المؤشرين عندئذ تخمين بصري لا تحديد لصفر، وأي عرض مبني عليها يدخل في الخط رقمًا لم يُقَس. المطلوب بالضبط: أطفئ إضاءة الغرفة من مفتاحها في القائمة الجانبية قبل التسجيل، وتأكد أن النمط أحمر حاد على وجه معتم، ثم حدّد الحافتين وسجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded with the room lights on. The general lighting raises the brightness of the whole face of the screen, so the contrast of the pattern collapses and the minima appear as shallow grooves in a faded light rather than true bottoms, so the positions of the cursors are then a visual guess, not a location of a minimum, and any width built on them enters the line as a number that was never measured. Exactly what is required: switch the room lights off at their switch in the side menu before recording, make sure the pattern is sharp red on a dark face, then locate the two edges and record.")}</p>`;
    }
    if(g.second){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: وقف المؤشران على الصفرين الثانيين لا الأولين، فالنطاق المركزي مُعرَّف خطأً. النطاق المركزي هو النطاق العريض الوحيد المحصور بين الصفرين الأقربين إلى المركز من الجهتين، وعرضه ضعف أي نطاق جانبي؛ أما الوقوف على الصفرين الثانيين فيقيس عرض النطاق المركزي والنطاقين الجانبيين معه، فيدخل في الخط ضعف العرض الحقيقي ويخرج طول موجي مضاعف. المطلوب بالضبط: ابدأ من قلب النمط الساطع وحرّك كل مؤشر إلى أول صفر يقابله من جهته، لا الثاني، وسجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: the cursors stood on the second minima, not the first, so the central maximum is misidentified. The central maximum is the one broad band enclosed by the two minima nearest the centre on the two sides, and its width is twice that of any side band; standing on the second minima instead measures the width of the central maximum plus the two side bands with it, entering the line with twice the true width and producing a doubled wavelength. Exactly what is required: start from the heart of the bright pattern and move each cursor to the first minimum it meets on its side, not the second, and record.")}</p>`;
    }
    if(g.edge){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: مؤشر أو كلاهما لا يقف على حافة صفر أول في حدود التسامح المعلن 0.05 mm. عرض النطاق المركزي معرَّف بأنه المسافة بين موضعي الصفرين الأولين بالضبط، فأي وقوف داخل النطاق الساطع أو خارجه في نطاق جانبي يقيس عرضًا آخر غيره، ويدخل في ميل الخط خطأً بقدر انحرافه كله. المطلوب بالضبط: حرّك كل مؤشر ببطء بيدك أو بأسهم لوحة المفاتيح بخطوات 0.05 mm حتى يقف في قلب الصفر الداكن الملاصق للنطاق المركزي من جهته، حيث تنعدم الشدة في منحنى النمط، ثم سجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: a cursor, or both, does not stand on the edge of a first minimum within the stated tolerance of 0.05 mm. The width of the central maximum is defined as exactly the distance between the positions of the two first minima, so any stop inside the bright band or outside it in a side band measures a different width, entering the slope of the line with an error of the whole of its offset. Exactly what is required: move each cursor slowly by hand or with the keyboard arrow keys in 0.05 mm steps until it stands in the heart of the dark minimum adjoining the central maximum on its side, where the intensity vanishes in the curve of the pattern, then record.")}</p>`;
    }
    const sumLine88a=b.samples.map((s2,i2)=>{
      const e2x=sldExtract(s2.runs);
      return T("الخرطوشة ","Cartridge ")+(i2+1)+" ("+sldFmt2(s2.a)+" mm): "+(e2x.ok?T("مكتملة","complete"):T("مسافات محسوبة ","counted distances ")+e2x.gates.distinct+"/6");
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine88a}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": المسافة "," : distance ")}${p.L.toFixed(2)} m${T("، فالعرض من قياساتك "," , so the width from your measurements is ")}${sldFmt2(p.W)} mm</span><b dir="ltr">W·L = ${(p.W*p.L).toFixed(3)}, L² = ${(p.L*p.L).toFixed(4)}</b></div>`;
  });
  const errPct=ex.err;
  const score=orbGradeB(errPct);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات المسافة عبر نقاطك كلها","The sums of the products and of the squares of the distance across all your points")}</span><b dir="ltr">Σ(W·L) = ${ex.sxy.toFixed(3)}, Σ(L²) = ${ex.sxx.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو ضعف الطول الموجي على عرض الشق لأن القانون W يساوي 2λL/a","The slope of the line through the origin fitted to your points, which is twice the wavelength over the slit width, because the law is W equals 2 lambda L over a")}</span><b dir="ltr">slope = ${ex.sxy.toFixed(3)} / ${ex.sxx.toFixed(4)} = ${ex.slope.toFixed(4)} mm/m</b></div>
   <div class="lab-xrow"><span>${T("الطول الموجي المستخرج: الميل في عرض الشق a على 2، والشق المستخرج منه هو خرطوشة قيد القياس الآن","The extracted wavelength: the slope times the slit width a over 2, the extracted slit being the cartridge in use now")}</span><b dir="ltr">λ = ${ex.slope.toFixed(4)} × ${sldFmt2(smp.a)} / 2 = ${(ex.slope*smp.a/2).toFixed(4)} µm = ${ex.lam.toFixed(2)} nm</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لليزر الهيليوم نيون ونسبة خطأ طولك الموجي المستخرج عنها","The accepted value of the helium-neon laser, and the percentage error of your extracted wavelength against it")}</span><b dir="ltr">λ accepted = 632.8 nm, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="sldFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine88=b.samples.map((s2,i2)=>{
    const e2x=sldExtract(s2.runs);
    return T("الخرطوشة ","Cartridge ")+(i2+1)+" ("+sldFmt2(s2.a)+" mm): "+(e2x.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2x.lam.toFixed(1)+" nm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("مسافات محسوبة ","counted distances ")+e2x.gates.distinct+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine88}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#sldFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows88=smp.runs.filter(r=>r.counted).map(r=>[r.a,r.L,r.W]);window.LAB_REPORT={n:88,rows:rows88,cols:{a:["عرض الشق a (mm)","Slit width a (mm)"],L:["المسافة L (m)","Distance L (m)"],W:["العرض W (mm)","Width W (mm)"]},meta:{runs:rows88.length,slit:smp.a,slope:+ex.slope.toFixed(4),lamExt:+ex.lam.toFixed(2),lamAcc:LAB_SLD.LAM},graph:{pts:ex.pts.map(p=>[p.L,p.W])},result:{sym:"λ",value:+ex.lam.toFixed(2),unit:"nm",accepted:LAB_SLD.LAM,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الطول الموجي لليزر هيليوم نيون من حيود شق مفرد: ركّبت خرطوشة شق عرضها "+sldFmt2(smp.a)+" mm، وشغّلت الليزر وأظلمت الغرفة، وسحبت الشاشة على السكة إلى مسافات قرأتها بعينك من مسطرة السكة المكبرة، وحدّدت حافتي الصفرين الأولين للنطاق المركزي بمؤشرين حرّكتهما بيدك على النمط الحي، فبنيت جدول العرض W ضد المسافة L من قياساتك أنت. رسمت W ضد L فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(4)+" mm/m، وضربته في عرض الشق وقسمته على 2 فخرج طولك الموجي المستخرج "+ex.lam.toFixed(2)+" nm، ضد القيمة المقبولة 632.8 nm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: عرض النطاق المركزي في حيود الشق المفرد يتناسب مع المسافة ويحمل في ميله الطول الموجي نفسه، والنطاق المركزي ضعف عرض أي نطاق جانبي لأن صفرَيه أول صفرين يقابلان المركز.",
      "You measured the wavelength of a helium-neon laser from single-slit diffraction: you mounted a slit cartridge of width "+sldFmt2(smp.a)+" mm, switched the laser on and darkened the room, dragged the screen along the rail to distances you read with your eye from the magnified rail scale, and located the edges of the two first minima of the central maximum with two cursors you moved by hand on the live pattern, building your table of the width W against the distance L from your own measurements. You plotted W against L and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" mm/m, and multiplying it by the slit width and dividing by 2 gave your extracted wavelength of "+ex.lam.toFixed(2)+" nm, against the accepted value of 632.8 nm, with an error of "+ex.err.toFixed(2)+" percent. The lesson: the width of the central maximum in single-slit diffraction is proportional to the distance and carries the wavelength itself in its slope, and the central maximum is twice as wide as any side maximum, because its two minima are the first minima met from the centre.");
    completeExp(session.exp,score,explain);
    if(session._sldPaint)session._sldPaint();
  };
}

/* ---------- Exp 88 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[88]=buildSldBench;
window.ORB_LAB_88={meta:{id:88,engine:"1.0"},
  mount:function(session){return buildSldBench(session);},
  paintData:function(session){return paintSld2Data(session);},
  extract:sldExtract,scene:sld2SceneInner,smp:sld2Smp,
  state:sld2StateOf,SLD:LAB_SLD};
