"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 11 (Ohm's law: the
   resistance of a fitted sample extracted from the slope of the
   learner's own voltage against current line through the origin,
   every row captured from the pair standing on the two digital
   meter displays at that instant, the supply voltage set by a
   hand-turned knob and the current trimmed by a sliding rheostat
   the learner drags, over three hidden samples on a tray, each
   keeping its own rows, graph and extraction). This file is the
   bench code that used to live inline in index.html, MOVED here
   unchanged (same constants, generators, gates, tolerances,
   scoring and extraction) and loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 11; it is cached by the browser after that first
   load. The single deliberate difference from the inline
   original is text composition only: the bench state line is
   composed as the batch standard three short lines (Step /
   Recorded / Next), every value still read from the same bench
   state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[11] = buildOhmBench) and publishes
   window.ORB_LAB_11 = { meta: { id: 11, engine: "1.0" }, mount,
   paintData, extract, calc, genSamples, OHM2_RHEO_MAX }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 21,
   22, 23, 65, 66 and 70 splits: the LAB_DEFS[11] descriptor,
   with its init and instructions (platform registry data; its
   init calls this module's ohm2GenSamples and runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built),
   the theory, quiz and numeric content for experiment 11, and
   the fs11 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind their
   existing typeof guards, exactly as the fs70 shell reads its
   module's functions. Shared pieces that stay in the monolith:
   elecRoundI and elecRoundV (the display rounding helpers of
   the electricity benches, called by Experiments 12 and 19 as
   well as by this bench's ohm2Calc, so they remain monolith
   globals and this module reads them at run time); fitClipSeg,
   the shared graph clipping helper this bench's graph calls;
   and the shared bench plumbing the builder calls at run time
   (feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, T, AR, ri and the LAB_BENCH_BUILDERS registry).
   No Ohm helper (OHM2_RHEO_MAX, OHM2_ROD_X1, OHM2_ROD_X2,
   ohm2GenSamples, ohm2Calc, ohm2Post, ohm2Wire, ohm2LCD,
   ohm2Screw, ohm2SceneInner, buildOhmBench, paintOhmData) is
   called directly by any other experiment's bench (grep-proven
   across index.html and labs/*.js before the move: the only
   outside call is LAB_DEFS[11].init calling ohm2GenSamples,
   which runs only after this module has loaded); the only
   cross references are the fs11 shell blocks in index.html
   reading window.ORB_LAB_11 at run time, exactly as designed.
   ===================================================================== */

/* ============================================================
   Exp 11: OHM'S LAW BENCH — FLAGSHIP REBUILD (PraxiLabs-style
   direct-manipulation bench; the template for the new lab
   system). The old drawn-boxes scene, the HTML slider and the
   typed reading inputs are gone. In their place: one composed
   apparatus scene on a dark lab table, drawn as detailed SVG —
   a DC power supply with a real power rocker switch, an LCD
   showing the set voltage, and a voltage knob the learner
   turns by circular dragging; a separate digital voltmeter
   (LCD) wired in parallel across the unknown resistor ONLY;
   a separate digital ammeter (LCD) in series; a sliding
   rheostat in series whose golden wiper the learner drags
   along its rod; and the unknown resistor as an unmarked
   ceramic power resistor on a mounting board. The circuit is
   pre-wired and physically exact: supply + (red) -> ammeter
   -> rheostat -> unknown resistor -> supply - (black), with
   the voltmeter leads (red to the high-potential end, black
   to the low) across the resistor alone.
   SINGLE SOURCE OF TRUTH: ohm2Calc(b) computes the circuit
   at full precision from the bench state (Vset, rheo, R,
   swClosed): It = Vset / (R + rheo), V_R = It * R. Rounding
   happens ONLY at display, at each real instrument's own
   resolution (supply and voltmeter 0.1 V via elecRoundV,
   ammeter 0.02 A via elecRoundI) — the same resolutions the
   bench always had. The generator is untouched: R =
   ri(12,30)/2 (6.0 to 15.0 ohms), supply range 0 to 15 V.
   The rheostat (a standard 0 to 50 ohm school rheostat) is
   the one control the rebuild makes real; it drops its share
   of the supply voltage, which is exactly why the voltmeter
   sits across the unknown resistor alone.
   GATES AND SCORING UNCHANGED: recording is refused while
   the supply is off (all displays read zero) and while the
   SHOWN current is below 0.30 A; extraction still needs 6
   different readings spanning the range (a row at 5 V or
   less and one at 14 V or more, on the voltmeter's own
   readings); the score is still 100 minus the percentage
   error. Every session stays completable for every R: a
   14 V+ row is Vset 15 with the wiper at zero, and a row at
   5 V or less with I >= 0.30 A exists for every R in range
   (worst case R = 15 needs V_R in [4.5, 5], reached at
   rheo about 32 ohms, inside the 0 to 50 track).
   The record button captures the pair shown on the two LCDs
   at that instant — no typing anywhere. The graph below the
   workspace is fully automatic: axes with titles and units
   are drawn from the first reading, every recorded reading
   plots its point at once, the best-fit line THROUGH THE
   ORIGIN is drawn from two readings, and its slope (the
   extracted resistance) updates with every reading and is
   what the extraction gate reports. Interaction is direct
   manipulation only: pointer events with pointer capture on
   the persistent SVG root (its inner content repaints, the
   root — and so the capture — survives), repaint throttled
   by requestAnimationFrame.
   POLISH ROUND (wires, ranges, samples): every cable is now
   routed orthogonally — horizontal and vertical runs in fixed
   channels with consistent clearances — between the SAME
   terminals, with the SAME polarity and colours as before; no
   cable crosses a device body, a display or a label, and the
   only meetings are tees at the shared resistor posts
   themselves. WIRING CORRECTION (user-reported, rheostat feed):
   the ammeter-to-rheostat cable first ran in the y=260 channel,
   flush across the tops of BOTH ammeter post caps (cap tops at
   y=259.5), red on red over the + cap, so the rheostat looked
   fed from the wrong terminal; it now runs in the y=255
   channel, clear of the caps below and of the rheostat scale
   ticks above (bottoms at y=252), and the two meters' +/-
   labels moved from above the caps to beside the post stems
   below them (y=290) so no cable passes over a label either.
   FINAL TOUCH (same cable, user-reported at zoom): the buried
   under-device stub into the ammeter − post left a dark
   hairline between the red core and the black cap, so the
   joint read as disconnected; the cable now ends at its
   y=255 corner and its short drop into that post is drawn
   once, on top of the meter, from y=255 down to y=270 —
   past the cap centre (268) — so the plug visibly enters
   the − terminal at any zoom. The horizontal channel, its
   clearance from the + cap, and every other cable, value
   and gate are exactly as they were. The ammeter gained a real rotary range switch
   (tap it, or drag it circularly past its detent): the A range
   is exactly the standing range, and a mA range (1 mA
   resolution, 500 mA ceiling, OL overload display, record
   floor adapted down to 0.020 A — see ohm2Calc) joins it; the
   voltmeter is untouched. And the bench now carries THREE
   resistor samples on a tray at the top of the table, each
   with its own hidden R drawn from the same generator range
   and kept at least 1.5 ohms from the others: tapping a tray
   sample fits it in the circuit (the fitted one sits ghosted
   on the tray and its tint colours the resistor on the
   measuring board), each sample keeps its own rows, graph and
   extraction (bench.rowsSet; session.rows always points at
   the fitted sample's rows), and completing any one sample's
   extraction completes the experiment exactly as before — the
   others are extra practice. */
const OHM2_RHEO_MAX=50,OHM2_ROD_X1=268,OHM2_ROD_X2=488;
function ohm2GenSamples(){
  /* three hidden sample resistances per attempt, each from the
     generator's standing range (ri(12,30)/2 = 6.0 to 15.0 ohms)
     and clearly distinct from one another (at least 1.5 ohms
     apart, far above the bench's few-percent measurement error,
     so each sample's extracted slope is unmistakably its own) */
  const vals=[];let guard=0;
  while(vals.length<3&&guard++<600){
    const v=ri(12,30)/2;
    if(vals.every(u=>Math.abs(u-v)>=1.5))vals.push(v);
  }
  return vals;
}
function ohm2Calc(b){
  const on=!!b.swClosed;
  const It=on?b.Vset/(b.R+b.rheo):0;
  const VR=It*b.R;
  /* Ammeter ranges: the A range is the bench's standing range
     (0.02 A resolution via elecRoundI, record floor 0.30 A).
     The mA range reads the same current in milliamperes at
     1 mA resolution up to its 500 mA ceiling; above the ceiling
     the meter overloads (OL) exactly like a real multimeter and
     nothing can be recorded until the range is raised. Its
     record floor falls to 0.020 A: at 1 mA resolution the
     display rounding error there is 0.5 mA in 20 mA = 2.5%,
     inside the A range's own 3.3% at its 0.30 A floor, so the
     relative rounding error stays within the experiment's
     tolerance in both ranges. Recorded currents are ALWAYS in
     amperes (the mA display value divided by 1000 exactly), so
     the table, the graph and the extraction never change units.
     Every session stays completable in both ranges for every
     sample R: the 14 V+ row is Vset 15 with the wiper at zero
     (recorded on the A range), and a 5 V or less row exists on
     the mA range too (I between 0.020 and 0.500 A with
     V_R = I*R at most 5 V for every R in 6 to 15 ohms). */
  const mA=b.range==="mA";
  const Iol=on&&mA&&It>0.5;
  let dispI=0,iText="0.00",iUnit="A",floor=0.30;
  if(mA){
    iUnit="mA";floor=0.02;
    if(!on)iText="0";
    else if(Iol){iText="OL";dispI=elecRoundI(It);}
    else{dispI=Math.round(It*1000)/1000;iText=String(Math.round(It*1000));}
  }else{
    dispI=on?elecRoundI(It):0;iText=dispI.toFixed(2);
  }
  return {on:!!on,It:It,VR:VR,
    dispS:on?elecRoundV(b.Vset):0,
    dispV:on?elecRoundV(VR):0,
    dispI:dispI,Iol:Iol,iText:iText,iUnit:iUnit,floor:floor};
}
/* one binding post rising from a device's top edge (ty): stem,
   coloured cap; cables plug into the cap centre (x, ty-24) */
function ohm2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#ohm2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function ohm2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function ohm2LCD(x,y,w,val,unit,on){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
}
function ohm2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function ohm2SceneInner(b){
  const c=ohm2Calc(b);
  const frac=Math.max(0,Math.min(1,b.Vset/15));
  const ka=(-135+270*frac)*Math.PI/180;
  const kx=(76+21*Math.sin(ka)).toFixed(1),ky=(398-21*Math.cos(ka)).toFixed(1);
  const wx=OHM2_ROD_X1+(OHM2_ROD_X2-OHM2_ROD_X1)*Math.max(0,Math.min(1,b.rheo/OHM2_RHEO_MAX));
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
  let coil="";
  for(let x=275;x<484;x+=7)coil+=`<line x1="${x}" y1="151" x2="${x}" y2="165" stroke="rgba(60,32,8,.45)" stroke-width="2"/>`;
  let rheoScale="";
  for(let k=0;k<=10;k++){
    const x=OHM2_ROD_X1+k*(OHM2_ROD_X2-OHM2_ROD_X1)/10;
    rheoScale+=`<line x1="${x.toFixed(1)}" y1="245" x2="${x.toFixed(1)}" y2="${k%5===0?252:249}" stroke="#79838e" stroke-width="1.3"/>`;
  }
  const RED="#cf3a2c",BLK="#23262b";
  /* range selector pointer: detents at 45 degrees either side of
     vertical, mA to the left and A to the right */
  const ra=((b.range==="mA")?-45:45)*Math.PI/180;
  const rkx=(338+9.5*Math.sin(ra)).toFixed(1),rky=(414-9.5*Math.cos(ra)).toFixed(1);
  /* the samples tray: three ceramic sample bodies, each with its
     own tint, numbered; the fitted one is ghosted and marked, the
     others invite a tap that fits them in the circuit */
  const sampTints=["url(#ohm2Samp1)","url(#ohm2Samp2)","url(#ohm2Samp3)"];
  const sampIx=b.sampleIx||0;
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=76+s*28,fitted=s===sampIx;
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <line x1="73" y1="${cy}" x2="80" y2="${cy}" stroke="#cfd4da" stroke-width="2.5"/>
      <rect x="80" y="${cy-8}" width="44" height="16" rx="4" fill="${sampTints[s]}" stroke="#14171b" stroke-width=".9"/>
      <rect x="90" y="${cy-8}" width="5" height="16" fill="#8a7f63" opacity=".8"/>
      <rect x="109" y="${cy-8}" width="5" height="16" fill="#8a7f63" opacity=".8"/>
      <line x1="124" y1="${cy}" x2="131" y2="${cy}" stroke="#cfd4da" stroke-width="2.5"/>
    </g>
    <text x="142" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="44" y="${cy-13}" width="176" height="26" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  return `
   <defs>
    <linearGradient id="ohm2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="ohm2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="ohm2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="ohm2Gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/>
    </linearGradient>
    <linearGradient id="ohm2Copper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d59a58"/><stop offset="1" stop-color="#96601f"/>
    </linearGradient>
    <linearGradient id="ohm2Wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#54432e"/><stop offset="1" stop-color="#38291a"/>
    </linearGradient>
    <linearGradient id="ohm2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="ohm2Res" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eae4d4"/><stop offset="1" stop-color="#c6bb9f"/>
    </linearGradient>
    <linearGradient id="ohm2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eae4d4"/><stop offset="1" stop-color="#c6bb9f"/>
    </linearGradient>
    <linearGradient id="ohm2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9e2ea"/><stop offset="1" stop-color="#a7b6c4"/>
    </linearGradient>
    <linearGradient id="ohm2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eeddc0"/><stop offset="1" stop-color="#cda87e"/>
    </linearGradient>
    <radialGradient id="ohm2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#ohm2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="338" cy="456" rx="94" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="456" rx="112" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="378" cy="248" rx="152" ry="6" fill="#000" opacity=".28"/>
   <ellipse cx="620" cy="246" rx="90" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="40" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="33" width="178" height="112" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="132" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات المقاومة","RESISTOR SAMPLES")}</text>
    ${trayRows}
   </g>
   ${ohm2Wire("M 178 228 L 221 228 L 221 268 L 296 268",RED)}
   ${ohm2Wire("M 380 255 L 230 255 L 230 192 L 252 192",RED)}
   ${ohm2Wire(`M ${wx.toFixed(1)} 76 L ${wx.toFixed(1)} 44 L 572 44 L 572 60`,RED)}
   ${ohm2Wire("M 668 60 L 668 22 L 28 22 L 28 228 L 44 228",BLK)}
   <g>
    <rect x="236" y="216" width="284" height="24" rx="5" fill="url(#ohm2Wood)" stroke="#191007" stroke-width="1.2"/>
    <rect x="252" y="240" width="18" height="8" fill="#241a10"/>
    <rect x="486" y="240" width="18" height="8" fill="#241a10"/>
    <text x="378" y="233" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1" fill="#e3d9c8">RHEOSTAT · 0–50 Ω</text>
    ${rheoScale}
    <rect x="262" y="158" width="12" height="58" fill="#3a4046" stroke="#14171b" stroke-width="1"/>
    <rect x="482" y="158" width="12" height="58" fill="#3a4046" stroke="#14171b" stroke-width="1"/>
    <rect x="268" y="129" width="220" height="6" rx="3" fill="url(#ohm2Steel)"/>
    <rect x="268" y="149" width="220" height="18" rx="9" fill="url(#ohm2Copper)" stroke="#5e3c14" stroke-width="1"/>
    ${coil}
    <circle cx="268" cy="158" r="10" fill="#2c3138" stroke="#14171b" stroke-width="1.2"/>
    <circle cx="488" cy="158" r="10" fill="#2c3138" stroke="#14171b" stroke-width="1.2"/>
    <path d="M 252 210 C 258 190 262 176 266 164" fill="none" stroke="#cfd4da" stroke-width="3"/>
    ${ohm2Post(252,216,"#353a41")}
    <rect x="${(wx-13).toFixed(1)}" y="164" width="26" height="9" fill="#8a5f1d"/>
    <rect x="${(wx-15).toFixed(1)}" y="118" width="30" height="52" rx="5" fill="url(#ohm2Gold)" stroke="#6e4d12" stroke-width="1.2"/>
    <rect x="${(wx-15).toFixed(1)}" y="118" width="30" height="10" rx="5" fill="#ffffff" opacity=".25"/>
    <rect x="${(wx-5).toFixed(1)}" y="103" width="10" height="15" fill="#6e4d12"/>
    <circle cx="${wx.toFixed(1)}" cy="95" r="9" fill="url(#ohm2Gold)" stroke="#6e4d12" stroke-width="1.2"/>
    <circle cx="${wx.toFixed(1)}" cy="76" r="7.5" fill="#353a41" stroke="#c99b3a" stroke-width="2"/>
    <circle cx="${wx.toFixed(1)}" cy="76" r="2.6" fill="#0c0e10"/>
    <rect x="250" y="104" width="256" height="94" fill="#ffffff" opacity="0" style="cursor:ew-resize"/>
    <rect x="${(wx-30).toFixed(1)}" y="60" width="60" height="132" fill="#ffffff" opacity="0" style="cursor:ew-resize"/>
   </g>
   <g>
    <rect x="540" y="84" width="160" height="156" rx="8" fill="url(#ohm2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${ohm2Screw(552,96)}${ohm2Screw(688,96)}${ohm2Screw(552,228)}${ohm2Screw(688,228)}
    ${ohm2Post(572,84,"#353a41")}
    ${ohm2Post(668,84,"#26292e")}
    <circle cx="572" cy="60" r="8.5" fill="none" stroke="#cf3a2c" stroke-width="2"/>
    <circle cx="668" cy="60" r="8.5" fill="none" stroke="#0c0e10" stroke-width="2"/>
    <path d="M 566 150 C 542 148 548 92 570 64" fill="none" stroke="#cfd4da" stroke-width="3.5"/>
    <path d="M 674 150 C 698 148 692 92 670 64" fill="none" stroke="#cfd4da" stroke-width="3.5"/>
    <rect x="566" y="131" width="108" height="38" rx="8" fill="${sampTints[sampIx]}" stroke="#8a7f63" stroke-width="1.2"/>
    <rect x="566" y="131" width="12" height="38" fill="#b3a586"/>
    <rect x="662" y="131" width="12" height="38" fill="#b3a586"/>
    <rect x="612" y="131" width="16" height="38" fill="#a3987c" opacity=".75"/>
    <rect x="570" y="135" width="100" height="7" rx="3.5" fill="#ffffff" opacity=".35"/>
    <text x="620" y="208" text-anchor="middle" font-size="21" font-weight="800" fill="#ece5d3">R = ?</text>
    <text x="620" y="227" text-anchor="middle" font-size="9.5" letter-spacing="1" fill="#b9b09a">${T("العينة ","SAMPLE ")}${sampIx+1}${T(" · مقاومة مجهولة"," · UNKNOWN R")}</text>
   </g>
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#ohm2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${ohm2Post(44,252,"#26292e")}
    ${ohm2Post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2.5" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${ohm2LCD(38,292,120,c.dispS.toFixed(1),"V",c.on)}
    <text x="98" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    ${knobTicks}
    <text x="38" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">0</text>
    <text x="114" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">15</text>
    <circle cx="76" cy="398" r="30" fill="url(#ohm2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    ${c.on?'<circle cx="181" cy="344" r="9" fill="#3ddc74" opacity=".30"/>':""}
    <circle cx="181" cy="344" r="5" fill="${c.on?"#3ddc74":"#3a4046"}" stroke="#101216" stroke-width="1"/>
    <rect x="162" y="356" width="38" height="58" rx="9" fill="#1b1f24" stroke="#101216" stroke-width="1.4"/>
    <rect x="166" y="360" width="30" height="25" rx="6" fill="${c.on?"#39414a":"#59626c"}"/>
    <rect x="166" y="387" width="30" height="24" rx="6" fill="${c.on?"#59626c":"#39414a"}"/>
    <text x="181" y="378" text-anchor="middle" font-size="11" font-weight="700" fill="#cfd6dd">I</text>
    <text x="181" y="405" text-anchor="middle" font-size="11" font-weight="700" fill="#cfd6dd">O</text>
    <text x="181" y="430" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">POWER</text>
    <rect x="156" y="348" width="50" height="72" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="252" y="292" width="172" height="160" rx="12" fill="url(#ohm2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="252" y="292" width="172" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${ohm2Post(296,292,"#c23a2e")}
    ${ohm2Post(380,292,"#26292e")}
    <text x="283" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="393" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="338" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${ohm2LCD(268,330,140,c.iText,c.iUnit,c.on)}
    <text x="338" y="390" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">CURRENT</text>
    <text x="300" y="418" text-anchor="middle" font-size="11.5" font-weight="700" fill="${b.range==="mA"?"#e8eef4":"#79838e"}">mA</text>
    <text x="376" y="418" text-anchor="middle" font-size="11.5" font-weight="700" fill="${b.range==="mA"?"#79838e":"#e8eef4"}">A</text>
    <circle cx="338" cy="414" r="19" fill="#1b1f24" stroke="#101216" stroke-width="1.3"/>
    <circle cx="324.6" cy="400.6" r="1.8" fill="#79838e"/>
    <circle cx="351.4" cy="400.6" r="1.8" fill="#79838e"/>
    <circle cx="338" cy="414" r="13.5" fill="url(#ohm2KnobG)" stroke="#101216" stroke-width="1.2"/>
    <line x1="338" y1="414" x2="${rkx}" y2="${rky}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="338" cy="414" r="3.2" fill="#1e2227" stroke="#79838e" stroke-width=".8"/>
    <circle cx="338" cy="414" r="25" fill="#ffffff" opacity="0" style="cursor:pointer"/>
    <text x="338" y="448" text-anchor="middle" font-size="8.5" letter-spacing="2" fill="#7d8791">RANGE</text>
    ${ohm2Screw(264,440)}${ohm2Screw(412,440)}
   </g>
   <g>
    <rect x="456" y="292" width="208" height="160" rx="12" fill="url(#ohm2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="456" y="292" width="208" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${ohm2Post(492,292,"#c23a2e")}
    ${ohm2Post(628,292,"#26292e")}
    <text x="479" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="641" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="560" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${ohm2LCD(476,330,168,c.dispV.toFixed(1),"V",c.on)}
    <text x="560" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">VOLTAGE</text>
    <text x="560" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 15 V</text>
    ${ohm2Screw(468,440)}${ohm2Screw(652,440)}
   </g>
   ${ohm2Wire("M 572 60 L 530 60 L 530 268 L 492 268",RED)}
   ${ohm2Wire("M 668 60 L 706 60 L 706 268 L 628 268",BLK)}
   ${ohm2Wire("M 380 255 L 380 270",RED)}`;
}
function buildOhmBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.swClosed===undefined)b.swClosed=false;
  if(b.Vset===undefined)b.Vset=6;
  if(b.rheo===undefined)b.rheo=20;
  if(b.range===undefined)b.range="A";
  if(!b.samples||b.samples.length!==3)b.samples=ohm2GenSamples();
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
   <p class="small" id="ohmState" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="ohmScene" dir="ltr"><svg id="ohm2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة قانون أوم: مصدر قدرة تيار مستمر بمفتاح تشغيل وبكرة جهد وشاشة رقمية، وأميتر رقمي على التوالي له مفتاح مدى دوّار بين الأمبير والملي أمبير، وريوستات منزلق على التوالي، وصينية عليها ثلاث عينات مقاومة تُركَّب إحداها بالضغط عليها على لوحة القياس، وفولتميتر رقمي على التوازي عبر العينة المركبة وحدها","Ohm's law bench: a DC power supply with a power switch, a voltage knob and a digital display, a digital ammeter in series with a rotary range switch between amps and milliamps, a sliding rheostat in series, a tray of three resistor samples of which one is fitted by tapping it on the measuring board, and a digital voltmeter in parallel across the fitted sample only")}"></svg></div>
   <button class="btn amber block" id="ohmRecord" style="margin-top:12px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="ohmHint"></p>
   <div id="ohmData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ohmHint");
  const svg=q("#ohm2Svg");
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=ohm2SceneInner(b);
    const st=q("#ohmState");
    if(st){
      /* Lab System V2: the bench state line is composed as the
         batch standard three short lines (Step / Recorded /
         Next), every value still read from this same bench
         state and the same session rows; the shell styles the
         element with white-space:pre-line. */
      const rowsN=session.rows?session.rows.length:0;
      const hasLow=!!(session.rows&&session.rows.some(r=>+r.V<=5));
      const hasHigh=!!(session.rows&&session.rows.some(r=>+r.V>=14));
      const stepL=T("الخطوة: ","Step: ")+(b.swClosed
        ?T("الدائرة تعمل والعينة ","The circuit is on and sample ")+"<b>"+(b.sampleIx+1)+"</b>"+T(" مركبة على لوحة القياس: اضبط بكرة الجهد وممسحة الريوستات واقرأ شاشتي العدادين."," is fitted on the measuring board: set the voltage knob and the rheostat wiper and read the two meter displays.")
        :T("المصدر مطفأ والدائرة مفتوحة: اضغط مفتاح التشغيل على واجهة المصدر لتشغيل الدائرة.","The supply is off and the circuit is open: press the power switch on the front of the supply to switch the circuit on."));
      const recL=T("المسجل: ","Recorded: ")+"<b>"+rowsN+"</b>"+T(" من 6 قراءات مختلفة للعينة المركبة"," of 6 different readings for the fitted sample")
        +(rowsN===0?T(".",".")
          :hasLow&&hasHigh?T("، موزعة على مدى القياس كله."," spread over the whole measurement range.")
          :T("، وتوزيعها على مدى القياس لم يكتمل بعد."," with their spread over the measurement range not complete yet."));
      const nextL=T("التالي: ","Next: ")+(session.finished
        ?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
        :!b.swClosed?T("شغّل المصدر لبدء القياس.","Switch the supply on to start measuring.")
        :rowsN<6?T("اضغط زر تسجيل القراءة أسفل المشهد لالتقاط الزوج المعروض على الشاشتين.","Press the Record reading button below the scene to capture the pair shown on the two displays.")
        :!(hasLow&&hasHigh)?T("أضف قراءة عند 5 فولت أو أقل وقراءة عند 14 فولت أو أكثر لفتح الاستخراج.","Add a reading at 5 V or less and a reading at 14 V or more to open the extraction.")
        :T("افتح الرسم والاستخراج واقرأ مقاومتك المستخرجة من ميل الخط.","Open the graph and extraction and read your extracted resistance from the slope of the line."));
      st.innerHTML=stepL+"\n"+recL+"\n"+nextL;
    }
  };
  const paintAll=()=>{paintScene();paintOhmData(session);};
  /* Fitting a sample: the bench state points at the sample's own
     resistance and its own saved rows (session.rows follows), so
     the table, graph and extraction below show that sample's
     data; every other sample's rows stay untouched in rowsSet. */
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.R=b.samples[ix];session.rows=b.rowsSet[ix];
    paintAll();
    hint.textContent=T("رُكّبت العينة "+AR(ix+1)+" في الدائرة مكان العينة السابقة: العدادان يقيسانها هي الآن، والجدول والرسم المعروضان هما بياناتها هي ("+AR(session.rows.length)+" قراءة محفوظة لها). قراءات العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Sample "+(ix+1)+" is now fitted in the circuit in place of the previous sample: the two meters measure it now, and the table and graph shown are its own ("+session.rows.length+" readings saved for it). The other samples' readings are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  /* The ammeter range switch: a tap toggles A <-> mA, and so does
     a circular drag past 45 degrees, like turning a real rotary
     selector between its two detents. */
  const toggleRange=()=>{
    b.range=b.range==="mA"?"A":"mA";
    paintScene();
    hint.textContent=b.range==="mA"
      ?T("مدى الملي أمبير: يعرض الأميتر التيار بالملي أمبير بدقة 1 mA حتى سقف 500 mA، وما تجاوز السقف يعرض OL ولا يُسجَّل حتى ترفع المدى. وحدّ التسجيل الأدنى في هذا المدى 0.020 أمبير فقط، فصارت التيارات الصغيرة قابلة للقياس الدقيق.","Milliamps range: the ammeter shows the current in milliamperes at 1 mA resolution up to a 500 mA ceiling; anything above the ceiling shows OL and cannot be recorded until you raise the range. The recording floor in this range is only 0.020 A, so small currents can now be measured precisely.")
      :T("مدى الأمبير: يعرض الأميتر التيار بالأمبير بدقة 0.02 أمبير كما كان دائمًا، وحدّ التسجيل الأدنى 0.30 أمبير.","Amps range: the ammeter shows the current in amperes at 0.02 A resolution as always, and the recording floor is 0.30 A.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: circular drag on the supply knob,
     horizontal drag on the rheostat wiper (or anywhere on its
     track), and a tap on the power rocker. Handlers live on the
     persistent SVG root and hit-test by coordinates, so the
     rAF-throttled repaints (which replace only the SVG's inner
     content) never drop a drag or its pointer capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const knobAng=p=>Math.atan2(p.y-398,p.x-76)*180/Math.PI;
  const setRheo=x=>{b.rheo=Math.max(0,Math.min(OHM2_RHEO_MAX,(x-OHM2_ROD_X1)/(OHM2_ROD_X2-OHM2_ROD_X1)*OHM2_RHEO_MAX));};
  const inRocker=p=>p.x>=156&&p.x<=208&&p.y>=346&&p.y<=422;
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=220&&p.y>=63&&p.y<=145)?Math.floor((p.y-63)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.sampleIx){mountSample(trayHit);return;}
    if(Math.hypot(p.x-338,p.y-414)<=26)drag={m:"g",last:Math.atan2(p.y-414,p.x-338)*180/Math.PI,acc:0,tog:false};
    else if(Math.hypot(p.x-76,p.y-398)<=47)drag={m:"k",last:knobAng(p)};
    else if(inRocker(p))drag={m:"p"};
    else if(p.x>=248&&p.x<=508&&p.y>=100&&p.y<=200){drag={m:"r",off:p.x-(OHM2_ROD_X1+(OHM2_ROD_X2-OHM2_ROD_X1)*b.rheo/OHM2_RHEO_MAX)};}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit): the rheostat keeps
     its grab offset, and the knobs' final rotation segment — which
     can arrive with the pointerup itself — is never swallowed. */
  const applyDragP=p=>{
    if(drag.m==="g"){
      const a=Math.atan2(p.y-414,p.x-338)*180/Math.PI;let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      if(Math.abs(drag.acc)>45&&!drag.tog){drag.tog=true;toggleRange();}
    }else if(drag.m==="k"){
      const a=knobAng(p);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;
      b.Vset=Math.max(0,Math.min(15,b.Vset+d/270*15));
      paintSoon();
    }else if(drag.m==="r"){setRheo(p.x-drag.off);paintSoon();}
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    applyDragP(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    if(drag.m==="k"||drag.m==="r")applyDragP(svgPt(e));
    if(drag.m==="g"&&!drag.tog)toggleRange();
    if(drag.m==="p"&&inRocker(svgPt(e))){
      b.swClosed=!b.swClosed;
      paintScene();
      hint.textContent=b.swClosed
        ?T("شُغّل المصدر: اكتملت الدائرة الآن، والشاشتان تستجيبان لبكرة الجهد وممسحة الريوستات، ويمكنك القياس والتسجيل كالمعتاد.","The supply is on: the circuit is now complete, both displays respond to the voltage knob and the rheostat wiper, and you can measure and record as usual.")
        :T("أُطفئ المصدر: انقطعت الدائرة وعادت الشاشات إلى الصفر، والتسجيل متوقف حتى تشغّله. قراءاتك المسجلة محفوظة كما هي.","The supply is off: the circuit is broken, the displays have returned to zero, and recording is paused until you switch it on. Your recorded readings are kept as they are.");
    }
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#ohmRecord").onclick=()=>{
    const c=ohm2Calc(b);
    if(!c.on){hint.textContent=T("المصدر مطفأ: شغّل مفتاح التشغيل على واجهة المصدر أولًا لإكمال الدائرة، فالشاشات عند الصفر الآن ولا يمكن تسجيل أي قراءة.","The supply is off: switch the power switch on the supply's front panel on first to complete the circuit, because the displays read zero now and no reading can be recorded.");return;}
    if(c.Iol){hint.textContent=T("حمل زائد: التيار الآن أكبر من سقف مدى الملي أمبير (500 mA) فعرض الأميتر OL بدل القيمة، ولا يمكن تسجيل أي قراءة فوق سقف المدى. أدر مفتاح مدى الأميتر إلى مدى الأمبير A ثم سجّل القراءة.","Overload: the current is now above the milliamps range ceiling (500 mA), so the ammeter shows OL instead of a value, and no reading can be recorded above the range ceiling. Turn the ammeter's range switch to the amps range A, then record the reading.");return;}
    if(c.dispI<c.floor){
      hint.textContent=b.range==="mA"
        ?T("التيار المعروض على الأميتر عند هذا الإعداد أصغر من 0.020 أمبير (20 mA): حتى بدقة مدى الملي أمبير (1 mA) يهيمن خطأ تقريب العرض عند التيارات الأصغر من ذلك على نسبة الجهد إلى التيار فيخرج الصف بعيدًا عن المقاومة الحقيقية. ارفع جهد المصدر ببكرته أو قلّل مقاومة الريوستات بسحب ممسحته حتى يتجاوز التيار 20 mA ثم سجّل القراءة.","The current shown on the ammeter at this setting is below 0.020 A (20 mA): even at the milliamps range resolution (1 mA), below that the display rounding error dominates the ratio of voltage to current, so the row would land far from the true resistance. Raise the supply voltage with its knob or lower the rheostat resistance by sliding its wiper until the current passes 20 mA, then record the reading.")
        :T("التيار المعروض على الأميتر عند هذا الإعداد أصغر من 0.30 أمبير: دقة الأميتر 0.02 أمبير، وعند التيارات الصغيرة يهيمن خطأ تقريب العرض على نسبة الجهد إلى التيار فيخرج الصف بعيدًا عن المقاومة الحقيقية. ارفع جهد المصدر ببكرته أو قلّل مقاومة الريوستات بسحب ممسحته حتى يتجاوز التيار 0.30 أمبير ثم سجّل القراءة.","The current shown on the ammeter at this setting is below 0.30 A: the ammeter's resolution is 0.02 A, and at small currents the display rounding error dominates the ratio of voltage to current, so the row would land far from the true resistance. Raise the supply voltage with its knob or lower the rheostat resistance by sliding its wiper until the current passes 0.30 A, then record the reading.");
      return;}
    const row={setV:b.Vset,rheo:b.rheo,V:c.dispV,I:c.dispI,rng:b.range};
    const ix=session.rows.findIndex(rw=>rw.V===row.V&&rw.I===row.I);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    paintAll();
    hint.textContent=T("سُجلت القراءة في الجدول وظهرت نقطتها على الرسم. غيّر موضع البكرة أو الممسحة وكرر القياس.","Reading recorded in the table and its point has appeared on the graph. Move the knob or the wiper and repeat the measurement.");
  };
  paintAll();
}
function paintOhmData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#ohmData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML=`<p class="small" style="margin:10px 0 0">${T("لا قراءات مسجلة بعد للعينة "+AR(b.sampleIx+1)+": شغّل المصدر، واضبط بكرة الجهد وممسحة الريوستات، ثم اضغط «تسجيل القراءة».","No readings recorded yet for sample "+(b.sampleIx+1)+": switch the supply on, set the voltage knob and the rheostat wiper, then press «Record reading».")}</p>`;return;}
  const head=`<th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th>${T("التيار I (أمبير)","Current I (A)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.V).toFixed(1)}</td><td dir="ltr">${r.rng==="mA"?(+r.I).toFixed(3):(+r.I).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  /* automatic graph: axes, titles and units are drawn from the
     first reading; every point plots at once; from two readings
     the best-fit line through the origin is drawn and its slope
     updates with every new reading */
  let sxy=0,sxx=0,mxI=0,mxV=0;
  rows.forEach(r=>{sxy+=r.I*r.V;sxx+=r.I*r.I;mxI=Math.max(mxI,r.I);mxV=Math.max(mxV,r.V);});
  const slope=sxx>0?sxy/sxx:0;
  const niceCeil=v=>v<=1?Math.ceil(v*5)/5:(v<=5?Math.ceil(v*2)/2:Math.ceil(v));
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  const xMax=Math.max(0.5,niceCeil(mxI*1.2)),yMax=Math.max(2,niceCeil(mxV*1.2));
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=5;i++){
    const xv=xMax*i/5,yv=yMax*i/5;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(xMax<=1?2:1)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(yMax<5?1:0)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.I).toFixed(1)}" cy="${Y(r.V).toFixed(1)}" r="4.5"/>`).join("");
  const fs=(rows.length>=2&&slope>0)?fitClipSeg(X(0),Y(0),X(xMax),Y(slope*xMax),ml,mt,pw,ph):null;
  html+=`
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم الجهد مقابل التيار مع خط أفضل مطابقة مار بالأصل","Scatter graph of voltage against current with the best fit line through the origin")}">
     <defs><clipPath id="ohmClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#ohmClip)">
       ${fs?`<line class="lab-fit" x1="${fs[0].toFixed(1)}" y1="${fs[1].toFixed(1)}" x2="${fs[2].toFixed(1)}" y2="${fs[3].toFixed(1)}"/>`:""}
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("التيار I (أمبير)","Current I (A)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("الجهد V (فولت)","Voltage V (V)")}</text>
   </svg></div>`;
  if(rows.length>=2&&slope>0){
    html+=`<p class="lab-eq" dir="ltr">V = ${slope.toFixed(2)} · I</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة الحالي (يُحدَّث مع كل قراءة)","Current slope of the best fit line (updates with every reading)")}</span><b dir="ltr">${slope.toFixed(2)} Ω</b></div>
   </div>`;
  }else{
    html+=`<p class="small" style="margin:6px 0 0">${T("أضف قراءة ثانية على الأقل ليُرسم خط أفضل مطابقة مار بالأصل ويُحسب ميله.","Add at least a second reading for the best fit line through the origin to be drawn and its slope computed.")}</p>`;
  }
  const distinct=rows.length;
  const mnV=Math.min.apply(null,rows.map(r=>+r.V)),mxVr=Math.max.apply(null,rows.map(r=>+r.V));
  if(distinct<6){
    html+=`<p class="small" style="margin:10px 0 0">${T("سجّل "+AR(6)+" قراءات مختلفة على الأقل لفتح الاستخراج. عندك الآن "+AR(distinct)+" من "+AR(6)+".","Record at least 6 different readings to unlock the extraction. You currently have "+distinct+" of 6.")}</p>`;
    wrap.innerHTML=html;
  }else if(mnV>5||mxVr<14){
    /* Honest span gate (kept from the audited bench): a slope
       fitted to voltages bunched in a narrow band is dominated
       by the ammeter's 0.02 A display rounding and can miss the
       true resistance badly, so extraction requires the recorded
       voltages to span the range: one row at 5 V or less and one
       at 14 V or more. The note states exactly what is missing. */
    const miss=[];
    if(mnV>5)miss.push(T("قراءة عند جهد 5 فولت أو أقل","a reading at a voltage of 5 V or less"));
    if(mxVr<14)miss.push(T("قراءة عند جهد 14 فولت أو أكثر","a reading at a voltage of 14 V or more"));
    html+=`<p class="small" style="margin:10px 0 0">${T("الاستخراج يحتاج توزيع الجهود على مدى القياس كله: أضف ","The extraction needs the voltages spread over the whole measurement range: add ")+miss.join(T(" و"," and "))+T(" لفتح الاستخراج. الميل المستخرج من جهود متقاربة في نطاق ضيق وحده تهيمن عليه أخطاء تقريب عرض الأميتر على دقة 0.02 أمبير، فتخرج المقاومة بعيدة عن قيمتها الحقيقية."," to unlock the extraction. A slope fitted to voltages bunched in a narrow band alone is dominated by the ammeter's display rounding at its 0.02 A resolution, so the resistance comes out far from its true value.")}</p>`;
    wrap.innerHTML=html;
  }else if(!(slope>0)){
    html+=`<p class="small" style="margin:10px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const Rfit=slope,Racc=b.R;
    const pctErr=Math.abs(Rfit-Racc)/Racc*100;
    const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
    html+=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${Rfit.toFixed(2)} V/A</b></div>
     <div class="lab-xrow"><span>${T("مقاومتك المستخرجة من الميل R","Your extracted resistance from the slope, R")}</span><b dir="ltr">${Rfit.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("المقاومة المقبولة لهذه الجلسة","Accepted resistance of this session")}</span><b dir="ltr">${Racc.toFixed(1)} Ω</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="ohmFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#ohmFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "رسمت الجهد V مقابل التيار I من القراءات التي التقطتها أنت من شاشتي الفولتميتر والأميتر الرقميين، فجاء ميل خط أفضل مطابقة المار بالأصل "+Rfit.toFixed(2)+" فولت لكل أمبير، أي مقاومة مستخرجة "+Rfit.toFixed(2)+" أوم. المقاومة المقبولة لمقاومة هذه الجلسة هي "+Racc.toFixed(1)+" أوم، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. الميل هو المقاومة نفسها لأن خط قانون أوم يمر بالأصل وميله V على I عند كل نقطة، واستخدام ست قراءات أو أكثر وزّع أخطاء تقريب عرض العدادين على النقاط كلها فلم تعد نتيجتك رهينة قراءة واحدة. ضبط الجهد بالبكرة والتيار بالريوستات معًا هو ما وسّع مدى نقاطك وجعل خطك دقيقًا.",
        "You plotted the voltage V against the current I from the readings you captured from the digital voltmeter and ammeter displays, and the slope of the best fit line through the origin came out as "+Rfit.toFixed(2)+" volts per ampere, that is, an extracted resistance of "+Rfit.toFixed(2)+" ohms. The accepted resistance of this session's resistor is "+Racc.toFixed(1)+" ohms, a percentage error of "+pctErr.toFixed(1)+"%. The slope is the resistance itself because the Ohm's law line passes through the origin and its slope is V over I at every point, and using six readings or more shared out the display rounding errors of the two meters across all the points, so your result no longer rests on a single reading. Setting the voltage with the knob and the current with the rheostat together is what spread your points over the range and made your line accurate.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintOhmData(session);};});
}

/* The shipped extraction, pure: from one sample's own rows it
   applies exactly the fit and the gates paintOhmData applies
   (at least 6 different recorded rows, the recorded voltages
   spanning the range with one row at 5 V or less and one at
   14 V or more, the least squares slope of V against I through
   the origin), and returns that slope as the extracted
   resistance. The true resistance of a sample is the bench's
   hidden state, so no error against a true value and no score
   can be computed from rows alone; the bench's own paint path
   computes those from the session. */
function ohmExtractRows(rows){
  rows=rows||[];
  if(rows.length<6)return {ok:false,reason:"count",n:rows.length};
  let sxy=0,sxx=0,mnV=Infinity,mxV=-Infinity;
  rows.forEach(r=>{sxy+=(+r.I)*(+r.V);sxx+=(+r.I)*(+r.I);mnV=Math.min(mnV,+r.V);mxV=Math.max(mxV,+r.V);});
  const slope=sxx>0?sxy/sxx:0;
  if(mnV>5||mxV<14)return {ok:false,reason:"span",n:rows.length,mnV:mnV,mxV:mxV};
  if(!(slope>0))return {ok:false,reason:"fit",n:rows.length};
  return {ok:true,R:slope,n:rows.length};
}

/* ---------- Exp 11 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[11]=buildOhmBench;
window.ORB_LAB_11={meta:{id:11,engine:"1.0"},
  mount:function(session){return buildOhmBench(session);},
  paintData:function(session){return paintOhmData(session);},
  extract:ohmExtractRows,calc:ohm2Calc,genSamples:ohm2GenSamples,OHM2_RHEO_MAX:OHM2_RHEO_MAX};
