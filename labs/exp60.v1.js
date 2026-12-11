/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 60 (the Bell test,
   a CHSH counting bench. An entangled photon pair source stands
   between two polarizer stations with printed degree scales and
   hand-dragged analyser discs. The learner counts the singles
   at each station alone, then the coincidences at the eight
   stated settings (station A at 0 and 45 degrees against
   station B at 22.5 and 67.5 degrees and their perpendiculars,
   B plus 90 degrees), every count over the full stated
   interval of 20 s of experiment time on the scaled stopwatch,
   so the four correlation values E come from the learner's own
   coincidence rates and their CHSH combination S is judged
   against the classical bound of 2. This experiment has no
   measured sample by nature: it measures the correlation of
   one prepared entangled state against the universal classical
   bound, so no sample slots are offered).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 60; it is cached by the
   browser after that first load. The deliberate differences
   from the inline original are text composition and one label
   position only: a bench state line (#blState) is composed as
   the batch standard three short lines (Step / Recorded /
   Next) by the new blStageText, every value still read from
   the same bench state, and the entangled pair source caption
   inside the scene, which sat on the two polarizer captions in
   both languages, is moved into the clear band above the
   source box, the detector and polarizer captions are
   shortened and all three captions carry a surface halo, so
   every scene caption reads fully over the drawn elements in
   both languages, and the Arabic
   finish explanation, which passed the joined E list through
   the number formatter and printed not-a-number in place of
   the four correlations, formats each correlation on its own.
   One provably
   dead helpers were removed in the move (blAngleFromPt and
   blN20, zero
   references across index.html and labs/*.js at build time:
   the disc drag converts its angle inline through BL_GEOM,
   and every count reads blN20ang directly).
   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[60] = buildBlBench) and publishes
   window.ORB_LAB_60 = { meta: { id: 60, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.
   What stays in index.html on purpose, mirroring the Exp 58
   split: the LAB_DEFS[60] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init reads LAB_BL from here), the theory, quiz and numeric
   content for experiment 60, and the fs60 workspace shell,
   prep contract and prediction, free play, sound and Orbi
   guidance blocks, which read this module's functions at run
   time behind their existing typeof guards. Shared primitives
   that stay in the shell and are named here: the platform
   helpers T, AR, b14Screw, b15DarkPanel, feedbackBox,
   typesetInlineTex, renderLabInstructions and completeExp, the
   kit instrument LAB_INSTRUMENTS (the scaled stopwatch) and
   the kit graph helper labPlot12. No other bl helper is called
   directly by any other experiment's bench (grep proof at
   build time: zero references to LAB_BL, BL_GEOM or any bl
   function outside this module and the LAB_DEFS[60] descriptor
   across index.html and labs/*.js, LAB_BL in that descriptor's
   init excepted).
   ===================================================================== */
/* ============================================================
   EXP 60: THE BELL TEST, A CHSH COUNTING BENCH
   In the Experiment 41 counting pattern: a stated counting
   interval on the scaled stopwatch, integer model counts,
   declared model statistics. Two polarizer stations with
   printed degree scales are set from a stated measurement
   plan: singles counts at each station, then coincidence
   counts at the four CHSH angle pairs (0 and 45 degrees at
   station A against 22.5 and 67.5 degrees at station B)
   and at each pair with station B turned by 90 degrees.
   The extraction builds the four correlation values E
   from the learner's own coincidence rates, then their
   CHSH S, set against the classical bound 2 and the
   session model value, with the verdict stated plainly.
   ============================================================ */
const LAB_BL={T:20,SCALE:10,Vset:[0.95,0.97,0.99],Nset:[300,340],Aset:[2,3],
  SAset:[250,260,270],SBset:[240,250,260],
  SETS:[{a:0,b:22.5},{a:0,b:112.5},{a:0,b:67.5},{a:0,b:157.5},{a:45,b:22.5},{a:45,b:112.5},{a:45,b:67.5},{a:45,b:157.5}],
  TAGS:["S1","S1 ⊥","S2","S2 ⊥","S3","S3 ⊥","S4","S4 ⊥"]};
/* BL_GEOM: the ONE measurement-geometry definition of
   this bench (the Experiment 34 rule): the two analyser
   disc centres and radius, and the hit rectangles of the
   control deck drawn at the foot of the scene (the power
   rocker and the four ±0.5° step pads). The scene drawing,
   the disc drag angle conversion and every hit test read
   these numbers and nothing else, so the angle the disc
   shows on its printed scale is the angle the counter
   model (blN20ang) is driven by. */
const BL_GEOM={W:360,H:264,
  discA:{x:86,y:104,r:41},discB:{x:274,y:104,r:41},
  pwr:{x:14,y:232,w:52,h:24},
  padAL:{x:92,y:232,w:38,h:24},padAR:{x:134,y:232,w:38,h:24},
  padBL:{x:230,y:232,w:38,h:24},padBR:{x:272,y:232,w:38,h:24}};
function blN20ang(b,aA,aB){
  return Math.round((b.ntot/2)*(1+b.vis*Math.cos(2*(aA-aB)*Math.PI/180)))+b.aacc;
}
function blModelS(b){return 2*Math.SQRT2*b.vis*b.ntot/(b.ntot+2*b.aacc);}
function blModelE(b,pair){
  const deltas=[-22.5,-67.5,22.5,-22.5];
  return b.vis*Math.cos(2*deltas[pair]*Math.PI/180)*b.ntot/(b.ntot+2*b.aacc);
}
/* PERFECTION PASS (2026-12-02). Re-audit over the full
   generatable space (visibility 0.95, 0.97, 0.99 x pair
   total 300, 340 x accidentals 2, 3 = 12 sessions, every
   recorded time the gate allows, each setting's time
   independent): as shipped, the worst single coincidence
   rate error was 1.60 percent, the worst correlation E and
   CHSH S error 1.12 percent, the worst score 99, and the
   verdict never failed; a perfect learner stopping on the
   displayed 20.0 s saw at most 0.48 percent. Two counting
   discipline defects were fixed anyway, in the pattern of
   the earlier counting benches: the record gate accepted
   15 s against the stated 20 s interval (and the watch
   text sanctioned 15 s), and the counts were computed
   from the raw stopwatch value while the stored time and
   rate used its 0.1 s rounding. The gate is now the
   recorded time reaching 19.5 s, and the count, the time
   and the rate all come from the one rounded reading, so
   displayed equals stored equals scored. After the fix:
   worst rate error 1.01 percent, worst E and S error
   0.73 percent, worst score 99. The extraction now shows
   each E computation and the S combination explicitly
   with the learner's own rates. The interactive touch:
   the two analyser discs are real rotating controls in
   the Experiment 40 pattern (see blDiscA below). */
/* The analyser discs' REACHED angles live in the bench
   state (b.discA, b.discB; b.aA, b.aB are only the
   controls' set targets). The scene draws the discs at
   the reached angles, the station windows display them,
   and the coincidence counter is driven by them through
   blN20ang, the one model source every count reads at the
   plan settings. Setting a new angle sweeps the disc to
   it over a distance timed turn (b.turnA, b.turnB); while
   either disc turns, recording is refused. Once settled,
   a reached angle equals its set angle exactly. */
function blDiscA(b){return b.discA===undefined?b.aA:b.discA;}
function blDiscB(b){return b.discB===undefined?b.aB:b.discB;}
function blTurning(b){return !!(b.turnA||b.turnB);}
function blCounts(b,t){
  if(!b.power)return {A:0,C:0,B:0};
  const rA=b.sa/LAB_BL.T,rB=b.sb/LAB_BL.T;
  if(b.mode==="sA")return {A:Math.round(rA*t),C:null,B:null};
  if(b.mode==="sB")return {A:null,C:null,B:Math.round(rB*t)};
  return {A:Math.round(rA*t),C:Math.round(blN20ang(b,blDiscA(b),blDiscB(b))/LAB_BL.T*t),B:Math.round(rB*t)};
}
function blPanelSVG(b,cts){
  if(!b.power)return b15DarkPanel("PAIR SOURCE AND COUNTERS",T("شغّل طاقة المنصة لتشغيل مصدر الأزواج والعدّادات","Switch the bench power on to run the pair source and the counters"));
  const win=(x,label,val,led)=>`
    <circle cx="${x+10}" cy="34" r="3.4" fill="${val==null?"#5b6b62":led}" opacity="${val==null?0.5:0.95}"/>
    <text class="ins-num-sm" x="${x+52}" y="38" text-anchor="middle">${label}</text>
    <rect class="dig-screen" x="${x}" y="46" width="96" height="50" rx="6"/>
    ${val==null?`<text x="${x+48}" y="78" text-anchor="middle" style="fill:#57e389;font-size:11px;font-weight:700">SHUTTER</text>`:`<text class="dig-num" x="${x+48}" y="84" text-anchor="middle" style="font-size:26px">${val}</text>`}`;
  return `<svg viewBox="0 0 360 150" role="img" aria-label="${T("وحدة عدّ توافقات بثلاثة عدّادات رقمية: مفردات المحطة أ والتوافقات ومفردات المحطة ب","A coincidence counting unit with three digital counters: singles at station A, coincidences, and singles at station B")}">
    <rect class="dig-body" x="14" y="10" width="332" height="104" rx="14"/>
    <rect x="14" y="10" width="332" height="16" rx="8" fill="#ffffff" opacity="0.06"/>
    ${b14Screw(26,22)}${b14Screw(334,22)}${b14Screw(26,102)}${b14Screw(334,102)}
    <text class="ins-num-sm" x="180" y="24" text-anchor="middle" style="letter-spacing:2px">COINCIDENCE UNIT</text>
    ${win(28,"SINGLES A",cts.A,"#57e389")}
    ${win(132,"COINCIDENCE",cts.C,"#fbbf24")}
    ${win(236,"SINGLES B",cts.B,"#57e389")}
    <text class="ins-lc" x="180" y="140" text-anchor="middle">${blTurning(b)?T("المحلّلان يدوران الآن نحو الزاويتين المضبوطتين: التسجيل ينتظر حتى يستقرا على التدريج","The analysers are turning to the set angles: recording waits until they settle on the scale"):T("فترة العدّ المعلنة 20 ثانية من زمن التجربة · أصغر عدّ 1","Stated counting interval 20 s of experiment time · LC = 1 count")}</text>
  </svg>`;
}
function blDiscSVG(cx,cy,th,label,sel){
  let ring="";
  for(let a=0;a<360;a+=15){
    const rad=a*Math.PI/180,sx=Math.sin(rad),sy=-Math.cos(rad),long=a%45===0;
    ring+=`<line x1="${(cx+31*sx).toFixed(1)}" y1="${(cy+31*sy).toFixed(1)}" x2="${(cx+(long?38:35.5)*sx).toFixed(1)}" y2="${(cy+(long?38:35.5)*sy).toFixed(1)}" class="${long?"ins-tick-l":"ins-tick"}"/>`;
    if(long)ring+=`<text class="ins-num-sm" x="${(cx+44.5*sx).toFixed(1)}" y="${(cy+44.5*sy+3).toFixed(1)}" text-anchor="middle" style="font-size:8px">${a}</text>`;
  }
  let grips="";
  for(let k=0;k<8;k++){
    const rad=(k*45+22.5)*Math.PI/180;
    grips+=`<circle cx="${(cx+19*Math.sin(rad)).toFixed(1)}" cy="${(cy-19*Math.cos(rad)).toFixed(1)}" r="1.7" fill="#0f2233" opacity="0.30"/>`;
  }
  return `
   <circle cx="${cx}" cy="${cy}" r="41" fill="none" stroke="${sel?"var(--amber)":"var(--muted)"}" stroke-width="${sel?2.2:1}" opacity="${sel?1:0.55}"/>
   <circle class="ins-face" cx="${cx}" cy="${cy}" r="39"/>
   ${ring}
   <g transform="rotate(${th.toFixed(2)} ${cx} ${cy})">
     <circle cx="${cx}" cy="${cy}" r="27" fill="url(#blGlass)"/>
     <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#7dd3fc" stroke-width="0.8" opacity="0.5"/>
     ${grips}
     <line x1="${cx}" y1="${cy-25}" x2="${cx}" y2="${cy+25}" stroke="var(--amber)" stroke-width="3.4" stroke-linecap="round"/>
     <line x1="${cx-25}" y1="${cy}" x2="${cx+25}" y2="${cy}" stroke="#e2e8f0" stroke-width="1" opacity="0.35"/>
     <circle cx="${cx}" cy="${cy-21}" r="2.6" fill="var(--amber)"/>
     <circle class="ins-hub" cx="${cx}" cy="${cy}" r="4.4"/>
   </g>
   <text class="ins-num-sm" x="${cx}" y="${cy+58}" text-anchor="middle" style="paint-order:stroke;stroke:var(--surface);stroke-width:3px">${label}</text>`;
}
function blSceneSVG(b){
  const dA=blDiscA(b),dB=blDiscB(b),on=b.power?1:0;
  const det=(x,flip)=>`
   <rect class="ins-metal" x="${x}" y="86" width="30" height="36" rx="5"/>
   <rect x="${x}" y="86" width="30" height="9" rx="5" fill="#ffffff" opacity="0.10"/>
   <line x1="${x+8}" y1="99" x2="${x+8}" y2="116" class="ins-tick"/>
   <line x1="${x+15}" y1="99" x2="${x+15}" y2="116" class="ins-tick"/>
   <line x1="${x+22}" y1="99" x2="${x+22}" y2="116" class="ins-tick"/>
   <circle cx="${x+15}" cy="92" r="2.4" fill="#57e389" opacity="${on?0.95:0.2}"/>
   <path d="M ${x+15} 122 C ${x+15} 148, ${flip?330:30} 150, ${flip?322:38} 168" fill="none" stroke="var(--muted)" stroke-width="1.6" opacity="0.6"/>`;
  const carriage=(cx,w)=>`
   <ellipse cx="${cx}" cy="179" rx="${w/2+8}" ry="3" fill="#000000" opacity="0.16"/>
   <rect class="ins-metal" x="${cx-w/2}" y="164" width="${w}" height="12" rx="3"/>
   <rect x="${cx-w/2}" y="164" width="${w}" height="4" rx="2" fill="#ffffff" opacity="0.10"/>`;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+16}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:9px;font-weight:700">${label}</text>`;
  const deck=`
   <rect x="8" y="226" width="344" height="32" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   <rect x="${BL_GEOM.pwr.x}" y="${BL_GEOM.pwr.y}" width="${BL_GEOM.pwr.w}" height="${BL_GEOM.pwr.h}" rx="5" fill="${b.power?"#14532d":"#1c2025"}" stroke="${b.sel==="pwr"?"#fbbf24":"#5b6572"}" stroke-width="${b.sel==="pwr"?2:1.2}"/>
   <text x="${BL_GEOM.pwr.x+BL_GEOM.pwr.w/2}" y="${BL_GEOM.pwr.y+16}" text-anchor="middle" style="font-size:9px;font-weight:800;fill:${b.power?"#86efac":"#9aa5b3"}">${b.power?"ON":"OFF"}</text>
   ${pad(BL_GEOM.padAL,"A −",b.sel==="padAL")}${pad(BL_GEOM.padAR,"A +",b.sel==="padAR")}
   <text x="201" y="246" text-anchor="middle" style="fill:#9fd8bb;font-size:8px;font-weight:700">±0.5° STEPS</text>
   ${pad(BL_GEOM.padBL,"B −",b.sel==="padBL")}${pad(BL_GEOM.padBR,"B +",b.sel==="padBR")}
   <text x="330" y="246" text-anchor="middle" style="fill:#9fd8bb;font-size:8px;font-weight:700">DEG</text>`;
  return `
   <defs>
     <radialGradient id="blGlass" cx="38%" cy="34%" r="80%">
       <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
       <stop offset="55%" stop-color="#a5f3fc" stop-opacity="0.55"/>
       <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.30"/>
     </radialGradient>
     <radialGradient id="blGlow" cx="50%" cy="50%" r="50%">
       <stop offset="0%" stop-color="#fde68a" stop-opacity="0.95"/>
       <stop offset="55%" stop-color="#fbbf24" stop-opacity="0.45"/>
       <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
     </radialGradient>
     <linearGradient id="blMetal" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0%" stop-color="#dbe5ef"/>
       <stop offset="45%" stop-color="#93a7bc"/>
       <stop offset="100%" stop-color="#647d99"/>
     </linearGradient>
     <linearGradient id="blTube" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.28"/>
       <stop offset="50%" stop-color="#fbbf24" stop-opacity="0.10"/>
       <stop offset="100%" stop-color="#f8fafc" stop-opacity="0.20"/>
     </linearGradient>
   </defs>
   <rect x="6" y="12" width="118" height="40" rx="6" fill="#0b1a21"/>
   <rect x="6" y="12" width="118" height="10" rx="5" fill="#ffffff" opacity="0.05"/>
   <text x="65" y="28" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">STATION A</text>
   <text x="65" y="46" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:14px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("θa = "+dA.toFixed(1)+"°"):"OFF"}</text>
   <rect x="236" y="12" width="118" height="40" rx="6" fill="#0b1a21"/>
   <rect x="236" y="12" width="118" height="10" rx="5" fill="#ffffff" opacity="0.05"/>
   <text x="295" y="28" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">STATION B</text>
   <text x="295" y="46" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:14px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("θb = "+dB.toFixed(1)+"°"):"OFF"}</text>
   ${carriage(180,64)}${carriage(86,72)}${carriage(274,72)}
   <rect x="82" y="146" width="8" height="20" class="ins-metal"/>
   <rect x="270" y="146" width="8" height="20" class="ins-metal"/>
   <rect x="176" y="134" width="8" height="32" class="ins-metal"/>
   <rect x="124" y="99" width="26" height="10" fill="url(#blTube)"/>
   <rect x="210" y="99" width="26" height="10" fill="url(#blTube)"/>
   <line x1="120" y1="104" x2="152" y2="104" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" opacity="${on?0.8:0.12}"/>
   <line x1="208" y1="104" x2="240" y2="104" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" opacity="${on?0.8:0.12}"/>
   ${det(4,0)}
   ${det(326,1)}
   <text class="ins-num-sm" x="4" y="140" style="paint-order:stroke;stroke:var(--surface);stroke-width:3px">${T("كاشف أ","det. A")}</text>
   <text class="ins-num-sm" x="356" y="140" text-anchor="end" style="paint-order:stroke;stroke:var(--surface);stroke-width:3px">${T("كاشف ب","det. B")}</text>
   ${blDiscSVG(BL_GEOM.discA.x,BL_GEOM.discA.y,dA,T("المستقطب أ","polarizer A"),b.sel==="discA"||b.sel==="padAL"||b.sel==="padAR")}
   ${blDiscSVG(BL_GEOM.discB.x,BL_GEOM.discB.y,dB,T("المستقطب ب","polarizer B"),b.sel==="discB"||b.sel==="padBL"||b.sel==="padBR")}
   <rect x="150" y="74" width="60" height="60" rx="10" fill="url(#blMetal)"/>
   <rect x="150" y="74" width="60" height="15" rx="8" fill="#ffffff" opacity="0.14"/>
   <line x1="160" y1="82" x2="172" y2="82" stroke="#334155" stroke-width="2" opacity="0.5"/>
   <line x1="188" y1="82" x2="200" y2="82" stroke="#334155" stroke-width="2" opacity="0.5"/>
   ${b14Screw(159,127)}${b14Screw(201,127)}
   <circle cx="180" cy="104" r="17" fill="url(#blGlow)" opacity="${on?0.95:0.15}"/>
   <circle cx="180" cy="104" r="6.5" fill="#f59e0b" opacity="${on?0.95:0.3}"/>
   <circle cx="180" cy="104" r="2.6" fill="#fff7ed" opacity="${on?0.95:0.3}"/>
   <text class="ins-num-sm" x="180" y="66" text-anchor="middle" style="paint-order:stroke;stroke:var(--surface);stroke-width:3px">${T("مصدر الأزواج المتشابكة","entangled pair source")}</text>
   <rect class="b13-bench" x="0" y="178" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="186" width="360" height="16"/>
   <rect x="18" y="202" width="26" height="8" fill="#475569" opacity="0.7"/>
   <rect x="316" y="202" width="26" height="8" fill="#475569" opacity="0.7"/>
   <text class="ins-lc" x="180" y="220" text-anchor="middle">${T("تدريج كل محطة: خطوة 15°، والأرقام كل 45°، والزاوية من الرأسي","Each station scale: 15° steps, numbers every 45°, angles from the vertical")}</text>
   ${deck}`;
}

/* blStageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the
   same bench state the builder paints. It names procedure and
   the learner's own counts only: no session parameter and no
   expected count is ever stated. */
function blStageText(session,b){
  const doneC=b.coinc.filter(Boolean).length;
  const done=(b.singA?1:0)+(b.singB?1:0)+doneC;
  const complete=!!(b.singA&&b.singB&&doneC===8);
  const idx=b.mode==="c"?LAB_BL.SETS.findIndex(s=>s.a===b.aA&&s.b===b.aB):-1;
  const cur=b.mode==="sA"?T("مفردات أ وحدها","singles at A alone")
    :b.mode==="sB"?T("مفردات ب وحدها","singles at B alone")
    :idx>=0?T("إعداد ","setting ")+LAB_BL.TAGS[idx]
    :T("زاويتان خارج الخطة","angles off the plan");
  const miss=[];
  if(!b.singA)miss.push(T("عدّ مفردات أ","the singles count at A"));
  if(!b.singB)miss.push(T("عدّ مفردات ب","the singles count at B"));
  if(doneC<8)miss.push(T("عدّات التوافقات ","coincidence counts ")+AR(doneC)+T(" من "," of ")+AR(8));
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد","the power is off, switch it on by tapping the power rocker on the control deck at the foot of the scene")
    :complete?T("اكتملت خطة القياس والاستخراج والإنهاء من لوحتهما","the measurement plan is complete, the extraction and finishing are in their panel")
    :blTurning(b)?T("المحلّلان يدوران نحو زاويتي ","the analysers are turning to the angles of ")+cur+T(" وانتظار استقرارهما على التدريج"," , wait for them to settle on the scale")
    :T("عدّ ","counting ")+cur+T(" على الفترة المعلنة كاملة 20 ثانية"," over the full stated interval of 20 s");
  const rec=T("سجّلت: عدّات ","Recorded: counts ")+AR(done)+T(" من 10"," of 10")
    +T(" · مفردات "," · singles ")+AR((b.singA?1:0)+(b.singB?1:0))+T(" من 2"," of 2")
    +T(" · توافقات "," · coincidences ")+AR(doneC)+T(" من 8"," of 8")
    +T(" · الزاويتان الواقفتان أ "," · standing angles A ")+blDiscA(b).toFixed(1)+"°"
    +T(" وب "," and B ")+blDiscB(b).toFixed(1)+"°";
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيل المنصة","tap the power rocker on the control deck at the foot of the scene to switch the bench on")
    :complete?T("افتح لوحة الرسم والاستخراج واقرأ ارتباطاتك وقيمتك S واضغط زر الإنهاء فيها","open the graph and extraction panel, read your correlations and your value S, and press the finish button in it")
    :blTurning(b)?T("انتظر حتى يستقر القرصان على التدريج، ثم عدّ الفترة الكاملة وسجّل","wait until the two discs settle on the scale, then count the full interval and record")
    :idx<0&&b.mode==="c"?T("اختر إعدادًا من شرائح الخطة فيضبط الزاويتين بالضبط، أو اسحب القرصين حتى تقفا على زاويتي إعداد معلن","choose a setting from the plan chips and they set the two angles exactly, or drag the two discs until they stand on the angles of a stated setting")
    :T("شغّل ساعة الإيقاف وعدّ 20 ثانية كاملة ثم أوقفها واضغط تسجيل العدّ. الناقص: ","run the stopwatch, count the full 20 s, stop it, and press Record the count. Still missing: ")+miss.join(T(" · "," · "));
  return T("الخطوة: ","Step: ")+step+"\n"+rec+"\n"+T("التالي: ","Next: ")+next;
}

function buildBlBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.discA===undefined){b.discA=b.aA;b.anToA=b.aA;b.turnA=false;}
  if(b.discB===undefined){b.discB=b.aB;b.anToB=b.aB;b.turnB=false;}
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="discA";
  delete b.tab;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_BL.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="blState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" id="blPlan" style="margin-top:2px"></div>
   <div class="lab-scene" id="blScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل اختبار بل: اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد للطاقة، واسحب كل قرص مستقطب بيدك حول مركزه حتى يقف مؤشره على الزاوية التي تريدها على التدريج المطبوع، واضبط الزاوية الواقفة بوسادات الخطوة ±0.5° على لوحة التحكم أو بسهمَي لوحة المفاتيح بعد ضغط المشهد، واقرأ الزاويتين الواقفتين في نافذتَي المحطتين أعلى المشهد","The Bell test workspace: tap the power rocker on the control deck at the foot of the scene for power, drag each polarizer disc by hand around its centre until its pointer stands on the angle you want on the printed scale, refine the standing angle with the ±0.5° step pads on the control deck or the keyboard arrows after tapping the scene, and read the two standing angles in the station windows above the scene")}"><svg id="bl2Svg" viewBox="0 0 360 264" role="img" aria-label="${T("مصدر أزواج فوتونات متشابكة في المنتصف على سكة بصرية ومحطتا استقطاب على الجانبين لكل منهما تدريج درجات مطبوع وقرص مستقطب يُسحب باليد حول مركزه وكاشف خلفه، ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ووسادات خطوة ±0.5° لكل قرص","An entangled photon pair source in the centre on an optical rail and two polarizer stations on either side, each with a printed degree scale, a polarizer disc dragged by hand around its centre and a detector behind it, with a control deck at the foot of the scene carrying a power rocker and ±0.5° step pads for each disc")}"></svg></div>
   <div id="blPanel" style="margin-top:10px"></div>
   <div id="blSw" style="margin-top:8px"></div>
   <button class="btn amber block" id="blRec" style="margin-top:10px;min-height:52px"></button>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="blTblBtn" style="min-height:52px"></button>
     <span class="lab-chip" id="blStat"></span>
   </div>
   <p class="small lab-hint" id="blHint"></p>
   <div id="blTblPanel" style="display:none"></div>
   <div id="blDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#blHint");
  const svg=q("#bl2Svg");
  if(session.sw)q("#blSw").appendChild(session.sw.el);
  let lastKey="";
  /* count, time and rate from the one rounded reading: the
     counters, the record and the table all read the
     stopwatch at its displayed 0.1 s granularity */
  const curCounts=()=>blCounts(b,session.sw?+session.sw.value().toFixed(1):0);
  const paintPanel=()=>{
    const pn=q("#blPanel");if(!pn)return;
    const c=curCounts();
    const key=(b.power?1:0)+"|"+b.mode+"|"+blDiscA(b).toFixed(2)+"|"+blDiscB(b).toFixed(2)+"|"+(blTurning(b)?"T":"-")+"|"+c.A+"|"+c.C+"|"+c.B;
    if(key!==lastKey){lastKey=key;pn.innerHTML=blPanelSVG(b,c);}
  };
  const paintScene=()=>{if(svg)svg.innerHTML=blSceneSVG(b);};
  const paint=()=>{
    paintScene();
    const plan=q("#blPlan");
    if(plan){
      let chips=`<button type="button" class="lab-chip" data-plan="sA">${T("مفردات أ وحدها","Singles at A alone")}${b.singA?T("، سُجّلت"," , recorded"):""}</button>
      <button type="button" class="lab-chip" data-plan="sB">${T("مفردات ب وحدها","Singles at B alone")}${b.singB?T("، سُجّلت"," , recorded"):""}</button>`;
      LAB_BL.SETS.forEach((s,i)=>{
        chips+=`<button type="button" class="lab-chip" data-plan="${i}">${LAB_BL.TAGS[i]} · A ${s.a}° · B ${s.b}°${b.coinc[i]?T("، سُجّل"," , recorded"):""}</button>`;
      });
      plan.innerHTML=chips;
      plan.querySelectorAll("button[data-plan]").forEach(ch=>{
        const on=(ch.dataset.plan==="sA"&&b.mode==="sA")||(ch.dataset.plan==="sB"&&b.mode==="sB")||(ch.dataset.plan!=="sA"&&ch.dataset.plan!=="sB"&&b.mode==="c"&&LAB_BL.SETS[+ch.dataset.plan].a===b.aA&&LAB_BL.SETS[+ch.dataset.plan].b===b.aB);
        ch.classList.toggle("on",on);
        const done=(ch.dataset.plan==="sA"&&!!b.singA)||(ch.dataset.plan==="sB"&&!!b.singB)||(ch.dataset.plan!=="sA"&&ch.dataset.plan!=="sB"&&!!b.coinc[+ch.dataset.plan]);
        ch.classList.toggle("done",done);
        ch.onclick=()=>{
          const p=ch.dataset.plan;
          if(p==="sA")b.mode="sA";
          else if(p==="sB")b.mode="sB";
          else{b.mode="c";b.aA=LAB_BL.SETS[+p].a;b.aB=LAB_BL.SETS[+p].b;turnBlTo("A",b.aA);turnBlTo("B",b.aB);}
          if(session.sw)session.sw.reset();
          lastKey="";paint();paintPanel();
          hint.textContent=T("ضُبط الإعداد على الشريحة: شغّل ساعة الإيقاف وعدّ الفترة المعلنة كاملة (20 ثانية من زمن التجربة)، ثم أوقف الساعة وسجّل.","The plan setting is set from the chip: run the stopwatch and count the full stated interval (20 s of experiment time), then stop the watch and record.");
        };
      });
    }
    const rec=q("#blRec");
    if(rec)rec.textContent=b.mode==="sA"?T("تسجيل عدّ مفردات أ (العدد والزمن)","Record the singles count at A (count and time)"):b.mode==="sB"?T("تسجيل عدّ مفردات ب (العدد والزمن)","Record the singles count at B (count and time)"):T("تسجيل عدّ التوافقات عند هذا الإعداد (العدد والزمن)","Record the coincidence count at this setting (count and time)");
    const tb=q("#blTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+((b.singA?1:0)+(b.singB?1:0)+b.coinc.filter(Boolean).length)+"/10)";
    const st=q("#blStat");
    if(st)st.textContent=T("عدّات مكتملة: ","Counts complete: ")+((b.singA?1:0)+(b.singB?1:0)+b.coinc.filter(Boolean).length)+T(" من 10"," of 10");
    const stx=q("#blState");
    if(stx)stx.textContent=blStageText(session,b);
    paintPanel();
  };
  /* Turning the analyser discs: each disc's state lives in
     the bench state and survives repaints. Setting a new
     angle from a plan chip sweeps the disc to it over a
     distance timed turn; while it turns the coincidence
     counter follows the disc's actual angle and the record
     handler refuses, and on arrival the reached angle
     equals the set angle exactly, so the recorded count
     belongs to the stated setting. The turn runs on the
     monotonic performance clock (the same clock the
     stopwatch reads) with a hard tick cap: a throttled or
     frozen wall clock can never wedge a disc mid-turn and
     lock recording forever, which a headless drive of this
     bench proved a Date.now based sweep could do. */
  const turnBlTo=(which,target)=>{
    const dk=which==="A"?"discA":"discB",tk=which==="A"?"anToA":"anToB",fk=which==="A"?"turnA":"turnB",mk=which==="A"?"anTimerA":"anTimerB";
    const from=b[dk]===undefined?(which==="A"?b.aA:b.aB):b[dk];
    if(Math.abs(target-from)<1e-9){b[dk]=target;b[tk]=target;b[fk]=false;paint();return;}
    b[tk]=target;b[fk]=true;
    const dur=Math.max(240,Math.min(1100,Math.abs(target-from)*14));
    const t0=performance.now();
    if(b[mk])clearTimeout(b[mk]);
    let ticks=0;
    const tick=()=>{
      if(!document.getElementById("blScene")){b[dk]=target;b[fk]=false;return;}
      ticks++;
      const p=Math.min(1,(performance.now()-t0)/dur);
      b[dk]=from+(target-from)*(p*(2-p));
      if(p<1&&ticks<50){paint();b[mk]=setTimeout(tick,40);}
      else{b[dk]=target;b[fk]=false;lastKey="";paint();paintPanel();}
    };
    b[mk]=setTimeout(tick,40);
    paint();
  };
  /* a bench rebuilt mid-turn (instructions opened and
     closed) hands the turn over to this build's own
     timers and paint */
  if(b.turnA)turnBlTo("A",b.anToA);
  if(b.turnB)turnBlTo("B",b.anToB);
  paint();paintBlData(session);
  session._blPaint=()=>{paint();paintBlData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#blTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#blTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Setting an angle by hand (disc drag, step pad or
     keyboard): the disc follows the hand at once, any
     chip-driven turn on that disc is cancelled, the set
     target and the reached angle become the one standing
     value, and a count in progress is voided, exactly as
     the shipped slider handler voided it. */
  const setAngle=(which,ang,sel)=>{
    const dk=which==="A"?"discA":"discB",ak=which==="A"?"aA":"aB",tk=which==="A"?"anToA":"anToB",fk=which==="A"?"turnA":"turnB",mk=which==="A"?"anTimerA":"anTimerB";
    ang=Math.max(0,Math.min(180,Math.round(ang*2)/2));
    if(b[mk]){clearTimeout(b[mk]);b[mk]=null;}
    b[fk]=false;b[ak]=ang;b[dk]=ang;b[tk]=ang;
    if(sel)b.sel=sel;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0))session.sw.reset();
    lastKey="";
  };
  const focusScene=()=>{const sb=q("#blScene");if(sb)sb.focus();};
  const stepPad=(which,dir,sel)=>{
    setAngle(which,(which==="A"?b.aA:b.aB)+dir*0.5,sel);
    focusScene();paint();paintPanel();
    hint.textContent=T("خطوة زاوية: الزاوية الواقفة للمحطة ","Angle step: the standing angle of station ")+(which==="A"?T("أ ","A "):T("ب ","B "))+(which==="A"?b.aA:b.aB).toFixed(1)+T("° في نافذة محطتها أعلى المشهد. تابع بوسادتي الخطوة ±0.5° أو بسهمَي لوحة المفاتيح حتى تقف الزاوية على القيمة التي تريدها بالضبط.","° in its station window above the scene. Continue with the ±0.5° step pads or the keyboard arrows until the angle stands exactly on the value you want.");
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown
     themselves: the power rocker toggles the power and each
     step pad tap steps its disc by exactly 0.5° at
     pointerdown. A disc drag rotates the disc by hand
     around its centre, carries its pointer id, ends at
     pointerup or pointercancel, and is never cancelled by
     a pointermove that reports no button held. The drag
     angle is converted through the one BL_GEOM definition
     the scene itself is drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintPanel();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/BL_GEOM.W,r.height/BL_GEOM.H);
    const ox=(r.width-BL_GEOM.W*sc)/2,oy=(r.height-BL_GEOM.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(inRect(p,BL_GEOM.padAL)){stepPad("A",-1,"padAL");return;}
    if(inRect(p,BL_GEOM.padAR)){stepPad("A",1,"padAR");return;}
    if(inRect(p,BL_GEOM.padBL)){stepPad("B",-1,"padBL");return;}
    if(inRect(p,BL_GEOM.padBR)){stepPad("B",1,"padBR");return;}
    if(inRect(p,BL_GEOM.pwr)){
      b.sel="pwr";b.power=!b.power;lastKey="";
      hint.textContent=b.power
        ?T("تعمل المنصة: مصدر الأزواج والعدّادات حيّة، ويمكنك العدّ والتسجيل.","The bench is on: the pair source and the counters are live, and you can count and record.")
        :T("أُطفئت المنصة: العدّادات مظلمة والتسجيل مرفوض حتى تعيد تشغيلها بضغط مفتاح الطاقة. عدّاتك المسجلة محفوظة كما هي.","The bench is off: the counters are dark and recording is refused until you switch it back on by tapping the power rocker. Your recorded counts are kept as they are.");
      paint();paintPanel();
      return;
    }
    const discs=[["A",BL_GEOM.discA],["B",BL_GEOM.discB]];
    for(const [which,G] of discs){
      if(Math.hypot(p.x-G.x,p.y-G.y)<=G.r+7){
        /* The discs turn by the pointer's travel from the grab
           point (Round 5 drag audit): the raw grab angle and the
           standing angle are kept, and setAngle's own 0 to 180
           clamp and 0.5 degree grid apply as before, so grabbing
           a disc away from its pointer never snaps it. */
        let raw0=Math.atan2(p.x-G.x,-(p.y-G.y))*180/Math.PI;if(raw0<0)raw0+=360;
        drag={role:which,pid:e.pointerId,raw0:raw0,startA:which==="A"?b.aA:b.aB};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        focusScene();e.preventDefault();paintSoon();
        return;
      }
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
    const G=drag.role==="A"?BL_GEOM.discA:BL_GEOM.discB;
    let raw=Math.atan2(p.x-G.x,-(p.y-G.y))*180/Math.PI;if(raw<0)raw+=360;
    let d=raw-drag.raw0;
    if(d>180)d-=360;else if(d<-180)d+=360;
    setAngle(drag.role,drag.startA+d,"disc"+drag.role);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paint();paintPanel();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  q("#blScene").addEventListener("keydown",e=>{
    if(session.finished)return;
    const which=(b.sel==="discB"||b.sel==="padBL"||b.sel==="padBR")?"B":"A";
    if(e.key==="ArrowLeft"){stepPad(which,-1,which==="A"?"padAL":"padBL");e.preventDefault();}
    else if(e.key==="ArrowRight"){stepPad(which,1,which==="A"?"padAR":"padBR");e.preventDefault();}
  });
  q("#blRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا من مفتاح الطاقة على لوحة التحكم أسفل المشهد، فمن غير طاقة العدّادات مظلمة ولا تسجيل.","The power is off: switch it on first from the power rocker on the control deck at the foot of the scene; with no power the counters are dark and recording is disabled.");return;}
    if(blTurning(b)){hint.textContent=T("المحلّلان ما زالا يدوران: انتظر حتى يقف قرصاهما على الزاويتين المضبوطتين على التدريج المطبوع، فالعدّ يُسجَّل بالزاوية التي بلغها القرص فعلًا لا بالزاوية المطلوبة وحدها.","The analysers are still turning: wait until their discs stop on the set angles on the printed scale, because the count is recorded at the angle the disc actually reached, not the requested angle alone.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const t=session.sw.value(),tr=+t.toFixed(1);
    if(!(tr>=19.5)){hint.textContent=T("العدّ قصير جدًا: عدّ الفترة المعلنة كاملة، 20 ثانية من زمن التجربة، عند كل إعداد وبنفس الأمانة.","The count is too short: count the full stated interval, 20 s of experiment time, at every setting and with the same honesty.");return;}
    const c=curCounts();
    if(b.mode==="sA"){
      if(!(c.A>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
      b.singA={N:c.A,t:tr,rate:c.A*LAB_BL.T/tr};
    }else if(b.mode==="sB"){
      if(!(c.B>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
      b.singB={N:c.B,t:tr,rate:c.B*LAB_BL.T/tr};
    }else{
      const idx=LAB_BL.SETS.findIndex(s=>s.a===b.aA&&s.b===b.aB);
      if(idx<0){hint.textContent=T("الزاويتان الحاليتان لا تطابقان أي إعداد في خطة القياس: اختر إعدادًا من شرائح الخطة بالأعلى فتضبط الزاويتين بالضبط، أو اسحب القرصين حتى تقفا على زاويتي إعداد معلن بالضبط.","The current angles match no setting in the measurement plan: choose a setting from the plan chips above and they set the two angles exactly, or drag the two discs until they stand exactly on the angles of a stated setting.");return;}
      if(!(c.C>0)){hint.textContent=T("عدّاد التوافقات لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The coincidence counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
      b.coinc[idx]={N:c.C,t:tr,rate:c.C*LAB_BL.T/tr};
    }
    session.sw.reset();lastKey="";
    paint();paintBlData(session);paintPanel();
    hint.textContent=T("سُجّل العدّ في الجدول وصُفّرت الساعة. اختر الإعداد التالي من شرائح الخطة وكرر العدّ الكامل بالفترة نفسها.","Count recorded in the table and the watch reset. Choose the next setting from the plan chips and repeat the full count over the same interval.");
  };
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    paintPanel();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}

function paintBlData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#blTblPanel"),pG=stage.querySelector("#blDataBelow");
  if(!pT||!pG)return;
  const b=session.bench;
  let html="";
  if(b.singA||b.singB){
    const rowS=(lab,s)=>s?`<tr><td>${lab}</td><td dir="ltr">${s.N}</td><td dir="ltr">${s.t.toFixed(1)}</td><td dir="ltr">${s.rate.toFixed(1)}</td></tr>`:"";
    html+=`<h3 style="margin-top:10px">${T("عدّات المفردات","Singles counts")}</h3>
   <table class="tt"><thead><tr><th>${T("المحطة","Station")}</th><th>${T("العدد","Count")}</th><th>${T("الزمن (s)","Time (s)")}</th><th>${T("المعدل لكل 20 ثانية","Rate per 20 s")}</th></tr></thead><tbody>
   ${rowS(T("أ وحدها (ب محجوبة)","A alone (B shuttered)"),b.singA)}
   ${rowS(T("ب وحدها (أ محجوبة)","B alone (A shuttered)"),b.singB)}
   </tbody></table>`;
  }
  const doneC=b.coinc.filter(Boolean).length;
  if(doneC){
    const body=LAB_BL.SETS.map((s,i)=>{
      const c=b.coinc[i];
      return `<tr><td dir="ltr">${LAB_BL.TAGS[i]}</td><td dir="ltr">${s.a}°</td><td dir="ltr">${s.b}°</td><td dir="ltr">${c?c.N:""}</td><td dir="ltr">${c?c.t.toFixed(1):""}</td><td dir="ltr">${c?c.rate.toFixed(1):""}</td></tr>`;
    }).join("");
    html+=`<h3 style="margin-top:12px">${T("عدّات التوافقات","Coincidence counts")}</h3>
   <table class="tt"><thead><tr><th>${T("الإعداد","Setting")}</th><th>${T("زاوية أ","Angle A")}</th><th>${T("زاوية ب","Angle B")}</th><th>${T("العدد","Count")}</th><th>${T("الزمن (s)","Time (s)")}</th><th>${T("المعدل لكل 20 ثانية","Rate per 20 s")}</th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(!html)html=`<p class="small" style="margin:8px 0 0">${T("لا عدّات بعد: ابدأ بعدّ مفردات المحطة أ من شريحة الخطة.","No counts yet: start with the singles count at station A from the plan chip.")}</p>`;
  pT.innerHTML=html;
  const complete=b.singA&&b.singB&&doneC===8;
  if(!complete){
    const miss=[];
    if(!b.singA)miss.push(T("عدّ مفردات أ","the singles count at A"));
    if(!b.singB)miss.push(T("عدّ مفردات ب","the singles count at B"));
    if(doneC<8)miss.push(T("عدّات التوافقات: "+AR(doneC)+" من "+AR(8),"coincidence counts: "+doneC+" of 8"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل خطة القياس كلها. الناقص الآن: ","The extraction unlocks when the whole measurement plan is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const E=[];
  for(let p=0;p<4;p++){
    const rm=b.coinc[2*p].rate,rp=b.coinc[2*p+1].rate;
    E.push((rm-rp)/(rm+rp));
  }
  const S=E[0]-E[1]+E[2]+E[3];
  const Sm=blModelS(b);
  const errS=Math.abs(S-Sm)/Sm*100;
  let meanAbsE=0;
  for(let p=0;p<4;p++)meanAbsE+=Math.abs(E[p]-blModelE(b,p));
  meanAbsE/=4;
  const score=Math.max(0,Math.min(100,Math.round(100-errS-20*meanAbsE)));
  const pts=[{x:-67.5,y:E[1]},{x:-22.5,y:E[0]},{x:-22.5,y:E[3]},{x:22.5,y:E[2]}];
  /* the computation steps, shown explicitly with the
     learner's own recorded rates */
  const stepRows=[0,1,2,3].map(p=>{
    const rm=b.coinc[2*p].rate,rp=b.coinc[2*p+1].rate;
    return `<div class="lab-xrow"><span>${T("خطوة حساب الارتباط E"+(p+1)+" من معدلاتك: (معدل "+LAB_BL.TAGS[2*p]+" ناقص معدل "+LAB_BL.TAGS[2*p+1]+") ÷ مجموعهما","Correlation step E"+(p+1)+" from your rates: (rate at "+LAB_BL.TAGS[2*p]+" minus rate at "+LAB_BL.TAGS[2*p+1]+") / their sum")}</span><b dir="ltr">(${rm.toFixed(1)} − ${rp.toFixed(1)}) / (${rm.toFixed(1)} + ${rp.toFixed(1)}) = ${E[p].toFixed(3)}</b></div>`;
  }).join("");
  const sStep=`<div class="lab-xrow"><span>${T("خطوة جمع CHSH بأرقامك: S = E1 ناقص E2 زائد E3 زائد E4","The CHSH combination step with your numbers: S = E1 minus E2 plus E3 plus E4")}</span><b dir="ltr">${E[0].toFixed(3)} − (${E[1].toFixed(3)}) + ${E[2].toFixed(3)} + ${E[3].toFixed(3)} = ${S.toFixed(3)}</b></div>`;
  let out=labPlot12(pts,{prefix:"blG",aria:T("رسم قيم الارتباط الأربع مقابل فرق زاويتي المحطتين من عدّاتك","Graph of your four correlation values against the angle difference between the two stations, from your counts"),xTitle:T("فرق الزاويتين أ ناقص ب (درجة)","Angle difference A minus B (deg)"),yTitle:T("الارتباط E","Correlation E"),xMin:-90,xMax:90,yMin:-1.1,yMax:1.1,hline:0,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("معدل مفرداتك عند أ (لكل 20 ثانية)","Your singles rate at A (per 20 s)")}</span><b dir="ltr">${b.singA.rate.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("معدل مفرداتك عند ب (لكل 20 ثانية)","Your singles rate at B (per 20 s)")}</span><b dir="ltr">${b.singB.rate.toFixed(1)}</b></div>
     ${stepRows}
     <div class="lab-xrow"><span>${T("ارتباطاتك الأربعة E من معدلات توافقاتك","Your four correlations E from your coincidence rates")}</span><b dir="ltr">${E.map(v=>v.toFixed(3)).join(" · ")}</b></div>
     ${sStep}
     <div class="lab-xrow"><span>${T("قيمة CHSH الخاصة بك S = E1 ناقص E2 زائد E3 زائد E4","Your CHSH value S = E1 minus E2 plus E3 plus E4")}</span><b dir="ltr">${S.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("الحد الكلاسيكي لأي قصة متغيرات خفية محلية","Classical bound for any local hidden variable story")}</span><b dir="ltr">2.000</b></div>
     <div class="lab-xrow"><span>${T("قيمة النموذج الكمومية في هذه الجلسة","The quantum model value in this session")}</span><b dir="ltr">${Sm.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق بين قيمتك وقيمة النموذج","Percentage difference between your value and the model value")}</span><b dir="ltr">${errS.toFixed(1)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${S>2?T("الحكم: قيمتك S فوق الحد الكلاسيكي 2، فلا توجد قصة متغيرات خفية محلية تستطيع إعادة إنتاج عدّاتك: الارتباط الذي قسته أقوى مما تسمح به أي تعليمات مسبقة يحملها كل فوتون معه.","Verdict: your S sits above the classical bound of 2, so no local hidden variable story can reproduce your counts: the correlation you measured is stronger than any pre-carried instructions each photon could bring with it."):T("الحكم: قيمتك S لم تتجاوز الحد الكلاسيكي 2، وهذا غير متوقع من عدّات صادقة على خطة كاملة: راجع أن كل إعداد عُدّ على الفترة الكاملة نفسها وأن الزاويتين ضبطتا من شرائح الخطة بالضبط.","Verdict: your S did not pass the classical bound of 2, which honest counts on a complete plan should not produce: check that every setting was counted over the same full interval and that the angles were set exactly from the plan chips.")}</p>
   <button class="btn primary block" id="blFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#blFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أجريت اختبار بل بنفسك على خطة CHSH كاملة: عدّدت مفردات كل محطة وحدها (معدل أ "+AR(b.singA.rate.toFixed(1))+" ومعدل ب "+AR(b.singB.rate.toFixed(1))+" لكل 20 ثانية)، ثم عدّدت التوافقات عند الإعدادات الثمانية المعلنة على الفترة الكاملة عند كل إعداد، فجاءت ارتباطاتك الأربعة من معدلاتك أنت: "+E.map(v=>AR(v.toFixed(3))).join(" و")+". ومنها قيمة CHSH الخاصة بك "+AR(S.toFixed(3))+"، فوق الحد الكلاسيكي 2، وقريبة من قيمة النموذج الكمومية في هذه الجلسة "+AR(Sm.toFixed(3))+" بنسبة فرق "+AR(errS.toFixed(1))+"٪. الدرس: لا توجد قصة متغيرات خفية محلية تعيد إنتاج هذه الأرقام، فالفوتونان لا يحمل كل منهما تعليمات مسبقة لكل زاوية ممكنة، ومع ذلك لا تسافر أي رسالة قابلة للتحكم أسرع من الضوء، لأن نتيجة كل طرف وحده عشوائية تمامًا ولا يظهر الارتباط إلا عند مقارنة القائمتين.",
      "You ran the Bell test yourself on a complete CHSH plan: you counted the singles at each station alone (rate at A "+b.singA.rate.toFixed(1)+" and at B "+b.singB.rate.toFixed(1)+" per 20 s), then counted coincidences at the eight stated settings over the full interval at every setting, and your four correlations came from your own rates: "+E.map(v=>v.toFixed(3)).join(", ")+". From them your CHSH value is "+S.toFixed(3)+", above the classical bound of 2 and close to the quantum model value of this session, "+Sm.toFixed(3)+", a percentage difference of "+errS.toFixed(1)+"%. The lesson: no local hidden variable story reproduces these numbers, for the two photons do not each carry pre-set instructions for every possible angle, yet no controllable message travels faster than light, because each side's own result is completely random and the correlation appears only when the two lists are compared.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Exp 60 extraction, calc and gate mirrors ----------
   Pure views over the bench state, mirroring paintBlData and
   the shipped record handler exactly (same singles and
   coincidence records, same E arithmetic from the learner's
   own rates, same CHSH combination, model value, error and
   score arithmetic, same gate order in the record handler),
   for the workspace rail, the Orbi guidance strip, the sound
   block and tests. They name gates and state only: the
   session parameters are never exposed, the model value and
   the score appear only inside extract once the plan is
   complete, where the bench's own extraction already reveals
   them, and calc carries only the stated angles of the plan,
   the standing angles the station windows display, the
   learner's own records and counts, and booleans naming what
   is missing, mirroring the missing list the bench itself
   prints. */
function blExtractBench(b){
  const doneC=b.coinc.filter(Boolean).length;
  const base={ok:false,singA:!!b.singA,singB:!!b.singB,doneC:doneC,
    done:(b.singA?1:0)+(b.singB?1:0)+doneC,
    singRateA:b.singA?b.singA.rate:null,singRateB:b.singB?b.singB.rate:null};
  if(!(b.singA&&b.singB&&doneC===8))return base;
  const E=[];
  for(let p=0;p<4;p++){
    const rm=b.coinc[2*p].rate,rp=b.coinc[2*p+1].rate;
    E.push((rm-rp)/(rm+rp));
  }
  const S=E[0]-E[1]+E[2]+E[3];
  const Sm=blModelS(b);
  const errS=Math.abs(S-Sm)/Sm*100;
  let meanAbsE=0;
  for(let p=0;p<4;p++)meanAbsE+=Math.abs(E[p]-blModelE(b,p));
  meanAbsE/=4;
  const score=Math.max(0,Math.min(100,Math.round(100-errS-20*meanAbsE)));
  return {ok:true,singA:true,singB:true,doneC:8,done:10,
    singRateA:b.singA.rate,singRateB:b.singB.rate,
    E:E,S:S,Sm:Sm,errS:errS,meanAbsE:meanAbsE,score:score};
}
function blCalcOf(b){
  const ex=blExtractBench(b);
  const idx=b.mode==="c"?LAB_BL.SETS.findIndex(s=>s.a===b.aA&&s.b===b.aB):-1;
  return {power:!!b.power,mode:b.mode,aA:b.aA,aB:b.aB,
    discA:blDiscA(b),discB:blDiscB(b),turning:blTurning(b),
    curTag:idx>=0?LAB_BL.TAGS[idx]:null,
    singA:!!b.singA,singB:!!b.singB,
    singRateA:b.singA?b.singA.rate:null,singRateB:b.singB?b.singB.rate:null,
    doneC:ex.doneC,done:ex.done,
    perSetting:LAB_BL.SETS.map((s,i)=>({tag:LAB_BL.TAGS[i],a:s.a,b:s.b,
      done:!!b.coinc[i],current:b.mode==="c"&&idx===i})),
    complete:ex.ok,ok:ex.ok,
    E:ex.ok?ex.E:null,S:ex.ok?ex.S:null,score:ex.ok?ex.score:null};
}
/* The shipped record gate, pure: it mirrors what a press of
   the record button does at the bench's current state, in the
   handler's own order, and returns the name of the gate that
   would refuse it (or null when the press lands). */
function blGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(blTurning(b))return "turning";
  if(!session.sw)return null;
  if(session.sw.isRunning())return "watchRunning";
  const tr=+session.sw.value().toFixed(1);
  if(!(tr>=19.5))return "countShort";
  const c=blCounts(b,tr);
  if(b.mode==="sA")return c.A>0?null:"noCount";
  if(b.mode==="sB")return c.B>0?null:"noCount";
  const idx=LAB_BL.SETS.findIndex(s=>s.a===b.aA&&s.b===b.aB);
  if(idx<0)return "anglesOffPlan";
  return c.C>0?null:"noCount";
}

/* ---------- Exp 60 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[60]=buildBlBench;
window.ORB_LAB_60={meta:{id:60,engine:"1.0"},
  mount:function(session){return buildBlBench(session);},
  paintData:function(session){return paintBlData(session);},
  extract:blExtractBench,calc:blCalcOf,gateKey:blGateKey};
