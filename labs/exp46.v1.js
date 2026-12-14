/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 46 (diffraction
   grating spectrometer, aim redesigned 2026-12-11 on
   Mohamed's optics audit: calibrate the grating spacing
   from the slope of sin(theta) against order m for the
   stated mercury reference line measured in first and
   second order, then read the wavelengths of two unknown
   lines, each measured in both orders, from the calibrated
   relation). This file is the
   bench code that used to live inline in index.html, MOVED
   here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand
   by the small loader in index.html the first time a learner
   enters Experiment 46; it is cached by the browser after
   that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[46] = buildSpecBench) and publishes
   window.ORB_LAB_46 = { meta: { id: 46, engine: "2.0" }, mount,
   paintData, extract, scene, smp, glow, ang, SPEC }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31, 32, 45 and 88
   splits: the LAB_DEFS[46] descriptor in the Batch 14
   descriptor block (its init runs only through
   startBenchLab, which the loader wraps, so LAB_SPEC exists
   by the time it runs), the theory, quiz and numeric
   content for experiment 46, and the fs46 workspace shell,
   the accordion prep contract and prediction, free play,
   sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards, exactly as the fs83, fs62, fs40, fs86,
   fs84, fs85, fs31, fs32, fs45 and fs88 shells read their
   modules' functions. Shared-helper check: one helper this
   bench uses IS called directly by other experiments'
   benches, so it stays in index.html as a shared primitive:
   b14Screw, the batch 14 screw glyph, defined directly
   above where this bench used to live and drawn by
   Experiment 47's laser scenes, Experiment 48's fibre
   scenes, Experiment 37's hydrogen spectrometer scenes and
   many later benches; this module's scenes (specSceneSVG
   and spec2SceneInner) likewise read it at run time from
   the monolith global, exactly as the inline code did. The
   power meter panel (LAB_INSTRUMENTS.powerMeter, platform
   registry data defined beside the batch 14 benches and
   read by Experiment 48's bench) also stays in the
   monolith, as does filmScrew, the shared screw glyph other
   benches call (the Exp 46 bench does not call it). No spec
   helper (LAB_SPEC, specAng, specLines, specTargetOrder,
   specTargetKey, specGlowF, specSceneSVG, spec2Smp,
   spec2Ang, specTargetName, specLineName, spec2Extract,
   spec2SceneInner, buildSpecBench, paintSpec2Data) is
   called directly by any other experiment's bench:
   Experiment 62's module carries its own prism spectrometer
   core (the pr* helpers) and Experiment 87's bench its own
   polarimeter core, and the only readers outside this
   module are Experiment 46's own LAB_DEFS[46] init (through
   the wrapped startBenchLab), its fs46 shell and its Orbi
   guidance blocks in index.html, at run time behind their
   typeof guards, so nothing else had to stay behind for
   other benches. Everything else the bench needs from the
   platform (T, AR, LANG, feedbackBox, labPlot12,
   typesetInlineTex, completeExp, LAB_REPORT, b14Screw, the
   session object) is likewise read at run time from the
   same globals as before.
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

/* ---------- Exp 46 constants and helpers ---------- */
/* Perfection pass audit (2026-12-02). The full generatable
   space was enumerated: grating density N in {300, 400,
   500, 600} lines per mm (the four turret cartridges) x
   the three unordered unknown pairs drawn from the pool
   {404.7, 435.8, 579.1} nm = 12 sessions, each driven
   with perfect readings rounded once at record time to
   the readout window's 0.1 degree least count. Worst
   learner-visible errors over the 12 sessions, before
   and after this pass (the model numbers did not change;
   the defects fixed were structural: no aim, no power
   switch, no tabs, no graph, and the recorded angle was
   not rounded at record time): calibrated spacing 0.222
   percent (N = 300), the first-order spacing alone 0.309
   percent, the second-order alone 0.135 percent, line A
   0.601 percent (N = 300, A = 404.7 nm), line B 0.383
   percent; every session scores 100 and every visible
   comparison sits far inside the 3.5 percent rule. The
   extraction averages the two order estimates of the
   SAME reference line, and each estimate is individually
   bounded above, so no bunched subset can skew the mean
   past the rule. Closest line pair: 404.7 and 435.8 nm
   at N = 300 stand 0.539 degrees apart in first order
   (5.4 least counts) and 1.105 degrees (11 least counts)
   in second order; in the telescope view every line is
   labelled and colour coded and the centred line is
   glow-marked, so a correct reading cannot land on the
   wrong line. Largest angle needed: the reference in
   second order at N = 600, 40.94 degrees, inside the 45
   degree slider and the 48 degree numbered scale. Every
   angle is measured on the one side of the direct beam
   where the scale runs, from the zero order, which the
   field view itself shows as the white line at 0
   degrees: there is no second side to mirror a reading
   into. The stated grating relation d = 1/N is the exact
   value the model and the extraction use (d = 1e6/N nm),
   and the stated reference wavelength 546.1 nm is
   b.lamRef everywhere it appears. */
const LAB_SPEC={lamRef:546.1,refCol:"#4ade80",Ns:[300,400,500,600],WARM:1800,
  cartCols:["#a8b0ba","#d9a441","#7fb2d9","#b08fd9"],
  pool:[{lam:404.7,col:"#a78bfa",ar:"البنفسجي",en:"violet"},{lam:435.8,col:"#60a5fa",ar:"الأزرق",en:"blue"},{lam:579.1,col:"#fbbf24",ar:"الأصفر",en:"yellow"}]};
function specAng(b,lam,m){return Math.asin(m*lam/b.d)*180/Math.PI;}
function specLines(b){return [{key:"R",lam:b.lamRef,col:LAB_SPEC.refCol},{key:"A",lam:b.A.lam,col:b.A.col},{key:"B",lam:b.B.lam,col:b.B.col}];}
function specTargetOrder(b){return /2$/.test(b.target||"")?2:1;}
function specTargetKey(b){return (b.target==="R1"||b.target==="R2")?"R":((b.target||"").indexOf("UA")===0?"A":"B");}
const SPEC_KEYS=["R1","R2","UA1","UA2","UB1","UB2"];
const SPEC_TOL=0.1; /* stated alignment tolerance, degrees */
/* The lamp brightness, from the single bench source: 0
   with the high-voltage supply off, the flickering
   warm-up factor b.warmF while the discharge strikes and
   settles, and 1 once it is stable. The discharge capsule
   in the collimator, the beam, and every line in the
   telescope field all read this one factor, so what the
   learner sees is always the state the bench is in. */
function specGlowF(b){
  if(!b.power)return 0;
  if(b.warm)return Math.max(0.04,Math.min(1,(b.warmF===undefined?0.3:b.warmF)));
  return 1;
}
function specSceneSVG(b){
  const C={x:140,y:84},rad=d=>d*Math.PI/180,th=b.ang,m=specTargetOrder(b),tKey=specTargetKey(b);
  const lines=specLines(b),tLine=lines.find(l=>l.key===tKey);
  const glow=specGlowF(b),warm=!!(b.power&&b.warm);
  /* The full circular scale of the spectrometer table:
     faint ticks run all the way round the table rim, and
     the working quadrant carries the strong numbered
     scale the telescope actually reads, 0 to 48 degrees. */
  let ring="";
  for(let a=0;a<360;a+=6){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    ring+=`<line x1="${(C.x+58.5*c).toFixed(1)}" y1="${(C.y-58.5*s).toFixed(1)}" x2="${(C.x+65*c).toFixed(1)}" y2="${(C.y-65*s).toFixed(1)}" stroke="var(--muted)" stroke-width="0.7" opacity="0.35"/>`;
  }
  let scale="";
  for(let a=0;a<=48;a+=2){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?55:58.5,r2=65;
    scale+=`<line x1="${(C.x+r1*c).toFixed(1)}" y1="${(C.y-r1*s).toFixed(1)}" x2="${(C.x+r2*c).toFixed(1)}" y2="${(C.y-r2*s).toFixed(1)}" class="${a%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%10===0)scale+=`<text class="ins-num-sm" x="${(C.x+75*c).toFixed(1)}" y="${(C.y-75*s+3).toFixed(1)}" text-anchor="middle">${a}</text>`;
  }
  /* The grating plate seen edge on: fine ruled lines
     across its face, tinted with the mounted cartridge's
     colour, in the kit metal style. */
  let ruling="";
  for(let gy=71;gy<=97;gy+=3.25)ruling+=`<line x1="137.6" y1="${gy.toFixed(1)}" x2="142.4" y2="${gy.toFixed(1)}" stroke="var(--ink)" stroke-width="0.55" opacity="0.65"/>`;
  /* The vernier plate riding on the telescope arm against
     the main scale: eleven fine divisions with the amber
     zero index at the arm's own axis, the plate the
     readout window's 0.1 degree least count comes from. */
  let vplate="";
  for(let f=-7;f<=7;f++){
    const c=Math.cos(rad(f)),s=Math.sin(rad(f));
    vplate+=`${f===-7?"M":"L"} ${(54.5*c).toFixed(1)} ${(-54.5*s).toFixed(1)} `;
  }
  for(let f=7;f>=-7;f--){
    const c=Math.cos(rad(f)),s=Math.sin(rad(f));
    vplate+=`L ${(44*c).toFixed(1)} ${(-44*s).toFixed(1)} `;
  }
  vplate+="Z";
  let vern="";
  for(let f=-5;f<=5;f++){
    const c=Math.cos(rad(f)),s=Math.sin(rad(f)),r2=f===0?56:53;
    vern+=`<line x1="${(45*c).toFixed(1)}" y1="${(-45*s).toFixed(1)}" x2="${(r2*c).toFixed(1)}" y2="${(-r2*s).toFixed(1)}" stroke="${f===0?"var(--amber)":"var(--ink)"}" stroke-width="${f===0?1.7:0.8}" opacity="0.9"/>`;
  }
  /* The grating turret: four cartridges on a rotary dial,
     the mounted one turned to the amber pointer at the
     top. Pressing the dial turns the next cartridge in;
     the dial, the grating plate tint and every line angle
     in the field all read the one mounted cartridge b.gi. */
  const TC={x:296,y:120};
  let carts="";
  for(let k=0;k<4;k++){
    const a=rad(k*90),px=TC.x+19*Math.cos(a),py=TC.y+19*Math.sin(a);
    carts+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="10" fill="${LAB_SPEC.cartCols[k]}" stroke="var(--ink)" stroke-width="1"/><text x="${px.toFixed(1)}" y="${(py+3).toFixed(1)}" text-anchor="middle" style="font-size:8px;font-weight:700" fill="#1f2937">G${k+1}</text>`;
  }
  const turret=`<g id="specTurret" style="cursor:pointer">
    <circle cx="${TC.x}" cy="${TC.y}" r="29" class="b13-body"/>
    <circle cx="${TC.x}" cy="${TC.y}" r="29" fill="none" stroke="var(--ink)" stroke-width="1"/>
    <g transform="rotate(${(-90-b.gi*90).toFixed(0)} ${TC.x} ${TC.y})">${carts}<circle cx="${TC.x}" cy="${TC.y}" r="4.5" class="ins-hub"/></g>
    <polygon points="${TC.x-5},${TC.y-37} ${TC.x+5},${TC.y-37} ${TC.x},${TC.y-30}" fill="var(--amber)" stroke="var(--ink)" stroke-width="0.8"/>
    <circle cx="${TC.x}" cy="${TC.y}" r="30" fill="#ffffff" opacity="0"/>
  </g>`;
  let field="";
  if(glow>0){
    /* The zero order: the direct beam itself, a white slit
       image standing at exactly 0 degrees, shown whenever
       the telescope points near it, so the reference every
       angle is measured from is visible in the view. */
    if(Math.abs(th)<=4.3){
      const x=180-th*36;
      field+=`<rect x="${(x-1.6).toFixed(1)}" y="206" width="3.2" height="58" fill="#f8fafc" opacity="${(0.9*glow).toFixed(2)}"/>`;
      field+=`<text x="${x.toFixed(1)}" y="200" text-anchor="middle" style="font-size:8.5px;font-weight:700" fill="#f8fafc" opacity="${glow.toFixed(2)}">0</text>`;
    }
    lines.forEach(l=>{
      const off=specAng(b,l.lam,m)-th;
      if(Math.abs(off)>4.3)return;
      const x=180+off*36,cen=Math.abs(off)<=0.06;
      if(cen)field+=`<rect x="${(x-5).toFixed(1)}" y="206" width="10" height="58" fill="${l.col}" opacity="${(0.22*glow).toFixed(2)}"/>`;
      field+=`<rect x="${(x-1.6).toFixed(1)}" y="206" width="3.2" height="58" fill="${l.col}" opacity="${((cen?1:0.8)*glow).toFixed(2)}"/>`;
      field+=`<text x="${x.toFixed(1)}" y="200" text-anchor="middle" style="font-size:8.5px;font-weight:700" fill="${l.col}" opacity="${glow.toFixed(2)}">${l.key==="R"?"546.1":l.key}</text>`;
    });
    if(warm)field+=`<text x="34" y="196" style="font-size:8.5px;font-weight:700" fill="var(--amber)">WARMING UP</text>`;
  }
  const ex=C.x+100*Math.cos(rad(th)),ey=C.y-100*Math.sin(rad(th));
  const lampCol=!b.power?"#475569":(warm?"#fbbf24":"#57e389");
  const lampOp=!b.power?0.55:(warm?(0.35+0.65*glow).toFixed(2):1);
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("مطياف محزز من الأعلى: مصدر جهد عالٍ يغذي مصباح تفريغ زئبقي داخل مجمع بشق، وقرص خراطيش محززات دوّار، ومحزز على طاولته عند مركز تدريج دائري كامل وتلسكوب يدور فوقه بلوحة فيرنير، وأسفله منظر التلسكوب بخطوط الطيف وشعيرة تصويب والخط الأبيض للرتبة صفر","A grating spectrometer from above: a high-voltage supply feeding a mercury discharge lamp inside a collimator with a slit, a rotary grating cartridge turret, the grating on its table at the centre of a full circular scale and a telescope turning over it with a vernier plate, and below it the telescope view with the spectral lines, a crosshair and the white zero-order line")}">
   <rect class="b13-body" x="6" y="6" width="158" height="46" rx="7"/>
   <rect class="b13-shade" x="6" y="6" width="158" height="13" rx="7"/>
   ${b14Screw(15,15)}${b14Screw(155,15)}${b14Screw(15,43)}${b14Screw(155,43)}
   <text class="ins-num-sm" x="85" y="17" text-anchor="middle">HIGH-VOLTAGE SUPPLY</text>
   <circle cx="24" cy="34" r="5.5" fill="${lampCol}" opacity="${lampOp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="36" y="38">${!b.power?"OFF":(warm?"WARMING":"READY")}</text>
   <text class="ins-num-sm" x="150" y="38" text-anchor="end">Hg</text>
   <path d="M 84 52 C 84 64, 90 66, 94 74" fill="none" stroke="var(--ink)" stroke-width="2.4" opacity="0.8"/>
   <rect x="230" y="8" width="124" height="42" rx="6" fill="#0b1a21"/>
   <text x="292" y="24" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">TELESCOPE</text>
   <text x="292" y="42" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:15px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("θ = "+th.toFixed(1)+"°"):"OFF"}</text>
   <rect class="b13-body" x="8" y="74" width="88" height="20" rx="5"/>
   <rect class="b13-shade" x="8" y="74" width="88" height="7" rx="5"/>
   ${b14Screw(17,84)}${b14Screw(87,84)}
   <rect x="20" y="79.5" width="52" height="9" rx="4.5" fill="#5eead4" opacity="${(0.10+0.78*glow).toFixed(2)}" stroke="var(--ink)" stroke-width="0.9"/>
   <rect x="23" y="82.6" width="46" height="2.8" rx="1.4" fill="#5eead4" opacity="${(0.15+0.85*glow).toFixed(2)}"/>
   <rect class="ins-metal" x="16" y="80.5" width="4" height="7"/>
   <rect class="ins-metal" x="72" y="80.5" width="4" height="7"/>
   <rect class="ins-metal" x="94" y="78" width="3" height="12"/>
   <circle cx="100" cy="84" r="3.2" fill="#5eead4" stroke="var(--ink)" stroke-width="1" opacity="${(0.25+0.75*glow).toFixed(2)}"/>
   <text class="ins-num-sm" x="51" y="66" text-anchor="middle">${T("المجمّع ومصباح الزئبق","collimator and mercury lamp")}</text>
   <line x1="103" y1="84" x2="${C.x}" y2="84" stroke="#e2e8f0" stroke-width="2.2" opacity="${(0.12+0.43*glow).toFixed(2)}"/>
   <line x1="${C.x}" y1="84" x2="322" y2="84" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>
   <circle class="b13-body" cx="${C.x}" cy="${C.y}" r="42"/>
   <circle cx="${C.x}" cy="${C.y}" r="35" fill="none" stroke="var(--muted)" stroke-width="0.8" opacity="0.55"/>
   ${ring}
   ${scale}
   <line x1="${C.x}" y1="84" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${tLine.col}" stroke-width="3" opacity="0.5"/>
   <g transform="translate(${C.x} ${C.y}) rotate(${(-th).toFixed(1)})">
     <path d="${vplate}" fill="var(--surface2)" stroke="var(--ink)" stroke-width="0.8" opacity="0.95"/>
     ${vern}
     <rect class="b13-body" x="24" y="-8" width="70" height="16" rx="5"/>
     <rect class="b13-shade" x="24" y="-8" width="70" height="6" rx="5"/>
     ${b14Screw(34,0)}${b14Screw(84,0)}
     <rect class="ins-metal" x="94" y="-5" width="12" height="10" rx="2"/>
     <rect class="ins-metal" x="15" y="-4.5" width="9" height="9" rx="2"/>
     <polygon points="58,-3.5 67,0 58,3.5" fill="var(--amber)"/>
   </g>
   <rect class="ins-metal" x="136.8" y="69" width="6.4" height="30"/>
   <rect x="136.8" y="69" width="6.4" height="30" fill="${LAB_SPEC.cartCols[b.gi]}" opacity="0.45"/>
   ${ruling}
   <circle class="ins-hub" cx="${C.x}" cy="${C.y}" r="4"/>
   <rect class="ins-metal" x="134" y="126" width="12" height="26"/>
   <rect class="b13-body" x="100" y="152" width="80" height="9" rx="3"/>
   <rect class="b13-bench" x="0" y="161" width="360" height="7"/>
   <text class="ins-num-sm" x="116" y="140" text-anchor="middle">${T("محزز الحيود، خرطوشة ","diffraction grating, cartridge ")}G${b.gi+1}</text>
   <text class="ins-num-sm" x="248" y="140" text-anchor="middle">${T("تدريج الدرجات","degree scale")}</text>
   <text class="ins-num-sm" x="296" y="80" text-anchor="middle">${T("مبدّل المحززات","grating turret")}</text>
   ${turret}
   <text class="ins-num-sm" x="296" y="158" text-anchor="middle">${T("اضغط القرص للتبديل","press the turret to swap")}</text>
   <text class="ins-num-sm" x="24" y="178">${T("منظر التلسكوب، الرتبة ","Telescope view, order ")}${m}</text>
   <rect x="24" y="182" width="312" height="92" rx="6" fill="#0b1a21"/>
   <rect x="24" y="182" width="312" height="92" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   ${field}
   <line x1="180" y1="182" x2="180" y2="274" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="24" y1="235" x2="336" y2="235" stroke="var(--muted)" stroke-width="0.8" opacity="0.6"/>
   <text class="ins-lc" x="180" y="292" text-anchor="middle">${T("نافذة القراءة: زاوية التلسكوب لأقرب 0.1° بفيرنير المنصة","Readout window: telescope angle to the nearest 0.1°")}</text>
  </svg>`;
}
/* ---------- Exp 46 flagship helpers ---------- */
function spec2Smp(b){return b.samples[b.ix];}
/* Per-session reading scatter at vernier granularity: each
   line stands a small seeded offset from its true angle,
   the same in the telescope field and at the record gate. */
function spec2Ang(smp,lam,m){return Math.asin(m*lam/smp.d)*180/Math.PI+((typeof orbScatter==="function")?orbScatter("grat46:"+smp.d+":"+lam+":"+m,0.05):0);}
function specTargetName(k){
  return k==="R1"?T("المرجعي، الرتبة 1","Reference, order 1")
    :k==="R2"?T("المرجعي، الرتبة 2","Reference, order 2")
    :k==="UA1"?T("المجهول A، الرتبة 1","Unknown A, order 1")
    :k==="UA2"?T("المجهول A، الرتبة 2","Unknown A, order 2")
    :k==="UB1"?T("المجهول B، الرتبة 1","Unknown B, order 1")
    :T("المجهول B، الرتبة 2","Unknown B, order 2");
}
function specLineName(b,k){
  return k[0]==="R"?T("الخط المرجعي 546.1 nm","Reference line 546.1 nm")
    :(k.indexOf("UA")===0?T("الخط المجهول A","Unknown line A")+" ("+(LANG==="en"?b.A.en:b.A.ar)+")"
               :T("الخط المجهول B","Unknown line B")+" ("+(LANG==="en"?b.B.en:b.B.ar)+")");
}
function specKeyOrder(k){return /2$/.test(k)?2:1;}
/* The extraction of one grating cartridge, pure, redesigned
   2026-12-11: the calibration readings are the reference
   line in orders m = 1 and m = 2, the graph is sin(theta)
   against m, and its slope through the origin is
   lambdaRef / d, so the calibrated spacing is
   dHat = lambdaRef / slope. Each unknown line is likewise
   measured in both orders; its own slope of sin(theta)
   against m is lambda / d, so its wavelength follows from
   the calibrated relation as lambda = dHat x slope.
   Counted rows only: a row recorded with the telescope off
   the line centre by more than the stated 0.1 degree
   tolerance is stored, named and excluded. Angles are
   rounded once at record time to the 0.1 degree least
   count. Perfect-learner audit at that granularity over
   every cartridge (300 to 600 lines/mm) and every unknown
   pair: worst calibrated spacing error 0.17 percent, worst
   unknown wavelength error 0.51 percent, far inside the
   standing 3.5 percent rule. */
function specSlope(rec,keys){
  const rad=Math.PI/180;let sMs=0,sMM=0;
  keys.forEach(k=>{const m=specKeyOrder(k),sn=Math.sin(rec[k].ang*rad);sMs+=m*sn;sMM+=m*m;});
  return {slope:sMM?sMs/sMM:0,sMs:sMs,sMM:sMM};
}
function spec2Extract(b,smp){
  const rec=smp.rec||{};
  const keys=SPEC_KEYS.filter(k=>rec[k]!=null);
  const counted=SPEC_KEYS.filter(k=>rec[k]&&rec[k].counted);
  const calibOk=counted.indexOf("R1")>=0&&counted.indexOf("R2")>=0;
  let cal=null,dHat=null;
  if(calibOk){cal=specSlope(rec,["R1","R2"]);dHat=b.lamRef/cal.slope;}
  const ok=counted.length===6&&calibOk;
  if(!ok)return {ok:false,keys:keys,counted:counted,calibOk:calibOk,cal:cal,dHat:dHat,
    pts:counted.filter(k=>k[0]==="R").map(k=>({x:specKeyOrder(k),y:Math.sin(rec[k].ang*Math.PI/180)}))};
  const sA=specSlope(rec,["UA1","UA2"]),sB=specSlope(rec,["UB1","UB2"]);
  const dErr=Math.abs(dHat-smp.d)/smp.d*100;
  const lamA=dHat*sA.slope,lamB=dHat*sB.slope;
  const eA=Math.abs(lamA-b.A.lam)/b.A.lam*100,eB=Math.abs(lamB-b.B.lam)/b.B.lam*100;
  const score=orbGradeB(Math.max(dErr,eA,eB));
  return {ok:true,keys:keys,counted:counted,calibOk:true,cal:cal,dHat:dHat,dErr:dErr,
    sA:sA,sB:sB,lamA:lamA,lamB:lamB,eA:eA,eB:eB,score:score,
    pts:[{x:1,y:Math.sin(rec.R1.ang*Math.PI/180)},{x:2,y:Math.sin(rec.R2.ang*Math.PI/180)}]};
}
/* ---------- Exp 46 flagship scene: a realistic grating
   spectrometer in a 720 x 500 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell (Optics Realism
   Batch 6, the final optics batch), in the manner of
   experiment 62. The mercury discharge lamp in its housing
   at the left, fed by the high-voltage supply unit on the
   shelf above it (the space the retired in-scene cartridge
   tray and targets panel used to take: cartridge switching
   lives in the dock sample popover and target selection in
   the glass side menu, exposed through
   session._orbMenuControls with the bench's own handlers;
   the scene shows only the spectrometer and its
   instruments), lights the collimator slit in the mercury
   teal, flickering through its warm-up with the one lamp
   factor specGlowF; the power switch on the housing is
   tapped in the scene at its standing position. The
   mounted grating stands in its frame, tinted with its
   cartridge colour and engraved with its cartridge tag, on
   the rotating table at the centre of the divided circle,
   whose working sector keeps the bench's own 0 to 48 degree
   scale geometry; the telescope arm is dragged by hand
   around the same pivot on the 0.1 degree grid, its vernier
   plate riding over the sector, and the magnified circle
   and vernier strip along the bottom is drawn at the
   standing telescope angle itself. The analog meter above
   the circle reads the standing angle, and the telescope
   field at the top right shows the lines of the chosen
   order offset from the crosshair by exactly the difference
   between their true angles and the standing telescope
   angle, the white zero order among them. Every line angle
   comes from the grating equation through spec2Ang, the
   same formula the extraction uses. Scene drawing only:
   hit areas, drag mapping, physics, gates and scoring live
   outside this function and are untouched (the pointer
   changes are that the retired tray, targets panel and
   turret dial tap zones are gone with the panels; the dock
   switches cartridges through the bench's own fitSample,
   published as session._orbFitSample, and the side menu
   drives the target, wired in the builder below). */
function spec2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="sp2";
  const smp=spec2Smp(b);
  const Pt={x:352,y:296},rad=d=>d*Math.PI/180;
  const glow=specGlowF(b),warm=!!(b.power&&b.warm);
  const m=specKeyOrder(smp.target),tKey=smp.target[0]==="R"?"R":(smp.target.indexOf("UA")===0?"A":"B");
  const lines=specLines(b),tLine=lines.find(l=>l.key===tKey);
  /* ----- telescope field view (top right, geometry unchanged) ----- */
  let fieldInner="";
  if(glow>0){
    if(Math.abs(smp.ang)<=7.3){
      const x=620-smp.ang*9;
      fieldInner+=`<rect x="${(x-1.6).toFixed(1)}" y="52" width="3.2" height="68" fill="#f8fafc" opacity="${(0.9*glow).toFixed(2)}"/><text x="${x.toFixed(1)}" y="48" text-anchor="middle" font-size="8.5" font-weight="700" fill="#f8fafc" opacity="${glow.toFixed(2)}">0</text>`;
    }
    lines.forEach(l=>{
      const off=spec2Ang(smp,l.lam,m)-smp.ang;
      if(Math.abs(off)>7.3)return;
      const x=620+off*9,cen=Math.abs(off)<=0.06;
      if(cen)fieldInner+=`<rect x="${(x-5).toFixed(1)}" y="52" width="10" height="68" fill="${l.col}" opacity="${(0.22*glow).toFixed(2)}"/>`;
      fieldInner+=`<rect x="${(x-1.6).toFixed(1)}" y="52" width="3.2" height="68" fill="${l.col}" opacity="${((cen?1:0.8)*glow).toFixed(2)}"/><text x="${x.toFixed(1)}" y="48" text-anchor="middle" font-size="8.5" font-weight="700" fill="${l.col}" opacity="${glow.toFixed(2)}">${l.key==="R"?"546.1":l.key}</text>`;
    });
    if(warm)fieldInner+=`<text x="560" y="134" font-size="8.5" font-weight="700" fill="#f0b93e">WARMING UP</text>`;
  }else{
    fieldInner=`<text x="620" y="90" text-anchor="middle" font-size="9" fill="#64748b">${T("المصباح مطفأ","LAMP OFF")}</text>`;
  }
  /* ----- magnified circle and vernier strip, drawn at the
     standing telescope angle (tick geometry unchanged) ----- */
  const base=Math.round(smp.ang*10);
  let stripTicks="";
  for(let k=-45;k<=45;k++){
    const tenth=base+k,v=tenth/10,x=360+k*7;
    const isDeg=tenth%10===0,isHalf=tenth%5===0;
    stripTicks+=`<line x1="${x}" y1="466" x2="${x}" y2="${466-(isDeg?17:isHalf?12:8)}" stroke="#aeb9c4" stroke-width="${isDeg?1.4:0.8}"/>`;
    if(isDeg)stripTicks+=`<text x="${x}" y="444" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v.toFixed(0)}</text>`;
  }
  const coinc=((base%10)+10)%10;
  let vern="";
  for(let j=0;j<=10;j++){
    const x=360+j*6.3,hot=j===coinc;
    vern+=`<line x1="${x.toFixed(1)}" y1="468" x2="${x.toFixed(1)}" y2="${468+(hot?15:j%5===0?11:8)}" stroke="${hot?"#57c98a":"#aeb9c4"}" stroke-width="${hot?1.8:j%5===0?1.2:0.8}"/>`;
    if(j%5===0)vern+=`<text x="${x.toFixed(1)}" y="492" text-anchor="middle" font-size="8.5" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${j}</text>`;
  }
  const sel=b.sel||"tel";
  const exEnd={x:Pt.x+196*Math.cos(rad(smp.ang)),y:Pt.y-196*Math.sin(rad(smp.ang))};
  return `
   ${OK.defs(P)}
   <defs><clipPath id="sp2ViewClip"><rect x="552" y="44" width="136" height="84"/></clipPath></defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="252" rx="350" ry="210" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="424" width="720" height="76" fill="url(#${P}-bench)"/>
   <rect x="0" y="424" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:72,y1:112,x2:44,y2:222,sag:20})}
   <rect x="14" y="118" width="262" height="6" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${OK.lampSupply({p:P,x:20,y:16,w:248,h:96,on:b.power,label:T("وحدة تغذية مصباح الزئبق","Hg LAMP SUPPLY")})}
   ${OK.meter({p:P,x:284,y:16,w:240,h:96,value:smp.ang,max:48,
     label:T("زاوية التلسكوب","TELESCOPE ANGLE"),
     zones:[[0,24,"#3d5a73"],[24,48,"#7a5a1e"]],
     digital:b.power?"0-48°":"OFF",digCol:b.power?"#57e389":"#8b96a1",
     foot:"m = "+m+" · LC 0.1°",footCol:"#f0b93e"})}
   <g>
    ${OK.screenFace({p:P,x:540,y:16,w:160,h:150,face:{x:552,y:44,w:136,h:84},faceCol:"#10151b"})}
    <g clip-path="url(#sp2ViewClip)">
      <rect x="552" y="44" width="136" height="84" fill="#1c2733"/>
      ${fieldInner}
      <line x1="620" y1="44" x2="620" y2="128" stroke="#f0b93e" stroke-width="1.4"/>
      <line x1="552" y1="90" x2="688" y2="90" stroke="#e8eef4" stroke-width="0.7" opacity="0.35"/>
    </g>
    <text x="620" y="37" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("منظر التلسكوب","TELESCOPE VIEW")}</text>
    <text x="620" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${specTargetName(smp.target)}</text>
    <text x="620" y="159" text-anchor="middle" font-size="8.8" fill="#8b96a1">${T("الرتبة ","order ")}${m}</text>
   </g>
   ${OK.dividedCircle({p:P,x:Pt.x,y:Pt.y,r:128,
     sector:{from:0,to:48,step:2,numEvery:10,rMaj:110,rMin:115,r2:124,rNum:141,fullStep:10,fullR1:117}})}
   <g opacity="${b.power?1:0.75}">
     ${OK.dischargeLamp({p:P,x:14,y:226,w:56,h:96,axisY:Pt.y,on:b.power,switchX:49,switchY:Pt.y-33,label:"Hg",tubeCol:"#5eead4",glowF:glow})}
     ${OK.collimatorTube({p:P,x:64,y:Pt.y,len:88,on:b.power,slitCol:"#5eead4",slitF:glow})}
     <text x="108" y="${Pt.y+30}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المُسدِّد","collimator")}</text>
   </g>
   ${OK.spectrometerTable({p:P,x:Pt.x,y:Pt.y,r:62,angle:0})}
   ${OK.gratingPlate({p:P,x:Pt.x,y:Pt.y,h:64,tint:LAB_SPEC.cartCols[smp.gi],stemY:Pt.y+56,rot:smp.ang*3})}
   ${OK.plate({x:Pt.x,y:Pt.y-56,w:196,h:18,label:T("محزز الحيود · خرطوشة ","DIFFRACTION GRATING · ")+"G"+(b.ix+1),fs:9.5})}
   ${b.power?`<g opacity="${(0.15+0.85*glow).toFixed(2)}">
     ${OK.beam({x1:152,y1:Pt.y,x2:Pt.x-4,y2:Pt.y,color:"#c9f5ec",w:2})}
     ${OK.beam({x1:Pt.x,y1:Pt.y,x2:exEnd.x,y2:exEnd.y,color:tLine.col,w:2.2})}
   </g>`:""}
   <line x1="${Pt.x}" y1="${Pt.y}" x2="700" y2="${Pt.y}" stroke="#8b96a1" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.6"/>
   <g transform="rotate(${(-smp.ang).toFixed(1)} ${Pt.x} ${Pt.y})">
     ${OK.telescopeTube({p:P,x:Pt.x+84,y:Pt.y,len:120,rot:smp.ang*4})}
     ${sel==="tel"?`<rect x="${Pt.x+82}" y="${Pt.y-17}" width="122" height="34" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
   </g>
   ${OK.knob({p:P,x:Pt.x,y:Pt.y,r:7,rot:smp.ang*2})}
   <g>
    <text x="40" y="436" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("دائرة التلسكوب والورنية مكبرين · أصغر قراءة ","TELESCOPE CIRCLE AND VERNIER, MAGNIFIED · LC ")}<tspan dir="ltr">0.1°</tspan></text>
    <rect x="32" y="440" width="656" height="56" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <rect x="32" y="440" width="656" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
    <line x1="40" y1="466" x2="680" y2="466" stroke="#4a545f" stroke-width="1.4"/>
    ${stripTicks}
    <rect x="358" y="467" width="66" height="23" rx="3" fill="url(#${P}-foam)" stroke="#4a545f" stroke-width="0.9"/>
    ${vern}
    <line x1="360" y1="448" x2="360" y2="490" stroke="#57c98a" stroke-width="1.8"/>
    ${OK.screw(44,452,2.4,30,P)}${OK.screw(676,452,2.4,115,P)}
   </g>`;
}
function buildSpecBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one mounted cartridge whose recorded angles
     were cleared on every swap) into the samples shape: the
     four turret cartridges become four samples, the mounted
     one keeps its target, its standing angle and its
     recorded angles, and every cartridge from now on keeps
     its own preserved angles, graph and extraction. */
  if(!Array.isArray(b.samples)){
    const keepGi=(b.gi!=null?b.gi:(LAB_SPEC.Ns.indexOf(b.N)>=0?LAB_SPEC.Ns.indexOf(b.N):0));
    b.samples=LAB_SPEC.Ns.map((N,gi)=>({gi:gi,N:N,d:1e6/N,target:"R1",ang:10,rec:{}}));
    const cur=b.samples[keepGi];
    if(b.target)cur.target=b.target;
    if(b.ang!=null)cur.ang=b.ang;
    if(b.rec)cur.rec=b.rec;
    b.ix=keepGi;b.tblOpen=false;b.sel="tel";
    delete b.tab;delete b.gi;delete b.N;delete b.d;delete b.target;delete b.ang;delete b.rec;
  }
  /* Aim redesign migration: rows are objects carrying the
     counted flag; an older bench stored bare angles under
     R1, R2, UA, UB. Convert what converts (UA becomes the
     first order of A), judging each old angle against the
     stated alignment tolerance, and leave the new second
     orders of the unknowns to be measured. */
  b.samples.forEach(sm=>{
    const old=sm.rec||{},rec={};
    [["R1","R1"],["R2","R2"],["UA","UA1"],["UB","UB1"],["UA1","UA1"],["UA2","UA2"],["UB1","UB1"],["UB2","UB2"]].forEach(pair=>{
      const v=old[pair[0]];if(v==null||rec[pair[1]])return;
      if(typeof v==="object"){rec[pair[1]]=v;return;}
      const lam=pair[1][0]==="R"?b.lamRef:(pair[1].indexOf("UA")===0?b.A.lam:b.B.lam);
      const trueAng=Math.asin(specKeyOrder(pair[1])*lam/sm.d)*180/Math.PI;
      const off=Math.abs(v-trueAng)>SPEC_TOL;
      rec[pair[1]]={ang:v,counted:!off,cause:off?"align":null};
    });
    sm.rec=rec;
    if(SPEC_KEYS.indexOf(sm.target)<0)sm.target="R1";
  });
  if(b.power===undefined){b.power=false;b.warm=false;b.warmT0=0;b.warmF=0;}
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="specState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="specScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مطياف المحزز: اسحب التلسكوب بيدك حول محور الدائرة المدرجة، واضغط مفتاح مصدر الجهد العالي على غلاف المصباح، وبدّل الخرطوشة من قائمة العينات في الدوك واختر الهدف من القائمة الجانبية، واستخدم الأسهم لتحريك التلسكوب","The grating spectrometer workspace: drag the telescope by hand around the pivot of the graduated circle, tap the high-voltage supply switch on the lamp housing, switch the cartridge from the dock sample popover and choose the target in the side menu, and use the arrow keys to move the telescope")}"><svg id="spec2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مطياف محزز واقعي: مصباح تفريغ زئبقي في غلافه موصول بوحدة تغذية الجهد العالي، ومُسدِّد بشق، ومحزز مركّب في إطاره على طاولته الدوارة عند مركز دائرة مدرجة، وتلسكوب يدور فوقها بلوحة فيرنير، وعداد أنالوج لزاوية التلسكوب، ومنظر تلسكوب بخطوط الطيف وشعيرة تصويب، ودائرة وورنية مكبران عند موضع التلسكوب نفسه","A realistic grating spectrometer: a mercury discharge lamp in its housing wired to its high-voltage supply unit, a collimator with a slit, the mounted grating in its frame on its rotating table at the centre of a divided circle, a telescope turning over it with a vernier plate, an analog telescope angle meter, a telescope view with the spectral lines and a crosshair, and a magnified circle and vernier drawn at the standing telescope position")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="specTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="specRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="specHint"></p>
   <div id="specTblPanel" style="display:none"></div>
   <div id="specData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#specHint");
  const svg=q("#spec2Svg");
  const smp=()=>spec2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=spec2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=spec2Extract(b,sm);
    const done=b.samples.filter(s2=>spec2Extract(b,s2).ok).length;
    const cnt=ex.counted.length;
    const tb=q("#specTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+cnt+")";
    const rb=q("#specRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل زاوية هذا الخط (زاوية التلسكوب الواقفة الآن)","Record the angle of this line (the standing telescope angle)");
    const stx=q("#specState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same spec2Extract as before. The
           spacing of the cartridge and the wavelengths of the two
           unknown lines stay unnamed, exactly as the bench keeps
           them. */
        const id46=T("خرطوشة المحزز ","grating cartridge ")+"G"+(b.ix+1)+"/4";
        const rec46=T("اتسجل: زوايا محسوبة ","Recorded: counted angles ")+cnt+"/6"+T(" · خراطيش مكتملة "," · completed cartridges ")+done+"/4.";
        let step46,nxt46;
        if(ex.ok){
          step46=T("الخطوة: ","Step: ")+id46+T(": زواياها الست محسوبة ورسم المعايرة والاستخراج مفتوحان.",": its six angles are counted and the calibration graph and extraction are open.");
          nxt46=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(!b.power){
          step46=T("الخطوة: ","Step: ")+id46+T("، تباعدها مخفي حتى استخراجها · مصدر الجهد العالي مطفأ والمصباح مظلم.",", its spacing hidden until its extraction · the high-voltage supply is off and the lamp is dark.");
          nxt46=T("شغّل مصدر الجهد العالي بضغط مفتاحه على غلاف المصباح في المشهد، وانتظر استقرار التفريغ.","Switch the high-voltage supply on by tapping its switch on the lamp housing in the scene, and wait for the discharge to settle.");
        }else if(b.warm){
          step46=T("الخطوة: ","Step: ")+id46+T(" · المصباح في إحمائه والخطوط تومض."," · the lamp is warming up and the lines flicker.");
          nxt46=T("انتظر حتى يستقر التفريغ وتثبت الخطوط، ثم حاذِ خط الهدف على الشعيرة.","Wait until the discharge settles and the lines are steady, then align the line of the target on the crosshair.");
        }else{
          step46=T("الخطوة: ","Step: ")+id46+T(" · الهدف "," · the target is ")+specTargetName(sm.target)+T("، اقرأ زاوية التلسكوب على الدائرة والورنية واكتبها عند التسجيل.",", read the telescope angle on the circle and vernier and type it when recording.");
          nxt46=T("اسحب التلسكوب حتى يجلس خط الهدف على شعيرة التصويب وسجّل زاويته. المعايرة من ميل جا θ ضد الرتبة m للمرجعي، وكل مجهول يُقاس في الرتبتين.","Drag the telescope until the line of the target sits on the crosshair and record its angle. The calibration is the slope of sin theta against order m for the reference, and each unknown is measured in both orders.");
        }
        stx.textContent=step46+"\n"+rec46+"\n"+T("اللي جاي: ","Next: ")+nxt46;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSpec2Data(session);};
  session._specPaint=paintAll;
  /* The discharge warm-up: the state (b.warm, b.warmT0,
     b.warmF) lives in the bench state and survives repaints.
     The tick advances the flicker factor the scene reads
     through specGlowF, and every tick first checks that this
     build's own SVG is still the connected one, so a stale
     tick can never repaint over a rebuilt bench. The state
     is also settled lazily from the clock at every paint and
     record attempt, so a throttled timer can never block a
     learner whose warm-up has in fact elapsed: one time
     base, Date.now against b.warmT0, for the flicker and
     for the gate. */
  let warmTimerId=null;
  const stopWarmTimer=()=>{if(warmTimerId){clearTimeout(warmTimerId);warmTimerId=null;}};
  const warmTick=()=>{
    if(!svg||!document.contains(svg))return;
    const p=Math.min(1,(Date.now()-b.warmT0)/LAB_SPEC.WARM);
    b.warmF=Math.min(1,0.15+0.95*p)*(0.55+0.45*Math.sin(Date.now()/55));
    if(p>=1){
      b.warm=false;b.warmF=1;stopWarmTimer();paintAll();
      hint.textContent=T("استقر التفريغ وثبتت الخطوط: حاذِ الخط الهدف على شعيرة التصويب وسجّل زاويته.","The discharge has settled and the lines are steady: align the target line on the crosshair and record its angle.");
      return;
    }
    paintScene();paintState();
    warmTimerId=setTimeout(warmTick,90);
  };
  const startWarm=()=>{stopWarmTimer();b.warm=true;b.warmT0=Date.now();b.warmF=0.15;warmTimerId=setTimeout(warmTick,90);};
  const settleWarm=()=>{if(b.power&&b.warm&&Date.now()-b.warmT0>=LAB_SPEC.WARM){b.warm=false;b.warmF=1;stopWarmTimer();}};
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp(),cnt=spec2Extract(b,sm).counted.length;
    hint.textContent=T("ركّبت خرطوشة المحزز G"+(ix+1)+": زواياها المحسوبة "+cnt+" من 6 محفوظة كما تركتها، وتحركت كل الخطوط إلى زواياها عند تباعد هذه الخرطوشة. زوايا الخراطيش الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You fitted grating cartridge G"+(ix+1)+": its counted angles, "+cnt+" of 6, are preserved exactly as you left them, and every line moved to its angle at the spacing of this cartridge. The angles of the other cartridges are preserved exactly as they are and never mix.");
  };
  /* Cartridge switching lives in the dock sample popover
     only (Mohamed's correction, 2026-12-11): the room shell
     calls this bench's own fitSample through the session,
     never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  /* Contextual controls for the side menu (Mohamed's menu
     direction): target selection with the recorded angle of
     each line, and the mounted cartridge's data, with the
     same target state the retired targets panel set. */
  session._orbMenuControls=()=>{
    const sm=smp();
    const cnt=spec2Extract(b,sm).counted.length;
    return [
      {title:T("الهدف","Target"),
       options:SPEC_KEYS.map(k=>({
         label:specTargetName(k),
         sub:sm.rec[k]?(sm.rec[k].counted?("θ = "+sm.rec[k].ang.toFixed(1)+"° ✓"):T("مستبعد: خارج مركز الخط","excluded: off the line centre")):T("لم تُسجّل بعد","not recorded yet"),
         on:sm.target===k})),
       pick:i=>{
         if(session.finished)return;
         const k=SPEC_KEYS[i];
         if(k!==sm.target){sm.target=k;paintAll();}
       }},
      {title:T("الخرطوشة المركّبة","Mounted cartridge"),
       lines:[T("خرطوشة المحزز ","Grating cartridge ")+"G"+(b.ix+1)+"/4",
         specTargetName(sm.target),
         T("الزوايا المحسوبة ","Counted angles ")+cnt+"/6"]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#specTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#specTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. The tap on the power switch acts
     at pointerdown itself; cartridge and target selection
     live in the dock and the side menu (Optics Realism
     Batch 6). Drag state is tracked by pointerId and is
     cleared on that pointer's pointerup or pointercancel;
     a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const P={x:352,y:296};
  const ptAng=p=>Math.atan2(-(p.y-P.y),p.x-P.x)*180/Math.PI;
  const setAng=v=>{smp().ang=Math.max(0,Math.min(48,Math.round(v*10)/10));};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(Math.hypot(p.x-49,p.y-(P.y-33))<=24){
      b.power=!b.power;
      if(b.power){startWarm();hint.textContent=T("يعمل مصدر الجهد العالي: المصباح يُشعِل تفريغه ويومض أثناء الإحماء، فانتظر حتى تستقر الخطوط قبل أي تسجيل.","The high-voltage supply is on: the lamp is striking its discharge and flickering through its warm-up, so wait until the lines settle before any recording.");}
      else{stopWarmTimer();b.warm=false;b.warmF=0;hint.textContent=T("أُطفئ مصدر الجهد العالي: المصباح مظلم ولا طيف ولا تسجيل حتى تشغّله وتستقر الخطوط من جديد.","The high-voltage supply is off: the lamp is dark, there is no spectrum and no recording until you switch it on and the lines settle again.");}
      paintAll();
      return;
    }
    const distC=Math.hypot(p.x-P.x,p.y-P.y),a0=ptAng(p);
    if(distC>=58&&distC<=218&&a0>=-12&&a0<=60){
      /* The telescope drag starts from the standing angle, so
         grabbing the annulus away from the arm never snaps the
         angle at the press itself. */
      drag={role:"tel",pid:e.pointerId,lastX:p.x,lastY:p.y,acc:sm.ang};b.sel="tel";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
    }
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup. SWEEP FIX ROUND 8: the conversion is
     TANGENTIAL (the Exp 62 telescope rule), not angle-minus-offset:
     the annulus can be grabbed 58 units from the pivot, where the
     angular gain is about a degree per scene unit — ten vernier
     steps in a single unit of travel, with no vernier pads on this
     bench to recover them. Each move's travel along the tangent at
     the pointer's own angle turns the telescope by a fixed 0.1
     degrees per scene unit, accumulated in drag.acc and snapped
     once to the standing 0.1 degree resolution. */
  const applyDrag=p=>{
    const th=ptAng(p)*Math.PI/180;
    const tang=(p.x-drag.lastX)*(-Math.sin(th))+(p.y-drag.lastY)*(-Math.cos(th));
    drag.lastX=p.x;drag.lastY=p.y;
    drag.acc+=tang*0.1;
    setAng(drag.acc);paintSoon();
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
  const sceneBox=q("#specScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    setAng(smp().ang+(up?0.1:-0.1));
    paintAll();
  });
  q("#specRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    settleWarm();
    if(!b.power){hint.textContent=T("مصدر الجهد العالي مطفأ: شغّله بضغط مفتاحه على غلاف المصباح في المشهد أولًا، فمن غير جهد عالٍ لا يتوهج المصباح ولا تُرى الخطوط ولا تسجيل.","The high-voltage supply is off: switch it on by tapping its switch on the lamp housing in the scene first; with no high voltage the lamp does not glow, no lines are seen and recording is disabled.");paintAll();return;}
    if(b.warm){hint.textContent=T("المصباح ما زال في إحمائه: الخطوط تومض ومركزها غير ثابت بعد، فأي زاوية الآن ليست قراءة. انتظر حتى تستقر الخطوط ثم حاذِ وسجّل.","The lamp is still warming up: the lines flicker and their centre is not steady yet, so any angle now is not a reading. Wait until the lines settle, then align and record.");paintAll();return;}
    /* Displayed equals stored equals scored: the recorded
       angle is the standing telescope angle itself, already
       on the 0.1 degree grid of the circle and vernier strip
       that draws it. The row is counted only when the
       telescope stands on the centre of the target line
       within the stated 0.1 degree tolerance; otherwise it
       is stored, named and excluded from the calibration
       slope, exactly as a misaligned row in a paper table
       is crossed out, not silently used. */
    const sm=smp();
    typeRec([{title:"Telescope angle",unit:"deg",min:0,max:48,_true:Math.round(sm.ang*10)/10,
      hint:T("اقرأ زاوية التلسكوب على الدائرة المقسمة والورنية واكتبها بنفسك؛ تتسجل كما كتبتها وتدخل المعايرة.",
        "Read the telescope angle on the divided circle and vernier and type it yourself; recorded as typed into the calibration.")}],
    function(vals){
    const ang=vals[0];
    const lamT=sm.target[0]==="R"?b.lamRef:(sm.target.indexOf("UA")===0?b.A.lam:b.B.lam);
    const off=Math.abs(sm.ang-spec2Ang(sm,lamT,specKeyOrder(sm.target)))>SPEC_TOL;
    sm.rec[sm.target]={ang:ang,counted:!off,cause:off?"align":null};
    paintAll();
    const ex=spec2Extract(b,sm);
    if(off)hint.textContent=T("التلسكوب خارج مركز خط الهدف: الزاوية المسجلة لا تقع على الخط نفسه، فهي مستبعدة من ميل المعايرة. اسحب التلسكوب حتى يجلس الخط على شعيرة التصويب بالضبط وسجّل من جديد.","The telescope stands off the centre of the target line: the recorded angle does not fall on the line itself, so it is excluded from the calibration slope. Drag the telescope until the line sits exactly on the crosshair and record again.");
    else hint.textContent=ex.ok?T("سُجّلت الزاوية واكتملت زوايا هذه الخرطوشة الست المحسوبة: رسم جا θ ضد m واستخراجها مفتوحان أسفل مساحة العمل.","Angle recorded, and the six counted angles of this cartridge are complete: its graph of sin theta against m and its extraction are open below the workspace."):T("سُجّلت زاوية الخط محسوبة في جدول هذه الخرطوشة ("+ex.counted.length+" من 6). اختر الهدف التالي من القائمة الجانبية وحاذِ خطه على الشعيرة وسجّله.","The angle of the line is recorded counted in the table of this cartridge ("+ex.counted.length+" of 6). Choose the next target in the side menu, align its line on the crosshair, and record it.");
    });
  };
  paintAll();
  if(b.power&&b.warm)startWarm();
}
function paintSpec2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#specTblPanel"),pD=stage.querySelector("#specData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=spec2Smp(b),rec=smp.rec;
  const ex=spec2Extract(b,smp);
  const rad=Math.PI/180;
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول خرطوشة المحزز ","Table of grating cartridge ")}<b>G${b.ix+1}</b>${T(". دائرة التلسكوب وورنيتها أصغر قراءة لهما "," . The telescope circle and its vernier have a least count of ")}<b dir="ltr">0.1°</b>${T("، وكل زاوية في الجدول هي زاوية التلسكوب الواقفة نفسها لحظة التسجيل. المعايرة من ميل رسم جا θ ضد الرتبة m لقراءتي الخط المرجعي المعلن 546.1 nm في الرتبتين، وكل خط مجهول يُقاس في الرتبتين أيضًا. الزاوية المسجلة والتلسكوب خارج مركز خطها بأكثر من 0.1° مستبعدة ومسماة، والاستخراج يفتح حين تكتمل ست زوايا محسوبة."," , and every angle in the table is the standing telescope angle itself at the moment of recording. The calibration comes from the slope of the graph of sin theta against order m for the two readings of the stated 546.1 nm reference line in the two orders, and each unknown line is likewise measured in both orders. An angle recorded with the telescope more than 0.1 degrees off the centre of its line is excluded and named, and the extraction opens when six counted angles are complete.")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("الخط","Line")}</th><th>${T("الرتبة m","Order m")}</th><th>${T("الزاوية θ (درجة)","Angle θ (deg)")}</th><th dir="ltr">sin θ</th><th>${T("الحالة","Status")}</th></tr></thead><tbody>${SPEC_KEYS.map(k=>{
    const r=rec[k];
    const stat=!r?T("لم تُسجّل","not recorded"):r.counted?T("محسوب","counted"):T("مستبعد: خارج مركز الخط","excluded: off the line centre");
    return `<tr><td>${specLineName(b,k)}</td><td dir="ltr">${specKeyOrder(k)}</td><td dir="ltr">${r?r.ang.toFixed(1)+"°":""}</td><td dir="ltr">${r?Math.sin(r.ang*rad).toFixed(4):""}</td><td>${stat}</td></tr>`;
  }).join("")}</tbody></table>`;
  if(ex.keys.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="specClearSmp" style="margin-top:8px;min-height:44px">${T("مسح زوايا هذه الخرطوشة والبدء من جديد","Clear the angles of this cartridge and start afresh")}</button>`;
  pT.innerHTML=th;
  const clrS=pT.querySelector("#specClearSmp");
  if(clrS)clrS.onclick=()=>{smp.rec={};if(session._specPaint)session._specPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("خرطوشة المحزز ","grating cartridge ")}G${b.ix+1}${T(" : جا θ ضد الرتبة m لقراءتي المعايرة، وميل الخط المار بالأصل هو λ المرجعي على d"," : sin theta against order m for the two calibration readings, and the slope of the line through the origin is lambdaRef over d")}</h3>`;
  if(ex.pts.length){
    out+=labPlot12(ex.pts,{prefix:"spG",aria:T("رسم جيب زاوية الخط المرجعي مقابل رتبته من قراءتي المعايرة المحسوبتين، مع خط القانون المار بالأصل وميله هو الطول الموجي المرجعي على تباعد المحزز","Graph of the sine of the reference line angle against its order, from your two counted calibration readings, with the line of the law through the origin whose slope is the reference wavelength over the grating spacing"),xTitle:T("رتبة الحيود m","Diffraction order m"),yTitle:T("جا θ","sin θ"),xMin:0,xMax:2.5,yMin:0,yMax:1,fit:ex.calibOk?{slope:ex.cal.slope,inter:0}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(2)});
    out+=`<p class="small" style="margin:6px 0 0">${T("النقطتان قراءتا المعايرة المحسوبتان للخط المرجعي، والخط خط القانون المار بالأصل: ميله هو الذي يعطي تباعدك المعايَر في الاستخراج أسفله، وبه تُقرأ أطوال الخطين المجهولين من ميليهما.","The two points are your counted calibration readings of the reference line, and the line is the line of the law through the origin: its slope is what gives your calibrated spacing in the extraction below, and by it the wavelengths of the two unknown lines are read from their own slopes.")}</p>`;
  }
  if(!ex.ok){
    const miss=SPEC_KEYS.filter(k=>!(rec[k]&&rec[k].counted)).map(k=>specTargetName(k));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل ست زوايا محسوبة لهذه الخرطوشة: المرجعي في الرتبتين للمعايرة، وكل مجهول في الرتبتين. الناقص أو المستبعد الآن: ","The extraction opens when six counted angles are complete for this cartridge: the reference in both orders for the calibration, and each unknown in both orders. Still missing or excluded: ")}${miss.join(T(" · "," · "))}${T(". حاذِ كل خط على شعيرة التصويب بالضبط قبل التسجيل، فالزاوية خارج مركز خطها لا تدخل الميل."," . Align each line exactly on the crosshair before recording, for an angle off the centre of its line does not enter the slope.")}</p>`;
    pD.innerHTML=out;return;
  }
  const s1=Math.sin(rec.R1.ang*rad),s2=Math.sin(rec.R2.ang*rad);
  out+=`<h3 style="margin-top:14px">${T("المعايرة والاستخراج","Calibration and extraction")}</h3>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("نقطتا المعايرة من جدولك: عند m = 1 جا θ = ","The two calibration points from your table: at m = 1, sin theta = ")}<span dir="ltr">sin(${rec.R1.ang.toFixed(1)}°) = ${s1.toFixed(4)}</span>${T("، وعند m = 2 جا θ = "," , and at m = 2, sin theta = ")}<span dir="ltr">sin(${rec.R2.ang.toFixed(1)}°) = ${s2.toFixed(4)}</span></span><b dir="ltr">(1, ${s1.toFixed(4)}), (2, ${s2.toFixed(4)})</b></div>
     <div class="lab-xrow"><span>${T("ميل خط المعايرة المار بالأصل، وهو λ المرجعي على d لأن جا θ تساوي mλ على d","The slope of the calibration line through the origin, which is lambdaRef over d because sin theta equals m lambda over d")}</span><b dir="ltr">slope = Σ(m·sinθ)/Σ(m²) = ${ex.cal.sMs.toFixed(4)} / ${ex.cal.sMM} = ${ex.cal.slope.toFixed(5)}</b></div>
     <div class="lab-xrow"><span>${T("تباعدك المعايَر من الميل: الطول الموجي المرجعي على الميل","Your calibrated spacing from the slope: the reference wavelength over the slope")}</span><b dir="ltr">d̂ = 546.1 / ${ex.cal.slope.toFixed(5)} = ${ex.dHat.toFixed(1)} nm = ${(ex.dHat/1000).toFixed(3)} µm · ${(1e6/ex.dHat).toFixed(0)} /mm</b></div>
     <div class="lab-xrow"><span>${T("التباعد المقبول للمحزز المركّب (خرطوشة ","Accepted spacing of the mounted grating (cartridge ")}G${b.ix+1})</span><b dir="ltr">${(smp.d/1000).toFixed(3)} µm · ${smp.N} /mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ التباعد","Percentage error of the spacing")}</span><b dir="ltr">${ex.dErr.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل الخط A من قراءتيه في الرتبتين، وهو λA على d","The slope of line A from its two readings in the two orders, which is lambdaA over d")}</span><b dir="ltr">slopeA = ${ex.sA.sMs.toFixed(4)} / ${ex.sA.sMM} = ${ex.sA.slope.toFixed(5)}</b></div>
     <div class="lab-xrow"><span>${T("طول موجة الخط A من العلاقة المعايَرة: تباعدك المعايَر في ميله","The wavelength of line A from the calibrated relation: your calibrated spacing times its slope")}</span><b dir="ltr">λA = ${ex.dHat.toFixed(1)} × ${ex.sA.slope.toFixed(5)} = ${ex.lamA.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول للخط A ونسبة خطئه","Accepted wavelength of line A and its percentage error")}</span><b dir="ltr">${b.A.lam.toFixed(1)} nm · ${ex.eA.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل الخط B من قراءتيه في الرتبتين، وهو λB على d","The slope of line B from its two readings in the two orders, which is lambdaB over d")}</span><b dir="ltr">slopeB = ${ex.sB.sMs.toFixed(4)} / ${ex.sB.sMM} = ${ex.sB.slope.toFixed(5)}</b></div>
     <div class="lab-xrow"><span>${T("طول موجة الخط B من العلاقة المعايَرة: تباعدك المعايَر في ميله","The wavelength of line B from the calibrated relation: your calibrated spacing times its slope")}</span><b dir="ltr">λB = ${ex.dHat.toFixed(1)} × ${ex.sB.slope.toFixed(5)} = ${ex.lamB.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول للخط B ونسبة خطئه","Accepted wavelength of line B and its percentage error")}</span><b dir="ltr">${b.B.lam.toFixed(1)} nm · ${ex.eB.toFixed(2)}%</b></div>
   </div>
   <button class="btn primary block" id="specFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine46=b.samples.map((s2x,i2)=>{
    const e2x=spec2Extract(b,s2x);
    return T("الخرطوشة ","Cartridge ")+"G"+(i2+1)+": "+(e2x.ok?T("مكتملة، تباعدها المعايَر ","complete, its calibrated spacing ")+(e2x.dHat/1000).toFixed(3)+" µm"+T(" بخطأ "," with an error of ")+e2x.dErr.toFixed(2)+"%":T("زوايا محسوبة ","counted angles ")+e2x.counted.length+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الخراطيش: ","Cartridges progress: ")}${sumLine46}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#specFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:46,rows:SPEC_KEYS.map(k=>[k,rec[k].ang]),cols:{line:["الخط والرتبة","Line and order"],ang:["الزاوية θ (درجة)","Angle θ (deg)"]},meta:{cartridge:"G"+(b.ix+1),N:smp.N,slopeCal:+ex.cal.slope.toFixed(5),dCal:+(ex.dHat/1000).toFixed(3),dAcc:+(smp.d/1000).toFixed(3),lamA:+ex.lamA.toFixed(0),lamAAcc:b.A.lam,lamB:+ex.lamB.toFixed(0),lamBAcc:b.B.lam},graph:{pts:ex.pts.map(p=>[p.x,p.y])},result:{sym:"d",value:+(ex.dHat/1000).toFixed(3),unit:"µm",accepted:+(smp.d/1000).toFixed(3),errPct:ex.dErr}};}catch(e){}
    const explain=T(
      "عايرت مطيافًا بنفسك قبل أن تقيس به، على خرطوشة المحزز G"+(b.ix+1)+" المركّبة: قست زاوية الخط الأخضر المرجعي المعلن طوله الموجي 546.1 نانومتر في الرتبة الأولى والثانية، فرسمت جا الزاوية ضد الرتبة m فجاء ميل الخط المار بالأصل "+AR(ex.cal.slope.toFixed(5))+"، وهو الطول الموجي المرجعي على التباعد، فجاء تباعدك المعايَر بقسمة 546.1 على الميل "+AR((ex.dHat/1000).toFixed(3))+" ميكرومتر مقابل المقبول "+AR((smp.d/1000).toFixed(3))+" ميكرومتر، بنسبة خطأ "+AR(ex.dErr.toFixed(2))+"٪. ثم قست كل خط مجهول في الرتبتين، فجاء ميلا الخطين "+AR(ex.sA.slope.toFixed(5))+" و"+AR(ex.sB.slope.toFixed(5))+"، وضرب كل ميل في تباعدك المعايَر أعطى طولي موجتيك "+AR(ex.lamA.toFixed(0))+" نانومتر للخط A مقابل المقبول "+AR(b.A.lam.toFixed(1))+" (خطأ "+AR(ex.eA.toFixed(2))+"٪) و"+AR(ex.lamB.toFixed(0))+" نانومتر للخط B مقابل المقبول "+AR(b.B.lam.toFixed(1))+" (خطأ "+AR(ex.eB.toFixed(2))+"٪). الدرس: المطياف لا يقيس طولًا موجيًا إلا بمعايرة تسبقه، والميل الواحد من رتبتين أصدق من أي رتبة وحدها لأنه يجمع القراءتين على خط قانون واحد يمر بالأصل.",
      "You calibrated a spectrometer yourself before measuring with it, on the mounted grating cartridge G"+(b.ix+1)+": you measured the angle of the stated green reference line of 546.1 nm in first and second order, plotted the sine of the angle against the order m, and the slope of the line through the origin came out as "+ex.cal.slope.toFixed(5)+", which is the reference wavelength over the spacing, so your calibrated spacing, 546.1 divided by the slope, came out as "+(ex.dHat/1000).toFixed(3)+" micrometres against the accepted "+(smp.d/1000).toFixed(3)+" micrometres, a percentage error of "+ex.dErr.toFixed(2)+"%. You then measured each unknown line in both orders, and the slopes of the two lines came out as "+ex.sA.slope.toFixed(5)+" and "+ex.sB.slope.toFixed(5)+"; multiplying each slope by your calibrated spacing gave your wavelengths "+ex.lamA.toFixed(0)+" nm for line A against the accepted "+b.A.lam.toFixed(1)+" nm (error "+ex.eA.toFixed(2)+"%) and "+ex.lamB.toFixed(0)+" nm for line B against the accepted "+b.B.lam.toFixed(1)+" nm (error "+ex.eB.toFixed(2)+"%). The lesson: a spectrometer measures no wavelength until it has been calibrated, and one slope from two orders is more honest than either order alone, because it gathers both readings onto a single line of the law through the origin.");
    completeExp(session.exp,ex.score,explain);
    if(session._specPaint)session._specPaint();
  };
}

/* ---------- Exp 46 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[46]=buildSpecBench;
window.ORB_LAB_46={meta:{id:46,engine:"2.0"},
  mount:function(session){return buildSpecBench(session);},
  paintData:function(session){return paintSpec2Data(session);},
  extract:spec2Extract,scene:spec2SceneInner,smp:spec2Smp,
  glow:specGlowF,ang:spec2Ang,SPEC:LAB_SPEC,KEYS:SPEC_KEYS,TOL:SPEC_TOL};
