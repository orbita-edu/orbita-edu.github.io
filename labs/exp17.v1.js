"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 17 (Kirchhoff's
   laws: a two loop circuit with two stated supplies, E1 = 12 V
   and E2 = 9 V, and three resistors of stated values per set;
   the learner moves a plug-in digital ammeter between the
   three branches and a digital voltmeter's leads between the
   three resistors, captures the six readings of each set from
   the two displays, and from those readings the bench checks
   the junction rule and both loop rules as closure
   percentages, the verdict needing recorded sets on at least
   two different tray sets). This file is the bench code that
   used to live inline in index.html, MOVED here unchanged
   (same constants, generators, gates, tolerances, scoring and
   extraction) and loaded on demand by the small loader in
   index.html the first time a learner enters Experiment 17;
   it is cached by the browser after that first load. The
   single deliberate difference from the inline original is
   text composition only: the bench state line is composed as
   the batch standard three short lines (Step / Recorded /
   Next), every value still read from the same bench state and
   the same session rows. One provably dead helper of the
   inline original is not carried over: kir2Wire, a wire
   painter with zero call sites across index.html and
   labs/*.js (grep-proven before the move); the scene paints
   its wires with its own local painter and kir2Lead.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[17] = buildKirBench) and publishes
   window.ORB_LAB_17 = { meta: { id: 17, engine: "1.0" },
   mount, paintData, extract, calc, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12 and Exp 16 splits: the LAB_DEFS[17] descriptor, with
   its init and instructions (platform registry data; its init
   draws the session's three resistor sets itself with
   kirGenSet and runs only through startBenchLab, which the
   loader wraps, so this module's functions exist by the time
   the bench is built), the theory, quiz and numeric content
   for experiment 17, and the fs17 workspace shell, the
   accordion prep contract and prediction, free play, sound
   and the Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards,
   exactly as the fs16 shell reads its module's functions.
   Shared pieces that stay in the monolith: LAB_KIR, kirGenSet
   and kirSolve (the bench's constants, set generator and
   circuit solver, called by the shell-resident LAB_DEFS[17]
   init as well as by this bench, so they remain monolith
   globals and this module reads them at run time); elecRoundI
   and elecRoundV (the display rounding helpers of the
   electricity benches, called by Experiments 11, 12, 19 and
   50 as well as by this bench); and the shared bench plumbing
   the builder calls at run time (feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, T,
   AR, ri and the LAB_BENCH_BUILDERS registry). No kir2 helper
   (kir2Lead, kir2Post, kir2LCD, kir2Screw, kir2Calc, kir2Meas,
   kir2SceneInner, buildKirBench, kirClosures, paintKirData)
   is called directly by any other experiment's bench
   (grep-proven across index.html and labs/*.js before the
   move: the only outside reference was the registration line
   itself, replaced by a stub); the only cross references are
   the fs17 shell blocks in index.html reading
   window.ORB_LAB_17 at run time, exactly as designed.
   ===================================================================== */

/* ============================================================
   Exp 17: KIRCHHOFF BENCH — FLAGSHIP REBUILD (the Exp 11/12/16
   template). The old schematic board, the analogue kit meters
   and the six typed reading inputs are gone. In their place:
   one composed apparatus scene on the dark lab table — a wired
   board carrying the two-loop circuit between its top and
   bottom junctions, a DIGITAL AMMETER that is a real plug-in
   module: it sits bodily in the break of the branch it
   measures, its LCD showing that branch's current, and the
   breaks it is not in are closed by a brass jumper; a separate
   DIGITAL VOLTMETER on the table whose two test leads move
   across the resistor the learner taps; and a tray of THREE
   resistor sets at the bottom right of the table.
   SINGLE SOURCE OF TRUTH: kirSolve (unchanged above) computes
   the circuit at full precision from the fitted set; rounding
   happens ONLY at the two LCDs, at the standing resolutions
   (ammeter 0.02 A via elecRoundI, voltmeter 0.1 V via
   elecRoundV) — the same values the shipped kirTrueAM /
   kirTrueVM produced, so every captured reading is
   bit-identical to what the old bench's perfect learner
   typed. GENERATOR, GATES AND SCORING UNCHANGED: sets are
   drawn by kirGenSet (R1 and R3 in 5.0 to 10.0 ohm, R2 in
   3.0 to 6.0 ohm, 0.5 ohm steps; E1 = 12 V, E2 = 9 V); a set
   records only after the plug has visited all three branches
   and all six readings have been captured from the displays;
   the verdict still needs recorded sets on at least two
   different tray sets, and the score is still 100 minus the
   mean of the three mean closure percentages, every closure
   computed from the learner's own captured readings.
   SAMPLES RULE: the three tray sets are this bench's samples,
   each drawn from the same generator range and kept clearly
   distinct (at least one resistor differing by 1.0 ohm or
   more); each set keeps its own captured slots and plug path
   on the bench (bench.meas) when the learner switches, and
   every recorded row is tagged with its set and its plug
   path, exactly as the shipped bench tagged its rows.
   RANGES: both meters are single-range BY DESIGN, like Exp
   12: their resolutions are part of this bench's audited
   calibration — the exhaustive audit over all 847
   generatable sets at exactly 0.02 A / 0.1 V granularity
   gives a worst junction closure of 2.08 percent, a worst
   left loop closure of 0.83 percent and a worst right loop
   closure of 1.11 percent, so every generatable set passes
   the verdict on every visible comparison, and a finer range
   would change the audited numbers, not the physics.
   WIRING: the board's fixed runs are straight channels
   between the two rails and the branch posts, every run ends
   inside its own socket ring or terminal, the supplies sit
   in the outer branches with their positive plate toward the
   top junction (the outer currents enter it, the middle
   current leaves it, as the arrows on the board show), and
   the voltmeter's two flexible test leads drape from its
   posts to clips on the wire at the chosen resistor's two
   ends without crossing a device, a display or a label.
   Interaction is direct manipulation only: pointer events
   with pointer capture on the persistent SVG root, hit
   tested by coordinates with the letterboxed conversion of
   Exp 12; repaints replace only the SVG's inner content. */
function kir2Lead(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="5.5" stroke-linecap="round" opacity=".45"/><path d="${d}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>`;
}
function kir2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#kir2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function kir2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function kir2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function kir2Calc(b){
  const s=kirSolve(b.set);
  return {I1:elecRoundI(s.I1),I2:elecRoundI(s.I2),I3:elecRoundI(s.I3),
          V1:elecRoundV(s.VR1),V2:elecRoundV(s.VR2),V3:elecRoundV(s.VR3)};
}
function kir2Meas(b){
  if(!b.meas)b.meas=b.sets.map(()=>({amSeen:{},amPath:[],cap:{}}));
  const m=b.meas[b.setIx];
  if(!m.amSeen[b.amPos]){m.amSeen[b.amPos]=true;if(m.amPath.indexOf(b.amPos)<0)m.amPath.push(b.amPos);}
  b.amSeen=m.amSeen;b.amPath=m.amPath;
  return m;
}
function kir2SceneInner(b){
  const c=kir2Calc(b),R=b.set,m=kir2Meas(b);
  const RED="#cf3a2c",BLK="#23262b",WIRE="#cfd4da";
  const BX={b1:140,b2:360,b3:580};
  const tints=["url(#kir2Samp1)","url(#kir2Samp2)","url(#kir2Samp3)"];
  const bw=d=>`<path d="${d}" fill="none" stroke="${WIRE}" stroke-width="3"/>`;
  /* one branch: rail-to-rail wire, the ammeter break with its
     two socket rings, then the branch components below */
  const branch=(pos,withSupply,E,RLab,RVal)=>{
    const x=BX[pos],fitted=b.amPos===pos;
    let s=bw(`M ${x} 64 V 104`)+bw(`M ${x} 216 V 322`);
    s+=`<circle cx="${x}" cy="104" r="6" fill="#0c0e10" stroke="${fitted?"#eec96a":"#79838e"}" stroke-width="${fitted?2.4:1.6}"/>
        <circle cx="${x}" cy="216" r="6" fill="#0c0e10" stroke="${fitted?"#eec96a":"#79838e"}" stroke-width="${fitted?2.4:1.6}"/>`;
    if(fitted){
      const val=pos==="b1"?c.I1:(pos==="b2"?c.I2:c.I3);
      s+=`<rect x="${x-3}" y="98" width="6" height="16" fill="url(#kir2Steel)" stroke="#14171b" stroke-width=".7"/>
        <rect x="${x-3}" y="206" width="6" height="16" fill="url(#kir2Steel)" stroke="#14171b" stroke-width=".7"/>
        <rect x="${x-82}" y="112" width="164" height="100" rx="11" fill="url(#kir2Body)" stroke="#101216" stroke-width="1.5"/>
        <rect x="${x-82}" y="112" width="164" height="12" rx="6" fill="#ffffff" opacity=".07"/>
        <text x="${x}" y="134" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
        ${kir2LCD(x-66,140,132,val.toFixed(2),"A")}
        <text x="${x}" y="202" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">0 – 3 A · SERIES PLUG</text>`;
    }else{
      s+=`<rect x="${x+9}" y="104" width="7" height="112" rx="3.5" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1"/>
        <line x1="${x}" y1="104" x2="${x+12}" y2="104" stroke="#c99b3a" stroke-width="3"/>
        <line x1="${x}" y1="216" x2="${x+12}" y2="216" stroke="#c99b3a" stroke-width="3"/>`;
    }
    /* current direction: the outer currents enter the top
       junction (up), the middle current leaves it (down) */
    s+=pos==="b2"
      ?`<polygon points="${x},94 ${x-6},80 ${x+6},80" fill="#e8eef4"/>`
      :`<polygon points="${x},74 ${x-6},88 ${x+6},88" fill="#e8eef4"/>`;
    if(withSupply){
      s+=`<line x1="${x-19}" y1="238" x2="${x+19}" y2="238" stroke="${WIRE}" stroke-width="4"/>
        <line x1="${x-10}" y1="250" x2="${x+10}" y2="250" stroke="${WIRE}" stroke-width="6"/>
        <text x="${x-27}" y="243" text-anchor="end" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
        <text x="${x-27}" y="230" text-anchor="end" font-size="10.5" font-weight="700" fill="#b9b09a">${E}</text>`;
    }
    const rY1=withSupply?264:240;
    s+=`<rect x="${x-15}" y="${rY1}" width="30" height="${314-rY1}" rx="8" fill="${tints[b.setIx]}" stroke="#8a7f63" stroke-width="1.2"/>
      <rect x="${x-15}" y="${rY1+6}" width="30" height="6" fill="#b3a586"/>
      <rect x="${x-15}" y="${302}" width="30" height="6" fill="#b3a586"/>
      <rect x="${x-12}" y="${rY1+3}" width="24" height="5" rx="2.5" fill="#ffffff" opacity=".35"/>`;
    s+=pos==="b2"
      ?`<text x="${x+26}" y="282" font-size="11.5" font-weight="700" fill="#ece5d3">${RLab}</text>`
      :`<text x="${x+24}" y="292" font-size="11.5" font-weight="700" fill="#ece5d3">${RLab}</text>`;
    return s;
  };
  /* the voltmeter's test leads: clips on the wire at the two
     ends of the chosen resistor */
  const vmTap={r1:[140,257,140,318],r2:[360,228,360,318],r3:[580,257,580,318]}[b.vmPos];
  const vmLeadR=b.vmPos==="r1"?"M 52 340 C 62 312, 112 282, 134 260"
    :(b.vmPos==="r2"?"M 52 340 C 140 368, 290 356, 322 322 C 336 302, 330 262, 338 234 C 341 230, 350 228, 357 228"
    :"M 52 340 C 220 372, 500 366, 545 300 C 552 282, 540 262, 552 256 C 562 252, 572 254, 578 256");
  const vmLeadB=b.vmPos==="r1"?"M 260 340 C 205 350, 152 338, 141 320"
    :(b.vmPos==="r2"?"M 260 340 C 320 358, 400 346, 376 330 C 368 324, 362 320, 361 318"
    :"M 260 340 C 380 368, 545 356, 574 332 C 579 326, 580 322, 580 319");
  const vmVal=b.vmPos==="r1"?c.V1:(b.vmPos==="r2"?c.V2:c.V3);
  /* the tray of three resistor sets */
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=416+s*40,fitted=s===b.setIx,st=b.sets[s];
    trayRows+=`
    <circle cx="448" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="448" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <rect x="466" y="${cy-8}" width="30" height="16" rx="4" fill="${tints[s]}" stroke="#14171b" stroke-width=".9"/>
      <rect x="502" y="${cy-8}" width="30" height="16" rx="4" fill="${tints[s]}" stroke="#14171b" stroke-width=".9"/>
      <rect x="538" y="${cy-8}" width="30" height="16" rx="4" fill="${tints[s]}" stroke="#14171b" stroke-width=".9"/>
    </g>
    <text x="578" y="${cy+1}" font-size="10.5" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#cfd6dd"}">${st.R1.toFixed(1)} · ${st.R2.toFixed(1)} · ${st.R3.toFixed(1)} Ω</text>
    <text x="578" y="${cy+13}" font-size="8.5" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="428" y="${cy-17}" width="266" height="34" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  return `
   <defs>
    <linearGradient id="kir2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="kir2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="kir2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="kir2Gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/>
    </linearGradient>
    <linearGradient id="kir2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="kir2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eae4d4"/><stop offset="1" stop-color="#c6bb9f"/>
    </linearGradient>
    <linearGradient id="kir2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9e2ea"/><stop offset="1" stop-color="#a7b6c4"/>
    </linearGradient>
    <linearGradient id="kir2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eeddc0"/><stop offset="1" stop-color="#cda87e"/>
    </linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#kir2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="156" cy="452" rx="130" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="562" cy="452" rx="130" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="360" cy="362" rx="320" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="16" y="16" width="688" height="336" rx="10" fill="url(#kir2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${kir2Screw(28,28)}${kir2Screw(692,28)}${kir2Screw(28,340)}${kir2Screw(692,340)}
    <text x="360" y="42" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#b9b09a">${T("دائرة الحلقتين · المصدران: E1 = 12 V و E2 = 9 V","TWO-LOOP CIRCUIT · SUPPLIES: E1 = 12 V, E2 = 9 V")}</text>
    ${bw("M 110 64 H 610 M 110 322 H 610")}
    <circle cx="140" cy="64" r="4" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1"/>
    <circle cx="360" cy="64" r="5.5" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1.2"/>
    <circle cx="580" cy="64" r="4" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1"/>
    <circle cx="140" cy="322" r="4" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1"/>
    <circle cx="360" cy="322" r="5.5" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1.2"/>
    <circle cx="580" cy="322" r="4" fill="url(#kir2Gold)" stroke="#6d5510" stroke-width="1"/>
    ${branch("b1",true,"E1","R1 = "+R.R1.toFixed(1)+" Ω")}
    ${branch("b2",false,"","R2 = "+R.R2.toFixed(1)+" Ω")}
    ${branch("b3",true,"E2","R3 = "+R.R3.toFixed(1)+" Ω")}
    ${b.vmPos==="r1"?`<rect x="116" y="258" width="48" height="62" rx="8" fill="#3ddc74" opacity=".13" stroke="#3ddc74" stroke-width="1.6"/>`:(b.vmPos==="r2"?`<rect x="336" y="234" width="48" height="86" rx="8" fill="#3ddc74" opacity=".13" stroke="#3ddc74" stroke-width="1.6"/>`:`<rect x="556" y="258" width="48" height="62" rx="8" fill="#3ddc74" opacity=".13" stroke="#3ddc74" stroke-width="1.6"/>`)}
   </g>
   ${kir2Lead(vmLeadR,RED)}
   ${kir2Lead(vmLeadB,BLK)}
   <circle cx="${vmTap[0]}" cy="${vmTap[1]}" r="4.6" fill="none" stroke="#eec96a" stroke-width="2"/>
   <circle cx="${vmTap[2]}" cy="${vmTap[3]}" r="4.6" fill="none" stroke="#eec96a" stroke-width="2"/>
   <g>
    <rect x="12" y="364" width="288" height="156" rx="12" fill="url(#kir2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="12" y="364" width="288" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${kir2Post(52,364,"#c23a2e")}
    ${kir2Post(260,364,"#26292e")}
    <text x="39" y="362" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="273" y="362" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="156" y="394" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${kir2LCD(32,404,248,vmVal.toFixed(1),"V")}
    <text x="156" y="466" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">VOLTAGE</text>
    <text x="156" y="488" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 15 V</text>
    ${kir2Screw(24,508)}${kir2Screw(288,508)}
   </g>
   <g>
    <rect x="420" y="372" width="284" height="156" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="423" y="375" width="278" height="150" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="562" y="393" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("مجموعات المقاومات","RESISTOR SETS")}</text>
    ${trayRows}
   </g>`;
}
function buildKirBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* migration for sessions opened before the rebuild */
  if(!b.sets){
    const sets=[b.set||kirGenSet()];let guard=0;
    while(sets.length<3&&guard++<600){
      const s=kirGenSet();
      if(sets.every(o=>Math.abs(o.R1-s.R1)>=1||Math.abs(o.R2-s.R2)>=1||Math.abs(o.R3-s.R3)>=1))sets.push(s);
    }
    while(sets.length<3)sets.push(kirGenSet());
    b.sets=sets;b.setIx=0;
  }
  if(b.setIx===undefined)b.setIx=0;
  b.set=b.sets[b.setIx];
  if(!b.meas)b.meas=b.sets.map(()=>({amSeen:{},amPath:[],cap:{}}));
  if(!b.amPos)b.amPos="b1";
  if(!b.vmPos)b.vmPos="r1";
  kir2Meas(b);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="kir2State" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="kirScene" dir="ltr"><svg id="kir2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة كيرشوف: لوحة توصيل عليها دائرة حلقتين بمصدرين وثلاث مقاومات، وأميتر رقمي بفيشة يجلس في قطع الفرع الذي يقيسه، وفولتميتر رقمي على الطاولة بسلكي اختبار، وصينية عليها ثلاث مجموعات مقاومات","Kirchhoff bench: a wired board carrying a two loop circuit with two supplies and three resistors, a digital ammeter on a plug sitting in the break of the branch it measures, a digital voltmeter on the table with two test leads, and a tray of three resistor sets")}"></svg></div>
   <div id="kir2Caps" style="margin-top:10px"></div>
   <button class="btn amber block" id="kirRecord" style="margin-top:12px;min-height:52px">${T("تسجيل مجموعة القياس","Record measurement set")}</button>
   <p class="small lab-hint" id="kirHint"></p>
   <div id="kirData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#kirHint");
  const svg=q("#kir2Svg");
  const nmAr={b1:"الفرع الأول",b2:"الفرع الأوسط",b3:"الفرع الثالث"},nmEn={b1:"branch 1",b2:"the middle branch",b3:"branch 3"};
  const capName={I1:T("تيار الفرع الأول I1","Branch 1 current I1"),I2:T("تيار الفرع الأوسط I2","Middle branch current I2"),I3:T("تيار الفرع الثالث I3","Branch 3 current I3"),V1:T("الجهد عبر R1","Voltage across R1"),V2:T("الجهد عبر R2","Voltage across R2"),V3:T("الجهد عبر R3","Voltage across R3")};
  const paintCaps=()=>{
    const wrap=q("#kir2Caps");if(!wrap)return;
    const m=kir2Meas(b),cap=m.cap;
    const unit=k=>k[0]==="I"?" A":" V";
    wrap.innerHTML=`<div class="lab-matrow">${["I1","I2","I3","V1","V2","V3"].map(k=>`<span class="lab-chip${cap[k]!=null?" on":""}">${capName[k]}: <b dir="ltr">${cap[k]!=null?cap[k].toFixed(k[0]==="I"?2:1)+unit(k):"—"}</b></span>`).join("")}</div>
   <p class="small" style="margin:6px 0 0">${T("المس زوج مقبس أي فرع على اللوحة فينتقل الأميتر إليه، ثم المس جسم الأميتر لالتقاط تيار ذلك الفرع. والمس جسم أي مقاومة فتنتقل أسلاك الفولتميتر عبرها، ثم المس جسم الفولتميتر لالتقاط جهدها.","Tap the socket pair of any branch on the board and the ammeter moves into it, then tap the ammeter body to capture that branch's current. Tap the body of any resistor and the voltmeter's leads move across it, then tap the voltmeter body to capture its voltage.")}</p>`;
  };
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=kir2SceneInner(b);
    const st=q("#kir2State");if(!st)return;
    const m=kir2Meas(b),R=b.set;
    const seen=["b1","b2","b3"].filter(p=>m.amSeen[p]),miss=["b1","b2","b3"].filter(p=>!m.amSeen[p]);
    /* Lab System V2: the bench state line is composed as the
       batch standard three short lines (Step / Recorded /
       Next), every value still read from this same bench
       state and the same session rows; the shell styles the
       element with white-space:pre-line. */
    const capN=["I1","I2","I3","V1","V2","V3"].filter(k=>m.cap[k]!=null).length;
    const rowsNow=session.rows||[];
    const distNow=new Set(rowsNow.map(r=>r.setIx)).size;
    const fittedRec=rowsNow.some(r=>r.setIx===b.setIx);
    const verdictOpen=rowsNow.length>=2&&distNow>=2;
    let nextL;
    if(session.finished)nextL=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
    else if(verdictOpen)nextL=T("افتح لوحة الجدول والحكم من شريط الأدوات، واقرأ إغلاقات القاعدتين من قراءاتك، ثم اضغط زر الإنهاء من لوحة الحكم.","Open the table and verdict panel from the tools rail, read the closures of the two rules from your readings, then press the finish button in the verdict panel.");
    else if(miss.length)nextL=T("المس زوج مقبس ","Tap the socket pair of ")+miss.map(p=>LANG==="en"?nmEn[p]:nmAr[p]).join(T(" و "," and "))+T(" على اللوحة ليجلس الأميتر فيه، والتقط تيار كل فرع وهو جالس فيه."," on the board so the ammeter sits in it, and capture each branch's current while it sits there.");
    else if(capN<6)nextL=T("التقط القراءات الناقصة من شاشتي العدادين: المس جسم العداد وهو في موضعه لالتقاط قراءته.","Capture the missing readings from the two meter displays: tap the body of each meter while it is in its position to capture its reading.");
    else if(!fittedRec)nextL=T("اضغط «تسجيل مجموعة القياس» لتسجيل هذه المجموعة بقراءاتها الست الملتقطة.","Press «Record measurement set» to record this set with its six captured readings.");
    else nextL=T("ركّب مجموعة أخرى من الصينية أسفل المشهد وكرر القياسات الست عليها: الحكم يحتاج إلى مجموعتين مسجلتين على مجموعتين مختلفتين.","Fit another set from the tray below the scene and repeat the six measurements on it: the verdict needs two recorded sets on two different sets.");
    st.innerHTML=T("الخطوة: ","Step: ")+T("المجموعة المركبة ","Fitted set ")+"<b>"+(b.setIx+1)+"</b>"+T(" من 3 على الصينية، مقاوماتها المعلنة "," of 3 on the tray, its stated resistors ")+"<b dir=\"ltr\">R1 = "+R.R1.toFixed(1)+" Ω · R2 = "+R.R2.toFixed(1)+" Ω · R3 = "+R.R3.toFixed(1)+" Ω</b>"+T("، والمصدران المعلنان "," and the stated supplies ")+"<b dir=\"ltr\">E1 = 12 V · E2 = 9 V</b>"+T("، والأميتر جالس الآن في "," and the ammeter now sits in ")+"<b>"+(LANG==="en"?nmEn[b.amPos]:nmAr[b.amPos])+"</b>."
      +"\n"+T("المسجل: ","Recorded: ")+T("التقطت ","You have captured ")+"<b>"+capN+"</b>"+T(" من 6 قراءات للمجموعة المركبة، والفروع التي جلس فيها الأميتر "," of 6 readings for the fitted set, and the branches the ammeter has sat in are ")+"<b>"+seen.length+"</b>"+T(" من 3، ومجموعاتك المسجلة "," of 3, and your recorded sets are ")+"<b>"+rowsNow.length+"</b>"+T(" على "," on ")+"<b>"+distNow+"</b>"+T(" من المجموعات المختلفة (المطلوب مجموعتان على مجموعتين مختلفتين)."," different sets (two sets on two different sets are needed).")
      +"\n"+T("التالي: ","Next: ")+nextL;
  };
  const paintAll=()=>{paintScene();paintCaps();paintKirData(session);};
  const mountSet=ix=>{
    if(ix===b.setIx)return;
    b.setIx=ix;b.set=b.sets[ix];kir2Meas(b);
    paintAll();
    hint.textContent=T("رُكّبت مجموعة المقاومات "+AR(ix+1)+" على اللوحة مكان المركبة: العدادان يقيسانها هي الآن، وخانات التقاطها ومسار فيشتها كما تركتهما ("+AR(["I1","I2","I3","V1","V2","V3"].filter(k=>kir2Meas(b).cap[k]!=null).length)+" قراءات ملتقطة لها). قراءات المجموعات الأخرى وصفوفها المسجلة محفوظة كما هي.","Resistor set "+(ix+1)+" is now fitted on the board in place of the previous set: the two meters measure it now, and its capture slots and plug path are as you left them ("+["I1","I2","I3","V1","V2","V3"].filter(k=>kir2Meas(b).cap[k]!=null).length+" readings captured for it). The other sets' readings and recorded rows are kept exactly as they are.");
  };
  const moveAm=pos=>{
    if(pos===b.amPos)return;
    b.amPos=pos;kir2Meas(b);
    paintScene();
    hint.textContent=T("انتقل الأميتر إلى "+nmAr[pos]+": شاشته تعرض تيار هذا الفرع وحده الآن. المس جسم الأميتر لالتقاط قراءته في خانة هذا الفرع.","The ammeter has moved into "+nmEn[pos]+": its display now shows this branch's current alone. Tap the ammeter body to capture its reading into this branch's slot.");
  };
  const captureAM=()=>{
    const c=kir2Calc(b),m=kir2Meas(b);
    const k=b.amPos==="b1"?"I1":(b.amPos==="b2"?"I2":"I3");
    m.cap[k]=c[k];paintCaps();
    hint.textContent=T("التُقطت قراءة الأميتر في خانة "+(LANG==="en"?nmEn[b.amPos]:nmAr[b.amPos])+": "+c[k].toFixed(2)+" أمبير.","Ammeter reading captured into the "+nmEn[b.amPos]+" slot: "+c[k].toFixed(2)+" A.");
  };
  const captureVM=()=>{
    const c=kir2Calc(b),m=kir2Meas(b);
    const k=b.vmPos==="r1"?"V1":(b.vmPos==="r2"?"V2":"V3");
    m.cap[k]=c[k];paintCaps();
    hint.textContent=T("التُقطت قراءة الفولتميتر في خانة الجهد عبر "+(b.vmPos==="r1"?"R1":(b.vmPos==="r2"?"R2":"R3"))+": "+c[k].toFixed(1)+" فولت.","Voltmeter reading captured into the voltage across "+(b.vmPos==="r1"?"R1":(b.vmPos==="r2"?"R2":"R3"))+" slot: "+c[k].toFixed(1)+" V.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates with the letterboxed
     conversion, so repaints (which replace only the SVG's
     inner content) never drop a tap. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=420&&p.x<=704&&p.y>=399&&p.y<=513)?Math.floor((p.y-399)/40):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.setIx){mountSet(trayHit);return;}
    if(p.x>=12&&p.x<=300&&p.y>=364&&p.y<=520){captureVM();return;}
    const BX={b1:140,b2:360,b3:580};
    if(Math.abs(p.x-BX[b.amPos])<=86&&p.y>=106&&p.y<=218){captureAM();return;}
    for(const pos of ["b1","b2","b3"]){
      if(Math.abs(p.x-BX[pos])<=48&&p.y>=92&&p.y<=228){moveAm(pos);return;}
    }
    const RZ={r1:[116,258,164,320],r2:[336,234,384,320],r3:[556,258,604,320]};
    for(const pos of ["r1","r2","r3"]){
      const z=RZ[pos];
      if(p.x>=z[0]&&p.x<=z[2]&&p.y>=z[1]&&p.y<=z[3]){
        if(b.vmPos!==pos){b.vmPos=pos;paintScene();}
        hint.textContent=T("انتقلت أسلاك الفولتميتر عبر "+(pos==="r1"?"R1":(pos==="r2"?"R2":"R3"))+": شاشته تعرض الجهد عبرها الآن. المس جسم الفولتميتر لالتقاط قراءته في خانة هذه المقاومة.","The voltmeter's leads have moved across "+(pos==="r1"?"R1":(pos==="r2"?"R2":"R3"))+": its display now shows the voltage across it. Tap the voltmeter body to capture its reading into this resistor's slot.");
        return;
      }
    }
  });
  q("#kirRecord").onclick=()=>{
    const m=kir2Meas(b);
    const missB=["b1","b2","b3"].filter(p=>!m.amSeen[p]);
    if(missB.length){
      hint.textContent=T("لا يمكن تسجيل المجموعة بعد: فيشة الأميتر لم تجلس في "+missB.map(p=>nmAr[p]).join(" ولا ")+" في هذه المجموعة. المس زوج مقبس كل فرع ناقص على اللوحة واقرأ تياره وهو جالس فيه، ثم حاول التسجيل من جديد.",
        "The set cannot be recorded yet: the ammeter plug has not sat in "+missB.map(p=>nmEn[p]).join(" or ")+" in this set. Tap the socket pair of each missing branch on the board, read its current while the plug sits there, then try recording again.");
      return;
    }
    const missC=["I1","I2","I3","V1","V2","V3"].filter(k=>m.cap[k]==null);
    if(missC.length){
      hint.textContent=T("قبل تسجيل المجموعة التقط من الشاشتين: ","Before recording the set, capture from the two displays: ")+missC.map(k=>capName[k]).join(T("، ", ", "))+T(". المس جسم العداد المطلوب وهو في موضعه للالتقاط.",". Tap the body of the needed meter while it is in its position to capture.");
      return;
    }
    const row={setIx:b.setIx,R1:b.set.R1,R2:b.set.R2,R3:b.set.R3,
      I1:m.cap.I1,I2:m.cap.I2,I3:m.cap.I3,V1:m.cap.V1,V2:m.cap.V2,V3:m.cap.V3,
      path:(m.amPath||["b1","b2","b3"]).slice()};
    const ix=session.rows.findIndex(rw=>rw.setIx===row.setIx);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    b.meas[b.setIx]={amSeen:{},amPath:[],cap:{}};kir2Meas(b);
    paintAll();
    hint.textContent=T("سُجلت مجموعة القياس في الجدول بقراءاتك الست الملتقطة من الشاشتين. ركّب مجموعة أخرى من الصينية وكرر القياس عليها: الحكم يحتاج إلى مجموعتين مسجلتين على مجموعتين مختلفتين.","The measurement set is recorded in the table with your six readings captured from the two displays. Fit another set from the tray and repeat the measurement on it: the verdict needs recorded sets on two different sets.");
  };
  paintAll();
}
function kirClosures(r){
  return {
    j:Math.abs(r.I1+r.I3-r.I2)/r.I2*100,
    l1:Math.abs(r.V1+r.V2-LAB_KIR.E1)/LAB_KIR.E1*100,
    l2:Math.abs(r.V3+r.V2-LAB_KIR.E2)/LAB_KIR.E2*100
  };
}
function paintKirData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#kirData");if(!wrap)return;
  const rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  let html=`<h3 style="margin-top:14px">${T("مجموعات القياس المسجلة","Recorded measurement sets")}</h3>
   <table class="tt"><thead><tr><th>${T("مجموعة الصينية","Tray set")}</th><th>${T("المقاومات المعلنة R1 · R2 · R3 (أوم)","Stated resistors R1 · R2 · R3 (Ω)")}</th><th>${T("تياراتك I1 · I2 · I3 (أمبير)","Your currents I1 · I2 · I3 (A)")}</th><th>${T("جهودك V1 · V2 · V3 (فولت)","Your voltages V1 · V2 · V3 (V)")}</th><th>${T("مسار الأميتر","Ammeter path")}</th><th></th></tr></thead><tbody>
   ${rows.map((r,i)=>`<tr><td dir="ltr">${(r.setIx!=null?r.setIx+1:"·")}</td><td dir="ltr">${r.R1.toFixed(1)} · ${r.R2.toFixed(1)} · ${r.R3.toFixed(1)}</td><td dir="ltr">${(+r.I1).toFixed(2)} · ${(+r.I2).toFixed(2)} · ${(+r.I3).toFixed(2)}</td><td dir="ltr">${(+r.V1).toFixed(1)} · ${(+r.V2).toFixed(1)} · ${(+r.V3).toFixed(1)}</td><td dir="ltr">${r.path?r.path.map(p=>p==="b1"?"B1":(p==="b2"?"B2":"B3")).join(" → "):"·"}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف المجموعة","Delete set")}">${T("حذف","Delete")}</button></td></tr>`).join("")}
   </tbody></table>
   <h3 style="margin-top:14px">${T("لوحة الحكم: قاعدتا كيرشوف من قراءاتك","Verdict panel: Kirchhoff's two rules from your readings")}</h3>`;
  const distinctSets=new Set(rows.map(r=>r.setIx)).size;
  if(rows.length<2||distinctSets<2){
    html+=`<p class="small" style="margin:0">${T("تفتح لوحة الحكم بعد مجموعتين كاملتين على مجموعتين مختلفتين من الصينية على الأقل. عندك الآن "+AR(rows.length)+" مجموعة مسجلة على "+AR(distinctSets)+" من المجموعات المختلفة، والمطلوب مجموعتان على مجموعتين مختلفتين.","The verdict panel unlocks after at least 2 complete sets on two different tray sets. You currently have "+rows.length+" recorded sets on "+distinctSets+" different sets, and the verdict needs sets on two different sets.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const cls=rows.map(kirClosures);
    const meanJ=cls.reduce((s,c)=>s+c.j,0)/cls.length;
    const meanL1=cls.reduce((s,c)=>s+c.l1,0)/cls.length;
    const meanL2=cls.reduce((s,c)=>s+c.l2,0)/cls.length;
    const meanAll=(meanJ+meanL1+meanL2)/3;
    const score=Math.max(0,Math.min(100,Math.round(100-meanAll)));
    html+=`
   <table class="tt"><thead><tr><th>${T("المجموعة","Set")}</th><th>${T("إغلاق قاعدة العقدة: فرق I1 + I3 عن I2 (%)","Junction rule closure: difference of I1 + I3 from I2 (%)")}</th><th>${T("إغلاق الحلقة اليسرى: فرق V1 + V2 عن E1 (%)","Left loop closure: difference of V1 + V2 from E1 (%)")}</th><th>${T("إغلاق الحلقة اليمنى: فرق V3 + V2 عن E2 (%)","Right loop closure: difference of V3 + V2 from E2 (%)")}</th></tr></thead><tbody>
   ${cls.map((c,i)=>`<tr><td dir="ltr">${rows[i].setIx!=null?rows[i].setIx+1:i+1}</td><td dir="ltr">${c.j.toFixed(1)}</td><td dir="ltr">${c.l1.toFixed(1)}</td><td dir="ltr">${c.l2.toFixed(1)}</td></tr>`).join("")}
   </tbody></table>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط إغلاق قاعدة العقدة (حفظ الشحنة)","Mean junction rule closure (charge conservation)")}</span><b dir="ltr">${meanJ.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("متوسط إغلاق الحلقة اليسرى (حفظ الطاقة)","Mean left loop closure (energy conservation)")}</span><b dir="ltr">${meanL1.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("متوسط إغلاق الحلقة اليمنى (حفظ الطاقة)","Mean right loop closure (energy conservation)")}</span><b dir="ltr">${meanL2.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("متوسط فروق الإغلاق الثلاثة","Mean of the three closure differences")}</span><b dir="ltr">${meanAll.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("الحكم","Verdict")}</span><b>${meanAll<=5?T("القاعدتان متحققتان من قراءاتك في حدود دقة العدادين","Both rules hold from your readings within the accuracy of the two meters"):T("الفروق أكبر من دقة العدادين: أعد قياس أضعف مجموعة","The differences exceed the accuracy of the two meters: remeasure the weakest set")}</b></div>
   </div>
   <button class="btn primary block" id="kirFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#kirFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "تحققت من قاعدتي كيرشوف بقراءاتك أنت على "+AR(rows.length)+" مجموعات مقاومات مختلفة، فنقلت الأميتر بين الفروع الثلاثة وقرأت التيارات، ونقلت الفولتميتر بين المقاومات الثلاث وقرأت الجهود. قاعدة العقدة أغلقت بمتوسط فرق "+meanJ.toFixed(1)+"٪ بين مجموع التيارين الداخلين I1 وI3 والتيار الخارج I2، وهو وجه حفظ الشحنة عند العقدة. والحلقة اليسرى أغلقت بمتوسط "+meanL1.toFixed(1)+"٪ بين مجموع V1 وV2 والمصدر E1، والحلقة اليمنى بمتوسط "+meanL2.toFixed(1)+"٪ بين مجموع V3 وV2 والمصدر E2، وهما وجه حفظ الطاقة حول كل حلقة. ومتوسط الفروق الثلاثة "+meanAll.toFixed(1)+"٪ هو أساس نتيجتك، وهو في حدود ما تسمح به دقة عرض العدادين الرقميين حين تُلتقط قراءاتهما بهدوء من شاشتيهما.",
        "You verified Kirchhoff's two rules with your own readings on "+rows.length+" different resistor sets, moving the ammeter between the three branches to read the currents and the voltmeter between the three resistors to read the voltages. The junction rule closed with a mean difference of "+meanJ.toFixed(1)+"% between the sum of the two entering currents I1 and I3 and the leaving current I2, which is the face of charge conservation at the junction. The left loop closed with a mean of "+meanL1.toFixed(1)+"% between the sum V1 plus V2 and the supply E1, and the right loop with a mean of "+meanL2.toFixed(1)+"% between the sum V3 plus V2 and the supply E2, the two faces of energy conservation around each loop. The mean of the three differences, "+meanAll.toFixed(1)+"%, is the basis of your result, and it lies within what the accuracy of the two digital displays allows when their readings are captured calmly from their screens.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintKirData(session);};});
}

/* The shipped verdict computation, pure: from the learner's
   own recorded rows it applies exactly the gates and the
   arithmetic paintKirData applies (at least two recorded
   sets on at least two different tray sets, the closure of
   each rule per set by kirClosures, the three means and
   their mean, and the score as 100 minus that mean, clamped
   and rounded) and returns them. The verdict text and the
   finish flow stay in paintKirData itself; this mirror
   exists so the shell and tests can read the same numbers
   without painting. */
function kirExtract(rows){
  rows=rows||[];
  const distinct=new Set(rows.map(r=>r.setIx)).size;
  const cls=rows.map(kirClosures);
  if(rows.length<2||distinct<2)return {ok:false,reason:rows.length<2?"rows":"sets",n:rows.length,distinct:distinct,cls:cls};
  const meanJ=cls.reduce((s,c)=>s+c.j,0)/cls.length;
  const meanL1=cls.reduce((s,c)=>s+c.l1,0)/cls.length;
  const meanL2=cls.reduce((s,c)=>s+c.l2,0)/cls.length;
  const meanAll=(meanJ+meanL1+meanL2)/3;
  return {ok:true,n:rows.length,distinct:distinct,cls:cls,
    meanJ:meanJ,meanL1:meanL1,meanL2:meanL2,meanAll:meanAll,
    score:Math.max(0,Math.min(100,Math.round(100-meanAll))),within:meanAll<=5};
}

/* The bench's standing display values, pure: the six values
   the two LCDs show for the fitted set, rounded only at
   display exactly as kir2Calc rounds them. */
function kirCalcOf(b){
  return kir2Calc(b);
}

/* The shipped record gates, pure: mirrors, condition for
   condition, the refusal logic of the record button inside
   buildKirBench for the bench's current state, and returns
   the name of the gate that would refuse the press (or null
   when the press would record). The plug counts as having
   sat in the branch it currently sits in, exactly as
   kir2Meas marks it on every paint. It computes with the
   bench state only and names gates only; it never exposes a
   hidden value. */
function kirGateKey(session){
  const b=session.bench;if(!b||!b.meas)return null;
  const m=b.meas[b.setIx];if(!m)return null;
  const seen={};
  Object.keys(m.amSeen||{}).forEach(k=>{seen[k]=true;});
  seen[b.amPos]=true;
  if(["b1","b2","b3"].some(p=>!seen[p]))return "plug";
  if(["I1","I2","I3","V1","V2","V3"].some(k=>m.cap[k]==null))return "capture";
  return null;
}

/* ---------- Exp 17 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[17]=buildKirBench;
window.ORB_LAB_17={meta:{id:17,engine:"1.0"},
  mount:function(session){return buildKirBench(session);},
  paintData:function(session){return paintKirData(session);},
  extract:kirExtract,calc:kirCalcOf,gateKey:kirGateKey};
