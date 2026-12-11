"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 16 (capacitor
   charge and discharge: a capacitor charged to the stated
   12 V supply is discharged through the stated resistor, the
   learner records the falling voltage on the digital
   voltmeter paired with the scaled stopwatch's experiment
   time at moments they choose, and from the least squares
   slope of ln V against t the bench extracts the time
   constant and the capacitance C = tau / R, compared with
   the accepted capacitance of the fitted sample). This file
   is the bench code that used to live inline in index.html,
   MOVED here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand
   by the small loader in index.html the first time a learner
   enters Experiment 16; it is cached by the browser after
   that first load. The single deliberate difference from the
   inline original is text composition only: the bench state
   line is composed as the batch standard three short lines
   (Step / Recorded / Next), every value still read from the
   same bench state and the same session rows.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[16] = buildRcBench) and publishes
   window.ORB_LAB_16 = { meta: { id: 16, engine: "1.0" },
   mount, paintData, extract, calc, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11
   and Exp 12 splits: the LAB_DEFS[16] descriptor, with its
   init and instructions (platform registry data; its init
   draws the session's resistance and first time constant
   itself with ri and runs only through startBenchLab, which
   the loader wraps, so this module's functions exist by the
   time the bench is built), the theory, quiz and numeric
   content for experiment 16, and the fs16 workspace shell,
   the accordion prep contract and prediction, free play,
   sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards, exactly as the fs12 shell reads its
   module's functions. Shared pieces that stay in the
   monolith: elecRoundV (the display rounding helper of the
   electricity benches, called by Experiments 11, 12 and 19
   as well as by this bench, so it remains a monolith global
   and this module reads it at run time); b8Graph and labFit
   (the shared graph and least squares helpers paintRcData
   calls, used by many benches); LAB_INSTRUMENTS (the kit,
   whose stopwatchScaled builds the bench's scaled
   stopwatch); and the shared bench plumbing the builder
   calls at run time (feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, T, AR, ri and the
   LAB_BENCH_BUILDERS registry). No rc helper (rc2Post,
   rc2Wire, rc2LCD, rc2Screw, rc2SceneInner, buildRcBench,
   paintRcData) is called directly by any other experiment's
   bench (grep-proven across index.html and labs/*.js before
   the move: the only outside reference was the registration
   line itself, replaced by a stub); the only cross
   references are the fs16 shell blocks in index.html reading
   window.ORB_LAB_16 at run time, exactly as designed.
   ===================================================================== */

/* ============================================================
   Exp 16: CAPACITOR DISCHARGE BENCH. The model clock is
   the scaled stopwatch itself (time scale 5, stated on the
   bench): the capacitor voltage shown on the voltmeter is
   V0 e^(-t / tau) with t the stopwatch's experiment time
   and tau the session's hidden RC product, so what the
   learner reads and records is always consistent with the
   hidden model. Recording pairs the stopwatch time at that
   instant with the learner's typed voltmeter reading;
   ln V is computed from the learner's reading alone.

   PERFECTION PASS (extended standard):
   VISUAL REBUILD: the rendering only. The scene is redrawn
   in the kit's detailed style: a shaded mounting board with
   screws, a DC supply with red and black terminal posts, a
   two position lever switch on its base plate, the discharge
   resistor as a banded body, the capacitor as two shaded
   plates on their mount with terminal posts, brass junction
   posts and coloured connecting wires, and the voltmeter
   circle across the capacitor. The kit voltmeter and the
   scaled stopwatch keep their shipped reading geometry and
   least counts untouched.
   CALIBRATION (exhaustive re-audit): every generatable
   session is R in {10, 12, 15} kohm and tau in {40, 48, 56,
   64} experiment seconds (12 sessions, C from 2667 to 6400
   microfarad). A perfect learner reads the needle at its
   real 0.1 V granularity and the stopwatch at its displayed
   0.1 experiment second. Enumerating every unlock satisfying
   subset (at least 7 rows, top reading at or above 10 V,
   lowest at or below 3 V) of nine honest recorded tables per
   session, including tail heavy, two cluster and span edge
   tables, the extracted time constant and capacitance stay
   within 2.09 percent at the shipped floor. The corners
   that failed were per row:
   at the tail, where one 0.1 V reading step at a true 0.35 V
   is a 14.3 percent reading error and a 5.40 percent error
   in the row's logarithm against the full log scale ln V0,
   and the row implied time constant reached 3.95 percent at
   the smallest recordable readings. The record gate floor
   is therefore raised from 0.3 V to 0.6 V (smallest
   recordable reading 0.7 V), stated on the bench in both
   languages with its reason: at that size one reading step
   swallows the logarithm. Re-audited at the new floor over
   the same battery (291,384 unlocking subsets): worst
   extracted capacitance and time constant 1.88 percent,
   worst per row logarithm error 3.00 percent, worst row
   implied time constant over the body of the discharge
   (readings at or below the 10 V span top) 3.04 percent,
   and every session still completes, since the recordable
   span from 12 V down to 0.7 V keeps the 7 row, 10 V to 3 V
   unlock comfortably reachable. The early corner is the stopwatch's 0.1 second
   display against the first seconds of the run: it moves
   the extracted slope by under 0.1 percent and no gate is
   needed there.
   TOUCH (extended standard): a two position lever switch
   in the circuit, drawn on its base plate at the top of the
   scene with both positions labelled (id rcLever, a tap
   target over the switch). The state lives on the bench
   object (bench.lever, "chg" or "dis") and survives
   repaints. On CHARGE the capacitor is connected to the
   supply and its voltage rises to the supply value on the
   bench's own exponential model with the same time
   constant, timed by the bench clock; the bench starts on
   CHARGE with the capacitor full. On DISCHARGE the
   capacitor is connected across the resistor and the
   measured discharge runs from whatever voltage the
   capacitor holds, anchored so the slope the extraction
   reads is unchanged. Timing and recording are refused on
   CHARGE with the reason stated in the hint in both
   languages. Flipping to CHARGE in the middle of a run
   starts a new charge cycle: the stopwatch resets and the
   previous run's rows are cleared, stated in the hint and
   in the instructions in both languages, so every recorded
   row belongs to one discharge and the shipped extraction
   reads it exactly as before.
   ============================================================ */
/* ============================================================
   Exp 16: CAPACITOR CHARGE AND DISCHARGE, REBUILT TO THE
   EXP 11 STANDARD (the ohm2 flagship pattern, applied to
   this bench's own apparatus). One SVG scene on the same
   dark lab table: a fixed 12 V DC supply with its own LCD, a
   mounting board carrying a real two-position changeover
   lever switch (CHARGE / DISCHARGE contact posts and a
   pivoting blade the learner taps), the stated discharge
   resistor as a ceramic power resistor, the fitted capacitor
   sample as a big axial can marked C = ?, and a digital
   voltmeter across the capacitor whose LCD shows its voltage
   at the standing 0.1 V resolution. The kit stopwatch below
   the scene still displays experiment time on the stated
   time scale.
   SAMPLES (the Exp 11 rule): the measured unknown is the
   capacitor, so the tray carries THREE capacitor samples.
   Sample 1 is the capacitor the standing generator drew for
   the session in LAB_DEFS[16].init (its tau, untouched);
   samples 2 and 3 take the other time constants from the
   SAME generator set {40, 48, 56, 64} s, so every sample's
   accepted capacitance C = tau / R stays inside the
   generator's own space for the session's stated R, and the
   three capacitances are clearly distinct (the taus differ
   by at least 8 s, far above the bench's few-percent
   extraction error). Each sample keeps its own rows
   (bench.rowsSet; session.rows always points at the fitted
   sample's rows), its own graph and extraction, and
   completing any one sample completes the experiment
   exactly as before.
   SINGLE SOURCE OF TRUTH: the discharge and charge models
   are the shipped ones, letter for letter — during discharge
   V = vAnchor x exp(-(t - tAnchor)/tau) on the stopwatch's
   experiment time, during charge V climbs toward V0 with the
   same tau — and the voltmeter's LCD is that voltage rounded
   ONLY at display (elecRoundV, 0.1 V). The record button
   captures the pair (stopwatch time, displayed voltage) at
   its instant; nothing is typed anywhere. Every gate is the
   shipped one: the lever must be on DISCHARGE, the time must
   exceed 0.05 s and keep increasing, a displayed voltage of
   0.6 V or less is refused, and the extraction still needs
   7 rows spanning 10 V or more down to 3 V or less, with the
   score 100 minus the percentage error of C from the
   least-squares slope of ln V against t.
   WIRING: right-angle channels throughout, every wire ending
   inside its own terminal: supply + (red) rises in the x=300
   channel to the top channel and drops into the CHARGE
   contact; the board's return post (black) leaves over the
   top channel back to the supply -; the voltmeter's leads
   leave the capacitor's two lead points in channels that
   clear the meter caps below and drop into their own posts,
   red to +, black to -, with the +/- marks beside the post
   stems. The discharge loop inside the board runs in
   straight channels: common from the lever pivot to the
   capacitor +, DISCHARGE contact to the resistor, resistor
   to the return post, with the capacitor - teeing into the
   same return run. */
function rc2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#rc2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function rc2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function rc2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function rc2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function rc2SceneInner(b){
  const dis=b.lever==="dis";
  const RED="#cf3a2c",BLK="#23262b";
  const dispV=elecRoundV(Math.max(0,b.dispV));
  const capIx=b.capIx||0;
  const tints=["url(#rc2Samp1)","url(#rc2Samp2)","url(#rc2Samp3)"];
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=74+s*28,fitted=s===capIx;
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <rect x="84" y="${cy-11}" width="52" height="22" rx="5" fill="${tints[s]}" stroke="#14171b" stroke-width=".9"/>
      <ellipse cx="84" cy="${cy}" rx="4" ry="11" fill="#000000" opacity=".18"/>
      <rect x="98" y="${cy-11}" width="5" height="22" fill="#8a7f63" opacity=".8"/>
      <rect x="118" y="${cy-11}" width="5" height="22" fill="#8a7f63" opacity=".8"/>
      <text x="110" y="${cy+3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#4a4232">C = ?</text>
    </g>
    <text x="150" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>`;
  }
  const bladeTo=dis?"M 390 162 L 431 120":"M 390 162 L 349 120";
  return `
   <defs>
    <linearGradient id="rc2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="rc2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="rc2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="rc2Gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/>
    </linearGradient>
    <linearGradient id="rc2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="rc2Res" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9b380"/><stop offset="1" stop-color="#8a6535"/>
    </linearGradient>
    <linearGradient id="rc2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3f6fb5"/><stop offset="1" stop-color="#274a7d"/>
    </linearGradient>
    <linearGradient id="rc2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4d4d55"/><stop offset="1" stop-color="#2b2b31"/>
    </linearGradient>
    <linearGradient id="rc2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a4a8c"/><stop offset="1" stop-color="#4e2c5c"/>
    </linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#rc2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="456" rx="112" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="495" cy="256" rx="215" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="40" y="40" width="240" height="108" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="43" width="234" height="102" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="160" y="59" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات المكثف","CAPACITOR SAMPLES")}</text>
    ${trayRows}
   </g>
   ${rc2Wire("M 680 56 L 680 30 L 28 30 L 28 228 L 44 228",BLK)}
   <g>
    <rect x="290" y="80" width="410" height="170" rx="8" fill="url(#rc2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${rc2Screw(302,92)}${rc2Screw(688,92)}${rc2Screw(302,238)}${rc2Screw(688,238)}
    ${rc2Post(680,80,"#26292e")}
    <text x="664" y="58" text-anchor="end" font-size="13" font-weight="700" fill="#d5dbe1">−</text>
    <path d="M 680 185 L 680 100" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <path d="M 660 135 L 680 135" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <circle cx="680" cy="135" r="4.2" fill="url(#rc2Gold)" stroke="#6d5510" stroke-width="1"/>
    <path d="M 440 112 L 520 112 L 520 135" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <path d="M 390 170 L 390 225 L 540 225 L 540 185" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <g>
     <rect x="308" y="88" width="164" height="96" rx="8" fill="#2c3138" stroke="#14171b" stroke-width="1.2"/>
     <text x="340" y="103" text-anchor="middle" font-size="9.5" font-weight="${dis?400:700}" fill="${dis?"#8b96a1":"#e8eef4"}">CHARGE</text>
     <text x="440" y="103" text-anchor="middle" font-size="9.5" font-weight="${dis?700:400}" fill="${dis?"#e8eef4":"#8b96a1"}">DISCHARGE</text>
     <circle cx="340" cy="112" r="8.5" fill="url(#rc2Gold)" stroke="#6d5510" stroke-width="1.3"/>
     <circle cx="340" cy="112" r="3" fill="#0c0e10"/>
     <circle cx="440" cy="112" r="8.5" fill="url(#rc2Gold)" stroke="#6d5510" stroke-width="1.3"/>
     <circle cx="440" cy="112" r="3" fill="#0c0e10"/>
     <path d="${bladeTo}" fill="none" stroke="#14171b" stroke-width="7" stroke-linecap="round" opacity=".55"/>
     <path d="${bladeTo}" fill="none" stroke="#c7d0d8" stroke-width="4" stroke-linecap="round"/>
     <circle cx="${dis?438:342}" cy="${dis?113:113}" r="7" fill="#2e3438" stroke="#101216" stroke-width="1.2"/>
     <circle cx="390" cy="162" r="8" fill="url(#rc2Gold)" stroke="#6d5510" stroke-width="1.3"/>
     <circle cx="390" cy="162" r="3" fill="#0c0e10"/>
     <text x="390" y="180" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#8b96a1">${T("ذراع التحويل","CHANGEOVER")}</text>
    </g>
    <g>
     <path d="M 520 135 H 545" fill="none" stroke="#cfd4da" stroke-width="3"/>
     <rect x="545" y="120" width="90" height="30" rx="9" fill="url(#rc2Res)" stroke="#5e3c14" stroke-width="1.2"/>
     <rect x="561" y="120" width="6" height="30" fill="#7a4fd0" opacity=".85"/>
     <rect x="573" y="120" width="6" height="30" fill="#222222" opacity=".85"/>
     <rect x="585" y="120" width="6" height="30" fill="#c0392b" opacity=".85"/>
     <rect x="603" y="120" width="5" height="30" fill="#c9a227" opacity=".9"/>
     <path d="M 635 135 H 660" fill="none" stroke="#cfd4da" stroke-width="3"/>
     <text x="595" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ece5d3">R = ${(b.R/1000).toFixed(0)} kΩ</text>
    </g>
    <g>
     <path d="M 540 185 H 550" fill="none" stroke="#cfd4da" stroke-width="3"/>
     <rect x="550" y="165" width="110" height="40" rx="10" fill="${tints[capIx]}" stroke="#14171b" stroke-width="1.2"/>
     <ellipse cx="550" cy="185" rx="5" ry="20" fill="#000000" opacity=".20"/>
     <ellipse cx="660" cy="185" rx="5" ry="20" fill="#ffffff" opacity=".14"/>
     <rect x="556" y="169" width="98" height="7" rx="3.5" fill="#ffffff" opacity=".28"/>
     <text x="605" y="191" text-anchor="middle" font-size="15" font-weight="800" fill="#eef2f6">C = ?</text>
     <path d="M 660 185 H 680" fill="none" stroke="#cfd4da" stroke-width="3"/>
     <text x="530" y="189" text-anchor="end" font-size="13" font-weight="700" fill="#ff8a7a">+</text>
     <text x="605" y="232" text-anchor="middle" font-size="9.5" letter-spacing="1" fill="#b9b09a">${T("العينة ","SAMPLE ")}${capIx+1}</text>
    </g>
   </g>
   ${rc2Wire("M 178 228 L 232 228 L 232 254 L 300 254 L 300 112 L 340 112",RED)}
   ${rc2Wire("M 545 185 L 545 258 L 486 258 L 486 268 L 492 268",RED)}
   ${rc2Wire("M 672 185 L 672 262 L 634 262 L 634 268 L 628 268",BLK)}
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#rc2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${rc2Post(44,252,"#26292e")}
    ${rc2Post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2.5" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${rc2LCD(38,292,120,"12.0","V")}
    <text x="98" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT · FIXED</text>
    <circle cx="76" cy="392" r="9" fill="#3ddc74" opacity=".30"/>
    <circle cx="76" cy="392" r="5" fill="#3ddc74" stroke="#101216" stroke-width="1"/>
    <text x="76" y="418" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">POWER</text>
    <text x="150" y="396" text-anchor="middle" font-size="9.5" fill="#79838e">${T("مصدر ثابت 12 فولت","Fixed 12 V supply")}</text>
    ${rc2Screw(32,440)}${rc2Screw(204,440)}
   </g>
   <g>
    <rect x="456" y="292" width="208" height="160" rx="12" fill="url(#rc2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="456" y="292" width="208" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${rc2Post(492,292,"#c23a2e")}
    ${rc2Post(628,292,"#26292e")}
    <text x="479" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="641" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="560" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${rc2LCD(476,330,168,dispV.toFixed(1),"V")}
    <text x="560" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">CAPACITOR VOLTAGE</text>
    <text x="560" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 15 V</text>
    ${rc2Screw(468,440)}${rc2Screw(652,440)}
   </g>`;
}
function buildRcBench(session){
  session.view="bench";
  const def=session.def,b=session.bench,TS=def.model.timeScale,V0=def.model.V0;
  if(b.lever===undefined){b.lever="chg";b.vAnchor=V0;b.tAnchor=0;b.chgFrom=(typeof b.dispV==="number"?b.dispV:V0);b.chargeExp=0;}
  if(!b.caps){
    const rest=[40,48,56,64].filter(t=>t!==b.tau);
    const c2=rest.splice(ri(0,rest.length-1),1)[0];
    const c3=rest.splice(ri(0,rest.length-1),1)[0];
    b.caps=[b.tau,c2,c3];
  }
  if(b.capIx===undefined)b.capIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.capIx];
  b.tau=b.caps[b.capIx];
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(TS);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 4px">${T("مقاومة التفريغ المعلنة ","Stated discharge resistance ")}<b dir="ltr">R = ${(b.R/1000).toFixed(0)} kΩ</b>${T(" · شُحن المكثف من مصدر "," · the capacitor was charged from a supply of ")}<b dir="ltr">V0 = ${V0} V</b>${T(". سعة المكثف مخفية حتى الاستخراج.",". The capacitance is hidden until the extraction.")}</p>
   <p class="small" style="margin:0 0 10px">${T("مقياس الزمن: كل ثانية حقيقية تساوي "+TS+" ثوانٍ من زمن التجربة، وساعة الإيقاف بالأسفل تعرض زمن التجربة.","Time scale: one real second equals "+TS+" experiment seconds, and the stopwatch below displays experiment time.")}</p>
   <div class="lab-scene" id="rcScene" dir="ltr"><svg id="rc2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة شحن وتفريغ مكثف: مصدر تيار مستمر ثابت 12 فولت بشاشة رقمية، ولوحة تركيب عليها ذراع تحويل بموضعين ومقاومة تفريغ معلنة وعينة المكثف المركبة، وفولتميتر رقمي عبر المكثف، وصينية عليها ثلاث عينات مكثف","Capacitor charge and discharge bench: a fixed 12 V DC supply with a digital display, a mounting board with a two position changeover lever, a stated discharge resistor and the fitted capacitor sample, a digital voltmeter across the capacitor, and a tray of three capacitor samples")}"></svg></div>
   <div id="rcSw" style="margin-top:8px"></div>
   <p class="small" id="rcState" style="margin-top:8px"></p>
   <div class="ctlrow" style="margin-top:6px">
     <button class="btn primary" id="rcStart" style="flex:1;min-height:52px"></button>
     <button class="btn ghost" id="rcNew" style="min-height:52px">${T("تشغيل جديد","New run")}</button>
   </div>
   <button class="btn amber block" id="rcRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="rcHint"></p>
   <div id="rcData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#rcHint");
  const svg=q("#rc2Svg");
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  if(session.sw)q("#rcSw").appendChild(session.sw.el);
  const paintScene=()=>{if(svg)svg.innerHTML=rc2SceneInner(b);};
  const paintState=()=>{
    const st=q("#rcState"),sb=q("#rcStart");if(!st||!sb||!session.sw)return;
    const t=session.sw.value();
    /* Lab System V2: the bench state line is composed as the
       batch standard three short lines (Step / Recorded /
       Next), every value still read from this same bench
       state and the same session rows; the shell styles the
       element with white-space:pre-line. The start button
       labels are the shipped ones, branch for branch. */
    const rows=session.rows||[];
    let mxV=0,mnV=null;
    rows.forEach(r=>{mxV=Math.max(mxV,r.V);mnV=mnV===null?r.V:Math.min(mnV,r.V);});
    const sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[rows];
    const doneN=sets.filter(rw=>rcExtractRows(rw,b.R).ok).length;
    const exFit=rcExtractRows(rows,b.R);
    let stepL,nextL;
    if(b.lever==="chg"){
      sb.textContent=T("بدء التفريغ","Start the discharge");
      if(b.dispV>=V0-0.05){
        stepL=T("الذراع على وضع الشحن والمكثف مشحون بالكامل إلى جهد المصدر المعلن.","The lever is on CHARGE and the capacitor is fully charged to the stated supply voltage.");
        nextL=T("اقلب الذراع في المشهد إلى وضع التفريغ، ثم اضغط بدء التفريغ.","Flip the lever in the scene to DISCHARGE, then press Start the discharge.");
      }else{
        stepL=T("الذراع على وضع الشحن: المكثف موصول بالمصدر وجهده يرتفع نحو جهد المصدر.","The lever is on CHARGE: the capacitor is connected to the supply and its voltage is rising toward the supply voltage.");
        nextL=T("انتظر اكتمال الشحن إلى جهد المصدر، ثم اقلب الذراع إلى التفريغ لبدء القياس.","Wait for charging to complete to the supply voltage, then flip the lever to DISCHARGE to start measuring.");
      }
    }
    else if(session.sw.isRunning()){
      sb.textContent=T("إيقاف مؤقت","Pause");
      stepL=T("التفريغ جارٍ وزمن التجربة يمر على ساعة الإيقاف، والجهد يهبط على شاشة الفولتميتر.","The discharge is running, experiment time is passing on the stopwatch, and the voltage is falling on the voltmeter's display.");
      nextL=T("اضغط «تسجيل الصف» في لحظات تختارها، بكثافة في البداية، حتى تكتمل 7 صفوف من 10 فولت فأعلى إلى 3 فولت فأقل.","Press «Record row» at moments you choose, densely at the start, until 7 rows spanning 10 V or more down to 3 V or less are complete.");
    }
    else if(t>0){
      sb.textContent=T("استئناف التفريغ","Resume the discharge");
      stepL=T("التفريغ متوقف مؤقتًا وساعة الإيقاف واقفة عند زمنها.","The discharge is paused and the stopwatch stands at its time.");
      nextL=T("اضغط استئناف التفريغ ليكمل المكثف هبوط جهده، ثم واصل التسجيل.","Press Resume the discharge so the capacitor keeps losing voltage, then keep recording.");
    }
    else if(b.vAnchor<V0-0.05){
      sb.textContent=T("بدء التفريغ","Start the discharge");
      stepL=T("المكثف مشحون جزئيًا إلى "+b.vAnchor.toFixed(1)+" فولت والذراع على التفريغ.","The capacitor is partly charged to "+b.vAnchor.toFixed(1)+" V and the lever is on DISCHARGE.");
      nextL=T("اضغط بدء التفريغ ليبدأ من هذا الجهد، أو اقلب الذراع إلى الشحن لإكمال شحنه إلى جهد المصدر أولًا.","Press Start the discharge to begin from this voltage, or flip the lever to CHARGE to finish charging it to the supply voltage first.");
    }
    else{
      sb.textContent=T("بدء التفريغ","Start the discharge");
      stepL=T("المكثف مشحون إلى جهد المصدر المعلن والذراع على التفريغ.","The capacitor is charged to the stated supply voltage and the lever is on DISCHARGE.");
      nextL=T("اضغط بدء التفريغ لبدء التفريغ وتشغيل ساعة الإيقاف معًا.","Press Start the discharge to begin the discharge and start the stopwatch together.");
    }
    if(session.finished)nextL=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
    else if(exFit.ok)nextL=T("افتح لوحة الرسم والاستخراج وقارن سعتك المستخرجة بالمقبولة، ثم اضغط زر الإنهاء.","Open the graph and extraction panel, compare your extracted capacitance with the accepted one, then press the finish button.");
    const recL=T("المسجل: ","Recorded: ")
      +"<b>"+rows.length+"</b>"+T(" صفوف للعينة المركبة "," rows for fitted sample ")+"<b>"+((b.capIx||0)+1)+"</b>"
      +(rows.length?T(" · أعلى جهد "," · highest voltage ")+"<b>"+mxV.toFixed(1)+" V</b>"+T(" · أقل جهد "," · lowest voltage ")+"<b>"+mnV.toFixed(1)+" V</b>":"")
      +T(" · عينات مكتملة "," · completed samples ")+"<b>"+doneN+"</b>"+T(" من 3."," of 3.");
    st.innerHTML=T("الخطوة: ","Step: ")+stepL+"\n"+recL+"\n"+T("التالي: ","Next: ")+nextL;
  };
  const paintAll=()=>{paintScene();paintState();paintRcData(session);};
  const flipLever=()=>{
    if(b.lever==="chg"){
      b.lever="dis";b.vAnchor=b.dispV;b.tAnchor=session.sw?session.sw.value():0;
      hint.textContent=T("الذراع على التفريغ: المكثف موصول عبر المقاومة. ابدأ التفريغ وسجّل صفوفك.","The lever is on DISCHARGE: the capacitor is connected across the resistor. Start the discharge and record your rows.");
    }else{
      b.lever="chg";
      if(session.sw)session.sw.stop();
      const had=session.rows.length>0||(session.sw&&session.sw.value()>0.05);
      if(session.sw)session.sw.reset();
      if(had){session.rows.length=0;session.finished=false;}
      b.chgFrom=b.dispV;b.chargeExp=0;b.vAnchor=b.dispV;b.tAnchor=0;
      paintRcData(session);
      hint.textContent=had?T("الذراع على الشحن: بدأت دورة شحن جديدة، فتصفّرت ساعة الإيقاف ومُسحت صفوف التشغيل السابق لأن المكثف المعاد شحنه يبدأ تفريغًا جديدًا. راقب الجهد وهو يصعد إلى جهد المصدر.","The lever is on CHARGE: a new charge cycle has begun, so the stopwatch was reset and the previous run's rows were cleared, because a recharged capacitor begins a fresh discharge. Watch the voltage climb to the supply voltage."):T("الذراع على الشحن: المكثف موصول بالمصدر. اقلبها إلى التفريغ لبدء القياس.","The lever is on CHARGE: the capacitor is connected to the supply. Flip it to DISCHARGE to start measuring.");
    }
    paintScene();paintState();
  };
  const mountCap=ix=>{
    if(ix===b.capIx)return;
    if(session.sw){session.sw.stop();session.sw.reset();}
    b.capIx=ix;b.tau=b.caps[ix];session.rows=b.rowsSet[ix];
    b.lever="chg";b.dispV=V0;b.vAnchor=V0;b.tAnchor=0;b.chgFrom=V0;b.chargeExp=0;
    paintAll();
    hint.textContent=T("رُكّبت عينة المكثف "+AR(ix+1)+" في الدائرة مكان العينة السابقة، مشحونة من جديد إلى جهد المصدر: الفولتميتر يقيسها هي الآن، والجدول والرسم المعروضان هما بياناتها هي ("+AR(session.rows.length)+" صفوف محفوظة لها). صفوف العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Capacitor sample "+(ix+1)+" is now fitted in the circuit in place of the previous sample, freshly charged to the supply voltage: the voltmeter measures it now, and the table and graph shown are its own ("+session.rows.length+" rows saved for it). The other samples' rows are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  /* Direct manipulation only: taps on the persistent SVG
     root, hit-tested by coordinates — a tap on a tray sample
     fits it, a tap on the changeover plate flips the lever. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=276&&p.y>=61&&p.y<=145)?Math.floor((p.y-61)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.capIx){mountCap(trayHit);return;}
    if(p.x>=300&&p.x<=480&&p.y>=84&&p.y<=190){flipLever();return;}
  });
  q("#rcStart").onclick=()=>{if(!session.sw)return;if(b.lever==="chg"){hint.textContent=T("الذراع على وضع الشحن: لا يُوقَّت أي تفريغ في هذا الوضع. اقلب الذراع في المشهد إلى وضع التفريغ أولًا.","The lever is on CHARGE: no discharge is timed in this position. Flip the lever in the scene to DISCHARGE first.");return;}if(session.sw.isRunning())session.sw.stop();else session.sw.start();paintState();};
  q("#rcNew").onclick=()=>{
    if(session.sw)session.sw.reset();
    session.rows.length=0;session.finished=false;b.dispV=V0;b.vAnchor=V0;b.tAnchor=0;b.chgFrom=V0;b.chargeExp=0;
    paintAll();
    hint.textContent=T("بدأ تشغيل جديد بمكثف مشحون من جديد، ومُسحت الصفوف السابقة.","A new run has started with a freshly charged capacitor, and the previous rows were cleared.");
  };
  q("#rcRecord").onclick=()=>{
    if(!session.sw)return;
    if(b.lever==="chg"){hint.textContent=T("الذراع على وضع الشحن: المكثف موصول بالمصدر فلا يوجد تفريغ لتسجيله. اقلب الذراع في المشهد إلى وضع التفريغ وابدأ التفريغ أولًا.","The lever is on CHARGE: the capacitor is connected to the supply, so there is no discharge to record. Flip the lever in the scene to DISCHARGE and start the discharge first.");return;}
    const t=session.sw.value();
    if(!(t>0.05)){hint.textContent=T("ابدأ التفريغ أولًا واترك الجهد يهبط قليلًا، ثم سجّل الصف.","Start the discharge first and let the voltage fall a little, then record the row.");return;}
    const rows=session.rows;
    if(rows.length&&t<=rows[rows.length-1].t+0.05){hint.textContent=T("زمن هذا الصف يجب أن يكون بعد زمن الصف السابق: اترك التفريغ يتقدم ثم سجّل.","This row's time must be later than the previous row's time: let the discharge advance, then record.");return;}
    const vv=elecRoundV(Math.max(0,b.dispV));
    if(vv<=0.6){hint.textContent=T("الجهد المعروض على الفولتميتر الآن أصغر من 0.7 فولت: عند هذا الصغر تبتلع خطوة عرض واحدة (0.1 فولت) لوغاريتم الجهد فلا تُقرأ القراءة بصدق. سجّل في لحظة أبكر من التفريغ.","The voltage shown on the voltmeter now is smaller than 0.7 V: at that small size a single display step (0.1 V) swallows the logarithm of the voltage, so the reading cannot be read honestly. Record at an earlier moment of the discharge.");return;}
    rows.push({t:+t.toFixed(1),V:vv,lnV:Math.log(vv)});
    paintRcData(session);
    hint.textContent=T("سُجّل الصف في الجدول مقترنًا بزمن الساعة والجهد المعروض على الفولتميتر. واصل القراءة والتسجيل وأنت تنزل بالجهد.","Row recorded in the table, paired with the stopwatch time and the voltage shown on the voltmeter. Keep reading and recording as the voltage falls.");
  };
  paintAll();
  let wasRunning=null,lastNow=performance.now(),lastPaint=0;
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw){
      session.sw.update();
      const now=performance.now(),dt=Math.min(0.1,Math.max(0,(now-lastNow)/1000));lastNow=now;
      if(b.lever==="chg"){
        b.chargeExp=(b.chargeExp||0)+dt*TS;
        b.dispV=Math.min(V0,V0-(V0-(b.chgFrom!=null?b.chgFrom:V0))*Math.exp(-b.chargeExp/b.tau));
        paintState();
      }else{
        b.dispV=(b.vAnchor!=null?b.vAnchor:V0)*Math.exp(-(session.sw.value()-(b.tAnchor||0))/b.tau);
      }
      const run=session.sw.isRunning();
      if(run!==wasRunning){wasRunning=run;paintState();}
      /* the voltmeter LCD lives in the scene: repaint it at
         most every 90 ms, fast enough for its 0.1 V steps */
      if(now-lastPaint>90){lastPaint=now;paintScene();}
    }
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintRcData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#rcData");if(!wrap)return;
  const b=session.bench,rows=session.rows,V0=session.def.model.V0;
  if(!rows.length){wrap.innerHTML="";return;}
  const capIx=b.capIx||0;
  const head=`<th>${T("زمن التجربة t (ث)","Experiment time t (s)")}</th><th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th dir="ltr">ln V</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.t).toFixed(1)}</td><td dir="ltr">${(+r.V).toFixed(1)}</td><td dir="ltr">${(+r.lnV).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")} — ${T("العينة","Sample")} ${capIx+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العينة","Sample")} ${capIx+1}</h3>`;
  let mxV=0,mnV=1e9;
  rows.forEach(r=>{mxV=Math.max(mxV,r.V);mnV=Math.min(mnV,r.V);});
  if(rows.length<7||mxV<10||mnV>3.0){
    html+=`<p class="small" style="margin:0">${T("سجّل "+AR(7)+" صفوف على الأقل، تبدأ من جهد "+AR(10)+" فولت فأعلى وتنزل حتى "+AR(3)+" فولت فأقل، لفتح الرسم والاستخراج. عندك الآن "+AR(rows.length)+" صفوف، وأعلى جهد "+AR(mxV.toFixed(1))+" فولت وأقل جهد "+(mnV===1e9?"...":AR(mnV.toFixed(1)))+" فولت.","Record at least 7 rows, starting from a voltage of 10 V or more and going down to 3 V or less, to unlock the graph and extraction. You currently have "+rows.length+" rows, with a highest voltage of "+mxV.toFixed(1)+" V and a lowest of "+(mnV===1e9?"...":mnV.toFixed(1))+" V.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const g=b8Graph(rows,"t","lnV","rc",T("رسم لوغاريتم جهد المكثف مقابل زمن التجربة مع خط أفضل مطابقة","Scatter graph of the logarithm of the capacitor voltage against experiment time with the best fit line"),T("زمن التجربة t (ث)","Experiment time t (s)"),"ln V",0,1);
    if(!g||!(g.fit.slope<0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slope=g.fit.slope,inter=g.fit.inter;
      const CuF=-1/(slope*b.R)*1e6,Cacc=b.tau/b.R*1e6;
      const pctErr=Math.abs(CuF-Cacc)/Cacc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const eq="ln V = "+inter.toFixed(3)+" "+(slope<0?"-":"+")+" "+Math.abs(slope).toFixed(4)+" · t";
      html+=`
   ${g.svg}
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${slope.toFixed(4)} /s</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">slope = −1/(R·C)</p>
     <div class="lab-xrow"><span>${T("المقاومة المعلنة","Stated resistance")}</span><b dir="ltr">R = ${(b.R/1000).toFixed(0)} kΩ</b></div>
     <div class="lab-xrow"><span>${T("سعتك المستخرجة من ميلك","Your extracted capacitance from your slope")}</span><b dir="ltr">${CuF.toFixed(0)} µF</b></div>
     <div class="lab-xrow"><span>${T("السعة المقبولة للمكثف","Accepted capacitance of the capacitor")}</span><b dir="ltr">${Cacc.toFixed(0)} µF</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="rcFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#rcFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "فرّغت مكثفًا مشحونًا إلى "+V0+" فولت عبر مقاومة معلنة "+(b.R/1000).toFixed(0)+" كيلو أوم، وقرأت جهده على الفولتميتر في لحظات اخترتها أنت وسجلتها مع أزمنة ساعة الإيقاف بزمن التجربة. ورسمت اللوغاريتم الطبيعي للجهد ln V مقابل الزمن t فجاء ميل خط أفضل مطابقة "+slope.toFixed(4)+" لكل ثانية. ولأن الميل يساوي سالب واحد على RC، استخرجت سعة المكثف "+CuF.toFixed(0)+" ميكروفاراد، مقابل السعة المقبولة "+Cacc.toFixed(0)+" ميكروفاراد، بنسبة خطأ "+pctErr.toFixed(1)+"٪. اللوغاريتم هو ما حوّل الاضمحلال الأسي إلى خط مستقيم، وتكثيف قراءاتك في بداية التفريغ حيث يتغير الجهد بسرعة هو ما أعطى ميلك وزنه الحقيقي.",
          "You discharged a capacitor charged to "+V0+" V through a stated resistance of "+(b.R/1000).toFixed(0)+" kohm, read its voltage on the voltmeter at moments you chose, and recorded them with the stopwatch times in experiment time. You plotted the natural logarithm of the voltage, ln V, against time t, and the slope of the best fit line came out as "+slope.toFixed(4)+" per second. Because the slope equals minus one over RC, you extracted a capacitance of "+CuF.toFixed(0)+" microfarads, against the accepted capacitance of "+Cacc.toFixed(0)+" microfarads, a percentage error of "+pctErr.toFixed(1)+"%. The logarithm is what turned the exponential decay into a straight line, and taking your readings densely at the start of the discharge, where the voltage changes fastest, is what gave your slope its real weight.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintRcData(session);};});
}

/* The shipped least squares fit of ln V against t, pure:
   the same arithmetic, operation for operation, as the
   shell's labFit that b8Graph (and so paintRcData) fits
   with, factored here so the extraction below is testable
   without the graph builder. */
function rcFit(rows){
  const n=rows.length;let sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(r=>{const x=r.t,y=r.lnV;sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;});
  const den=n*sxx-sx*sx;
  if(!den)return null;
  const slope=(n*sxy-sx*sy)/den;
  return {slope:slope,inter:(sy-slope*sx)/n};
}

/* The shipped extraction, pure: from one sample's own rows
   and the bench's stated resistance it applies exactly the
   gates and the computation paintRcData applies (at least
   7 rows, the highest voltage at least 10 V and the lowest
   at most 3 V, a negative least squares slope of ln V
   against t, the time constant as minus the reciprocal of
   the slope, and the capacitance C = tau / R in microfarads)
   and returns them. The accepted capacitance of the sample
   is the bench's hidden state (tau over the same stated R),
   so it is not returned here; the bench's own paint path
   states it from the session. */
function rcExtractRows(rows,R){
  rows=rows||[];
  let mxV=0,mnV=1e9;
  rows.forEach(r=>{mxV=Math.max(mxV,r.V);mnV=Math.min(mnV,r.V);});
  if(rows.length<7)return {ok:false,reason:"rows",n:rows.length,mxV:mxV,mnV:mnV===1e9?null:mnV};
  if(mxV<10||mnV>3.0)return {ok:false,reason:"span",n:rows.length,mxV:mxV,mnV:mnV};
  const f=rcFit(rows);
  if(!f||!(f.slope<0))return {ok:false,reason:"fit",n:rows.length,mxV:mxV,mnV:mnV};
  const tau=-1/f.slope;
  return {ok:true,slope:f.slope,inter:f.inter,tau:tau,
    C:(typeof R==="number"&&R>0)?tau/R*1e6:null,
    n:rows.length,mxV:mxV,mnV:mnV};
}

/* The bench's standing display value, pure: the voltage the
   voltmeter's LCD shows for the bench state, rounded only
   at display exactly as rc2SceneInner rounds it. */
function rcCalc(b){
  return {dispV:elecRoundV(Math.max(0,b.dispV))};
}

/* The shipped record gates, pure: mirrors, condition for
   condition, the refusal logic of the record button inside
   buildRcBench for the bench's current state, and returns
   the name of the gate that would refuse the press (or null
   when the press would record). It computes with the bench
   state only and names gates only; it never exposes a
   hidden value. */
function rcGateKey(session){
  const b=session.bench;if(!b||!session.sw)return null;
  if(b.lever!=="dis")return "lever";
  const t=session.sw.value();
  if(!(t>0.05))return "notime";
  const rows=session.rows||[];
  if(rows.length&&t<=rows[rows.length-1].t+0.05)return "timeorder";
  if(elecRoundV(Math.max(0,b.dispV))<=0.6)return "vfloor";
  return null;
}

/* ---------- Exp 16 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[16]=buildRcBench;
window.ORB_LAB_16={meta:{id:16,engine:"1.0"},
  mount:function(session){return buildRcBench(session);},
  paintData:function(session){return paintRcData(session);},
  extract:rcExtractRows,calc:rcCalc,gateKey:rcGateKey};
