/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 46 (diffraction
   grating spectrometer: calibrate the grating spacing from
   the stated mercury reference line in two orders, then read
   the wavelengths of two unknown lines). This file is the
   bench code that used to live inline in index.html, MOVED
   here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand
   by the small loader in index.html the first time a learner
   enters Experiment 46; it is cached by the browser after
   that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[46] = buildSpecBench) and publishes
   window.ORB_LAB_46 = { meta: { id: 46, engine: "1.0" }, mount,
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
function specTargetOrder(b){return b.target==="R2"?2:1;}
function specTargetKey(b){return (b.target==="R1"||b.target==="R2")?"R":(b.target==="UA"?"A":"B");}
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
function spec2Ang(smp,lam,m){return Math.asin(m*lam/smp.d)*180/Math.PI;}
function specTargetName(k){
  return k==="R1"?T("المرجعي، الرتبة 1","Reference, order 1")
    :k==="R2"?T("المرجعي، الرتبة 2","Reference, order 2")
    :k==="UA"?T("المجهول A، الرتبة 1","Unknown A, order 1")
    :T("المجهول B، الرتبة 1","Unknown B, order 1");
}
function specLineName(b,k){
  return k[0]==="R"?T("الخط المرجعي 546.1 nm","Reference line 546.1 nm")
    :(k==="UA"?T("الخط المجهول A","Unknown line A")+" ("+(LANG==="en"?b.A.en:b.A.ar)+")"
               :T("الخط المجهول B","Unknown line B")+" ("+(LANG==="en"?b.B.en:b.B.ar)+")");
}
/* The shipped extraction of one grating cartridge, pure: the
   spacing from each order of the reference line out of the
   learner's own recorded angles (each angle rounded once at
   record time to the readout least count of 0.1 degree), the
   calibrated spacing as their mean, and the two unknown
   wavelengths from the calibrated spacing, with the shipped
   scoring: the result is the mean of the three percentage
   errors. */
function spec2Extract(b,smp){
  const rec=smp.rec,rad=Math.PI/180;
  const keys=["R1","R2","UA","UB"].filter(k=>rec[k]!=null);
  const bothR=rec.R1!=null&&rec.R2!=null;
  let d1=null,d2=null,dHat=null;
  if(bothR){d1=b.lamRef/Math.sin(rec.R1*rad);d2=2*b.lamRef/Math.sin(rec.R2*rad);dHat=(d1+d2)/2;}
  const badCalib=bothR&&!(Math.sin(rec.R1*rad)>0.02&&Math.sin(rec.R2*rad)>0.05);
  const ok=keys.length===4&&bothR&&!badCalib;
  if(!ok)return {ok:false,keys:keys,bothR:bothR,badCalib:badCalib,d1:d1,d2:d2,dHat:dHat};
  const dErr=Math.abs(dHat-smp.d)/smp.d*100;
  const lamA=dHat*Math.sin(rec.UA*rad),lamB=dHat*Math.sin(rec.UB*rad);
  const eA=Math.abs(lamA-b.A.lam)/b.A.lam*100,eB=Math.abs(lamB-b.B.lam)/b.B.lam*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(dErr+eA+eB)/3)));
  return {ok:true,keys:keys,bothR:bothR,badCalib:false,d1:d1,d2:d2,dHat:dHat,dErr:dErr,lamA:lamA,lamB:lamB,eA:eA,eB:eB,score:score};
}
/* ---------- Exp 46 flagship scene: a realistic grating
   spectrometer in a 720 x 500 workspace, in the manner of
   experiment 62. The cartridges tray at the top left holds
   the four grating cartridges of the turret, each keeping
   its own recorded angles; the targets panel beside it
   chooses which line and order the telescope view shows;
   the circular telescope field at the top right shows the
   lines of that order offset from the crosshair by exactly
   the difference between their true angles and the standing
   telescope angle. Below, the high-voltage supply switch is
   tapped on the collimator, the mercury capsule glows with
   the one lamp factor specGlowF, the grating stands tinted
   with its cartridge colour at the centre of the full
   circular scale, the telescope arm is dragged by hand
   around the pivot on the 0.1 degree grid, the cartridge
   turret at the right turns the next cartridge in when
   tapped, and the magnified circle and vernier strip along
   the bottom is drawn at the standing telescope angle
   itself. Every line angle comes from the grating equation
   through spec2Ang, the same formula the extraction uses. */
function spec2SceneInner(b){
  const smp=spec2Smp(b);
  const P={x:352,y:296},rad=d=>d*Math.PI/180;
  const glow=specGlowF(b),warm=!!(b.power&&b.warm);
  const m=smp.target==="R2"?2:1,tKey=smp.target==="R1"||smp.target==="R2"?"R":(smp.target==="UA"?"A":"B");
  const lines=specLines(b),tLine=lines.find(l=>l.key===tKey);
  const ex=spec2Extract(b,smp);
  /* ----- cartridges tray (top left) ----- */
  let trayRows="";
  for(let s=0;s<4;s++){
    const sm=b.samples[s],ry=46+s*29,fitted=s===b.ix;
    const exS=spec2Extract(b,sm);
    const cnt=["R1","R2","UA","UB"].filter(k=>sm.rec[k]!=null).length;
    const stat=fitted?T("قيد القياس الآن","IN USE NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):T("قراءات ","READINGS ")+cnt+"/4";
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="44" cy="${ry+13}" r="10" fill="${LAB_SPEC.cartCols[sm.gi]}" stroke="#14171b" stroke-width="1"/>
      <text x="44" y="${ry+17}" text-anchor="middle" font-size="9" font-weight="800" fill="#1f2937">G${s+1}</text>
      <text x="62" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4">${T("خرطوشة المحزز ","Grating cartridge ")}G${s+1}</text>
      <text x="312" y="${ry+17}" text-anchor="end" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  /* ----- targets panel (top centre) ----- */
  let targetRows="";
  ["R1","R2","UA","UB"].forEach((k,ti)=>{
    const ry=46+ti*29,on=smp.target===k,done=smp.rec[k]!=null;
    targetRows+=`
    <g opacity="${on?0.5:1}">
      <rect x="342" y="${ry+2}" width="176" height="24" rx="6" fill="${on?"#31404d":"#1c2127"}" stroke="${on?"#f0b93e":"#3c454f"}" stroke-width="1"/>
      <text x="352" y="${ry+18}" font-size="10.5" font-weight="700" fill="#e8eef4">${specTargetName(k)}</text>
      <text x="510" y="${ry+18}" text-anchor="end" font-size="10.5" font-weight="700" fill="${done?"#7ee2a0":"#8b96a1"}">${done?"✓":""}</text>
    </g>`;
  });
  /* ----- telescope field view (top right) ----- */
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
  /* ----- graduated circle ----- */
  let ring="";
  for(let a=0;a<360;a+=10){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    ring+=`<line x1="${(P.x+117*c).toFixed(1)}" y1="${(P.y-117*s).toFixed(1)}" x2="${(P.x+124*c).toFixed(1)}" y2="${(P.y-124*s).toFixed(1)}" stroke="#5b6672" stroke-width="0.7" opacity="0.35"/>`;
  }
  let scale="";
  for(let a=0;a<=48;a+=2){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?110:115,r2=124;
    scale+=`<line x1="${(P.x+r1*c).toFixed(1)}" y1="${(P.y-r1*s).toFixed(1)}" x2="${(P.x+r2*c).toFixed(1)}" y2="${(P.y-r2*s).toFixed(1)}" stroke="#aeb9c4" stroke-width="${a%10===0?1.3:0.8}"/>`;
    if(a%10===0)scale+=`<text x="${(P.x+141*c).toFixed(1)}" y="${(P.y-141*s+3).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${a}</text>`;
  }
  /* ----- vernier plate on the telescope arm ----- */
  let vplate="";
  for(let f=-7;f<=7;f++){const c=Math.cos(rad(f)),s=Math.sin(rad(f));vplate+=`${f===-7?"M":"L"} ${(54.5*c).toFixed(1)} ${(-54.5*s).toFixed(1)} `;}
  for(let f=7;f>=-7;f--){const c=Math.cos(rad(f)),s=Math.sin(rad(f));vplate+=`L ${(44*c).toFixed(1)} ${(-44*s).toFixed(1)} `;}
  vplate+="Z";
  let vernArm="";
  for(let f=-5;f<=5;f++){
    const c=Math.cos(rad(f)),s=Math.sin(rad(f)),r2=f===0?56:53;
    vernArm+=`<line x1="${(45*c).toFixed(1)}" y1="${(-45*s).toFixed(1)}" x2="${(r2*c).toFixed(1)}" y2="${(-r2*s).toFixed(1)}" stroke="${f===0?"#f0b93e":"#e8eef4"}" stroke-width="${f===0?1.7:0.8}" opacity="0.9"/>`;
  }
  let ruling="";
  for(let gy=-13;gy<=13;gy+=3.25)ruling+=`<line x1="${P.x-2.4}" y1="${(P.y+gy).toFixed(1)}" x2="${P.x+2.4}" y2="${(P.y+gy).toFixed(1)}" stroke="#0e1114" stroke-width="0.55" opacity="0.65"/>`;
  /* ----- cartridge turret (right) ----- */
  const TC={x:618,y:296};
  let carts="";
  for(let k=0;k<4;k++){
    const a=rad(k*90),px=TC.x+30*Math.cos(a),py=TC.y+30*Math.sin(a);
    carts+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="13" fill="${LAB_SPEC.cartCols[k]}" stroke="#14171b" stroke-width="1"/><text x="${px.toFixed(1)}" y="${(py+3).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#1f2937">G${k+1}</text>`;
  }
  const lampCol=!b.power?"#475569":(warm?"#fbbf24":"#57e389");
  /* ----- magnified circle and vernier strip ----- */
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
  const exEnd={x:P.x+196*Math.cos(rad(smp.ang)),y:P.y-196*Math.sin(rad(smp.ang))};
  return `
   <defs>
    <linearGradient id="sp2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="sp2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#78828d"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <clipPath id="sp2ViewClip"><rect x="552" y="44" width="136" height="84"/></clipPath>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#sp2Bg)"/>
   <rect x="0" y="424" width="720" height="76" fill="#22262c"/>
   <rect x="0" y="424" width="720" height="4" fill="#39414b"/>
   <g>
    <rect x="20" y="16" width="300" height="150" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="19" width="294" height="144" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="170" y="37" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("خراطيش المحززات: اضغط للتركيب","GRATING CARTRIDGES: TAP TO FIT")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="332" y="16" width="196" height="150" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="430" y="37" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("الهدف: اضغط للاختيار","TARGET: TAP TO CHOOSE")}</text>
    ${targetRows}
   </g>
   <g>
    <rect x="540" y="16" width="160" height="150" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="552" y="44" width="136" height="84" fill="#10151b" stroke="#4a545f" stroke-width="1.6"/>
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
   <circle cx="${P.x}" cy="${P.y}" r="128" fill="#20262d" stroke="#14171b" stroke-width="1.4"/>
   ${ring}
   ${scale}
   <g opacity="${b.power?1:0.45}">
     <rect x="30" y="${P.y-42}" width="38" height="17" rx="3" fill="#1c2127" stroke="#3c454f" stroke-width="1"/>
     <circle cx="${b.power?60:38}" cy="${P.y-33.5}" r="5.5" fill="${b.power?"#57c98a":"#5b6672"}"/>
     <text x="49" y="${P.y-48}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9fb0bd">POWER · HV</text>
     <rect x="30" y="${P.y-12}" width="118" height="22" rx="4" fill="url(#sp2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="52" y="${P.y-7}" width="52" height="9" rx="4.5" fill="#5eead4" opacity="${(0.10+0.78*glow).toFixed(2)}"/>
     <rect x="55" y="${P.y-3.9}" width="46" height="2.8" rx="1.4" fill="#5eead4" opacity="${(0.15+0.85*glow).toFixed(2)}"/>
     <rect x="140" y="${P.y-9}" width="9" height="16" fill="#334155"/>
     <circle cx="42" cy="${P.y-1}" r="3" fill="${lampCol}" opacity="${!b.power?0.55:(warm?(0.35+0.65*glow).toFixed(2):1)}"/>
     <text x="89" y="${P.y+26}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المجمّع ومصباح الزئبق","collimator and mercury lamp")}</text>
   </g>
   <line x1="152" y1="${P.y}" x2="${P.x-4}" y2="${P.y}" stroke="#e2e8f0" stroke-width="2.2" opacity="${(0.12+0.43*glow).toFixed(2)}"/>
   <line x1="${P.x}" y1="${P.y}" x2="700" y2="${P.y}" stroke="#8b96a1" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.6"/>
   <line x1="${P.x}" y1="${P.y}" x2="${exEnd.x.toFixed(1)}" y2="${exEnd.y.toFixed(1)}" stroke="${tLine.col}" stroke-width="3" opacity="0.45"/>
   <circle cx="${P.x}" cy="${P.y}" r="62" fill="#2b323b" stroke="#4a545f" stroke-width="1.3"/>
   <rect x="${P.x-3.2}" y="${P.y-15}" width="6.4" height="30" fill="url(#sp2Steel)" stroke="#0e1114" stroke-width="0.8"/>
   <rect x="${P.x-3.2}" y="${P.y-15}" width="6.4" height="30" fill="${LAB_SPEC.cartCols[smp.gi]}" opacity="0.45"/>
   ${ruling}
   <text x="${P.x}" y="${P.y-74}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("محزز الحيود، خرطوشة ","diffraction grating, cartridge ")}G${b.ix+1}</text>
   <g transform="translate(${P.x} ${P.y}) rotate(${(-smp.ang).toFixed(1)})">
     <path d="${vplate}" fill="#39424c" stroke="#0e1114" stroke-width="0.8" opacity="0.95"/>
     ${vernArm}
     ${sel==="tel"?`<rect x="82" y="-17" width="122" height="34" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
     <rect x="24" y="-8" width="70" height="16" rx="5" fill="url(#sp2Steel)" stroke="#0e1114" stroke-width="1"/>
     <rect x="94" y="-5" width="12" height="10" rx="2" fill="#334155"/>
     <rect x="15" y="-4.5" width="9" height="9" rx="2" fill="#334155"/>
     <polygon points="58,-3.5 67,0 58,3.5" fill="#f0b93e"/>
   </g>
   <circle cx="${P.x}" cy="${P.y}" r="5" fill="#39424c" stroke="#0e1114" stroke-width="1.2"/>
   <g>
     <rect x="${P.x-64}" y="${P.y+76}" width="128" height="24" rx="5" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <text x="${P.x}" y="${P.y+92}" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" font-family="ui-monospace,Menlo,Consolas,monospace">θ = ${smp.ang.toFixed(1)}°</text>
   </g>
   <text x="${TC.x}" y="${TC.y-64}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("مبدّل المحززات: اضغط القرص للتبديل","GRATING TURRET: TAP THE DIAL TO SWAP")}</text>
   <g>
     <circle cx="${TC.x}" cy="${TC.y}" r="50" fill="#242a31" stroke="#14171b" stroke-width="1.4"/>
     <g transform="rotate(${(-90-b.ix*90).toFixed(0)} ${TC.x} ${TC.y})">${carts}<circle cx="${TC.x}" cy="${TC.y}" r="6" fill="#39424c" stroke="#0e1114" stroke-width="1.1"/></g>
     <polygon points="${TC.x-6},${TC.y-60} ${TC.x+6},${TC.y-60} ${TC.x},${TC.y-52}" fill="#f0b93e" stroke="#0e1114" stroke-width="0.8"/>
   </g>
   <text x="${TC.x}" y="${TC.y+70}" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المركّبة الآن: خرطوشة ","Fitted now: cartridge ")}G${b.ix+1}</text>
   <g>
    <text x="40" y="436" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("دائرة التلسكوب والورنية مكبرين · أصغر قراءة ","TELESCOPE CIRCLE AND VERNIER, MAGNIFIED · LC ")}<tspan dir="ltr">0.1°</tspan></text>
    <rect x="32" y="440" width="656" height="56" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <line x1="40" y1="466" x2="680" y2="466" stroke="#4a545f" stroke-width="1.4"/>
    ${stripTicks}
    <rect x="358" y="467" width="66" height="23" rx="3" fill="#242a31" stroke="#4a545f" stroke-width="0.9"/>
    ${vern}
    <line x1="360" y1="448" x2="360" y2="490" stroke="#57c98a" stroke-width="1.8"/>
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
  if(b.power===undefined){b.power=false;b.warm=false;b.warmT0=0;b.warmF=0;}
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="specState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="specScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مطياف المحزز: اسحب التلسكوب بيدك حول محور الدائرة المدرجة، واضغط مفتاح مصدر الجهد العالي على المجمّع، واضغط خراطيش المحززات والأهداف في المشهد، واضغط قرص المبدّل لتدوير الخرطوشة التالية، واستخدم الأسهم لتحريك التلسكوب","The grating spectrometer workspace: drag the telescope by hand around the pivot of the graduated circle, tap the high-voltage supply switch on the collimator, tap the grating cartridges and the targets in the scene, tap the turret dial to turn the next cartridge in, and use the arrow keys to move the telescope")}"><svg id="spec2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مطياف محزز واقعي: مصدر جهد عالٍ بمفتاح على مجمّع فيه مصباح تفريغ زئبقي، وأربع خراطيش محززات على صينية، ومحزز على طاولته عند مركز دائرة مدرجة كاملة، وتلسكوب يدور فوقها بلوحة فيرنير، ومنظر تلسكوب بخطوط الطيف وشعيرة تصويب، وقرص مبدّل دوّار، ودائرة وورنية مكبران عند موضع التلسكوب نفسه","A realistic grating spectrometer: a high-voltage supply with its switch on a collimator holding a mercury discharge lamp, four grating cartridges on a tray, the grating on its table at the centre of a full graduated circle, a telescope turning over it with a vernier plate, a telescope view with the spectral lines and a crosshair, a rotary turret dial, and a magnified circle and vernier drawn at the standing telescope position")}"></svg></div>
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
    const cnt=["R1","R2","UA","UB"].filter(k=>sm.rec[k]!=null).length;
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
        const rec46=T("اتسجل: زوايا هذه الخرطوشة ","Recorded: angles of this cartridge ")+cnt+"/4"+T(" · خراطيش مكتملة "," · completed cartridges ")+done+"/4.";
        let step46,nxt46;
        if(ex.ok){
          step46=T("الخطوة: ","Step: ")+id46+T(": زواياها الأربع مسجلة والمعايرة والاستخراج مفتوحان.",": its four angles are recorded and the calibration and extraction are open.");
          nxt46=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(!b.power){
          step46=T("الخطوة: ","Step: ")+id46+T("، تباعدها مخفي حتى استخراجها · مصدر الجهد العالي مطفأ والمصباح مظلم.",", its spacing hidden until its extraction · the high-voltage supply is off and the lamp is dark.");
          nxt46=T("شغّل مصدر الجهد العالي بضغط مفتاحه على المجمّع في المشهد، وانتظر استقرار التفريغ.","Switch the high-voltage supply on by tapping its switch on the collimator in the scene, and wait for the discharge to settle.");
        }else if(b.warm){
          step46=T("الخطوة: ","Step: ")+id46+T(" · المصباح في إحمائه والخطوط تومض."," · the lamp is warming up and the lines flicker.");
          nxt46=T("انتظر حتى يستقر التفريغ وتثبت الخطوط، ثم حاذِ خط الهدف على الشعيرة.","Wait until the discharge settles and the lines are steady, then align the line of the target on the crosshair.");
        }else{
          step46=T("الخطوة: ","Step: ")+id46+T(" · الهدف "," · the target is ")+specTargetName(sm.target)+T(" والتلسكوب عند "," and the telescope stands at ")+sm.ang.toFixed(1)+"°.";
          nxt46=T("اسحب التلسكوب حتى يجلس خط الهدف على شعيرة التصويب وسجّل زاويته.","Drag the telescope until the line of the target sits on the crosshair and record its angle.");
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
    const sm=smp(),cnt=["R1","R2","UA","UB"].filter(k=>sm.rec[k]!=null).length;
    hint.textContent=T("ركّبت خرطوشة المحزز G"+(ix+1)+": زواياها المسجلة "+cnt+" من 4 محفوظة كما تركتها، وتحركت كل الخطوط إلى زواياها عند تباعد هذه الخرطوشة. زوايا الخراطيش الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You fitted grating cartridge G"+(ix+1)+": its recorded angles, "+cnt+" of 4, are preserved exactly as you left them, and every line moved to its angle at the spacing of this cartridge. The angles of the other cartridges are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#specTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#specTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. Taps on the tray, the targets,
     the power switch and the turret act at pointerdown
     themselves. Drag state is tracked by pointerId and is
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
  const P={x:352,y:296},TC={x:618,y:296};
  const ptAng=p=>Math.atan2(-(p.y-P.y),p.x-P.x)*180/Math.PI;
  const setAng=v=>{smp().ang=Math.max(0,Math.min(48,Math.round(v*10)/10));};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=20&&p.x<=320&&p.y>=44&&p.y<=162){
      const row=Math.max(0,Math.min(3,Math.floor((p.y-46)/29)));
      if(row!==b.ix)fitSample(row);
      return;
    }
    if(p.x>=332&&p.x<=528&&p.y>=44&&p.y<=162){
      const row=Math.max(0,Math.min(3,Math.floor((p.y-46)/29)));
      const k=["R1","R2","UA","UB"][row];
      if(k!==sm.target){sm.target=k;paintAll();}
      return;
    }
    if(Math.hypot(p.x-49,p.y-(P.y-33))<=24){
      b.power=!b.power;
      if(b.power){startWarm();hint.textContent=T("يعمل مصدر الجهد العالي: المصباح يُشعِل تفريغه ويومض أثناء الإحماء، فانتظر حتى تستقر الخطوط قبل أي تسجيل.","The high-voltage supply is on: the lamp is striking its discharge and flickering through its warm-up, so wait until the lines settle before any recording.");}
      else{stopWarmTimer();b.warm=false;b.warmF=0;hint.textContent=T("أُطفئ مصدر الجهد العالي: المصباح مظلم ولا طيف ولا تسجيل حتى تشغّله وتستقر الخطوط من جديد.","The high-voltage supply is off: the lamp is dark, there is no spectrum and no recording until you switch it on and the lines settle again.");}
      paintAll();
      return;
    }
    if(Math.hypot(p.x-TC.x,p.y-TC.y)<=54){fitSample((b.ix+1)%4);return;}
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
    if(!b.power){hint.textContent=T("مصدر الجهد العالي مطفأ: شغّله بضغط مفتاحه على المجمّع في المشهد أولًا، فمن غير جهد عالٍ لا يتوهج المصباح ولا تُرى الخطوط ولا تسجيل.","The high-voltage supply is off: switch it on by tapping its switch on the collimator in the scene first; with no high voltage the lamp does not glow, no lines are seen and recording is disabled.");paintAll();return;}
    if(b.warm){hint.textContent=T("المصباح ما زال في إحمائه: الخطوط تومض ومركزها غير ثابت بعد، فأي زاوية الآن ليست قراءة. انتظر حتى تستقر الخطوط ثم حاذِ وسجّل.","The lamp is still warming up: the lines flicker and their centre is not steady yet, so any angle now is not a reading. Wait until the lines settle, then align and record.");paintAll();return;}
    /* Displayed equals stored equals scored: the recorded
       angle is the standing telescope angle itself, already
       on the 0.1 degree grid of the circle and vernier strip
       that draws it, and the table, the graph and every
       computed spacing and wavelength derive from this one
       stored angle. */
    const sm=smp();
    sm.rec[sm.target]=Math.round(sm.ang*10)/10;
    paintAll();
    const ex=spec2Extract(b,sm);
    hint.textContent=ex.ok?T("سُجّلت الزاوية واكتملت زوايا هذه الخرطوشة الأربع: معايرتها واستخراجها مفتوحان أسفل مساحة العمل.","Angle recorded, and the four angles of this cartridge are complete: its calibration and extraction are open below the workspace."):T("سُجّلت زاوية الخط في جدول هذه الخرطوشة. اختر الهدف التالي من لوحة الأهداف وحاذِ خطه على الشعيرة وسجّله.","The angle of the line is recorded in the table of this cartridge. Choose the next target from the targets panel, align its line on the crosshair, and record it.");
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
  const orderOf=k=>k==="R2"?2:1;
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول خرطوشة المحزز ","Table of grating cartridge ")}<b>G${b.ix+1}</b>${T(". دائرة التلسكوب وورنيتها أصغر قراءة لهما "," . The telescope circle and its vernier have a least count of ")}<b dir="ltr">0.1°</b>${T("، وكل زاوية في الجدول هي زاوية التلسكوب الواقفة نفسها لحظة التسجيل، مقروءة على الدائرة والورنية المكبرين في المشهد. تباعد هذه الخرطوشة مخفي، ومعايرتها من زاويتيك للخط المرجعي في الرتبتين، والاستخراج يفتح حين تكتمل الزوايا الأربع."," , and every angle in the table is the standing telescope angle itself at the moment of recording, read on the magnified circle and vernier in the scene. The spacing of this cartridge is hidden, its calibration comes from your two angles of the reference line in the two orders, and the extraction opens when the four angles are complete.")}</p>`;
  const fmtA=v=>v==null?T("لم تُسجّل","not recorded"):v.toFixed(1)+"°";
  th+=`<table class="tt"><thead><tr><th>${T("الخط","Line")}</th><th>${T("الرتبة","Order")}</th><th>${T("الزاوية θ (درجة)","Angle θ (deg)")}</th></tr></thead><tbody>${["R1","R2","UA","UB"].map(k=>`<tr><td>${specLineName(b,k)}</td><td dir="ltr">${orderOf(k)}</td><td dir="ltr">${fmtA(rec[k])}</td></tr>`).join("")}</tbody></table>`;
  if(ex.keys.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="specClearSmp" style="margin-top:8px;min-height:44px">${T("مسح زوايا هذه الخرطوشة والبدء من جديد","Clear the angles of this cartridge and start afresh")}</button>`;
  pT.innerHTML=th;
  const clrS=pT.querySelector("#specClearSmp");
  if(clrS)clrS.onclick=()=>{smp.rec={};if(session._specPaint)session._specPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("خرطوشة المحزز ","grating cartridge ")}G${b.ix+1}${T(" : جا زواياك مقابل الرتبة، وخط المعايرة من تباعدك المعايَر"," : the sines of your angles against order, and the calibration line from your calibrated spacing")}</h3>`;
  if(!ex.keys.length){
    out+=`<p class="small" style="margin:8px 0 0">${T("لا زوايا مسجلة بعد لهذه الخرطوشة: شغّل مصدر الجهد العالي من مفتاحه على المجمّع وانتظر استقرار الخطوط، ثم اختر هدفًا وحاذِ خطه على شعيرة التصويب وسجّل زاويته من الدائرة والورنية المكبرين.","No angles recorded yet for this cartridge: switch the high-voltage supply on at its switch on the collimator and wait for the lines to settle, then choose a target, align its line on the crosshair, and record its angle from the magnified circle and vernier.")}</p>`;
    pD.innerHTML=out;return;
  }
  const rad=Math.PI/180;
  const pts=ex.keys.map(k=>({x:orderOf(k),y:Math.sin(rec[k]*rad)}));
  out+=labPlot12(pts,{prefix:"spG",aria:T("رسم جيب زاوية كل خط مسجل مقابل رتبته من زواياك أنت، مع خط المعايرة من تباعدك المعايَر حين تكتمل رتبتا المرجعي","Graph of the sine of each recorded line's angle against its order, from your own angles, with the calibration line from your calibrated spacing once both reference orders are in"),xTitle:T("رتبة الحيود m","Diffraction order m"),yTitle:T("جا θ","sin θ"),xMin:0,xMax:2.5,yMin:0,yMax:1,fit:ex.bothR?{slope:b.lamRef/ex.dHat,inter:0}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(2)});
  if(!ex.ok){
    if(ex.badCalib){
      out+=`<p class="small" style="margin:8px 0 0">${T("الزوايا المسجلة لا تعطي معايرة صالحة: زاوية قريبة من الصفر لا يمكن أن تكون زاوية خط حيود. أعد قياس الخطوط بحذاء الشعيرة.","The recorded angles do not give a usable calibration: an angle near zero cannot be the angle of a diffracted line. Remeasure the lines on the crosshair.")}</p>`;
    }else{
      const miss=["R1","R2","UA","UB"].filter(k=>rec[k]==null).map(k=>specLineName(b,k)+" · "+T("الرتبة ","order ")+orderOf(k));
      out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تسجّل القياسات الأربعة كلها لهذه الخرطوشة. الناقص الآن: ","The extraction unlocks when all four measurements are recorded for this cartridge. Still missing: ")}${miss.join(T(" · "," · "))}${T(". المعايرة تحتاج رتبتي المرجعي معًا: كل رتبة تعطي التباعد من زاويتك أنت، ومتوسطهما هو تباعدك المعايَر الذي تُبنى عليه الأطوال الموجية."," . The calibration needs both orders of the reference together: each order gives the spacing from your own angle, and their mean is your calibrated spacing, on which the wavelengths are built.")}</p>`;
    }
    pD.innerHTML=out;return;
  }
  const s1=Math.sin(rec.R1*rad),s2=Math.sin(rec.R2*rad);
  out+=`<h3 style="margin-top:14px">${T("المعايرة والاستخراج","Calibration and extraction")}</h3>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الرتبة الأولى: تباعد المحزز من زاوية المرجعي فيها، d1 = λ المرجعي ÷ جا θ1 = ","First-order step: the grating spacing from the reference angle in it, d1 = λref / sin θ1 = ")}<span dir="ltr">546.1 / sin(${rec.R1.toFixed(1)}°) = 546.1 / ${s1.toFixed(5)}</span></span><b dir="ltr">${(ex.d1/1000).toFixed(3)} µm</b></div>
     <div class="lab-xrow"><span>${T("خطوة الرتبة الثانية: تباعد المحزز من زاوية المرجعي فيها، d2 = 2 × λ المرجعي ÷ جا θ2 = ","Second-order step: the grating spacing from the reference angle in it, d2 = 2 × λref / sin θ2 = ")}<span dir="ltr">1092.2 / sin(${rec.R2.toFixed(1)}°) = 1092.2 / ${s2.toFixed(5)}</span></span><b dir="ltr">${(ex.d2/1000).toFixed(3)} µm</b></div>
     <div class="lab-xrow"><span>${T("تباعدك المعايَر، متوسط الرتبتين: ","Your calibrated spacing, the mean of the two orders: ")}<span dir="ltr">(${(ex.d1).toFixed(1)} + ${(ex.d2).toFixed(1)}) / 2</span>${T(" نانومتر، وما يقابله من خطوط في المليمتر"," nm, and its lines per millimetre")}</span><b dir="ltr">${(ex.dHat/1000).toFixed(3)} µm · ${(1e6/ex.dHat).toFixed(0)} /mm</b></div>
     <div class="lab-xrow"><span>${T("التباعد المقبول للمحزز المركّب (خرطوشة ","Accepted spacing of the mounted grating (cartridge ")}G${b.ix+1})</span><b dir="ltr">${(smp.d/1000).toFixed(3)} µm · ${smp.N} /mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ التباعد","Percentage error of the spacing")}</span><b dir="ltr">${ex.dErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("خطوة الخط A: طوله الموجي من تباعدك المعايَر، λA = d̂ × جا θA = ","Line A step: its wavelength from your calibrated spacing, λA = d̂ × sin θA = ")}<span dir="ltr">${ex.dHat.toFixed(1)} × sin(${rec.UA.toFixed(1)}°) = ${ex.dHat.toFixed(1)} × ${Math.sin(rec.UA*rad).toFixed(5)}</span></span><b dir="ltr">${ex.lamA.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول للخط A","Accepted wavelength of line A")}</span><b dir="ltr">${b.A.lam.toFixed(1)} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الخط A","Percentage error of line A")}</span><b dir="ltr">${ex.eA.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("خطوة الخط B: طوله الموجي من تباعدك المعايَر، λB = d̂ × جا θB = ","Line B step: its wavelength from your calibrated spacing, λB = d̂ × sin θB = ")}<span dir="ltr">${ex.dHat.toFixed(1)} × sin(${rec.UB.toFixed(1)}°) = ${ex.dHat.toFixed(1)} × ${Math.sin(rec.UB*rad).toFixed(5)}</span></span><b dir="ltr">${ex.lamB.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول للخط B","Accepted wavelength of line B")}</span><b dir="ltr">${b.B.lam.toFixed(1)} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الخط B","Percentage error of line B")}</span><b dir="ltr">${ex.eB.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="specFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine46=b.samples.map((s2,i2)=>{
    const e2x=spec2Extract(b,s2);
    return T("الخرطوشة ","Cartridge ")+"G"+(i2+1)+": "+(e2x.ok?T("مكتملة، تباعدها المعايَر ","complete, its calibrated spacing ")+(e2x.dHat/1000).toFixed(3)+" µm"+T(" بخطأ "," with an error of ")+e2x.dErr.toFixed(1)+"%":T("زوايا ","angles ")+["R1","R2","UA","UB"].filter(k=>s2.rec[k]!=null).length+"/4");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الخراطيش: ","Cartridges progress: ")}${sumLine46}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#specFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:46,rows:[["R1",rec.R1],["R2",rec.R2],["UA",rec.UA],["UB",rec.UB]],cols:{line:["الخط","Line"],ang:["الزاوية θ (درجة)","Angle θ (deg)"]},meta:{cartridge:"G"+(b.ix+1),N:smp.N,dCal:+(ex.dHat/1000).toFixed(3),dAcc:+(smp.d/1000).toFixed(3),lamA:+ex.lamA.toFixed(0),lamAAcc:b.A.lam,lamB:+ex.lamB.toFixed(0),lamBAcc:b.B.lam},graph:{pts:[[1,Math.sin(rec.R1*rad)],[2,Math.sin(rec.R2*rad)],[1,Math.sin(rec.UA*rad)],[1,Math.sin(rec.UB*rad)]]},result:{sym:"d",value:+(ex.dHat/1000).toFixed(3),unit:"µm",accepted:+(smp.d/1000).toFixed(3),errPct:ex.dErr}};}catch(e){}
    const explain=T(
      "عايرت مطيافًا بنفسك قبل أن تقيس به، على خرطوشة المحزز G"+(b.ix+1)+" المركّبة: قرأت زاوية الخط الأخضر المرجعي المعلن طوله الموجي على دائرة المطياف وورنيتها في الرتبة الأولى فأعطت تباعدًا "+AR((ex.d1/1000).toFixed(3))+" ميكرومتر، وفي الرتبة الثانية فأعطت "+AR((ex.d2/1000).toFixed(3))+" ميكرومتر، فجاء تباعدك المعايَر بمتوسطهما "+AR((ex.dHat/1000).toFixed(3))+" ميكرومتر مقابل المقبول "+AR((smp.d/1000).toFixed(3))+" ميكرومتر، بنسبة خطأ "+AR(ex.dErr.toFixed(1))+"٪. ثم قست زاويتي الخطين المجهولين في الرتبة الأولى فجاء طولا موجتيك "+AR(ex.lamA.toFixed(0))+" نانومتر للخط A مقابل المقبول "+AR(b.A.lam.toFixed(1))+" (خطأ "+AR(ex.eA.toFixed(1))+"٪) و"+AR(ex.lamB.toFixed(0))+" نانومتر للخط B مقابل المقبول "+AR(b.B.lam.toFixed(1))+" (خطأ "+AR(ex.eB.toFixed(1))+"٪). الدرس: المطياف لا يقيس طولًا موجيًا إلا بمعايرة تسبقه، والرتبة الثانية ليست تكرارًا بل فحص مستقل للتباعد نفسه، واتفاق الرتبتين هو ما يجعل أطوالك الموجية جديرة بالثقة.",
      "You calibrated a spectrometer yourself before measuring with it, on the mounted grating cartridge G"+(b.ix+1)+": you read the angle of the stated green reference line on the spectrometer circle and its vernier in first order, giving a spacing of "+(ex.d1/1000).toFixed(3)+" micrometres, and in second order, giving "+(ex.d2/1000).toFixed(3)+" micrometres, so your calibrated spacing, their mean, came out as "+(ex.dHat/1000).toFixed(3)+" micrometres against the accepted "+(smp.d/1000).toFixed(3)+" micrometres, a percentage error of "+ex.dErr.toFixed(1)+"%. You then measured the angles of the two unknown lines in first order, and your wavelengths came out as "+ex.lamA.toFixed(0)+" nm for line A against the accepted "+b.A.lam.toFixed(1)+" nm (error "+ex.eA.toFixed(1)+"%) and "+ex.lamB.toFixed(0)+" nm for line B against the accepted "+b.B.lam.toFixed(1)+" nm (error "+ex.eB.toFixed(1)+"%). The lesson: a spectrometer measures no wavelength until it has been calibrated, the second order is not a repetition but an independent check of the same spacing, and the agreement of the two orders is what makes your wavelengths trustworthy.");
    completeExp(session.exp,ex.score,explain);
    if(session._specPaint)session._specPaint();
  };
}

/* ---------- Exp 46 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[46]=buildSpecBench;
window.ORB_LAB_46={meta:{id:46,engine:"1.0"},
  mount:function(session){return buildSpecBench(session);},
  paintData:function(session){return paintSpec2Data(session);},
  extract:spec2Extract,scene:spec2SceneInner,smp:spec2Smp,
  glow:specGlowF,ang:spec2Ang,SPEC:LAB_SPEC};
