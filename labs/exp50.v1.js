"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 50 (galvanometer
   characterization: a centre-zero moving-coil galvanometer
   whose hidden figure of merit, drawn from 1.25, 2 and 2.5
   microampere per division, is measured in stage 1 from the
   slope of the learner's own rows of stated source current
   against needle deflection at the 1 division least count;
   in stage 2 the learner calculates a shunt for a 1 A
   ammeter range and a multiplier for a 10 V voltmeter range
   from that measured figure of merit and the stated coil
   resistance of 100 ohm, sets the two values on the dials of
   two decade resistance boxes, and the bench tests the
   converted meters at 0.8 A and 8 V against the kit ammeter
   and voltmeter, whose readings are captured from the
   needles).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 50; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#galv2State) is composed as the
   batch standard three short lines (Step / Recorded / Next)
   by the new galv2StateText, every value still read from the
   same bench state.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[50] = buildGalv2Bench) and publishes
   window.ORB_LAB_50 = { meta: { id: 50, engine: "1.0" },
   mount, paintData, extract, calc, gateKey, fitKey,
   compareKey } for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12, Exp 16, Exp 17, Exp 18, Exp 19, Exp 26 and Exp 27
   splits: the LAB_DEFS[50] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's three galvanometer samples and runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built),
   the theory, quiz and numeric content for experiment 50,
   and the fs50 workspace shell, the accordion prep contract
   and prediction, free play, sound and the Orbi guidance
   blocks, which read this module's functions at run time
   behind their existing typeof guards, exactly as the fs27
   shell reads its module's functions.
   Shared pieces that stay in the monolith: the least squares
   fit labFit and the scatter graph builder b8Graph (read by
   many benches), the kit meter rounding helpers elecRoundI
   and elecRoundV (read by the other electricity benches as
   well), and the shared bench plumbing the builder calls at
   run time (feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, T, AR, ri and the
   LAB_BENCH_BUILDERS registry). No galv or galv2 helper
   (LAB_GALV, galvFreshS2, galvKFit, galvDistinct, galv2Calc,
   galv2ShVal, galv2RmVal, galv2FmtR, galv2SceneInner,
   galv2Dial, galv2MiniGauge, galv2KitGauge,
   galv2ConvSceneInner, galv2StateText, buildGalv2Bench,
   paintGalv2Data, paintGalv2Stage2) is called by any other
   experiment's bench (grep-proven across index.html and
   labs/*.js before the move: the only outside reference was
   the registration line itself, replaced by a stub); the
   only cross references are the fs50 shell blocks in
   index.html reading window.ORB_LAB_50 at run time.
   ===================================================================== */

/* ============================================================
   Exp 50: GALVANOMETER CHARACTERIZATION BENCH.
   PERFECTION PASS (2026-12-02): the scene is rebuilt to the
   high-detail standard, the descriptor gains the five-part
   instructions (aim, idea, steps, extract, watch), the data
   section gains the compact tabs (table | graph and
   extraction), a power switch gates the source, and the
   bench gains its real touch: a commutator reversing switch
   on the circuit panel. Stage 1: a stated microampere
   source drives the galvanometer through the commutator;
   the learner reads deflections and the slope of I against
   divisions is their figure of merit. Stage 2: from their
   figure of merit they calculate a shunt (ammeter range
   1 A) and a multiplier (voltmeter range 10 V) for the
   stated coil resistance; the bench fits their values and
   tests the converted meters at 0.8 A and 8 V against the
   kit ammeter and voltmeter.
   CALIBRATION (exhaustive adversarial re-audit of the FULL
   generatable space, perfect readings at the real
   granularity of every instrument: galvanometer 1
   division, kit ammeter 0.02 A, kit voltmeter 0.1 V): the
   hidden figure of merit is drawn from 1.25, 2 and
   2.5 microampere per division and the stated source
   settings are 10 to 50 microampere in 10 microampere
   steps, so every stage 1 deflection I/k is a whole number
   of divisions (smallest corner: 10 microampere at
   2.5 microampere per division = 4 divisions, exactly on a
   division). All 18 generatable (k, subset of at least 4
   distinct currents) stage 1 datasets were enumerated with
   the shipped least squares fit: worst figure of merit
   error 0.00 percent. In stage 2 the correct multipliers
   are exact integers (159900, 99900 and 79900 ohm) and the
   correct shunts (0.00625039, 0.01000100 and 0.01250156
   ohm), even typed at the 5 decimal precision the bench
   itself displays, drive the model's test deflections to
   39.995 to 39.9975 divisions, which the 1 division needle
   shows as exactly 40: worst converted-meter difference
   0.00 percent, before and after this pass. The stated
   coil resistance Rg = 100 ohm is the single source the
   scene, the model and the extraction all compute with.
   DEFECTS FIXED: (1) stage 1 stored the typed deflection
   raw while the table displayed it rounded to a whole
   division, so displayed, stored and scored could differ;
   the reading is now rounded ONCE at record time to the
   1 division least count. (2) Stage 2 scored the four
   typed test readings raw, at granularities no instrument
   on the bench can show (a typed 40.4 divisions was scored
   as a 1.0 percent difference against a needle that can
   only rest on 40); the compare now rounds each typed
   reading once, at that record point, to its instrument's
   least count (1 division, elecRoundI 0.02 A, elecRoundV
   0.1 V), writes the rounded values back into the boxes,
   and stores and scores exactly those. (3) The extraction
   now shows the converted-meter computation step with its
   numbers. (4) All prediction framing in this bench's
   wording is reframed as calculate, measure, record and
   extract.
   TOUCH (extended standard): the circuit panel beside the
   galvanometer (galvCircSVG) carries a real reversing
   switch (commutator) with two labelled positions, Forward
   and Reverse, drawn as a pivoting brass bridge over two
   pairs of terminal posts (id g50Rev), in the pattern of
   the Exp 13 commutator. The switch state lives on the
   bench object (bench.rev) and survives repaints; tapping
   the bridge swings it, the source terminals cross, and
   the galvanometer needle deflects to the opposite side
   of centre zero by exactly the same number of divisions,
   from the single model source (sign x round(srcI/kFig)).
   Every recorded row stores and displays its switch tag,
   and the fit runs on the magnitudes, so rows from both
   positions lie on the same I = k d line.
   ============================================================ */
const LAB_GALV={src:[10,20,30,40,50],rangeA:1,rangeV:10,testA:0.8,testV:8};
function galvFreshS2(){return {shD:[0,0,0,0],rmD:[0,0,0,0],fitted:false,dA:0,dV:0,capA:null,capV:null,compared:false,res:null};}
function galvKFit(session){
  if(session.rows.length<2)return null;
  const f=labFit(session.rows,"d","I");
  if(!f||!(f.slope>0))return null;
  return f.slope;
}
function galvDistinct(session){return new Set(session.rows.map(r=>r.I)).size;}
/* Exp 50 circuit panel: the stated microampere source with
   its setting window and power lamp, and the commutator
   reversing switch, drawn beside the kit galvanometer in
   the duo row. The supply and the switch are the circuit
   the source chips drive; the commutator is the bench's
   real touch: a brass bridge pivoting on a centre post
   between two pairs of terminal posts, labelled Forward on
   the left and Reverse on the right. In Forward the bridge
   rests on one diagonal pair; tapping it swings it to the
   other pair and the connections cross, reversing the
   current through the galvanometer coil. The active pair's
   posts and label take the teal accent; the bridge angle,
   the setting window and the lamp all follow the bench
   state (bench.rev, bench.power, bench.srcI) as their
   single source. */
/* ============================================================
   Exp 50 FLAGSHIP REBUILD (the Exp 11 / Exp 26 pattern).
   Stage 1 is ONE composed 720x540 SVG scene on the dark lab
   table: a stated microampere source with a five-detent
   rotary selector knob, a power rocker and a digital setting
   window; a reversing switch (commutator) panel whose two
   brass bars pivot on the galvanometer-side contacts and
   swing between the Forward pair and the Reverse pair when
   the panel is tapped; and a large centre-zero galvanometer
   whose needle rests on whole divisions. A tray of THREE
   galvanometer samples sits at the top of the table.
   Stage 2 is a second composed scene: the conversion panel
   (the shunt branch in parallel with the coil, the
   multiplier in series with it) above two real decade
   resistance boxes on the table, whose rotary decade dials
   the learner turns to the values THEY calculated (tap a
   dial to step it, or drag it in a circle to set it
   directly); after fitting, a test strip appears with the
   kit ammeter and voltmeter drawn as analogue gauges, and
   the two test readings are CAPTURED from the needles by
   buttons, never typed. No HTML slider, no chips and no
   typed physical value anywhere on the bench.
   PHYSICS, GENERATOR, GATES AND SCORING UNCHANGED: the
   source settings are still LAB_GALV.src (10 to 50 µA), the
   figure of merit still comes from the same generator set
   {1.25, 2, 2.5} µA/div, Rg is still the stated 100 ohm,
   stage 1 still needs 4 distinct currents, the fit is still
   labFit of I against d, the test points are still 0.8 A
   and 8 V against the kit meters at their own least counts
   (elecRoundI, elecRoundV), and the score is still 100
   minus the mean of the figure-of-merit error and the two
   converted-meter differences. The record captures the
   needle's resting division, the instrument's own 1
   division least count, so displayed = stored = scored.
   SAMPLES (the standing rule): the measured component is
   the galvanometer itself, so each attempt deals all three
   figure-of-merit values of the generator set as three
   numbered samples in a dealt order; each sample keeps its
   own stage 1 rows, graph and stage 2 state (bench.rowsSet
   and bench.s2Set; session.rows and bench.s2 always point
   at the fitted sample's), and completing any one sample
   completes the experiment.
   DECADE BOX RESOLUTION (audited): the shunt box dials are
   x0.1, x0.01, x0.001 and x0.0001 ohm (finest step
   0.0001 ohm) and the multiplier box dials are x100k, x10k,
   x1k and x100 ohm (finest step 100 ohm). The three correct
   multipliers (159900, 99900, 79900 ohm) are exactly
   dialable, and the nearest dialable shunts to the three
   correct values (0.00625039, 0.01000100, 0.01250156 ohm)
   drive the model's test deflections to exactly 40
   divisions for every sample, so a perfect learner's
   converted-meter differences stay 0.00 percent, exactly
   as the audited typed bench scored them.
   RANGE NOTE (template point 6): the galvanometer's scale
   is a single fixed centre-zero scale of +-50 divisions at
   1 division least count; that least count is itself part
   of this experiment's audited calibration (every stage 1
   deflection is a whole number of divisions at it), so the
   single range is intended, in the pattern of Experiment
   12's fixed meter resolutions.
   ============================================================ */
function galv2Calc(b){
  const dMag=b.power?Math.round(b.srcI/b.kFig):0;
  return {on:!!b.power,dMag:dMag,dSigned:b.power?(b.rev?-1:1)*dMag:0};
}
function galv2ShVal(s2){return s2.shD[0]*0.1+s2.shD[1]*0.01+s2.shD[2]*0.001+s2.shD[3]*0.0001;}
function galv2RmVal(s2){return s2.rmD[0]*100000+s2.rmD[1]*10000+s2.rmD[2]*1000+s2.rmD[3]*100;}
function galv2FmtR(v){return v>=100?String(Math.round(v)):String(parseFloat(v.toFixed(4)));}
function galv2SceneInner(b){
  const c=galv2Calc(b);
  const RED="#cf3a2c",BLK="#23262b";
  const wire=(d,color)=>`<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const post=(x,ty,cap)=>`<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#galv2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
  const screw=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
  const lcd=(x,y,w,val,unit,on)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
  /* the samples tray: three galvanometer samples, drawn as
     small meter faces with their needles at rest, numbered;
     the fitted one is ghosted and marked */
  const sampIx=b.sampleIx||0;
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=76+s*28,fitted=s===sampIx;
    trayRows+=`
    <circle cx="498" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="498" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <circle cx="528" cy="${cy}" r="10" fill="url(#galv2Face)" stroke="#14171b" stroke-width=".9"/>
      <line x1="528" y1="${cy}" x2="528" y2="${cy-7}" stroke="#8e2418" stroke-width="1.6"/>
      <circle cx="528" cy="${cy}" r="1.8" fill="#1e2227"/>
      <line x1="518" y1="${cy+13}" x2="538" y2="${cy+13}" stroke="#cfd4da" stroke-width="2"/>
    </g>
    <text x="578" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="480" y="${cy-13}" width="176" height="26" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  /* source selector knob: five detents, -135 to +135 deg */
  const sIx=Math.max(0,LAB_GALV.src.indexOf(b.srcI));
  const sa=(-135+67.5*sIx)*Math.PI/180;
  const skx=(76+20*Math.sin(sa)).toFixed(1),sky=(398-20*Math.cos(sa)).toFixed(1);
  let sTicks="",sLabels="";
  for(let i=0;i<5;i++){
    const a=(-135+67.5*i)*Math.PI/180;
    sTicks+=`<line x1="${(76+34*Math.sin(a)).toFixed(1)}" y1="${(398-34*Math.cos(a)).toFixed(1)}" x2="${(76+40*Math.sin(a)).toFixed(1)}" y2="${(398-40*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
    sLabels+=`<text x="${(76+51*Math.sin(a)).toFixed(1)}" y="${(398-51*Math.cos(a)+3).toFixed(1)}" text-anchor="middle" font-size="9" fill="${i===sIx?"#e8eef4":"#8b96a1"}" font-weight="${i===sIx?800:400}">${LAB_GALV.src[i]}</text>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+23.5*Math.sin(a)).toFixed(1)}" y1="${(398-23.5*Math.cos(a)).toFixed(1)}" x2="${(76+28*Math.sin(a)).toFixed(1)}" y2="${(398-28*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  /* the galvanometer scale: centre zero, ticks every 5
     divisions, numbers every 25, the needle at the signed
     resting deflection from the single model source */
  const GC={x:588,y:356,R:70};
  const gPt=(v,r)=>{const a=(-135+270*(Math.max(-50,Math.min(50,v))+50)/100)*Math.PI/180;return [GC.x+r*Math.sin(a),GC.y-r*Math.cos(a)];};
  let gTicks="";
  for(let v=-50;v<=50;v+=5){
    const maj=(v%25===0),mid=(v%10===0);
    const p1=gPt(v,GC.R-4),p2=gPt(v,GC.R-4-(maj?15:(mid?11:6)));
    gTicks+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#2a2d33" stroke-width="${maj?2:1.2}"/>`;
    if(maj){const pn=gPt(v,GC.R-32);gTicks+=`<text x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#2a2d33">${v}</text>`;}
  }
  const nd=gPt(c.dSigned,GC.R-16);
  const tailA=(-135+270*(Math.max(-50,Math.min(50,c.dSigned))+50)/100+180)*Math.PI/180;
  const tx=GC.x+15*Math.sin(tailA),ty=GC.y-15*Math.cos(tailA);
  /* the commutator bridge: one brass bar through the centre
     hub resting on one diagonal pair of contacts, the other
     pair carrying the teal active marks; tapping the panel
     swings the bar to the other diagonal and the needle
     follows to the opposite side of zero, exactly as the
     shipped commutator depiction of this bench */
  const fwd=!b.rev;
  const contact=(x,y,act)=>`<circle cx="${x}" cy="${y}" r="8" fill="url(#galv2Brass)" stroke="#101216" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.6" fill="${act?"#3ddc74":"#0c0e10"}"/>`;
  return `
   <defs>
    <linearGradient id="galv2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="galv2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="galv2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="galv2Brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/>
    </linearGradient>
    <linearGradient id="galv2Face" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6f2e4"/><stop offset="1" stop-color="#ddd5bf"/>
    </linearGradient>
    <radialGradient id="galv2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#galv2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="346" cy="456" rx="100" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="588" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <g>
    <rect x="476" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="479" y="33" width="178" height="112" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="568" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات الجلفانومتر","GALVANOMETER SAMPLES")}</text>
    ${trayRows}
   </g>
   ${wire("M 178 228 L 280 228",RED)}
   ${wire("M 44 228 L 28 228 L 28 180 L 330 180 L 330 228",BLK)}
   ${wire("M 380 228 L 380 202 L 424 202",RED)}
   ${wire("M 436 202 L 516 202 L 516 228",RED)}
   ${wire("M 430 228 L 430 164 L 646 164 L 646 228",BLK)}
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#galv2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${post(44,252,"#26292e")}
    ${post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">µA SOURCE</text>
    ${lcd(38,292,120,c.on?b.srcI:"OFF","µA",c.on)}
    <text x="98" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">STATED SETTING</text>
    ${sTicks}
    ${sLabels}
    <circle cx="76" cy="398" r="30" fill="url(#galv2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${skx}" y2="${sky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="56" fill="#ffffff" opacity="0" style="cursor:grab"/>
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
    <rect x="236" y="252" width="220" height="200" rx="12" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="239" y="255" width="214" height="194" rx="9" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    ${post(280,252,"#353a41")}
    ${post(330,252,"#353a41")}
    ${post(380,252,"#353a41")}
    ${post(430,252,"#353a41")}
    <text x="280" y="284" text-anchor="middle" font-size="8.5" fill="#8b96a1">SRC +</text>
    <text x="330" y="284" text-anchor="middle" font-size="8.5" fill="#8b96a1">SRC −</text>
    <text x="380" y="284" text-anchor="middle" font-size="8.5" fill="#8b96a1">G +</text>
    <text x="430" y="284" text-anchor="middle" font-size="8.5" fill="#8b96a1">G −</text>
    <text x="346" y="308" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">REVERSING SWITCH</text>
    ${contact(296,336,fwd)}
    ${contact(396,336,!fwd)}
    ${contact(296,412,!fwd)}
    ${contact(396,412,fwd)}
    <g transform="rotate(${fwd?-37.2:37.2} 346 374)">
      <rect x="280" y="370" width="132" height="8" rx="4" fill="url(#galv2Brass)" stroke="#101216" stroke-width="1.2"/>
      <circle cx="286" cy="374" r="6.5" fill="url(#galv2Steel)" stroke="#101216" stroke-width="1.1"/>
      <circle cx="406" cy="374" r="6.5" fill="url(#galv2Steel)" stroke="#101216" stroke-width="1.1"/>
    </g>
    <circle cx="346" cy="374" r="7" fill="url(#galv2Steel)" stroke="#101216" stroke-width="1.2"/>
    <circle cx="346" cy="374" r="2.6" fill="#0c0e10"/>
    <text x="346" y="442" text-anchor="middle" font-size="11.5" font-weight="800" fill="${fwd?"#3ddc74":"#f5c542"}">${fwd?T("أمامي","FORWARD"):T("عكسي","REVERSE")}</text>
    <rect x="236" y="252" width="220" height="200" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="476" y="252" width="224" height="200" rx="12" fill="url(#galv2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="476" y="252" width="224" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${post(516,252,"#c23a2e")}
    ${post(646,252,"#26292e")}
    <text x="503" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="659" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="588" y="282" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">GALVANOMETER</text>
    <circle cx="${GC.x}" cy="${GC.y}" r="${GC.R+6}" fill="none" stroke="#14171b" stroke-width="2"/>
    <circle cx="${GC.x}" cy="${GC.y}" r="${GC.R}" fill="url(#galv2Face)" stroke="#101216" stroke-width="1.4"/>
    ${gTicks}
    <text x="${GC.x}" y="${GC.y+44}" text-anchor="middle" font-size="10" fill="#55503e">div</text>
    <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${GC.x}" y2="${GC.y}" stroke="#8e2418" stroke-width="3" stroke-linecap="round"/>
    <line x1="${GC.x}" y1="${GC.y}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}" stroke="#8e2418" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${GC.x}" cy="${GC.y}" r="6.5" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <text x="588" y="447" text-anchor="middle" font-size="9.5" fill="#7d8791">LC = 1 div</text>
    ${screw(488,264)}${screw(688,264)}
   </g>`;
}
function galv2Dial(cx,cy,digit,decade){
  const a=(-135+30*digit)*Math.PI/180;
  const px=(cx+13*Math.sin(a)).toFixed(1),py=(cy-13*Math.cos(a)).toFixed(1);
  let tks="";
  for(let k=0;k<=9;k++){
    const ta=(-135+30*k)*Math.PI/180;
    tks+=`<line x1="${(cx+25*Math.sin(ta)).toFixed(1)}" y1="${(cy-25*Math.cos(ta)).toFixed(1)}" x2="${(cx+28*Math.sin(ta)).toFixed(1)}" y2="${(cy-28*Math.cos(ta)).toFixed(1)}" stroke="#79838e" stroke-width="1.4"/>`;
  }
  return `${tks}
    <circle cx="${cx}" cy="${cy}" r="22" fill="url(#galv2KnobG)" stroke="#101216" stroke-width="1.3"/>
    <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="9.5" fill="#101216"/>
    <text x="${cx}" y="${cy+4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="#e8eef4">${digit}</text>
    <text x="${cx}" y="${cy+44}" text-anchor="middle" font-size="9" fill="#8b96a1">×${decade}</text>`;
}
/* A small converted-meter gauge for the stage 2 panel: the
   galvanometer face at a smaller radius, its needle at the
   given resting deflection (0 before fitting). */
function galv2MiniGauge(cx,cy,r,dVal){
  const pt=(v,rr)=>{const a=(-135+270*(Math.max(-50,Math.min(50,v))+50)/100)*Math.PI/180;return [cx+rr*Math.sin(a),cy-rr*Math.cos(a)];};
  let tks="";
  for(let v=-50;v<=50;v+=10){
    const p1=pt(v,r-3),p2=pt(v,r-3-(v%25===0?10:6));
    tks+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#2a2d33" stroke-width="1.2"/>`;
  }
  const nd=pt(dVal,r-12);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#galv2Face)" stroke="#101216" stroke-width="1.3"/>
    ${tks}
    <text x="${cx}" y="${cy+r-8}" text-anchor="middle" font-size="8.5" fill="#55503e">div</text>
    <line x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}" stroke="#8e2418" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="4.5" fill="#1e2227"/>`;
}
/* An analogue kit meter gauge for the test strip: a
   0-to-max scale over a 240 degree sweep, its needle at
   the stated test value at the meter's own least count. */
function galv2KitGauge(cx,cy,r,val,max,unit){
  const pt=(v,rr)=>{const a=(-120+240*Math.max(0,Math.min(1,v/max)))*Math.PI/180;return [cx+rr*Math.sin(a),cy-rr*Math.cos(a)];};
  let tks="";
  const steps=max<=1?10:10;
  for(let i=0;i<=steps;i++){
    const v=max*i/steps,maj=i%5===0;
    const p1=pt(v,r-3),p2=pt(v,r-3-(maj?11:6));
    tks+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#2a2d33" stroke-width="${maj?1.8:1.1}"/>`;
    if(maj){const pn=pt(v,r-24);tks+=`<text x="${pn[0].toFixed(1)}" y="${(pn[1]+3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2a2d33">${max<=1?v.toFixed(1):Math.round(v)}</text>`;}
  }
  const nd=pt(val,r-14);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#galv2Face)" stroke="#101216" stroke-width="1.3"/>
    ${tks}
    <text x="${cx}" y="${cy+20}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#55503e">${unit}</text>
    <line x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}" stroke="#8e2418" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="4.5" fill="#1e2227"/>`;
}
/* The stage 2 scene: the conversion panel (shunt branch in
   parallel with the coil on the left, multiplier in series
   with the coil on the right, both gauges' needles at the
   fitted test deflections once fitted) above the two decade
   resistance boxes whose dials carry the learner's own
   calculated values; after fitting, a test strip with the
   two kit reference meters joins the scene below. */
function galv2ConvSceneInner(session){
  const b=session.bench,s2=b.s2;
  const sh=galv2ShVal(s2),rm=galv2RmVal(s2);
  const fitted=!!s2.fitted;
  const H=fitted?650:470;
  const dialRow=(x0,digits,decades)=>digits.map((dg,i)=>galv2Dial(x0+i*74,392,dg,decades[i])).join("");
  let testStrip="";
  if(fitted){
    testStrip=`
   <g>
    <rect x="20" y="480" width="680" height="150" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="360" y="508" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عدادات العدة المرجعية","KIT REFERENCE METERS")}</text>
    ${galv2KitGauge(150,568,42,elecRoundI(LAB_GALV.testA),1,"A")}
    <text x="150" y="624" text-anchor="middle" font-size="9" fill="#8b96a1">${T("أميتر العدة","KIT AMMETER")} · ${elecRoundI(LAB_GALV.testA).toFixed(2)} A</text>
    ${galv2KitGauge(570,568,42,elecRoundV(LAB_GALV.testV),10,"V")}
    <text x="570" y="624" text-anchor="middle" font-size="9" fill="#8b96a1">${T("فولتميتر العدة","KIT VOLTMETER")} · ${elecRoundV(LAB_GALV.testV).toFixed(1)} V</text>
    <text x="360" y="556" text-anchor="middle" font-size="10.5" fill="#c8d2db">${T("اختبار التيار عند ","Current test at ")}${LAB_GALV.testA} A${T(" · انحراف عدّادك المحوّل "," · your converted meter deflects ")}${s2.dA} div</text>
    <text x="360" y="580" text-anchor="middle" font-size="10.5" fill="#c8d2db">${T("اختبار الجهد عند ","Voltage test at ")}${LAB_GALV.testV} V${T(" · انحراف عدّادك المحوّل "," · your converted meter deflects ")}${s2.dV} div</text>
    <text x="360" y="604" text-anchor="middle" font-size="9.5" fill="#8b96a1">${T("التقط قراءات الاختبارين من الإبر بالزرين أسفل المشهد","Capture the two tests' readings from the needles with the buttons below the scene")}</text>
   </g>`;
  }
  return `
   <defs>
    <linearGradient id="galv2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="galv2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="galv2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="galv2Brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/>
    </linearGradient>
    <linearGradient id="galv2Face" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6f2e4"/><stop offset="1" stop-color="#ddd5bf"/>
    </linearGradient>
    <radialGradient id="galv2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="${H}" fill="url(#galv2Bg)"/>
   <g>
    <rect x="20" y="20" width="680" height="230" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="185" y="46" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1" fill="#9fb0bd">${T("الأميتر المحوّل: الشنت على التوازي","CONVERTED AMMETER: SHUNT IN PARALLEL")}</text>
    <text x="535" y="46" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1" fill="#9fb0bd">${T("الفولتميتر المحوّل: المضاعف على التوالي","CONVERTED VOLTMETER: MULTIPLIER IN SERIES")}</text>
    <line x1="40" y1="110" x2="84" y2="110" stroke="#cfd4da" stroke-width="3"/>
    <line x1="176" y1="110" x2="330" y2="110" stroke="#cfd4da" stroke-width="3"/>
    <path d="M 60 110 L 60 190 L 300 190 L 300 110" fill="none" stroke="#cfd4da" stroke-width="3"/>
    <rect x="118" y="176" width="124" height="28" rx="6" fill="#1b1f24" stroke="#101216" stroke-width="1.2"/>
    <text x="180" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">Rsh = ${galv2FmtR(sh)} Ω</text>
    ${galv2MiniGauge(130,110,46,fitted?s2.dA:0)}
    <text x="185" y="238" text-anchor="middle" font-size="9" fill="#8b96a1">${T("الملف وحده يقيس حتى ","The coil alone measures up to ")}${50*b.kFig} µA</text>
    <line x1="390" y1="110" x2="428" y2="110" stroke="#cfd4da" stroke-width="3"/>
    <rect x="428" y="94" width="128" height="32" rx="6" fill="#1b1f24" stroke="#101216" stroke-width="1.2"/>
    <text x="492" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">Rm = ${galv2FmtR(rm)} Ω</text>
    <line x1="556" y1="110" x2="570" y2="110" stroke="#cfd4da" stroke-width="3"/>
    <line x1="662" y1="110" x2="690" y2="110" stroke="#cfd4da" stroke-width="3"/>
    ${galv2MiniGauge(616,110,46,fitted?s2.dV:0)}
   </g>
   <path d="M 190 280 C 190 258 182 232 181 206" fill="none" stroke="#2ea8a0" stroke-width="2.6"/>
   <path d="M 530 280 C 530 210 498 160 494 128" fill="none" stroke="#d9932c" stroke-width="2.6"/>
   <g>
    <rect x="30" y="280" width="320" height="170" rx="10" fill="url(#galv2Body)" stroke="#101216" stroke-width="1.5"/>
    <text x="190" y="306" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("صندوق الشنت","SHUNT BOX")} · Ω</text>
    <rect x="70" y="316" width="240" height="32" rx="6" fill="#101216"/>
    <rect x="75" y="321" width="230" height="22" rx="4" fill="#c9dcb2"/>
    <text x="295" y="337" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="17" font-weight="700" fill="#1d2812" dir="ltr">${galv2FmtR(sh)} Ω</text>
    ${dialRow(75,s2.shD,["0.1","0.01","0.001","0.0001"])}
   </g>
   <g>
    <rect x="370" y="280" width="320" height="170" rx="10" fill="url(#galv2Body)" stroke="#101216" stroke-width="1.5"/>
    <text x="530" y="306" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("صندوق المضاعف","MULTIPLIER BOX")} · Ω</text>
    <rect x="410" y="316" width="240" height="32" rx="6" fill="#101216"/>
    <rect x="415" y="321" width="230" height="22" rx="4" fill="#c9dcb2"/>
    <text x="635" y="337" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="17" font-weight="700" fill="#1d2812" dir="ltr">${galv2FmtR(rm)} Ω</text>
    ${dialRow(415,s2.rmD,["100k","10k","1k","100"])}
   </g>
   ${testStrip}`;
}
/* The bench state line of the Lab System V2 workspace, composed
   as the batch standard three short lines (Step / Recorded /
   Next) from the live bench state alone: the power state, the
   stated source setting, the reversing switch position and the
   needle's resting deflection, how many rows and distinct
   currents the fitted sample holds and how far its stage 2 has
   come, and the single next action the bench's own gates imply.
   It states procedure and the learner's own progress only; it
   never reads the fitted sample's hidden figure of merit. */
function galv2StateText(session){
  const b=session.bench,rows=session.rows||[],s2=b.s2||galvFreshS2();
  const c=galv2Calc(b);
  const nd=galvDistinct(session);
  const kL=(nd>=4)?galvKFit(session):null;
  let next;
  if(session.finished)next=T("التالي: انتهت التجربة وحُفظت نتيجتها. راجع استخراجك في لوحة الجدول والرسم والمرحلة الثانية.","Next: the experiment is finished and its result is saved. Review your extraction in the table, graph and stage 2 panel.");
  else if(s2.compared)next=T("التالي: اضغط زر «إنهاء التجربة وحفظ النتيجة» في لوحة المرحلة الثانية.","Next: press the «Finish the experiment and save my result» button in the stage 2 panel.");
  else if(s2.fitted&&s2.capA&&s2.capV)next=T("التالي: اضغط زر «مقارنة العدّادين المحوّلين بالمرجعيين» في لوحة المرحلة الثانية.","Next: press the «Compare the converted meters with the references» button in the stage 2 panel.");
  else if(s2.fitted&&!s2.capA)next=T("التالي: التقط قراءة اختبار التيار من إبرتيه بزرّها في لوحة المرحلة الثانية.","Next: capture the current test reading from its two needles with its button in the stage 2 panel.");
  else if(s2.fitted&&!s2.capV)next=T("التالي: التقط قراءة اختبار الجهد من إبرتيه بزرّها في لوحة المرحلة الثانية.","Next: capture the voltage test reading from its two needles with its button in the stage 2 panel.");
  else if(kL)next=T("التالي: احسب الشنت والمضاعف من معامل جدارتك واضبطهما على عجلات الصندوقين في لوحة المرحلة الثانية ثم ركّبهما واختبر العدّادين.","Next: work out the shunt and the multiplier from your figure of merit, set them on the dials of the two boxes in the stage 2 panel, then fit them and test the meters.");
  else if(!c.on)next=T("التالي: شغّل الطاقة من مفتاح الطاقة على واجهة المصدر حتى يمر تيار المصدر في الجلفانومتر.","Next: switch the power on at the power switch on the source's front panel so the source current passes through the galvanometer.");
  else next=T("التالي: غيّر إعداد المصدر ببكرة الاختيار وسجّل القراءة عند كل إعداد حتى تبلغ 4 تيارات مختلفة على الأقل (عندك الآن ","Next: change the source setting with the selector knob and record the reading at each setting until you reach at least 4 different currents (you now have ")+nd+T(" من 4)."," of 4).");
  return T("الخطوة: ","Step: ")
    +(c.on
      ?T("الطاقة تعمل · المصدر عند ","power on · source at ")+b.srcI+" µA"+T(" · مفتاح العكس "," · reversing switch ")+(b.rev?T("عكسي","Reverse"):T("أمامي","Forward"))+T(" · الإبرة عند "," · needle at ")+(c.dSigned>0?"+":"")+c.dSigned+T(" قسم"," div")
      :T("الطاقة مطفأة · الإبرة عند الصفر والتسجيل متوقف","power off · the needle rests at zero and recording is paused"))
    +"\n"+T("المسجل: ","Recorded: ")+rows.length+T(" صف · "," rows · ")+nd+T(" تيار مختلف · العينة "," distinct currents · sample ")+(b.sampleIx+1)+T(" من 3"," of 3")
    +(s2.compared?T(" · قورن العدّادان المحوّلان بالمرجعيين"," · the converted meters are compared with the references"):s2.fitted?T(" · العدّادان المحوّلان مركّبان للاختبار"," · the converted meters are fitted for the tests"):kL?T(" · معامل الجدارة مستخرج من رسمك"," · the figure of merit is extracted from your graph"):"")
    +"\n"+next;
}
function buildGalv2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.power===undefined)b.power=false;
  if(b.rev===undefined)b.rev=false;
  if(b.srcI===undefined)b.srcI=30;
  if(b.Rg===undefined)b.Rg=100;
  if(!b.samples||b.samples.length!==3){
    const ks=[1.25,2,2.5],pool=ks.slice(),S=[];
    if(b.kFig&&pool.indexOf(b.kFig)>=0)S.push(pool.splice(pool.indexOf(b.kFig),1)[0]);
    while(S.length<3&&pool.length)S.push(pool.splice(ri(0,pool.length-1),1)[0]);
    b.samples=S;
  }
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  if(!b.s2Set)b.s2Set=[galvFreshS2(),galvFreshS2(),galvFreshS2()];
  session.rows=b.rowsSet[b.sampleIx];
  b.kFig=b.samples[b.sampleIx];
  b.s2=b.s2Set[b.sampleIx];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="galv2State" style="margin:0 0 10px;white-space:pre-line"></p>
   <h3 style="margin-top:10px">${T("المرحلة الأولى: قياس معامل الجدارة","Stage 1: measuring the figure of merit")}</h3>
   <div class="lab-scene" id="galv2Scene" dir="ltr"><svg id="galv2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة الجلفانومتر: مصدر ميكروأمبير معلن ببكرة اختيار دوّارة ومفتاح طاقة، ولوحة مفتاح عكس تيار بذراعين نحاسيتين، وجلفانومتر كبير بصفر مركزي، وصينية عليها ثلاث عينات جلفانومتر تُركَّب إحداها بالضغط عليها","Galvanometer bench: a stated microampere source with a rotary selector knob and a power switch, a reversing switch panel with two brass bars, a large centre-zero galvanometer, and a tray of three galvanometer samples of which one is fitted by tapping it")}"></svg></div>
   <button class="btn amber block" id="galv2Record" style="margin-top:12px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="galv2Hint"></p>
   <div id="galv2Data"></div>
   <div id="galv2Stage2"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#galv2Hint");
  const svg=q("#galv2Svg");
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=galv2SceneInner(b);
    const st=q("#galv2State");
    if(st)st.textContent=galv2StateText(session);
  };
  const paintAll=()=>{paintScene();paintGalv2Data(session);paintGalv2Stage2(session);};
  /* Fitting a sample: the bench state points at the sample's
     own figure of merit, its own saved rows and its own
     stage 2 state, so everything below shows that sample's
     data; every other sample's work stays untouched. */
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.kFig=b.samples[ix];session.rows=b.rowsSet[ix];b.s2=b.s2Set[ix];
    paintAll();
    hint.textContent=T("رُكّبت العينة "+AR(ix+1)+" على المنصة مكان العينة السابقة: المصدر يمرّر تياراته فيها هي الآن، والجدول والرسم والمرحلة الثانية المعروضة هي بياناتها هي ("+AR(session.rows.length)+" صفوف محفوظة لها). أعمال العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Sample "+(ix+1)+" is now fitted on the bench in place of the previous sample: the source passes its currents through it now, and the table, graph and stage 2 shown are its own ("+session.rows.length+" rows saved for it). The other samples' work is kept exactly as it is, and you can return to it by fitting them again from the tray.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: a circular drag (or tap to
     step) on the source selector knob, a tap on the power
     rocker, a tap anywhere on the reversing switch panel to
     swing its bars, and taps on the tray samples. Handlers
     live on the persistent SVG root and hit-test by
     coordinates, so the rAF-throttled repaints (which
     replace only the SVG's inner content) never drop a drag
     or its pointer capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const knobDeg=(p,cx,cy)=>Math.atan2(p.x-cx,-(p.y-cy))*180/Math.PI;
  const detentIx=(p,cx,cy)=>Math.max(0,Math.min(4,Math.round((knobDeg(p,cx,cy)+135)/67.5)));
  const inRocker=p=>p.x>=156&&p.x<=208&&p.y>=346&&p.y<=422;
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=480&&p.x<=656&&p.y>=63&&p.y<=145)?Math.floor((p.y-63)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.sampleIx){mountSample(trayHit);return;}
    if(p.x>=236&&p.x<=456&&p.y>=252&&p.y<=452){
      b.rev=!b.rev;paintScene();
      hint.textContent=b.rev
        ?T("انعكس التيار في الملف: المؤشر ينحرف الآن يسار الصفر بالمقدار نفسه، وصفوفك في هذا الوضع تُوسم «عكسي» ويجري استخراجها بمقدار الانحراف نفسه.","The current in the coil is reversed: the needle now deflects to the left of zero by the same amount, and your rows in this position are tagged Reverse and are extracted by the same deflection magnitude.")
        :T("عاد التيار إلى اتجاهه الأصلي: المؤشر ينحرف يمين الصفر، وصفوفك في هذا الوضع تُوسم «أمامي».","The current is back in its original direction: the needle deflects to the right of zero, and your rows in this position are tagged Forward.");
      return;
    }
    if(Math.hypot(p.x-76,p.y-398)<=56)drag={m:"s",moved:false};
    else if(inRocker(p))drag={m:"p"};
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||drag.m!=="s")return;
    const p=svgPt(e);
    const ix=detentIx(p,76,398);
    if(LAB_GALV.src[ix]!==b.srcI){b.srcI=LAB_GALV.src[ix];drag.moved=true;paintSoon();}
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    /* The release point is run through the drag math first (Round 5
       drag audit): a genuine drag whose travel arrives with the
       pointerup itself lands on its detent instead of being read
       as a tap and stepped. */
    if(drag.m==="s"){
      const ix=detentIx(svgPt(e),76,398);
      if(LAB_GALV.src[ix]!==b.srcI){b.srcI=LAB_GALV.src[ix];drag.moved=true;paintSoon();}
    }
    if(drag.m==="s"&&!drag.moved){b.srcI=LAB_GALV.src[(Math.max(0,LAB_GALV.src.indexOf(b.srcI))+1)%5];paintScene();}
    else if(drag.m==="p"&&inRocker(svgPt(e))){
      b.power=!b.power;
      paintScene();
      hint.textContent=b.power
        ?T("شُغّلت الطاقة: مصدر الميكروأمبير يمرّر إعداده المعلن في الجلفانومتر الآن، فاقرأ الانحراف على التدريج وسجّل القراءة.","The power is on: the microampere source now passes its stated setting through the galvanometer, so read the deflection on the scale and record the reading.")
        :T("أُطفئت الطاقة: عادت الإبرة إلى الصفر، والتسجيل متوقف حتى تشغّلها. صفوفك المسجلة محفوظة كما هي.","The power is off: the needle has returned to zero, and recording is paused until you switch it on. Your recorded rows are kept as they are.");
    }
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#galv2Record").onclick=()=>{
    const c=galv2Calc(b);
    if(!c.on){hint.textContent=T("الطاقة مطفأة: شغّل مفتاح الطاقة أولًا حتى يمر تيار المصدر في الجلفانومتر، ثم اقرأ الانحراف وسجّله.","The power is off: switch the power on first so the source current passes through the galvanometer, then read the deflection and record it.");return;}
    if(c.dMag===0){hint.textContent=T("انحراف مقداره صفر لا يضيف قياسًا: اختر إعداد مصدر أعلى، أو راجع مفتاح الطاقة ومفتاح العكس.","A deflection of zero adds no measurement: choose a higher source setting, or check the power switch and the reversing switch.");return;}
    const row={I:b.srcI,d:c.dMag,pol:b.rev?"R":"F"};
    const ix=session.rows.findIndex(rw=>rw.I===row.I&&rw.pol===row.pol);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.I-y.I||(x.pol<y.pol?-1:1));
    b.s2=galvFreshS2();b.s2Set[b.sampleIx]=b.s2;
    paintGalv2Data(session);paintGalv2Stage2(session);
    hint.textContent=T("سُجل الصف في الجدول كما يظهر فيه بالضبط: الانحراف الذي استقرت عليه الإبرة عند أصغر تدريج للأداة (قسم كامل). غيّر إعداد المصدر ببكرته وكرّر القياس.","Row recorded in the table exactly as it appears there: the deflection the needle rested on, at the instrument's least count of one whole division. Change the source setting with its knob and repeat the measurement.");
  };
  paintAll();
}
function paintGalv2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#galv2Data");if(!wrap)return;
  const b=session.bench,rows=session.rows,nd=galvDistinct(session);
  if(!rows.length){wrap.innerHTML=`<p class="small" style="margin:10px 0 0">${T("لا صفوف مسجلة بعد للعينة "+AR(b.sampleIx+1)+": شغّل الطاقة من مفتاح المصدر، واختر إعدادًا ببكرة الاختيار، واقرأ انحراف الإبرة ثم اضغط «تسجيل القراءة».","No rows recorded yet for sample "+(b.sampleIx+1)+": switch the power on at the source switch, choose a setting with the selector knob, read the needle deflection, then press «Record reading».")}</p>`;return;}
  const head=`<th>${T("تيار المصدر المعلن I (µA)","Stated source current I (µA)")}</th><th>${T("الانحراف d (قسم)","Deflection d (div)")}</th><th>${T("وضع مفتاح العكس","Reversing switch position")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.I).toFixed(0)}</td><td dir="ltr">${(+r.d).toFixed(0)}</td><td>${r.pol==="R"?T("عكسي","Reverse"):T("أمامي","Forward")}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول قراءات المرحلة الأولى","Stage 1 readings table")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("رسم المرحلة الأولى واستخراج معامل الجدارة","Stage 1 graph and figure of merit extraction")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  if(nd<4){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(4)+" تيارات مختلفة على الأقل لفتح الرسم واستخراج معامل الجدارة. عندك الآن "+AR(nd)+" من "+AR(4)+".","Record rows at at least 4 different currents to unlock the graph and the figure of merit extraction. You currently have "+nd+" of 4.")}</p>`;
  }else{
    const g=b8Graph(rows,"d","I","g50",T("رسم التيار مقابل انحراف الجلفانومتر مع خط أفضل مطابقة","Scatter graph of current against galvanometer deflection with the best fit line"),T("الانحراف d (قسم)","Deflection d (div)"),T("التيار I (µA)","Current I (µA)"),0,0);
    if(!g||!(g.fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    }else{
      const kL=g.fit.slope;
      const eq="I = "+kL.toFixed(3)+" · d "+(g.fit.inter<0?"-":"+")+" "+Math.abs(g.fit.inter).toFixed(2);
      html+=`
   ${g.svg}
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة: معامل جدارتك المقاس","Slope of the best fit line: your measured figure of merit")}</span><b dir="ltr">${kL.toFixed(3)} µA/div</b></div>
     <div class="lab-xrow"><span>${T("تيار الانحراف الكامل من معامل جدارتك (50 قسمًا)","Full scale current from your figure of merit (50 divisions)")}</span><b dir="ltr">${(50*kL).toFixed(1)} µA</b></div>
     <p class="small" style="margin:4px 0 0">${T("القيمة المقبولة لمعامل الجدارة تبقى مخفية حتى نهاية المرحلة الثانية.","The accepted figure of merit stays hidden until the end of stage 2.")}</p>
   </div>`;
    }
  }
  wrap.innerHTML=html;
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);b.s2=galvFreshS2();b.s2Set[b.sampleIx]=b.s2;paintGalv2Data(session);paintGalv2Stage2(session);};});
}
function paintGalv2Stage2(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#galv2Stage2");if(!wrap)return;
  const b=session.bench,s2=b.s2;
  let html=`<h3 style="margin-top:16px">${T("المرحلة الثانية: تحويل الجلفانومتر إلى أميتر وفولتميتر","Stage 2: converting the galvanometer into an ammeter and a voltmeter")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  const kL=galvKFit(session);
  if(galvDistinct(session)<4||!kL){
    html+=`<p class="small" style="margin:0">${T("أكمل المرحلة الأولى أولًا لهذه العينة: صفوف عند أربعة تيارات مختلفة على الأقل ومعامل جدارة مستخرج من رسمك، ثم تفتح هذه المرحلة.","Complete stage 1 for this sample first: rows at at least four different currents and a figure of merit extracted from your graph, then this stage unlocks.")}</p>`;
    wrap.innerHTML=html;return;
  }
  const IgL=50*kL;
  const sh=galv2ShVal(s2),rm=galv2RmVal(s2);
  html+=`
   <p class="small" style="margin:0 0 6px">${T("مقاومة ملف الجلفانومتر المعلنة ","Stated galvanometer coil resistance ")}<b dir="ltr">Rg = ${b.Rg} Ω</b>${T(" · معامل جدارتك المقاس "," · your measured figure of merit ")}<b dir="ltr">${kL.toFixed(3)} µA/div</b>${T(" · تيار الانحراف الكامل من قياسك "," · full scale current from your measurement ")}<b dir="ltr">Ig = ${IgL.toFixed(1)} µA</b></p>
   <p class="small" style="margin:0 0 6px">${T("المطلوب: أميتر مداه ","Required: an ammeter of range ")}<b dir="ltr">${LAB_GALV.rangeA} A</b>${T(" بشانت على التوازي، وفولتميتر مداه "," with a shunt in parallel, and a voltmeter of range ")}<b dir="ltr">${LAB_GALV.rangeV} V</b>${T(" بمضاعف على التوالي. احسب القيمتين من معامل جدارتك، ثم اضبطهما على عجلات صندوقي المقاومات العشرية في المشهد: المس العجلة لتدويرها خطوة، أو اسحبها بحركة دائرية لضبطها مباشرة."," with a multiplier in series. Work the two values out from your figure of merit, then set them on the dials of the two decade resistance boxes in the scene: tap a dial to step it, or drag it in a circle to set it directly.")}</p>
   <p class="small" dir="ltr" style="margin:0 0 4px">Rsh = Ig·Rg / (${LAB_GALV.rangeA} − Ig) · Rm = ${LAB_GALV.rangeV} / Ig − Rg</p>
   <div class="lab-scene" id="galv2ConvScene" dir="ltr"><svg id="galv2ConvSvg" viewBox="0 0 720 ${s2.fitted?650:470}" role="img" aria-label="${T("لوحة التحويل وصندوقا المقاومات العشرية: الشنت على التوازي مع ملف الجلفانومتر والمضاعف على التوالي معه، وأربع عجلات عشرية في كل صندوق","The conversion panel and the two decade resistance boxes: the shunt in parallel with the galvanometer coil and the multiplier in series with it, with four decade dials in each box")}"></svg></div>`;
  if(!s2.fitted){
    html+=`
   <button class="btn primary block" id="g50Fit" style="margin-top:12px;min-height:52px">${T("تركيب الشنت والمضاعف واختبار العدّادين","Fit the shunt and multiplier and test the meters")}</button>
   <p class="small lab-hint" id="g50Hint"></p>`;
  }else{
    html+=`
   <p class="small" style="margin:10px 0 6px">${T("رُكّب الشنت ","The fitted shunt is ")}<b dir="ltr">${galv2FmtR(sh)} Ω</b>${T(" والمضاعف "," and the fitted multiplier is ")}<b dir="ltr">${galv2FmtR(rm)} Ω</b>${T(". اختبار التيار عند "," · the current test is at ")}<b dir="ltr">${LAB_GALV.testA} A</b>${T(" واختبار الجهد عند "," and the voltage test at ")}<b dir="ltr">${LAB_GALV.testV} V</b>${T(". التقط قراءة كل اختبار من إبرتيه بالزر الخاص به.",". Capture each test's reading from its two needles with its own button.")}</p>
   <div class="ctlrow" style="margin-top:8px">
     <button class="btn ${s2.capA?"ghost":"amber"}" id="g50CapA" style="flex:1;min-height:52px">${s2.capA?T("قراءة اختبار التيار الملتقطة: ","Captured current test reading: ")+s2.capA.d+" div · "+s2.capA.ref.toFixed(2)+" A":T("التقاط قراءة اختبار التيار من الإبر","Capture the current test reading from the needles")}</button>
     <button class="btn ${s2.capV?"ghost":"amber"}" id="g50CapV" style="flex:1;min-height:52px">${s2.capV?T("قراءة اختبار الجهد الملتقطة: ","Captured voltage test reading: ")+s2.capV.d+" div · "+s2.capV.ref.toFixed(1)+" V":T("التقاط قراءة اختبار الجهد من الإبر","Capture the voltage test reading from the needles")}</button>
   </div>
   <div class="ctlrow" style="margin-top:10px">
     <button class="btn primary" id="g50Compare" style="flex:1;min-height:52px">${T("مقارنة العدّادين المحوّلين بالمرجعيين","Compare the converted meters with the references")}</button>
     <button class="btn ghost" id="g50Refit" style="min-height:52px">${T("تعديل قيمتي الصندوقين","Change the two box values")}</button>
   </div>
   <p class="small lab-hint" id="g50Hint2"></p>`;
  }
  const res=s2.res;
  if(s2.compared&&res){
    html+=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("معامل جدارتك المقاس","Your measured figure of merit")}</span><b dir="ltr">${res.kL.toFixed(3)} µA/div</b></div>
     <div class="lab-xrow"><span>${T("معامل الجدارة المقبول","Accepted figure of merit")}</span><b dir="ltr">${b.kFig.toFixed(2)} µA/div</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ معامل جدارتك","Percentage error of your figure of merit")}</span><b dir="ltr">${res.kErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("شنتك المحسوب / الشنت الصحيح","Your calculated shunt / the correct shunt")}</span><b dir="ltr">${galv2FmtR(res.sh)} Ω / ${res.shCorr.toFixed(5)} Ω</b></div>
     <div class="lab-xrow"><span>${T("مضاعفك المحسوب / المضاعف الصحيح","Your calculated multiplier / the correct multiplier")}</span><b dir="ltr">${galv2FmtR(res.rm)} Ω / ${res.rmCorr.toFixed(0)} Ω</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب قراءة الأميتر المحوّل: (الانحراف ÷ 50) × مدى الأميتر","Computation step for the converted ammeter reading: (deflection ÷ 50) × ammeter range")}</span><b dir="ltr">(${res.dA} ÷ 50) × ${LAB_GALV.rangeA} A = ${res.convA.toFixed(2)} A</b></div>
     <div class="lab-xrow"><span>${T("قراءة أميتر العدة عند التيار نفسه","Kit ammeter reading at the same current")}</span><b dir="ltr">${res.refA.toFixed(2)} A</b></div>
     <div class="lab-xrow"><span>${T("نسبة فرق الأميتر المحوّل","Percentage difference of the converted ammeter")}</span><b dir="ltr">${res.diffA.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب قراءة الفولتميتر المحوّل: (الانحراف ÷ 50) × مدى الفولتميتر","Computation step for the converted voltmeter reading: (deflection ÷ 50) × voltmeter range")}</span><b dir="ltr">(${res.dV} ÷ 50) × ${LAB_GALV.rangeV} V = ${res.convV.toFixed(1)} V</b></div>
     <div class="lab-xrow"><span>${T("قراءة فولتميتر العدة عند الجهد نفسه","Kit voltmeter reading at the same voltage")}</span><b dir="ltr">${res.refV.toFixed(1)} V</b></div>
     <div class="lab-xrow"><span>${T("نسبة فرق الفولتميتر المحوّل","Percentage difference of the converted voltmeter")}</span><b dir="ltr">${res.diffV.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="g50Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  }
  wrap.innerHTML=html;
  const svg=wrap.querySelector("#galv2ConvSvg");
  if(svg)svg.innerHTML=galv2ConvSceneInner(session);
  /* The decade dials: active only while the boxes are
     unfitted. A tap steps a dial by one digit; a circular
     drag sets it by angle (30 degrees per digit over the
     -135 to +135 sweep). The scene repaints on release, so
     a drag is never dropped by a repaint. */
  if(svg&&!s2.fitted){
    const dials=[];
    for(let i=0;i<4;i++)dials.push({cx:75+i*74,cy:392,set:"shD",ix:i});
    for(let i=0;i<4;i++)dials.push({cx:415+i*74,cy:392,set:"rmD",ix:i});
    let dDrag=null;
    const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*(s2.fitted?650:470)};};
    const dialDeg=(p,d)=>{let a=Math.atan2(p.x-d.cx,-(p.y-d.cy))*180/Math.PI;if(a>135)a=135;if(a<-135)a=-135;return Math.max(0,Math.min(9,Math.round((a+135)/30)));};
    svg.addEventListener("pointerdown",e=>{
      const p=svgPt(e);
      const d=dials.find(dd=>Math.hypot(p.x-dd.cx,p.y-dd.cy)<=30);
      if(!d)return;
      dDrag={d:d,moved:false};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
    });
    svg.addEventListener("pointermove",e=>{
      if(!dDrag)return;
      const dg=dialDeg(svgPt(e),dDrag.d);
      if(dg!==s2[dDrag.d.set][dDrag.d.ix]){s2[dDrag.d.set][dDrag.d.ix]=dg;dDrag.moved=true;}
    });
    svg.addEventListener("pointerup",e=>{
      if(!dDrag)return;
      /* The release point is run through the drag math first
         (Round 5 drag audit), so a genuine drag landing with the
         pointerup itself is not read as a tap. */
      const dg=dialDeg(svgPt(e),dDrag.d);
      if(dg!==s2[dDrag.d.set][dDrag.d.ix]){s2[dDrag.d.set][dDrag.d.ix]=dg;dDrag.moved=true;}
      if(!dDrag.moved)s2[dDrag.d.set][dDrag.d.ix]=(s2[dDrag.d.set][dDrag.d.ix]+1)%10;
      dDrag=null;
      paintGalv2Stage2(session);
    });
    svg.addEventListener("pointercancel",()=>{dDrag=null;});
  }
  if(!s2.fitted){
    const hint=wrap.querySelector("#g50Hint");
    const fitBtn=wrap.querySelector("#g50Fit");
    if(fitBtn)fitBtn.onclick=()=>{
      if(!(sh>0)){hint.textContent=T("صندوق الشنت ما زال على الصفر: اضبط عجلاته أولًا على قيمتك المحسوبة للشنت بالأوم.","The shunt box is still at zero: set its dials first to your calculated shunt value in ohms.");return;}
      if(!(rm>0)){hint.textContent=T("صندوق المضاعف ما زال على الصفر: اضبط عجلاته أولًا على قيمتك المحسوبة للمضاعف بالأوم.","The multiplier box is still at zero: set its dials first to your calculated multiplier value in ohms.");return;}
      const IgA=LAB_GALV.testA*(sh/(b.Rg+sh))*1e6;
      const IgV=(LAB_GALV.testV/(b.Rg+rm))*1e6;
      s2.dA=Math.round(IgA/b.kFig);
      s2.dV=Math.round(IgV/b.kFig);
      s2.fitted=true;s2.compared=false;s2.res=null;s2.capA=null;s2.capV=null;
      paintGalv2Stage2(session);
    };
    return;
  }
  const hint2=wrap.querySelector("#g50Hint2");
  const capABtn=wrap.querySelector("#g50CapA"),capVBtn=wrap.querySelector("#g50CapV");
  if(capABtn)capABtn.onclick=()=>{
    /* Capture = the two needles as they stand, each at its
       own instrument's least count: the converted meter's
       whole-division deflection and the kit ammeter's
       0.02 A display. Stored exactly as captured. */
    s2.capA={d:s2.dA,ref:elecRoundI(LAB_GALV.testA)};
    paintGalv2Stage2(session);
  };
  if(capVBtn)capVBtn.onclick=()=>{
    s2.capV={d:s2.dV,ref:elecRoundV(LAB_GALV.testV)};
    paintGalv2Stage2(session);
  };
  wrap.querySelector("#g50Refit").onclick=()=>{s2.fitted=false;s2.compared=false;s2.res=null;s2.capA=null;s2.capV=null;paintGalv2Stage2(session);};
  wrap.querySelector("#g50Compare").onclick=()=>{
    if(!s2.capA){hint2.textContent=T("التقط قراءة اختبار التيار من إبرتيه أولًا بالزر الخاص به.","Capture the current test reading from its two needles first, with its own button.");return;}
    if(!s2.capV){hint2.textContent=T("التقط قراءة اختبار الجهد من إبرتيه أولًا بالزر الخاص به.","Capture the voltage test reading from its two needles first, with its own button.");return;}
    const dA=s2.capA.d,refA=s2.capA.ref,dV=s2.capV.d,refV=s2.capV.ref;
    const kLf=galvKFit(session);
    const IgTrue=50*b.kFig*1e-6;
    const shCorr=IgTrue*b.Rg/(LAB_GALV.rangeA-IgTrue),rmCorr=LAB_GALV.rangeV/IgTrue-b.Rg;
    const convA=dA/50*LAB_GALV.rangeA,convV=dV/50*LAB_GALV.rangeV;
    const diffA=Math.abs(convA-refA)/refA*100,diffV=Math.abs(convV-refV)/refV*100;
    const kErr=Math.abs(kLf-b.kFig)/b.kFig*100;
    const score=Math.max(0,Math.min(100,Math.round(100-(kErr+diffA+diffV)/3)));
    s2.res={kL:kLf,kErr:kErr,sh:sh,rm:rm,shCorr:shCorr,rmCorr:rmCorr,dA:dA,convA:convA,refA:refA,diffA:diffA,dV:dV,convV:convV,refV:refV,diffV:diffV,score:score};
    s2.compared=true;
    paintGalv2Stage2(session);
  };
  if(s2.compared&&res){
    const fb=wrap.querySelector("#g50Finish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "قست معامل جدارة الجلفانومتر من قراءاتك أنت: مررت تيارات معلومة من مصدر معلن بالميكروأمبير وقرأت انحرافاتها بالأقسام، فجاء ميل رسم التيار مقابل الانحراف "+res.kL.toFixed(3)+" ميكروأمبير لكل قسم، مقابل القيمة المقبولة "+b.kFig.toFixed(2)+"، بنسبة خطأ "+res.kErr.toFixed(1)+"٪. ومن قياسك حسبت شانتًا "+galv2FmtR(res.sh)+" أوم لأميتر مداه 1 أمبير (الصحيح "+res.shCorr.toFixed(5)+" أوم) ومضاعفًا "+galv2FmtR(res.rm)+" أوم لفولتميتر مداه 10 فولت (الصحيح "+res.rmCorr.toFixed(0)+" أوم). وعند الاختبار قرأ أميترك المحوّل "+res.convA.toFixed(2)+" أمبير مقابل "+res.refA.toFixed(2)+" أمبير على أميتر العدة (فرق "+res.diffA.toFixed(1)+"٪)، وقرأ فولتميترك المحوّل "+res.convV.toFixed(1)+" فولت مقابل "+res.refV.toFixed(1)+" فولت على فولتميتر العدة (فرق "+res.diffV.toFixed(1)+"٪). الشنت على التوازي لأنه يقتطع فائض التيار بعيدًا عن الملف، والمضاعف على التوالي لأنه يقتطع فائض الجهد بعيدًا عنه، وبهذين التركيبين تتحول أداة تقيس الميكروأمبير إلى عدّادات تقيس الأمبير والفولت.",
        "You measured the figure of merit of the galvanometer from your own readings: you passed known currents from a stated microampere source and read their deflections in divisions, and the slope of current against deflection came out as "+res.kL.toFixed(3)+" microamperes per division, against the accepted value of "+b.kFig.toFixed(2)+", a percentage error of "+res.kErr.toFixed(1)+"%. From your measurement you calculated a shunt of "+galv2FmtR(res.sh)+" ohms for an ammeter of range 1 A (the correct value is "+res.shCorr.toFixed(5)+" ohms) and a multiplier of "+galv2FmtR(res.rm)+" ohms for a voltmeter of range 10 V (the correct value is "+res.rmCorr.toFixed(0)+" ohms). At the tests, your converted ammeter read "+res.convA.toFixed(2)+" A against "+res.refA.toFixed(2)+" A on the kit ammeter (a difference of "+res.diffA.toFixed(1)+"%), and your converted voltmeter read "+res.convV.toFixed(1)+" V against "+res.refV.toFixed(1)+" V on the kit voltmeter (a difference of "+res.diffV.toFixed(1)+"%). The shunt goes in parallel because it diverts the excess current away from the coil, and the multiplier goes in series because it drops the excess voltage away from it, and with these two fittings an instrument that measures microamperes becomes meters that measure amperes and volts.");
      completeExp(session.exp,res.score,explain);
    };
  }
}


/* ---------- Exp 50 extraction, standing values and gate mirrors
   (pure reads of the bench state, for the fs50 shell) ---------- */

/* The bench's extraction state on the learner's own rows,
   pure: for each of the three galvanometer samples, its
   recorded row count, its distinct current count, its
   measured figure of merit (the least squares slope of I
   against d through galvKFit's own rule, present once the
   fit is usable), the stage its work has reached through the
   very gates paintGalv2Data and paintGalv2Stage2 apply
   (stage 1 complete at 4 distinct currents with a usable
   fit, then stage 2: boxes set and fitted, both test
   readings captured, the meters compared), and, when the
   comparison is done, the bench's own result for that sample
   (measured figure of merit, its percentage error, the two
   converted meter differences and the score), exactly as the
   compare handler computes them. A sample is done exactly
   when paintGalv2Stage2 shows its extraction and finish
   button. It reads a sample's hidden figure of merit only
   inside the bench's own stored comparison result, the same
   comparison the extraction panel itself states. */
function galvExtract(b){
  if(!b||!b.samples||!b.rowsSet)return {ok:false,samples:[],fitted:null,doneSample:null};
  const per=b.samples.map(function(k,ix){
    const rows=(b.rowsSet[ix]||[]).slice();
    const nd=new Set(rows.map(function(r){return r.I;})).size;
    let kL=null;
    if(rows.length>=2){const f=labFit(rows,"d","I");if(f&&f.slope>0)kL=f.slope;}
    const s2=(b.s2Set&&b.s2Set[ix])||galvFreshS2();
    let stage="s1",done=false;
    if(nd>=4&&kL){
      stage="open";
      if(s2.fitted)stage="fitted";
      if(s2.fitted&&s2.capA&&s2.capV)stage="ready";
      if(s2.compared&&s2.res){stage="done";done=true;}
    }
    const res=(done&&s2.res)?{kL:s2.res.kL,kErr:s2.res.kErr,sh:s2.res.sh,rm:s2.res.rm,dA:s2.res.dA,convA:s2.res.convA,refA:s2.res.refA,diffA:s2.res.diffA,dV:s2.res.dV,convV:s2.res.convV,refV:s2.res.refV,diffV:s2.res.diffV,score:s2.res.score}:null;
    return {ix:ix,rows:rows.length,distinct:nd,kL:kL,stage:stage,done:done,res:res,
      fitted:!!s2.fitted,capA:!!s2.capA,capV:!!s2.capV,compared:!!s2.compared};
  });
  const fitted=per[b.sampleIx||0]||null;
  const doneSample=per.find(function(p){return p.done;})||null;
  return {ok:!!doneSample,samples:per,fitted:fitted,doneSample:doneSample};
}

/* The bench's standing display values, pure: everything the
   scenes themselves state openly for the fitted sample (the
   power state, the stated source setting, the reversing
   switch position, the needle's resting deflection from the
   single model source galv2Calc, the stated coil resistance,
   and the stage 2 box values, fitted state, captured state
   and test deflections, all of which the stage 2 scene draws
   openly), read exactly as the bench computes them. It never
   exposes the fitted sample's hidden figure of merit. */
function galvCalcOf(b){
  const c=galv2Calc(b);
  const s2=b.s2||galvFreshS2();
  return {ix:b.sampleIx||0,on:c.on,srcI:b.srcI,rev:!!b.rev,dMag:c.dMag,dSigned:c.dSigned,Rg:b.Rg,
    sh:galv2ShVal(s2),rm:galv2RmVal(s2),fitted:!!s2.fitted,capA:!!s2.capA,capV:!!s2.capV,compared:!!s2.compared,
    dA:s2.dA||0,dV:s2.dV||0};
}

/* The shipped record gate, pure: mirrors, condition for
   condition and in the shipped order, the refusal logic of
   the Record reading button inside buildGalv2Bench for the
   bench's current state, and returns the name of the gate
   that would refuse the press (or null when the press would
   record). It computes with the bench state only and names
   gates only; it never exposes a hidden value. */
function galvGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  const c=galv2Calc(b);
  if(!c.on)return "off";
  if(c.dMag===0)return "zero";
  return null;
}

/* The shipped stage 2 gates, pure: the fit button's refusal
   logic (a box still at zero refuses, the shunt box named
   first, exactly as its handler checks) and the compare
   button's refusal logic (a missing capture refuses, the
   current test named first), each returning the name of the
   gate that would refuse the press, or null when the press
   would land. */
function galvFitGateKey(b){
  if(!b||!b.s2||b.s2.fitted)return null;
  if(!(galv2ShVal(b.s2)>0))return "sh0";
  if(!(galv2RmVal(b.s2)>0))return "rm0";
  return null;
}
function galvCompareGateKey(b){
  if(!b||!b.s2||!b.s2.fitted||b.s2.compared)return null;
  if(!b.s2.capA)return "nocapA";
  if(!b.s2.capV)return "nocapV";
  return null;
}

/* ---------- Exp 50 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[50]=buildGalv2Bench;
window.ORB_LAB_50={meta:{id:50,engine:"1.0"},
  mount:function(session){return buildGalv2Bench(session);},
  paintData:function(session){return paintGalv2Data(session);},
  extract:galvExtract,calc:galvCalcOf,gateKey:galvGateKey,fitKey:galvFitGateKey,compareKey:galvCompareGateKey};
