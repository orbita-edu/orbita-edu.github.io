"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 19 (electrical
   power: a small lamp of hidden resistance and a stated rated
   voltage of 12 V runs on a variable DC supply with a digital
   voltmeter across it alone and a digital ammeter in series,
   behind a knife switch in the main line; the learner closes
   the switch, sets the supply voltage step by step with the
   knob, reads the two displays and records rows whose power
   P = V x I and voltage squared are computed from the displayed
   readings themselves; from five readings spread over the whole
   range the bench fits P against V squared, extracts the lamp
   resistance as 1 / slope against the accepted resistance, and
   predicts the lamp power at its rated 12 V from the learner's
   own line against the true rated power).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 19; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line is composed as the batch
   standard three short lines (Step / Recorded / Next), every
   value still read from the same bench state.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[19] = buildPowBench) and publishes
   window.ORB_LAB_19 = { meta: { id: 19, engine: "1.0" },
   mount, paintData, extract, calc, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12, Exp 16, Exp 17 and Exp 18 splits: the LAB_DEFS[19]
   descriptor, with its init and instructions (platform
   registry data; its init draws the session's lamp resistance
   itself and runs only through startBenchLab, which the
   loader wraps, so this module's functions exist by the time
   the bench is built), the theory, quiz and numeric content
   for experiment 19, and the fs19 workspace shell, the
   accordion prep contract and prediction, free play, sound
   and the Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards,
   exactly as the fs18 shell reads its module's functions.
   Shared pieces that stay in the monolith: the display
   roundings elecRoundV and elecRoundI (read by the benches of
   Experiments 11, 12, 16 and 17 as well as by this module, so
   they remain monolith globals and this module reads them at
   run time), and the shared bench plumbing the builder calls
   at run time (labFit, fitClipSeg, feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, T,
   AR, ri and the LAB_BENCH_BUILDERS registry). No pow or pow2
   helper (pow2GenSamples, pow2Calc, pow2Post, pow2Wire,
   pow2LCD, pow2Screw, pow2SceneInner, buildPowBench,
   paintPowData) is called by any other experiment's bench
   (grep-proven across index.html and labs/*.js before the
   move: the only outside references were the registration
   line itself, replaced by a stub); the only cross references
   are the fs19 shell blocks in index.html reading
   window.ORB_LAB_19 at run time, exactly as designed.
   ===================================================================== */

/* ============================================================
   Exp 19: ELECTRICAL POWER BENCH — FLAGSHIP REBUILD on the
   Exp 11 template. The old perfection-pass scene (kit analog
   needle meters, an HTML slider and two typed reading boxes)
   is gone. In its place: one composed apparatus scene on the
   dark lab table, drawn as detailed SVG in the Exp 11 style —
   a DC power supply with a digital LCD showing the set
   voltage and a voltage knob the learner turns by circular
   dragging; a separate digital voltmeter (LCD) wired in
   parallel across the lamp ONLY; a separate digital ammeter
   (LCD) in series; a real knife switch with a hinged blade
   in the main (top return) line, tapped to open or close the
   circuit; and the lamp itself — glass bulb, filament and
   screw cap — on its mounting board with its stated rated
   voltage of 12 V, its glow following the true computed
   power. The circuit is pre-wired and physically exact:
   supply + (red) -> ammeter -> lamp board left post -> lamp
   -> board right post -> knife switch -> supply - (black),
   with the voltmeter leads across the lamp alone.
   SINGLE SOURCE OF TRUTH: pow2Calc(b) computes the circuit
   at full precision from the bench state (Vset, R,
   swClosed): I = Vset / R, P = Vset^2 / R. Rounding happens
   ONLY at display, at each real instrument's own resolution
   (supply and voltmeter 0.1 V via elecRoundV, ammeter
   0.02 A via elecRoundI) — the same resolutions the bench
   always had. The generator is untouched: R = ri(16,48)/2
   (8.0 to 24.0 ohms), rated voltage 12 V, supply 0 to 15 V.
   SAMPLES (the standing samples rule): the lamp is the
   measured unknown, so the bench carries THREE lamp samples
   on a tray at the top of the table; sample 1 is exactly the
   resistance the standing generator dealt at init, the other
   two are drawn from the same generator range and kept at
   least 2.0 ohms from every other (far above the bench's
   few-percent measurement error). Tapping a tray sample fits
   it on the board; each sample keeps its own rows, graph and
   extraction (bench.rowsSet; session.rows always points at
   the fitted sample's rows), and completing any one sample
   completes the experiment exactly as before.
   GATES AND SCORING UNCHANGED: recording is refused while
   the knife switch is open (both meter displays read zero
   and the lamp is cold) and while the SHOWN current is below
   0.30 A; extraction still needs 5 different readings
   spanning the range (a row at 7.5 V or less and one at
   14 V or more, on the recorded readings); the fit is still
   the free-intercept least squares of P against V^2, the
   extracted resistance is still 1 / slope, the score is
   still 100 minus the percentage error, and the prediction
   of the lamp power at its rated 12 V from the learner's own
   line is still reported against the true rated power.
   RANGE NOTE (the Exp 12 exception): the ammeter keeps a
   SINGLE range on purpose — its 0.02 A resolution is itself
   part of this bench's audited gate calibration (the 0.30 A
   record floor), so no range switch is fitted.
   CALIBRATION CARRIED FORWARD (the perfection-pass audit of
   the shipped bench, whose physics, resolutions and gates
   are unchanged): over the full generatable space (R =
   ri(16,48)/2, 8.0 to 24.0 ohms in 0.5 steps; Vset 0.5 to
   15 V), with the two gates above, the worst surviving
   extracted resistance error is 3.25% and the worst
   predicted rated power difference 3.36% (both at R 21.5);
   every session stays completable, with at least 17
   recordable settings per R and recordable settings at or
   below 7.5 V and at or above 14 V for every R. The record
   button captures the pair shown on the two LCDs at that
   instant — no typing anywhere, no HTML slider. The graph
   below the workspace is fully automatic: axes with titles
   and units from the first reading, every recorded reading
   plots its point at once, the best-fit line is drawn from
   two readings, and its slope, the extracted resistance and
   the rated-power prediction update with every reading.
   Interaction is direct manipulation only: pointer events
   with pointer capture on the persistent SVG root (its
   inner content repaints, the root — and so the capture —
   survives), repaint throttled by requestAnimationFrame,
   with generous hit areas covering each control whole. */
function pow2GenSamples(firstR){
  /* three lamp resistances per attempt: the first is the
     value the standing generator dealt at init; the others
     come from the same generator range (ri(16,48)/2 = 8.0 to
     24.0 ohms) and are kept at least 2.0 ohms from every
     other sample, so each sample's extracted resistance is
     unmistakably its own */
  const vals=[firstR];let guard=0;
  while(vals.length<3&&guard++<600){
    const v=ri(16,48)/2;
    if(vals.every(u=>Math.abs(u-v)>=2))vals.push(v);
  }
  return vals;
}
function pow2Calc(b){
  const on=!!b.swClosed;
  const It=on?b.Vset/b.R:0;
  return {on:on,It:It,
    dispS:elecRoundV(b.Vset),
    dispV:on?elecRoundV(b.Vset):0,
    dispI:on?elecRoundI(It):0,
    P:on?b.Vset*b.Vset/b.R:0};
}
/* one binding post rising from a device's top edge (ty): stem,
   coloured cap; cables plug into the cap centre (x, ty-24) */
function pow2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#pow2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function pow2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function pow2LCD(x,y,w,val,unit,on){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
}
function pow2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function pow2SceneInner(b){
  const c=pow2Calc(b);
  const frac=Math.max(0,Math.min(1,b.Vset/15));
  const ka=(-135+270*frac)*Math.PI/180;
  const kx=(76+21*Math.sin(ka)).toFixed(1),ky=(398-21*Math.cos(ka)).toFixed(1);
  let knobTicks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180,cx=76,cy=398;
    knobTicks+=`<line x1="${(cx+35*Math.sin(a)).toFixed(1)}" y1="${(cy-35*Math.cos(a)).toFixed(1)}" x2="${(cx+41*Math.sin(a)).toFixed(1)}" y2="${(cy-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+24.5*Math.sin(a)).toFixed(1)}" y1="${(398-24.5*Math.cos(a)).toFixed(1)}" x2="${(76+29*Math.sin(a)).toFixed(1)}" y2="${(398-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  const RED="#cf3a2c",BLK="#23262b";
  const glow=Math.max(0,Math.min(0.85,c.P/20));
  const swCol=b.swClosed?"#2ea88a":"#cf3a2c";
  /* the samples tray: three small lamp bulbs, each with its
     own glass tint, numbered; the fitted one is ghosted and
     marked, the others invite a tap that fits them */
  const sampTints=["#eae4d4","#d9e2ea","#eeddc0"];
  const sampIx=b.sampleIx||0;
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=76+s*28,fitted=s===sampIx;
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <circle cx="102" cy="${cy-3}" r="8" fill="${sampTints[s]}" stroke="#14171b" stroke-width=".9"/>
      <path d="M 98 ${cy-3} L 100 ${cy-6} L 102 ${cy-3} L 104 ${cy-6} L 106 ${cy-3}" fill="none" stroke="#8a7f63" stroke-width="1.1"/>
      <rect x="98" y="${cy+5}" width="8" height="5" rx="1" fill="#878f98" stroke="#14171b" stroke-width=".7"/>
    </g>
    <text x="142" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="44" y="${cy-13}" width="176" height="26" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  return `
   <defs>
    <linearGradient id="pow2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="pow2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="pow2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="pow2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <radialGradient id="pow2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
    <radialGradient id="pow2Glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#f5c542" stop-opacity=".55"/><stop offset=".6" stop-color="#f5c542" stop-opacity=".22"/><stop offset="1" stop-color="#f5c542" stop-opacity="0"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#pow2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="338" cy="456" rx="94" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="456" rx="112" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="620" cy="246" rx="90" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="40" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="33" width="178" height="112" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="132" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات المصابيح","LAMP SAMPLES")}</text>
    ${trayRows}
   </g>
   ${pow2Wire("M 178 228 L 221 228 L 221 268 L 296 268",RED)}
   ${pow2Wire("M 380 255 L 230 255 L 230 48 L 572 48 L 572 60",RED)}
   ${pow2Wire("M 668 60 L 668 22 L 452 22",BLK)}
   ${pow2Wire("M 348 22 L 28 22 L 28 228 L 44 228",BLK)}
   <g>
    <rect x="318" y="4" width="148" height="36" rx="7" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <circle cx="348" cy="22" r="6" fill="url(#pow2Steel)" stroke="#101216" stroke-width="1.2"/>
    <circle cx="452" cy="22" r="6" fill="url(#pow2Steel)" stroke="#101216" stroke-width="1.2"/>
    <g transform="rotate(${b.swClosed?0:-52} 348 22)">
     <rect x="348" y="18.5" width="104" height="7" rx="3.5" fill="url(#pow2Steel)" stroke="#14171b" stroke-width="1"/>
     <circle cx="446" cy="22" r="9.5" fill="${swCol}" stroke="#101216" stroke-width="1.3"/>
     <circle cx="446" cy="22" r="3" fill="#101216" opacity=".35"/>
    </g>
    <circle cx="348" cy="22" r="2.6" fill="#101216"/>
    <text x="392" y="58" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">KNIFE SWITCH</text>
    <rect x="312" y="0" width="160" height="52" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="540" y="84" width="160" height="156" rx="8" fill="url(#pow2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${pow2Screw(552,96)}${pow2Screw(688,96)}${pow2Screw(552,228)}${pow2Screw(688,228)}
    ${pow2Post(572,84,"#353a41")}
    ${pow2Post(668,84,"#26292e")}
    <circle cx="572" cy="60" r="8.5" fill="none" stroke="#cf3a2c" stroke-width="2"/>
    <circle cx="668" cy="60" r="8.5" fill="none" stroke="#0c0e10" stroke-width="2"/>
    <path d="M 574 66 C 580 96 596 118 606 128" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <path d="M 666 66 C 660 96 644 118 634 128" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <circle cx="620" cy="140" r="37" fill="url(#pow2Glow)" opacity="${glow.toFixed(2)}"/>
    <circle cx="620" cy="140" r="21" fill="${sampTints[sampIx]}" fill-opacity=".16" stroke="#dfe5ea" stroke-width="1.6"/>
    <path d="M 611 146 L 614 134 L 617 146 L 620 134 L 623 146 L 626 134 L 629 146" fill="none" stroke="#f5c542" stroke-width="2.6" stroke-linecap="round" opacity="${(0.25+glow*0.85).toFixed(2)}"/>
    <path d="M 611 146 L 614 134 L 617 146 L 620 134 L 623 146 L 626 134 L 629 146" fill="none" stroke="#3a3f45" stroke-width="1.1" stroke-linecap="round"/>
    <line x1="613" y1="146" x2="613" y2="160" stroke="#cfd4da" stroke-width="1.6"/>
    <line x1="627" y1="146" x2="627" y2="160" stroke="#cfd4da" stroke-width="1.6"/>
    <rect x="608" y="160" width="24" height="15" rx="2" fill="url(#pow2Steel)" stroke="#14171b" stroke-width="1"/>
    <line x1="608" y1="165" x2="632" y2="165" stroke="#14171b" stroke-width=".8" opacity=".55"/>
    <line x1="608" y1="170" x2="632" y2="170" stroke="#14171b" stroke-width=".8" opacity=".55"/>
    <rect x="602" y="175" width="36" height="9" rx="2" fill="#2c3138" stroke="#14171b" stroke-width="1"/>
    <text x="620" y="204" text-anchor="middle" font-size="19" font-weight="800" fill="#ece5d3">R = ?</text>
    <text x="620" y="222" text-anchor="middle" font-size="9.5" letter-spacing="1" fill="#b9b09a">${T("العينة ","SAMPLE ")}${sampIx+1}${T(" · مصباح "," · LAMP ")}${b.ratedV} V</text>
   </g>
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#pow2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${pow2Post(44,252,"#26292e")}
    ${pow2Post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2.5" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${pow2LCD(38,292,120,c.dispS.toFixed(1),"V",true)}
    <text x="98" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    ${knobTicks}
    <text x="38" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">0</text>
    <text x="114" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">15</text>
    <circle cx="76" cy="398" r="30" fill="url(#pow2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="168" y="392" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 15 V</text>
    <text x="168" y="408" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">VOLTAGE</text>
   </g>
   <g>
    <rect x="252" y="292" width="172" height="160" rx="12" fill="url(#pow2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="252" y="292" width="172" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${pow2Post(296,292,"#c23a2e")}
    ${pow2Post(380,292,"#26292e")}
    <text x="283" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="393" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="338" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${pow2LCD(268,330,140,c.dispI.toFixed(2),"A",c.on)}
    <text x="338" y="390" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">CURRENT</text>
    <text x="338" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0.02 A RES</text>
    ${pow2Screw(264,440)}${pow2Screw(412,440)}
   </g>
   <g>
    <rect x="456" y="292" width="208" height="160" rx="12" fill="url(#pow2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="456" y="292" width="208" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${pow2Post(492,292,"#c23a2e")}
    ${pow2Post(628,292,"#26292e")}
    <text x="479" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="641" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="560" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${pow2LCD(476,330,168,c.dispV.toFixed(1),"V",c.on)}
    <text x="560" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">VOLTAGE</text>
    <text x="560" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 15 V</text>
    ${pow2Screw(468,440)}${pow2Screw(652,440)}
   </g>
   ${pow2Wire("M 572 60 L 530 60 L 530 268 L 492 268",RED)}
   ${pow2Wire("M 668 60 L 706 60 L 706 268 L 628 268",BLK)}
   ${pow2Wire("M 380 255 L 380 270",RED)}`;
}
function buildPowBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.swClosed===undefined)b.swClosed=false;
  if(b.Vset===undefined)b.Vset=6;
  if(!b.samples||b.samples.length!==3)b.samples=pow2GenSamples(b.R);
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.sampleIx];
  b.R=b.samples[b.sampleIx];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("مصباح صغير جهده المقنن المعلن ","A small lamp with a stated rated voltage of ")}<b dir="ltr">${b.ratedV} V</b>${T(" ومقاومته مخفية حتى الاستخراج، يغذيه مصدر تيار مستمر تضبطه ببكرته، والعدادان رقميان يقرآن عبر المصباح وعلى التوالي معه."," and a resistance hidden until the extraction, fed by a DC supply you set with its knob; the two digital meters read across the lamp and in series with it.")}</p>
   <p class="small" id="powState" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="powScene" dir="ltr"><svg id="pow2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة القدرة الكهربائية: مصدر قدرة تيار مستمر ببكرة جهد وشاشة رقمية، وأميتر رقمي على التوالي، وفولتميتر رقمي عبر المصباح وحده، ومفتاح سكين في الخط الرئيسي، ومصباح على لوحة تثبيت جهده المقنن 12 فولت، وصينية عليها ثلاث عينات مصابيح تُركَّب إحداها بالضغط عليها","Electrical power bench: a DC power supply with a voltage knob and a digital display, a digital ammeter in series, a digital voltmeter across the lamp alone, a knife switch in the main line, a lamp on a mounting board with a rated voltage of 12 V, and a tray of three lamp samples of which one is fitted by tapping it")}"></svg></div>
   <button class="btn amber block" id="powRecord" style="margin-top:12px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="powHint"></p>
   <div id="powData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#powHint");
  const svg=q("#pow2Svg");
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=pow2SceneInner(b);
    const st=q("#powState");
    if(st){
      const rowsNow=session.rows||[];
      const distinctNow=new Set(rowsNow.map(r=>r.V)).size;
      let nextL;
      if(session.finished)nextL=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else if(!b.swClosed)nextL=T("المس شفرة مفتاح السكين في الخط الرئيسي أعلى المشهد لإغلاق الدائرة، فالتسجيل متوقف ما دام المفتاح مفتوحًا.","Tap the blade of the knife switch in the main line at the top of the scene to close the circuit, for recording is paused while the switch is open.");
      else if(distinctNow>=5)nextL=T("افتح لوحة الرسم والاستخراج من شريط الأدوات، واقرأ مقاومتك المستخرجة من ميلك وقدرة المصباح المتنبأ بها عند جهده المقنن، ثم اضغط زر الإنهاء من لوحة الاستخراج.","Open the graph and extraction panel from the tools rail, read your resistance extracted from your slope and the lamp power predicted at its rated voltage, then press the finish button in the extraction panel.");
      else nextL=T("اسحب بكرة جهد المصدر بحركة دائرية إلى جهد جديد، واقرأ شاشتي الفولتميتر والأميتر، ثم اضغط «تسجيل القراءة».","Drag the supply voltage knob in a circle to a new voltage, read the voltmeter and ammeter displays, then press «Record reading».");
      /* Lab System V2: the bench state line is composed as the
         batch standard three short lines (Step / Recorded /
         Next), every value still read from this same bench
         state; the shell styles the element with
         white-space:pre-line. */
      st.innerHTML=T("الخطوة: ","Step: ")+T("العينة المركبة ","Fitted sample ")+"<b>"+(b.sampleIx+1)+"</b>"+T(" من 3 على الصينية · مفتاح السكين "," of 3 on the tray · the knife switch ")+(b.swClosed?T("مغلق والدائرة مكتملة","is closed and the circuit is complete"):T("مفتوح والدائرة مقطوعة والشاشتان عند الصفر والمصباح بارد","is open, the circuit is broken, both displays read zero and the lamp is cold"))+"."
        +"\n"+T("المسجل: ","Recorded: ")+T("سجلت ","You have recorded ")+"<b>"+rowsNow.length+"</b>"+T(" قراءة عند "," readings at ")+"<b>"+distinctNow+"</b>"+T(" جهود مختلفة للعينة المركبة، والمطلوب 5 جهود مختلفة على الأقل موزعة على مدى القياس كله (من 7.5 فولت أو أقل إلى 14 فولت أو أكثر) لفتح الاستخراج."," different voltages for the fitted sample, and at least 5 different voltages spread over the whole measurement range (from 7.5 V or less up to 14 V or more) are needed to unlock the extraction.")
        +"\n"+T("التالي: ","Next: ")+nextL;
    }
  };
  const paintAll=()=>{paintScene();paintPowData(session);};
  /* Fitting a sample: the bench state points at the sample's own
     resistance and its own saved rows (session.rows follows), so
     the table, graph and extraction below show that sample's
     data; every other sample's rows stay untouched in rowsSet. */
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.R=b.samples[ix];session.rows=b.rowsSet[ix];
    paintAll();
    hint.textContent=T("رُكّبت العينة "+AR(ix+1)+" على لوحة القياس مكان العينة السابقة: العدادان يقيسانها هي الآن، والجدول والرسم المعروضان هما بياناتها هي ("+AR(session.rows.length)+" قراءة محفوظة لها). قراءات العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Sample "+(ix+1)+" is now fitted on the measuring board in place of the previous sample: the two meters measure it now, and the table and graph shown are its own ("+session.rows.length+" readings saved for it). The other samples' readings are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: circular drag on the supply knob,
     and a tap on the knife switch blade. Handlers live on the
     persistent SVG root and hit-test by coordinates, so the
     rAF-throttled repaints (which replace only the SVG's inner
     content) never drop a drag or its pointer capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const knobAng=p=>Math.atan2(p.y-398,p.x-76)*180/Math.PI;
  const inSwitch=p=>p.x>=306&&p.x<=478&&p.y>=0&&p.y<=56;
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=220&&p.y>=63&&p.y<=145)?Math.floor((p.y-63)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.sampleIx){mountSample(trayHit);return;}
    if(Math.hypot(p.x-76,p.y-398)<=47)drag={m:"k",last:knobAng(p)};
    else if(inSwitch(p))drag={m:"s"};
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  /* The knob math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyK=p=>{
    const a=knobAng(p);let d=a-drag.last;
    if(d>180)d-=360;if(d<-180)d+=360;
    drag.last=a;
    b.Vset=Math.max(0,Math.min(15,b.Vset+d/270*15));
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||drag.m!=="k")return;
    applyK(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    if(drag.m==="k")applyK(svgPt(e));
    if(drag.m==="s"&&inSwitch(svgPt(e))){
      b.swClosed=!b.swClosed;
      paintScene();
      hint.textContent=b.swClosed
        ?T("أُغلق المفتاح: اكتملت الدائرة الآن، والشاشتان تستجيبان لبكرة المصدر ويتوهج المصباح بقدرته، ويمكنك القياس والتسجيل كالمعتاد.","The switch is closed: the circuit is now complete, both displays respond to the supply knob, the lamp glows with its power, and you can measure and record as usual.")
        :T("فُتح المفتاح: انقطعت الدائرة وعادت الشاشات إلى الصفر وبرد المصباح، والتسجيل متوقف حتى تغلقه. قراءاتك المسجلة محفوظة كما هي.","The switch is open: the circuit is broken, the displays have returned to zero, the lamp has cooled, and recording is paused until you close it. Your recorded readings are kept as they are.");
    }
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#powRecord").onclick=()=>{
    const c=pow2Calc(b);
    if(!c.on){hint.textContent=T("المفتاح مفتوح: أغلق مفتاح السكين أولًا بلمس شفرته في الخط الرئيسي أعلى المشهد لإكمال الدائرة، فالدائرة مقطوعة الآن والشاشات عند الصفر والمصباح بارد، ولا يمكن تسجيل أي قراءة.","The switch is open: close the knife switch first by tapping its blade in the main line at the top of the scene to complete the circuit, because the circuit is broken now, the displays read zero and the lamp is cold, so no reading can be recorded.");return;}
    if(c.dispI<0.3){hint.textContent=T("التيار المعروض على الأميتر عند هذا الإعداد أصغر من 0.30 أمبير: دقة الأميتر 0.02 أمبير، وعند التيارات الصغيرة يهيمن خطأ تقريب العرض على حاصل ضرب الجهد في التيار فيخرج صف القدرة بعيدًا عن القدرة الحقيقية. ارفع جهد المصدر ببكرته حتى يتجاوز التيار 0.30 أمبير ثم سجّل القراءة.","The current shown on the ammeter at this setting is below 0.30 A: the ammeter's resolution is 0.02 A, and at small currents the display rounding error dominates the product of voltage and current, so the power row would land far from the true power. Raise the supply voltage with its knob until the current passes 0.30 A, then record the reading.");return;}
    const row={setV:b.Vset,V:c.dispV,I:c.dispI,P:Math.round(c.dispV*c.dispI*100)/100,V2:Math.round(c.dispV*c.dispV*100)/100};
    const ix=session.rows.findIndex(rw=>rw.V===row.V&&rw.I===row.I);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    paintAll();
    hint.textContent=T("سُجلت القراءة في الجدول وظهرت نقطتها على الرسم. غيّر موضع البكرة وكرر القياس.","Reading recorded in the table and its point has appeared on the graph. Move the knob to a new position and repeat the measurement.");
  };
  paintAll();
}
function paintPowData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#powData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML=`<p class="small" style="margin:10px 0 0">${T("لا قراءات مسجلة بعد للعينة "+AR(b.sampleIx+1)+": أغلق مفتاح السكين، واضبط بكرة جهد المصدر، ثم اضغط «تسجيل القراءة».","No readings recorded yet for sample "+(b.sampleIx+1)+": close the knife switch, set the supply voltage knob, then press «Record reading».")}</p>`;return;}
  const head=`<th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th>${T("التيار I (أمبير)","Current I (A)")}</th><th>${T("القدرة من قراءاتك P = V × I (واط)","Power from your readings P = V × I (W)")}</th><th>${T("مربع الجهد V² (فولت²)","Voltage squared V² (V²)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.V).toFixed(1)}</td><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(+r.P).toFixed(2)}</td><td dir="ltr">${(+r.V2).toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("قدرة كل صف محسوبة من قراءتيك أنت المعروضتين للجهد والتيار، ومربع الجهد محسوب من قراءة الجهد.","Each row's power is computed from your own displayed voltage and current readings, and the voltage squared from your voltage reading.")}</p>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  /* automatic graph: axes, titles and units are drawn from the
     first reading; every point plots at once; from two readings
     the best-fit line is drawn and its slope updates with every
     new reading */
  const fit=rows.length>=2?labFit(rows,"V2","P"):null;
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r.V2);my=Math.max(my,r.P);});
  const xMax=Math.max(50,Math.ceil(mx*1.15/10)*10),yMax=Math.max(5,Math.ceil(my*1.15));
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.V2).toFixed(1)}" cy="${Y(r.P).toFixed(1)}" r="4.5"/>`).join("");
  const fs=fit?fitClipSeg(X(0),Y(fit.inter),X(xMax),Y(fit.inter+fit.slope*xMax),ml,mt,pw,ph):null;
  html+=`
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم القدرة مقابل مربع الجهد مع خط أفضل مطابقة","Scatter graph of power against voltage squared with the best fit line")}">
     <defs><clipPath id="powClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#powClip)">
       ${fit?`<line class="lab-fit" x1="${fs[0].toFixed(1)}" y1="${fs[1].toFixed(1)}" x2="${fs[2].toFixed(1)}" y2="${fs[3].toFixed(1)}"/>`:""}
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("مربع الجهد V² (فولت²)","Voltage squared V² (V²)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("القدرة P (واط)","Power P (W)")}</text>
   </svg></div>`;
  if(fit&&fit.slope>0){
    html+=`<p class="lab-eq" dir="ltr">P = ${fit.slope.toFixed(4)} · V² ${(fit.inter<0?"-":"+")+" "+Math.abs(fit.inter).toFixed(2)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة الحالي (يُحدَّث مع كل قراءة)","Current slope of the best fit line (updates with every reading)")}</span><b dir="ltr">${fit.slope.toFixed(4)} W/V²</b></div>
     <div class="lab-xrow"><span>${T("مقاومة المصباح من ميلك الحالي: R = 1 ÷ الميل","Lamp resistance from your current slope: R = 1 / slope")}</span><b dir="ltr">${(1/fit.slope).toFixed(2)} Ω</b></div>
   </div>`;
  }else if(rows.length<2){
    html+=`<p class="small" style="margin:6px 0 0">${T("أضف قراءة ثانية على الأقل ليُرسم خط أفضل مطابقة ويُحسب ميله.","Add at least a second reading for the best fit line to be drawn and its slope computed.")}</p>`;
  }
  const distinct=new Set(rows.map(r=>r.V)).size;
  const mnV=Math.min.apply(null,rows.map(r=>+r.V)),mxV=Math.max.apply(null,rows.map(r=>+r.V));
  if(distinct<5){
    html+=`<p class="small" style="margin:10px 0 0">${T("سجّل قراءات عند "+AR(5)+" جهود مختلفة على الأقل لفتح الاستخراج. عندك الآن "+AR(distinct)+" من "+AR(5)+".","Record readings at at least 5 different voltages to unlock the extraction. You currently have "+distinct+" of 5.")}</p>`;
    wrap.innerHTML=html;
  }else if(mnV>7.5||mxV<14){
    /* Honest span gate (kept from the audited bench): a slope
       fitted to voltages bunched in a narrow band is dominated
       by the ammeter's 0.02 A display rounding and can miss the
       true resistance by over 10%, so extraction requires the
       recorded voltages to span the range: one row at 7.5 V or
       less and one at 14 V or more. The note states exactly
       what is missing. */
    const miss=[];
    if(mnV>7.5)miss.push(T("قراءة عند جهد 7.5 فولت أو أقل","a reading at a voltage of 7.5 V or less"));
    if(mxV<14)miss.push(T("قراءة عند جهد 14 فولت أو أكثر","a reading at a voltage of 14 V or more"));
    html+=`<p class="small" style="margin:10px 0 0">${T("الاستخراج يحتاج توزيع الجهود على مدى القياس كله: أضف ","The extraction needs the voltages spread over the whole measurement range: add ")+miss.join(T(" و"," and "))+T(" لفتح الاستخراج. الميل المستخرج من جهود متقاربة في نطاق ضيق وحده تهيمن عليه أخطاء تقريب عرض الأميتر على دقة 0.02 أمبير، فتخرج المقاومة والقدرة المتنبأ بها عند الجهد المقنن بعيدة عن قيمتيهما الحقيقيتين."," to unlock the extraction. A slope fitted to voltages bunched in a narrow band alone is dominated by display rounding errors at the ammeter's 0.02 A resolution, so the resistance and the power predicted at the rated voltage come out far from their true values.")}</p>`;
    wrap.innerHTML=html;
  }else if(!fit||!(fit.slope>0)){
    html+=`<p class="small" style="margin:10px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const slope=fit.slope,inter=fit.inter;
    const Rfit=1/slope,Racc=b.R;
    const pctErr=Math.abs(Rfit-Racc)/Racc*100;
    const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
    const pPred=slope*b.ratedV*b.ratedV;
    const pTrue=b.ratedV*b.ratedV/Racc;
    const pDiff=Math.abs(pPred-pTrue)/pTrue*100;
    html+=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${slope.toFixed(4)} W/V²</b></div>
     <div class="lab-xrow"><span>${T("مقاومة المصباح من ميلك: R = 1 ÷ الميل","Lamp resistance from your slope: R = 1 / slope")}</span><b dir="ltr">${Rfit.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("المقاومة المقبولة للمصباح","Accepted resistance of the lamp")}</span><b dir="ltr">${Racc.toFixed(1)} Ω</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ المقاومة","Percentage error of the resistance")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("قدرة المصباح المتنبأ بها عند جهده المقنن ","Predicted lamp power at its rated voltage ")}${b.ratedV} V${T(" من خطك"," from your line")}</span><b dir="ltr">${pPred.toFixed(1)} W</b></div>
     <div class="lab-xrow"><span>${T("القدرة المقننة الحقيقية عند ","True rated power at ")}${b.ratedV} V</span><b dir="ltr">${pTrue.toFixed(1)} W</b></div>
     <div class="lab-xrow"><span>${T("نسبة فرق التنبؤ بالقدرة","Percentage difference of the power prediction")}</span><b dir="ltr">${pDiff.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="powFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#powFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "حسبت قدرة المصباح عند كل إعداد من قراءتيك أنت المعروضتين على شاشتي الفولتميتر والأميتر الرقميين، ورسمت القدرة P مقابل مربع الجهد V² فاستقامت العلاقة التربيعية خطًا ميله "+slope.toFixed(4)+" واط لكل فولت². ولأن الميل يساوي 1/R، جاءت مقاومة مصباحك المستخرجة "+Rfit.toFixed(2)+" أوم مقابل المقبولة "+Racc.toFixed(1)+" أوم بنسبة خطأ "+pctErr.toFixed(1)+"٪. ومن خطك نفسه تنبأت بقدرة المصباح عند جهده المقنن 12 فولت فجاءت "+pPred.toFixed(1)+" واط، مقابل قدرته المقننة الحقيقية "+pTrue.toFixed(1)+" واط، بنسبة فرق "+pDiff.toFixed(1)+"٪. تربيع الجهد في المحور هو ما كشف الخط المستقيم داخل القانون التربيعي، واتساع مدى جهودك وضبطك الهادئ للبكرة هما ما جعلا الميل والتنبؤ دقيقين.",
        "You computed the power of the lamp at every setting from your own two readings displayed on the digital voltmeter and ammeter, and plotted the power P against the voltage squared, V squared, so the quadratic relation straightened into a line of slope "+slope.toFixed(4)+" watts per volt squared. Because the slope equals 1/R, your extracted lamp resistance came out as "+Rfit.toFixed(2)+" ohms against the accepted "+Racc.toFixed(1)+" ohms, a percentage error of "+pctErr.toFixed(1)+"%. From your own line you predicted the power of the lamp at its rated voltage of 12 V as "+pPred.toFixed(1)+" W, against its true rated power of "+pTrue.toFixed(1)+" W, a percentage difference of "+pDiff.toFixed(1)+"%. Squaring the voltage on the axis is what revealed the straight line inside the quadratic law, and the wide spread of your voltages together with your calm setting of the knob is what made the slope and the prediction accurate.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintPowData(session);};});
}

/* The shipped extraction state, pure: for every tray sample
   it reports the recorded row count, the distinct voltage
   count, whether the recorded voltages span the whole range
   (a row at 7.5 V or less and one at 14 V or more, on the
   recorded readings), and, when the bench's own gates of
   paintPowData are met (at least 5 different voltages, the
   span condition and a positive least squares slope of P
   against V squared), the same fit, extracted resistance,
   percentage error, score and rated power prediction the
   extraction panel itself computes, read from the sample's
   own rows. Completing any one sample achieves the
   experiment's goal, so ok is true when any sample carries a
   computed extraction. */
function powExtract(b){
  if(!b||!b.samples)return {ok:false,samples:[],fitted:null,doneSample:null};
  const per=b.samples.map(function(R,ix){
    const rows=(b.rowsSet&&b.rowsSet[ix])||[];
    const distinct=new Set(rows.map(r=>r.V)).size;
    let spanOk=false;
    if(rows.length){
      const mnV=Math.min.apply(null,rows.map(r=>+r.V)),mxV=Math.max.apply(null,rows.map(r=>+r.V));
      spanOk=!(mnV>7.5||mxV<14);
    }
    let fit=null,Rfit=null,pctErr=null,score=null,pPred=null,pTrue=null,pDiff=null,done=false;
    if(distinct>=5&&spanOk){
      const f=labFit(rows,"V2","P");
      if(f&&f.slope>0){
        fit=f;Rfit=1/f.slope;
        pctErr=Math.abs(Rfit-R)/R*100;
        score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
        pPred=f.slope*b.ratedV*b.ratedV;
        pTrue=b.ratedV*b.ratedV/R;
        pDiff=Math.abs(pPred-pTrue)/pTrue*100;
        done=true;
      }
    }
    return {ix:ix,rows:rows.length,distinct:distinct,spanOk:spanOk,fit:fit,Rfit:Rfit,pctErr:pctErr,score:score,pPred:pPred,pTrue:pTrue,pDiff:pDiff,done:done};
  });
  const fitted=per[b.sampleIx||0]||null;
  const doneSample=per.find(p=>p.done)||null;
  return {ok:!!doneSample,samples:per,fitted:fitted,doneSample:doneSample};
}

/* The bench's standing display values, pure: everything the
   scene itself states openly for the fitted sample (the knife
   switch state, the set voltage on the supply display, the
   voltmeter and ammeter display values at their own
   resolutions, the true power the scene's lamp glow follows,
   and the stated rated voltage), read exactly as pow2Calc
   computes them for the scene. It never exposes the fitted
   sample's hidden resistance. */
function powCalcOf(b){
  const c=pow2Calc(b);
  return {ix:b.sampleIx||0,on:c.on,Vset:b.Vset,dispS:c.dispS,dispV:c.dispV,dispI:c.dispI,P:c.P,ratedV:b.ratedV};
}

/* The shipped record gates, pure: mirrors, condition for
   condition and in the shipped order, the refusal logic of
   the Record reading button inside buildPowBench for the
   bench's current state, and returns the name of the gate
   that would refuse the press (or null when the press would
   record). It computes with the bench state only and names
   gates only; it never exposes a hidden value. */
function powGateKey(session){
  const b=session.bench;if(!b)return null;
  const c=pow2Calc(b);
  if(!c.on)return "open";
  if(c.dispI<0.3)return "low";
  return null;
}

/* ---------- Exp 19 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[19]=buildPowBench;
window.ORB_LAB_19={meta:{id:19,engine:"1.0"},
  mount:function(session){return buildPowBench(session);},
  paintData:function(session){return paintPowData(session);},
  extract:powExtract,calc:powCalcOf,gateKey:powGateKey};
