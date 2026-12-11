"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 12 (series and
   parallel connections: each resistor of a fitted pair measured
   alone by the Ohm's law method from the learner's own meter
   readings, then the pair wired in series, where the voltmeter
   moves between three positions and the voltage split is
   checked, and in parallel, where the ammeter moves between
   three positions and the branch currents are read; the
   extraction compares the measured totals in both connections
   with the values computed from the learner's own individual
   measurements). This file is the bench code that used to live
   inline in index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 12; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line is composed as the batch standard
   three short lines (Step / Recorded / Next), every value still
   read from the same bench state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[12] = buildSPBench) and publishes
   window.ORB_LAB_12 = { meta: { id: 12, engine: "1.0" }, mount,
   paintData, extract, calc, genPair, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11
   split: the LAB_DEFS[12] descriptor, with its init and
   instructions (platform registry data; its init draws the
   session's first pair itself with ri and runs only through
   startBenchLab, which the loader wraps, so this module's
   functions exist by the time the bench is built), the theory,
   quiz and numeric content for experiment 12, and the fs12
   workspace shell, the accordion prep contract and prediction,
   free play, sound and the Orbi guidance blocks, which read
   this module's functions at run time behind their existing
   typeof guards, exactly as the fs11 shell reads its module's
   functions. Shared pieces that stay in the monolith:
   elecRoundI and elecRoundV (the display rounding helpers of
   the electricity benches, called by Experiments 11 and 19 as
   well as by this bench's sp2Calc, so they remain monolith
   globals and this module reads them at run time); and the
   shared bench plumbing the builder calls at run time
   (feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, T, AR, ri and the LAB_BENCH_BUILDERS registry).
   No SP helper (spIndR, sp2GenPair, sp2Calc, sp2Post, sp2Wire,
   sp2Lead, sp2LCD, sp2Screw, sp2SceneInner, buildSPBench,
   paintSPData) is called directly by any other experiment's
   bench (grep-proven across index.html and labs/*.js before
   the move: the only outside reference is the registration
   line itself, replaced by a stub); the only cross references
   are the fs12 shell blocks in index.html reading
   window.ORB_LAB_12 at run time, exactly as designed.
   ===================================================================== */

function spIndR(session,k){const row=session.rows.find(r=>r.kind==="ind"&&r.which===k);return row?row.R:null;}
/* ============================================================
   Exp 12: SERIES AND PARALLEL, REBUILT TO THE EXP 11 STANDARD
   (the ohm2 flagship pattern, applied to this bench's own
   apparatus). One SVG scene on the same dark lab table: a DC
   supply whose voltage the learner sets with a circular-drag
   knob (its own LCD shows the set voltage), a digital ammeter
   in the main line, a digital voltmeter on two flexible test
   leads, a mounting board carrying the fitted pair of resistor
   samples, and the connector strip with its brass link whose
   position IS the connection (R1 alone, R2 alone, series,
   parallel) exactly as before.
   SAMPLES (the Exp 11 rule): the bench measures a PAIR of
   resistors, so the tray carries THREE pairs. Pair 1 is the
   pair the standing generator drew for the session in
   LAB_DEFS[12].init (untouched); pairs 2 and 3 are drawn by
   sp2GenPair from the SAME generator space (ri(22,40)/2 for
   each resistor, the second nudged +1.5 when equal, pair sum
   at most 35 ohms) and kept clearly distinct from the pairs
   already on the tray. Each pair keeps its own rows
   (bench.rowsSet; session.rows always points at the fitted
   pair's rows), its own tables and extraction, and completing
   any one pair completes the experiment exactly as before.
   SINGLE SOURCE OF TRUTH: sp2Calc(b) computes the circuit at
   full precision from the bench state (mode, Vset, R1, R2,
   voltmeter and ammeter positions); rounding happens ONLY at
   display, at the standing resolutions (voltmeter 0.1 V via
   elecRoundV, ammeter 0.02 A via elecRoundI) — the same values
   the shipped helpers spTrueVM/spTrueAM produced, so every
   recorded row is bit-identical to what the old bench's
   perfect learner recorded. The record button and the meter
   captures take the pairs shown on the two LCDs; nothing is
   typed anywhere.
   DIRECT MANIPULATION ONLY: circular drag on the supply knob
   (snapped to the standing 0.5 V steps), a tap on a connector
   strip socket pair moves the brass link, a tap on a resistor
   body (or on the A/C board nodes) moves the voltmeter's
   leads in series, a tap on a break module in parallel
   inserts the ammeter there, a tap on a meter body captures
   its displayed reading into the active position's slot, and
   a tap on a tray pair fits it. The voltmeter position in
   series and the ammeter position in parallel are still
   bench.vmPos / bench.amPos, so the model, the gates and the
   extraction are the shipped ones, letter for letter: the
   individual record floor 0.70 A, the series floor 0.42 A,
   the parallel total floor 0.80 A, two rows at different
   settings in each of series and parallel, the score the
   mean of the three percentage differences.
   WIRING: the fixed circuit wires run in right-angle channels
   between the same terminals with the same polarity and
   colours (supply + red -> ammeter + -> board IN; board OUT
   -> supply - black, over the top channel), every wire ends
   inside its own terminal cap, no wire passes flush over a
   cap that is not its own, and +/- marks sit beside the post
   stems. Inside the board the runs are straight channels
   between the board nodes. The two meters' test leads are
   drawn as the flexible leads they are, draping from the tap
   points down to the meter posts without crossing a device,
   a display or a label. */
function sp2GenPair(others){
  let r1=11,r2=12.5,guard=0;
  do{
    r1=ri(22,40)/2;r2=ri(22,40)/2;
    if(r2===r1)r2=r1+1.5;
    guard++;
  }while(guard<600&&(r1+r2>35||(others||[]).some(p=>Math.abs(p[0]-r1)<1.5&&Math.abs(p[1]-r2)<1.5)));
  return [r1,r2];
}
function sp2Calc(b){
  const Rt=b.R1+b.R2,Rp=b.R1*b.R2/(b.R1+b.R2);
  let Vt,It;
  if(b.mode==="r1"){Vt=b.Vset;It=b.Vset/b.R1;}
  else if(b.mode==="r2"){Vt=b.Vset;It=b.Vset/b.R2;}
  else if(b.mode==="series"){
    It=b.Vset/Rt;
    Vt=b.vmPos==="r1"?b.Vset*b.R1/Rt:(b.vmPos==="r2"?b.Vset*b.R2/Rt:b.Vset);
  }else{
    Vt=b.Vset;
    It=b.amPos==="b1"?b.Vset/b.R1:(b.amPos==="b2"?b.Vset/b.R2:b.Vset/Rp);
  }
  return {dispV:elecRoundV(Vt),dispI:elecRoundI(It)};
}
function sp2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#sp2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function sp2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function sp2Lead(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="5.5" stroke-linecap="round" opacity=".45"/><path d="${d}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>`;
}
function sp2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function sp2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function sp2SceneInner(b){
  const c=sp2Calc(b);
  const RED="#cf3a2c",BLK="#23262b";
  const frac=Math.max(0,Math.min(1,b.Vset/15));
  const ka=(-135+270*frac)*Math.PI/180;
  const kx=(76+21*Math.sin(ka)).toFixed(1),ky=(398-21*Math.cos(ka)).toFixed(1);
  let knobTicks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180;
    knobTicks+=`<line x1="${(76+35*Math.sin(a)).toFixed(1)}" y1="${(398-35*Math.cos(a)).toFixed(1)}" x2="${(76+41*Math.sin(a)).toFixed(1)}" y2="${(398-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+24.5*Math.sin(a)).toFixed(1)}" y1="${(398-24.5*Math.cos(a)).toFixed(1)}" x2="${(76+29*Math.sin(a)).toFixed(1)}" y2="${(398-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  const tints=["url(#sp2Samp1)","url(#sp2Samp2)","url(#sp2Samp3)"];
  const pairIx=b.pairIx||0;
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=62+s*28,fitted=s===pairIx;
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <rect x="80" y="${cy-8}" width="40" height="16" rx="4" fill="${tints[s]}" stroke="#14171b" stroke-width=".9"/>
      <rect x="89" y="${cy-8}" width="4.5" height="16" fill="#8a7f63" opacity=".8"/>
      <rect x="106" y="${cy-8}" width="4.5" height="16" fill="#8a7f63" opacity=".8"/>
      <rect x="134" y="${cy-8}" width="40" height="16" rx="4" fill="${tints[s]}" stroke="#14171b" stroke-width=".9"/>
      <rect x="143" y="${cy-8}" width="4.5" height="16" fill="#8a7f63" opacity=".8"/>
      <rect x="160" y="${cy-8}" width="4.5" height="16" fill="#8a7f63" opacity=".8"/>
    </g>
    <text x="188" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّب الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>`;
  }
  /* connector strip inside the board: four socket pairs and
     the brass link in the active pair; the link position is
     b.mode itself */
  const pairCx={r1:350,r2:440,series:530,parallel:620};
  const pairLbl={r1:"R1",r2:"R2",series:T("توالي","Series"),parallel:T("توازي","Parallel")};
  let strip="";
  ["r1","r2","series","parallel"].forEach(k=>{
    const cx=pairCx[k];
    strip+=`${b.mode===k?`<rect x="${cx-25}" y="104" width="50" height="36" rx="7" fill="#3ddc74" opacity=".14"/>`:""}<circle cx="${cx-10}" cy="124" r="4.2" fill="#0b1a21" stroke="#79838e" stroke-width="1.4"/><circle cx="${cx+10}" cy="124" r="4.2" fill="#0b1a21" stroke="#79838e" stroke-width="1.4"/><text x="${cx}" y="137" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cfd6dd">${pairLbl[k]}</text>`;
  });
  const lc=pairCx[b.mode];
  strip+=`<line x1="${lc-10}" y1="116" x2="${lc-10}" y2="123" stroke="#8a6d1f" stroke-width="3.5"/><line x1="${lc+10}" y1="116" x2="${lc+10}" y2="123" stroke="#8a6d1f" stroke-width="3.5"/><rect x="${lc-19}" y="103" width="38" height="13" rx="5" fill="url(#sp2Gold)" stroke="#6d5510" stroke-width="1.2"/><circle cx="${lc}" cy="109.5" r="3" fill="#6d5510"/>`;
  /* board circuit: nodes A(340) B(500) C(660) on the y=170
     row; the runs between them follow b.mode */
  const bw=(d)=>`<path d="${d}" fill="none" stroke="#cfd4da" stroke-width="3"/>`;
  const resBody=(x,y,tint,ghost)=>{
    return `<g opacity="${ghost?0.32:1}"><rect x="${x}" y="${y-13}" width="70" height="26" rx="8" fill="${tint}" stroke="#8a7f63" stroke-width="1.2"/><rect x="${x+4}" y="${y-13}" width="9" height="26" fill="#b3a586"/><rect x="${x+57}" y="${y-13}" width="9" height="26" fill="#b3a586"/><rect x="${x+28}" y="${y-13}" width="10" height="26" fill="#a3987c" opacity=".75"/><rect x="${x+3}" y="${y-10}" width="64" height="6" rx="3" fill="#ffffff" opacity=".35"/></g>`;
  };
  const node=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="url(#sp2Gold)" stroke="#6d5510" stroke-width="1"/>`;
  let circuit="";
  if(b.mode==="r1"){
    circuit=bw("M 290 170 H 380")+bw("M 450 170 H 690")+resBody(380,170,tints[pairIx],false)+resBody(540,170,tints[pairIx],true);
  }else if(b.mode==="r2"){
    circuit=bw("M 290 170 H 540")+bw("M 610 170 H 690")+resBody(380,170,tints[pairIx],true)+resBody(540,170,tints[pairIx],false);
  }else if(b.mode==="series"){
    circuit=bw("M 290 170 H 380")+bw("M 450 170 H 540")+bw("M 610 170 H 690")+resBody(380,170,tints[pairIx],false)+resBody(540,170,tints[pairIx],false);
  }else{
    circuit=bw("M 290 170 H 380")+bw("M 450 170 H 690")+bw("M 340 170 V 215 H 540")+bw("M 610 215 H 660 V 170")+resBody(380,170,tints[pairIx],false)+resBody(540,215,tints[pairIx],false);
  }
  /* in the individual modes the resistor that is out of the
     circuit is replaced by a plain jumper wire, drawn over
     its ghosted body so the bypass reads at a glance */
  if(b.mode==="r1")circuit+=bw("M 500 170 H 660");
  else if(b.mode==="r2")circuit+=bw("M 340 170 H 500");
  circuit+=node(340,170)+node(500,170)+node(660,170);
  if(b.mode==="parallel")circuit+=node(340,215)+node(660,215);
  circuit+=`<text x="340" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#b9b09a">A</text><text x="500" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#b9b09a">B</text><text x="660" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#b9b09a">C</text>`;
  circuit+=`<text x="415" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">R1</text>`;
  circuit+=b.mode==="parallel"
    ?`<text x="575" y="245" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">R2</text>`
    :`<text x="575" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">R2</text>`;
  /* break modules (parallel only): socket pairs in the total
     line, branch 1 and branch 2; a brass jumper bridges every
     break the ammeter is not inserted in */
  let breaks="";
  if(b.mode==="parallel"){
    const brk=(x1,x2,y,sel,lbl,ly,lx)=>{
      return `<circle cx="${x1}" cy="${y}" r="4.6" fill="#0c0e10" stroke="#c99b3a" stroke-width="1.6"/><circle cx="${x2}" cy="${y}" r="4.6" fill="#0c0e10" stroke="#c99b3a" stroke-width="1.6"/>${sel?"":`<rect x="${x1-3}" y="${y+4}" width="${x2-x1+6}" height="8" rx="4" fill="url(#sp2Gold)" stroke="#6d5510" stroke-width="1"/>`}<text x="${lx!=null?lx:(x1+x2)/2}" y="${ly}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${sel?"#7ee2a0":"#8b96a1"}">${lbl}</text>`;
    };
    breaks=(b.amPos==="total"?`<rect x="292" y="148" width="48" height="44" rx="8" fill="#3ddc74" opacity=".13" stroke="#3ddc74" stroke-width="1.6"/>`:"")
          +(b.amPos==="b1"?`<rect x="531" y="148" width="58" height="52" rx="8" fill="#3ddc74" opacity=".13" stroke="#3ddc74" stroke-width="1.6"/>`:"")
          +(b.amPos==="b2"?`<rect x="406" y="196" width="92" height="38" rx="8" fill="#3ddc74" opacity=".13" stroke="#3ddc74" stroke-width="1.6"/>`:"")
          +brk(306,326,170,b.amPos==="total",T("الكلي","TOTAL"),160,310)
          +brk(545,575,170,b.amPos==="b1","R1",192)
          +brk(420,450,215,b.amPos==="b2","R2",205,480);
  }
  /* voltmeter tap points by mode and position; red is always
     the left (higher potential) tap */
  let vmTaps;
  if(b.mode==="series")vmTaps=b.vmPos==="r1"?[340,500]:(b.vmPos==="r2"?[500,660]:[340,660]);
  else if(b.mode==="r2")vmTaps=[500,660];
  else vmTaps=[340,660];
  if(b.mode==="r1")vmTaps=[340,500];
  const vmLeadR=`M ${vmTaps[0]} 174 C ${vmTaps[0]+16} 230, 452 234, 492 268`;
  const vmLeadB=`M ${vmTaps[1]} 174 C ${vmTaps[1]+20} 232, 600 240, 628 268`;
  let amLeads="";
  if(b.mode==="parallel"){
    if(b.amPos==="total")amLeads=sp2Lead("M 296 268 C 292 228, 298 202, 306 176",RED)+sp2Lead("M 380 268 C 350 234, 330 206, 326 176",BLK);
    else if(b.amPos==="b1")amLeads=sp2Lead("M 296 268 C 340 260, 470 252, 530 244 L 530 184 L 545 171",RED)+sp2Lead("M 380 268 C 430 258, 540 250, 618 244 L 618 184 L 578 171",BLK);
    else amLeads=sp2Lead("M 296 268 C 330 246, 392 232, 420 221",RED)+sp2Lead("M 380 268 C 440 264, 500 252, 492 234 C 488 226, 470 220, 454 219",BLK);
  }
  const mainWires=b.mode==="parallel"
    ?sp2Wire("M 178 228 L 178 170 L 281 170",RED)
    :sp2Wire("M 178 228 L 221 228 L 221 268 L 296 268",RED)+sp2Wire("M 380 268 L 380 170 L 281 170",RED);
  return `
   <defs>
    <linearGradient id="sp2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="sp2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="sp2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="sp2Gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/>
    </linearGradient>
    <linearGradient id="sp2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="sp2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eae4d4"/><stop offset="1" stop-color="#c6bb9f"/>
    </linearGradient>
    <linearGradient id="sp2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9e2ea"/><stop offset="1" stop-color="#a7b6c4"/>
    </linearGradient>
    <linearGradient id="sp2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eeddc0"/><stop offset="1" stop-color="#cda87e"/>
    </linearGradient>
    <radialGradient id="sp2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#sp2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="338" cy="456" rx="94" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="456" rx="112" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="490" cy="256" rx="210" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="40" y="28" width="240" height="108" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="31" width="234" height="102" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="160" y="47" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("أزواج المقاومات","RESISTOR PAIRS")}</text>
    ${trayRows}
   </g>
   ${mainWires}
   ${sp2Wire("M 699 170 L 699 18 L 28 18 L 28 228 L 44 228",BLK)}
   <g>
    <rect x="290" y="84" width="400" height="166" rx="8" fill="url(#sp2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${sp2Screw(302,96)}${sp2Screw(678,96)}${sp2Screw(302,238)}${sp2Screw(678,238)}
    <rect x="278" y="166" width="14" height="8" fill="url(#sp2Steel)" stroke="#14171b" stroke-width=".8"/>
    <circle cx="281" cy="170" r="8.5" fill="#353a41" stroke="#101216" stroke-width="1.4"/>
    <circle cx="281" cy="170" r="3" fill="#0c0e10"/>
    <circle cx="281" cy="170" r="12" fill="none" stroke="#cf3a2c" stroke-width="1.6"/>
    <text x="281" y="146" text-anchor="middle" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
    <rect x="688" y="166" width="14" height="8" fill="url(#sp2Steel)" stroke="#14171b" stroke-width=".8"/>
    <circle cx="699" cy="170" r="8.5" fill="#26292e" stroke="#101216" stroke-width="1.4"/>
    <circle cx="699" cy="170" r="3" fill="#0c0e10"/>
    <text x="699" y="146" text-anchor="middle" font-size="14" font-weight="700" fill="#d5dbe1">−</text>
    <rect x="310" y="100" width="360" height="42" rx="6" fill="#242a31" stroke="#14171b" stroke-width="1.2"/>
    ${strip}
    ${circuit}
    ${breaks}
   </g>
   ${sp2Lead(vmLeadR,RED)}
   ${sp2Lead(vmLeadB,BLK)}
   ${amLeads}
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#sp2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${sp2Post(44,252,"#26292e")}
    ${sp2Post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2.5" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${sp2LCD(38,292,120,elecRoundV(b.Vset).toFixed(1),"V")}
    <text x="98" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    ${knobTicks}
    <text x="38" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">0</text>
    <text x="114" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">15</text>
    <circle cx="76" cy="398" r="30" fill="url(#sp2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <circle cx="181" cy="352" r="9" fill="#3ddc74" opacity=".30"/>
    <circle cx="181" cy="352" r="5" fill="#3ddc74" stroke="#101216" stroke-width="1"/>
    <text x="181" y="378" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">POWER</text>
   </g>
   <g>
    <rect x="252" y="292" width="172" height="160" rx="12" fill="url(#sp2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="252" y="292" width="172" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${sp2Post(296,292,"#c23a2e")}
    ${sp2Post(380,292,"#26292e")}
    <text x="283" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="393" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="338" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${sp2LCD(268,330,140,c.dispI.toFixed(2),"A")}
    <text x="338" y="390" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">CURRENT</text>
    <text x="338" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 3 A</text>
    ${sp2Screw(264,440)}${sp2Screw(412,440)}
   </g>
   <g>
    <rect x="456" y="292" width="208" height="160" rx="12" fill="url(#sp2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="456" y="292" width="208" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${sp2Post(492,292,"#c23a2e")}
    ${sp2Post(628,292,"#26292e")}
    <text x="479" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="641" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="560" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${sp2LCD(476,330,168,c.dispV.toFixed(1),"V")}
    <text x="560" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">VOLTAGE</text>
    <text x="560" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 15 V</text>
    ${sp2Screw(468,440)}${sp2Screw(652,440)}
   </g>`;
}
function buildSPBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.pairs){b.pairs=[[b.R1,b.R2]];while(b.pairs.length<3)b.pairs.push(sp2GenPair(b.pairs));}
  if(b.pairIx===undefined)b.pairIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.pairIx];
  b.R1=b.pairs[b.pairIx][0];b.R2=b.pairs[b.pairIx][1];
  if(!b.cap)b.cap={};
  const stage=document.getElementById("expStage");if(!stage)return;
  const recLabel=b.mode==="r1"||b.mode==="r2"?T("تسجيل صف القياس الفردي","Record individual row"):(b.mode==="series"?T("تسجيل صف التوالي","Record series row"):T("تسجيل صف التوازي","Record parallel row"));
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="spState" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="spScene" dir="ltr"><svg id="sp2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة التوالي والتوازي: مصدر قدرة تيار مستمر ببكرة جهد وشاشة رقمية، وأميتر رقمي في الخط الرئيسي، وفولتميتر رقمي بسلكي اختبار، ولوحة تركيب عليها زوج المقاومات المركب وشريط توصيل بوصلة نحاسية، وصينية عليها ثلاثة أزواج مقاومات","Series and parallel bench: a DC power supply with a voltage knob and a digital display, a digital ammeter in the main line, a digital voltmeter on two test leads, a mounting board carrying the fitted resistor pair and a connector strip with a brass link, and a tray of three resistor pairs")}"></svg></div>
   <div id="spCaps" style="margin-top:10px"></div>
   <button class="btn amber block" id="spRecord" style="margin-top:12px;min-height:52px">${recLabel}</button>
   <p class="small lab-hint" id="spHint"></p>
   <div id="spData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#spHint");
  const svg=q("#sp2Svg");
  const capName={Vt:T("الجهد الكلي","Total voltage"),V1:T("الجهد عبر R1","Voltage across R1"),V2:T("الجهد عبر R2","Voltage across R2"),It:T("التيار الكلي","Total current"),I1:T("تيار الفرع الأول","Branch 1 current"),I2:T("تيار الفرع الثاني","Branch 2 current")};
  const paintCaps=()=>{
    const wrap=q("#spCaps");if(!wrap)return;
    let keys=[];
    if(b.mode==="series")keys=["Vt","V1","V2"];
    else if(b.mode==="parallel")keys=["Vt","It","I1","I2"];
    if(!keys.length){wrap.innerHTML="";return;}
    const unit=k=>k[0]==="V"?" V":" A";
    wrap.innerHTML=`<div class="lab-matrow">${keys.map(k=>`<span class="lab-chip${b.cap[k]!=null?" on":""}">${capName[k]}: <b dir="ltr">${b.cap[k]!=null?b.cap[k].toFixed(k[0]==="V"?1:2)+unit(k):"—"}</b></span>`).join("")}</div>
   <p class="small" style="margin:6px 0 0">${b.mode==="series"
     ?T("انقل أسلاك الفولتميتر بلمس المقاومة التي تريد القياس عبرها (أو العقدة B الوسطى للقياس عبر الزوج كله)، ثم المس جسم الفولتميتر لالتقاط قراءته في خانة موضعه. التيار الكلي يقرأه الأميتر ويُلتقط تلقائيًا عند التسجيل.","Move the voltmeter's leads by tapping the resistor you want to measure across (or the middle node B to measure across the whole pair), then tap the voltmeter body to capture its reading into that position's slot. The total current is read by the ammeter and captured automatically at record time.")
     :T("المس وحدة القطع التي تريد إدخال الأميتر فيها (الكلي أو الفرع الأول أو الفرع الثاني)، ثم المس جسم الأميتر لالتقاط قراءته في خانة موضعه، والمس جسم الفولتميتر لالتقاط جهد المصدر.","Tap the break module where you want the ammeter inserted (total, branch 1 or branch 2), then tap the ammeter body to capture its reading into that position's slot, and tap the voltmeter body to capture the supply voltage.")}</p>`;
  };
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=sp2SceneInner(b);
    const st=q("#spState");
    if(st){
      /* Lab System V2: the bench state line is composed as the
         batch standard three short lines (Step / Recorded /
         Next), every value still read from this same bench
         state and the same session rows; the shell styles the
         element with white-space:pre-line. */
      const rows=session.rows||[];
      const has1=rows.some(r=>r.kind==="ind"&&r.which===1),has2=rows.some(r=>r.kind==="ind"&&r.which===2);
      const nS=rows.filter(r=>r.kind==="series").length,nP=rows.filter(r=>r.kind==="parallel").length;
      const done12=has1&&has2&&nS>=2&&nP>=2;
      const stepL=T("الخطوة: ","Step: ")+(done12
        ?T("اكتملت قياسات الزوج المركب، والاستخراج مفتوح من قراءاتك.","The fitted pair's measurements are complete, and the extraction is open from your readings.")
        :b.mode==="r1"?T("الوصلة في زوج مقابس R1: المقاومة الأولى وحدها في الدائرة والثانية خارجها.","The link is in the R1 socket pair: the first resistor is alone in the circuit and the second is out of it.")
        :b.mode==="r2"?T("الوصلة في زوج مقابس R2: المقاومة الثانية وحدها في الدائرة والأولى خارجها.","The link is in the R2 socket pair: the second resistor is alone in the circuit and the first is out of it.")
        :b.mode==="series"?T("الوصلة في زوج مقابس التوالي: المقاومتان على التوالي في مسار واحد، والفولتميتر يتحرك بين مواضعه الثلاثة.","The link is in the series socket pair: the two resistors are in series on one path, and the voltmeter moves between its three positions.")
        :T("الوصلة في زوج مقابس التوازي: المقاومتان على التوازي في فرعين، والأميتر يتحرك بين وحدات القطع الثلاث.","The link is in the parallel socket pair: the two resistors are in parallel on two branches, and the ammeter moves between the three break modules."));
      const recL=T("المسجل: ","Recorded: ")
        +"R1 "+(has1?"✓":"—")+" · R2 "+(has2?"✓":"—")
        +T(" · صفوف التوالي "," · series rows ")+"<b>"+nS+"</b>"+T(" من 2"," of 2")
        +T(" · صفوف التوازي "," · parallel rows ")+"<b>"+nP+"</b>"+T(" من 2"," of 2")
        +T(" · الزوج المركب "," · fitted pair ")+"<b>"+(b.pairIx+1)+"</b>"+T(" من 3 على الصينية."," of 3 on the tray.");
      const nextL=T("التالي: ","Next: ")+(session.finished
        ?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
        :done12?T("افتح لوحة الاستخراج وقارن الكليتين المقيسة والمحسوبة من قياساتك، ثم اضغط زر الإنهاء.","Open the extraction panel, compare the measured totals with the ones computed from your measurements, then press the finish button.")
        :!has1?T("قِس R1 وحدها: ارفع الجهد حتى يتجاوز التيار المعروض 0.70 A ثم سجّل الصف الفردي.","Measure R1 alone: raise the voltage until the shown current passes 0.70 A, then record the individual row.")
        :!has2?T("انقل الوصلة إلى زوج R2 وقِس R2 وحدها بالطريقة نفسها.","Move the link to the R2 pair and measure R2 alone in the same way.")
        :nS<2?T("انقل الوصلة إلى زوج التوالي وسجّل صفّي توالي عند إعدادين مختلفين، التيار المعروض 0.42 A فأكثر.","Move the link to the series pair and record two series rows at two different settings, the shown current 0.42 A or more.")
        :T("انقل الوصلة إلى زوج التوازي وسجّل صفّي توازي عند إعدادين مختلفين، التيار الكلي المعروض 0.80 A فأكثر.","Move the link to the parallel pair and record two parallel rows at two different settings, the shown total current 0.80 A or more."));
      st.innerHTML=stepL+"\n"+recL+"\n"+nextL;
    }
  };
  const paintAll=()=>{paintScene();paintCaps();paintSPData(session);};
  const mountPair=ix=>{
    if(ix===b.pairIx)return;
    b.pairIx=ix;b.R1=b.pairs[ix][0];b.R2=b.pairs[ix][1];session.rows=b.rowsSet[ix];b.cap={};
    paintAll();
    hint.textContent=T("رُكّب الزوج "+AR(ix+1)+" على لوحة القياس مكان الزوج السابق: العدادان يقيسانه هو الآن، والجداول والاستخراج المعروضة هي بياناته هو ("+AR(session.rows.length)+" صفوف محفوظة له). صفوف الأزواج الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Pair "+(ix+1)+" is now fitted on the measuring board in place of the previous pair: the two meters measure it now, and the tables and extraction shown are its own ("+session.rows.length+" rows saved for it). The other pairs' rows are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  const setMode=m=>{
    if(m===b.mode)return;
    b.mode=m;b.cap={};
    buildSPBench(session);
  };
  const captureVM=()=>{
    const c=sp2Calc(b);
    if(b.mode==="series"){
      const k=b.vmPos==="r1"?"V1":(b.vmPos==="r2"?"V2":"Vt");
      b.cap[k]=c.dispV;paintCaps();
      hint.textContent=T("التُقطت قراءة الفولتميتر في خانة "+(k==="Vt"?"الجهد الكلي":(k==="V1"?"الجهد عبر R1":"الجهد عبر R2"))+": "+c.dispV.toFixed(1)+" فولت.","Voltmeter reading captured into the "+(k==="Vt"?"total voltage":(k==="V1"?"voltage across R1":"voltage across R2"))+" slot: "+c.dispV.toFixed(1)+" V.");
    }else if(b.mode==="parallel"){
      b.cap.Vt=c.dispV;paintCaps();
      hint.textContent=T("التُقط جهد المصدر عبر الزوج: "+c.dispV.toFixed(1)+" فولت.","Supply voltage across the pair captured: "+c.dispV.toFixed(1)+" V.");
    }else{
      hint.textContent=T("في القياس الفردي لا حاجة لالتقاط منفصل: زر التسجيل يلتقط قراءتي العدادين معًا في لحظته.","In the individual measurement no separate capture is needed: the record button captures both meter readings together at its instant.");
    }
  };
  const captureAM=()=>{
    if(b.mode!=="parallel"){hint.textContent=T("الأميتر ثابت في الخط الرئيسي في هذه التوصيلة وقراءته تُلتقط تلقائيًا عند التسجيل.","The ammeter is fixed in the main line in this connection and its reading is captured automatically at record time.");return;}
    const c=sp2Calc(b);
    const k=b.amPos==="b1"?"I1":(b.amPos==="b2"?"I2":"It");
    b.cap[k]=c.dispI;paintCaps();
    hint.textContent=T("التُقطت قراءة الأميتر في خانة "+(k==="It"?"التيار الكلي":(k==="I1"?"تيار الفرع الأول":"تيار الفرع الثاني"))+": "+c.dispI.toFixed(2)+" أمبير.","Ammeter reading captured into the "+(k==="It"?"total current":(k==="I1"?"branch 1 current":"branch 2 current"))+" slot: "+c.dispI.toFixed(2)+" A.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates, so the repaints
     (which replace only the SVG's inner content) never drop a
     drag or its pointer capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const knobAng=p=>Math.atan2(p.y-398,p.x-76)*180/Math.PI;
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=276&&p.y>=49&&p.y<=139)?Math.floor((p.y-49)/30):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.pairIx){mountPair(trayHit);return;}
    const modes=["r1","r2","series","parallel"],mcx={r1:350,r2:440,series:530,parallel:620};
    for(const m of modes){if(Math.abs(p.x-mcx[m])<=27&&p.y>=100&&p.y<=146){setMode(m);return;}}
    if(Math.hypot(p.x-76,p.y-398)<=47){drag={last:knobAng(p),startV:b.Vset,acc:0};try{svg.setPointerCapture(e.pointerId);}catch(err){}e.preventDefault();return;}
    if(b.mode==="series"){
      if(p.x>=376&&p.x<=454&&p.y>=152&&p.y<=188){if(b.vmPos!=="r1"){b.vmPos="r1";paintScene();}return;}
      if(p.x>=536&&p.x<=614&&p.y>=152&&p.y<=188){if(b.vmPos!=="r2"){b.vmPos="r2";paintScene();}return;}
      if(Math.hypot(p.x-340,p.y-170)<=17){if(b.vmPos!=="r1"){b.vmPos="r1";paintScene();}return;}
      if(Math.hypot(p.x-500,p.y-170)<=17){if(b.vmPos!=="both"){b.vmPos="both";paintScene();}return;}
      if(Math.hypot(p.x-660,p.y-170)<=17){if(b.vmPos!=="r2"){b.vmPos="r2";paintScene();}return;}
    }
    if(b.mode==="parallel"){
      if(p.x>=282&&p.x<=360&&p.y>=148&&p.y<=208){if(b.amPos!=="total"){b.amPos="total";paintScene();}hint.textContent=T("الأميتر موصول الآن في وحدة قطع «الكلي» على الخط الرئيسي: المس جسم الأميتر لالتقاط التيار الكلي في خانته.","The ammeter is now inserted in the TOTAL break module on the main line: tap the ammeter body to capture the total current into its slot.");return;}
      if(p.x>=518&&p.x<=610&&p.y>=148&&p.y<=208){if(b.amPos!=="b1"){b.amPos="b1";paintScene();}hint.textContent=T("الأميتر موصول الآن في وحدة قطع الفرع الأول: المس جسم الأميتر لالتقاط تيار الفرع الأول في خانته.","The ammeter is now inserted in the branch 1 break module: tap the ammeter body to capture the branch 1 current into its slot.");return;}
      if(p.x>=392&&p.x<=508&&p.y>=186&&p.y<=252){if(b.amPos!=="b2"){b.amPos="b2";paintScene();}hint.textContent=T("الأميتر موصول الآن في وحدة قطع الفرع الثاني: المس جسم الأميتر لالتقاط تيار الفرع الثاني في خانته.","The ammeter is now inserted in the branch 2 break module: tap the ammeter body to capture the branch 2 current into its slot.");return;}
    }
    if(p.x>=456&&p.x<=664&&p.y>=292&&p.y<=452){captureVM();return;}
    if(p.x>=252&&p.x<=424&&p.y>=292&&p.y<=452){captureAM();return;}
  });
  /* The knob math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit): a short genuine
     rotation whose travel arrives with the pointerup itself must
     still move the voltage on its 0.5 V grid. */
  const applyKnob=p=>{
    const a=knobAng(p);let d=a-drag.last;
    if(d>180)d-=360;if(d<-180)d+=360;
    drag.last=a;drag.acc+=d/270*15;
    const raw=Math.max(0,Math.min(15,drag.startV+drag.acc));
    b.Vset=Math.round(raw/0.5)*0.5;
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    applyKnob(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    applyKnob(svgPt(e));
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#spRecord").onclick=()=>{
    const c=sp2Calc(b);
    if(b.mode==="r1"||b.mode==="r2"){
      if(c.dispI<0.7){hint.textContent=T("التيار المعروض على الأميتر عند هذا الإعداد أصغر من 0.70 أمبير: دقة الأميتر 0.02 أمبير، وعند التيارات الصغيرة يهيمن خطأ تقريب العرض على حاصل قسمة الجهد على التيار، فتخرج هذه المقاومة الفردية بعيدة عن قيمتها الحقيقية، وكل مقارنات الاستخراج مبنية عليها. ارفع جهد المصدر بسحب بكرته دائريًا حتى يتجاوز التيار المعروض 0.70 أمبير ثم سجّل الصف.","The current shown on the ammeter at this setting is below 0.70 A: the ammeter's resolution is 0.02 A, and at small currents the display rounding error dominates the ratio of voltage to current, so this individual resistance would come out far from its true value, and every comparison in the extraction is built on it. Raise the supply voltage by dragging its knob in a circle until the current shown passes 0.70 A, then record the row.");return;}
      const which=b.mode==="r1"?1:2;
      const row={kind:"ind",which:which,V:c.dispV,I:c.dispI,R:Math.round(c.dispV/c.dispI*1000)/1000};
      const ix=session.rows.findIndex(rw=>rw.kind==="ind"&&rw.which===which);
      if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
      paintAll();
      hint.textContent=T("سُجل القياس الفردي: R"+which+" من قراءتيك تساوي "+row.R.toFixed(2)+" أوم. انقل الوصلة إلى زوج المقابس التالي على شريط التوصيل في المشهد.","Individual measurement recorded: R"+which+" from your readings is "+row.R.toFixed(2)+" ohms. Move the link to the next socket pair on the connector strip in the scene.");
      return;
    }
    if(b.mode==="series"){
      const miss=[];
      if(b.cap.Vt==null)miss.push(T("الجهد الكلي","the total voltage"));
      if(b.cap.V1==null)miss.push(T("الجهد عبر R1","the voltage across R1"));
      if(b.cap.V2==null)miss.push(T("الجهد عبر R2","the voltage across R2"));
      if(miss.length){hint.textContent=T("قبل تسجيل صف التوالي التقط من الفولتميتر: ","Before recording the series row, capture from the voltmeter: ")+miss.join(T("، "," and "))+T(". انقل أسلاك الفولتميتر بلمس المقاومة المقصودة ثم المس جسم الفولتميتر للالتقاط.",". Move the voltmeter's leads by tapping the intended resistor, then tap the voltmeter body to capture.");return;}
      if(elecRoundI(b.Vset/(b.R1+b.R2))<0.42){hint.textContent=T("التيار الكلي المعروض على الأميتر عند هذا الإعداد أصغر من 0.42 أمبير: دقة الأميتر 0.02 أمبير، وعند التيارات الصغيرة يهيمن خطأ تقريب العرض على المقاومة الكلية المحسوبة من الصف. ارفع جهد المصدر بسحب بكرته دائريًا حتى يتجاوز التيار المعروض 0.42 أمبير ثم سجّل صف التوالي.","The total current shown on the ammeter at this setting is below 0.42 A: the ammeter's resolution is 0.02 A, and at small currents the display rounding error dominates the total resistance worked out from the row. Raise the supply voltage by dragging its knob in a circle until the current shown passes 0.42 A, then record the series row.");return;}
      const srow={kind:"series",setV:b.Vset,Vt:b.cap.Vt,V1:b.cap.V1,V2:b.cap.V2,I:c.dispI};
      const six=session.rows.findIndex(rw=>rw.kind==="series"&&rw.setV===srow.setV);
      if(six>=0)session.rows.splice(six,1,srow);else session.rows.push(srow);
      b.cap={};
      paintAll();
      hint.textContent=T("سُجل صف التوالي في الجدول. كرر عند جهد آخر إن شئت، أو انقل الوصلة إلى زوج مقابس التوازي.","Series row recorded in the table. Repeat at another voltage if you wish, or move the link to the parallel socket pair.");
      return;
    }
    const miss=[];
    if(b.cap.Vt==null)miss.push(T("جهد المصدر","the supply voltage"));
    if(b.cap.It==null)miss.push(T("التيار الكلي","the total current"));
    if(b.cap.I1==null)miss.push(T("تيار الفرع الأول","the branch 1 current"));
    if(b.cap.I2==null)miss.push(T("تيار الفرع الثاني","the branch 2 current"));
    if(miss.length){hint.textContent=T("قبل تسجيل صف التوازي التقط: ","Before recording the parallel row, capture: ")+miss.join(T("، "," and "))+T(". المس وحدة القطع المقصودة ثم جسم العداد للالتقاط.",". Tap the intended break module, then the meter body, to capture.");return;}
    if(elecRoundI(b.Vset/(b.R1*b.R2/(b.R1+b.R2)))<0.8){hint.textContent=T("التيار الكلي المعروض على الأميتر في موضع الخط الرئيسي عند هذا الإعداد أصغر من 0.80 أمبير: دقة الأميتر 0.02 أمبير، وعند التيارات الصغيرة يهيمن خطأ تقريب العرض على المقاومة الكلية المحسوبة من الصف وعلى انقسام التيار بين الفرعين. ارفع جهد المصدر بسحب بكرته دائريًا حتى يتجاوز التيار الكلي 0.80 أمبير ثم سجّل صف التوازي.","The total current shown on the ammeter in its main line position at this setting is below 0.80 A: the ammeter's resolution is 0.02 A, and at small currents the display rounding error dominates the total resistance worked out from the row and the split of the current between the branches. Raise the supply voltage by dragging its knob in a circle until the total current passes 0.80 A, then record the parallel row.");return;}
    const prow={kind:"parallel",setV:b.Vset,Vt:b.cap.Vt,It:b.cap.It,I1:b.cap.I1,I2:b.cap.I2};
    const pix=session.rows.findIndex(rw=>rw.kind==="parallel"&&rw.setV===prow.setV);
    if(pix>=0)session.rows.splice(pix,1,prow);else session.rows.push(prow);
    b.cap={};
    paintAll();
    hint.textContent=T("سُجل صف التوازي في الجدول. كرر عند جهد آخر إن شئت، ثم انزل إلى الاستخراج.","Parallel row recorded in the table. Repeat at another voltage if you wish, then go down to the extraction.");
  };
  paintAll();
}
function paintSPData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#spData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const ind=rows.filter(r=>r.kind==="ind"),ser=rows.filter(r=>r.kind==="series"),par=rows.filter(r=>r.kind==="parallel");
  let html=`<p class="small" style="margin:10px 0 0">${T("البيانات المعروضة هي بيانات الزوج المركب الآن (زوج "+AR((b.pairIx||0)+1)+" من ٣): بدّل الزوج من الصينية أعلى المشهد لعرض بيانات زوج آخر.","The data shown belongs to the pair now fitted (pair "+((b.pairIx||0)+1)+" of 3): fit another pair from the tray at the top of the scene to see its data.")}</p>`;
  if(ind.length){
    html+=`<h3 style="margin-top:14px">${T("القياسات الفردية","Individual measurements")}</h3>
   <table class="tt"><thead><tr><th>${T("المقاومة","Resistor")}</th><th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th>${T("التيار I (أمبير)","Current I (A)")}</th><th>${T("المقاومة من قراءاتك R = V/I (أوم)","Resistance from your readings R = V/I (Ω)")}</th><th></th></tr></thead><tbody>
   ${ind.map(r=>{const gi=rows.indexOf(r);return `<tr><td dir="ltr">R${r.which}</td><td dir="ltr">${(+r.V).toFixed(1)}</td><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(+r.R).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${gi}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;}).join("")}
   </tbody></table>`;
  }
  if(ser.length){
    html+=`<h3 style="margin-top:14px">${T("صفوف التوالي","Series rows")}</h3>
   <table class="tt"><thead><tr><th>${T("الجهد الكلي (فولت)","Total voltage (V)")}</th><th>${T("الجهد عبر R1 (فولت)","Voltage across R1 (V)")}</th><th>${T("الجهد عبر R2 (فولت)","Voltage across R2 (V)")}</th><th>${T("التيار الكلي (أمبير)","Total current (A)")}</th><th>${T("المقاومة الكلية من قراءاتك (أوم)","Total resistance from your readings (Ω)")}</th><th></th></tr></thead><tbody>
   ${ser.map(r=>{const gi=rows.indexOf(r);return `<tr><td dir="ltr">${(+r.Vt).toFixed(1)}</td><td dir="ltr">${(+r.V1).toFixed(1)}</td><td dir="ltr">${(+r.V2).toFixed(1)}</td><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(r.Vt/r.I).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${gi}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;}).join("")}
   </tbody></table>`;
  }
  if(par.length){
    html+=`<h3 style="margin-top:14px">${T("صفوف التوازي","Parallel rows")}</h3>
   <table class="tt"><thead><tr><th>${T("جهد المصدر (فولت)","Supply voltage (V)")}</th><th>${T("التيار الكلي (أمبير)","Total current (A)")}</th><th>${T("تيار الفرع الأول (أمبير)","Branch 1 current (A)")}</th><th>${T("تيار الفرع الثاني (أمبير)","Branch 2 current (A)")}</th><th>${T("المقاومة الكلية من قراءاتك (أوم)","Total resistance from your readings (Ω)")}</th><th></th></tr></thead><tbody>
   ${par.map(r=>{const gi=rows.indexOf(r);return `<tr><td dir="ltr">${(+r.Vt).toFixed(1)}</td><td dir="ltr">${(+r.It).toFixed(2)}</td><td dir="ltr">${(+r.I1).toFixed(2)}</td><td dir="ltr">${(+r.I2).toFixed(2)}</td><td dir="ltr">${(r.Vt/r.It).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${gi}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;}).join("")}
   </tbody></table>`;
  }
  html+=`<h3 style="margin-top:14px">${T("الاستخراج والمقارنة","Extraction and comparison")}</h3>`;
  const R1m=spIndR(session,1),R2m=spIndR(session,2);
  if(R1m===null||R2m===null||ser.length<2||par.length<2){
    const miss=[];
    if(R1m===null)miss.push(T("قياس R1 الفردي","the individual R1 measurement"));
    if(R2m===null)miss.push(T("قياس R2 الفردي","the individual R2 measurement"));
    if(ser.length<2)miss.push(T("صفّا توالي عند إعدادين مختلفين","two series rows at two different settings"));
    if(par.length<2)miss.push(T("صفّا توازي عند إعدادين مختلفين","two parallel rows at two different settings"));
    html+=`<p class="small" style="margin:0">${T("يفتح الاستخراج بعد إتمام: ","The extraction unlocks after completing: ")+miss.join(T("، "," and "))}.${(ser.length<2||par.length<2)?T(" متوسط مبني على صف واحد يرتكز كليًا على تقريب واحد لعرض الأميتر عند دقته 0.02 أمبير، وصفّان عند إعدادين مختلفين يوزّعان أثر هذا التقريب."," A mean built on a single row rests entirely on one rounding of the ammeter display at its 0.02 A resolution, and two rows at different settings share out the effect of that rounding."):""}</p>`;
    wrap.innerHTML=html;
  }else{
    const RsExp=R1m+R2m,RpExp=R1m*R2m/(R1m+R2m);
    const RsMeas=ser.reduce((s,r)=>s+r.Vt/r.I,0)/ser.length;
    const RpMeas=par.reduce((s,r)=>s+r.Vt/r.It,0)/par.length;
    const splitDiff=ser.reduce((s,r)=>s+Math.abs(r.V1+r.V2-r.Vt)/r.Vt*100,0)/ser.length;
    const dS=Math.abs(RsMeas-RsExp)/RsExp*100;
    const dP=Math.abs(RpMeas-RpExp)/RpExp*100;
    const meanDiff=(dS+dP+splitDiff)/3;
    const score=Math.max(0,Math.min(100,Math.round(100-meanDiff)));
    html+=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("مقاومتاك الفرديتان من قياسيك","Your two individual resistances from your measurements")}</span><b dir="ltr">R1 = ${R1m.toFixed(2)} Ω · R2 = ${R2m.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("الكلية المقيسة على التوالي (متوسط صفوفك)","Measured series total (mean of your rows)")}</span><b dir="ltr">${RsMeas.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("المتوقعة على التوالي: R1 + R2 من قياسيك","Expected series: R1 + R2 from your measurements")}</span><b dir="ltr">${RsExp.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("نسبة فرق التوالي","Series percentage difference")}</span><b dir="ltr">${dS.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("الكلية المقيسة على التوازي (متوسط صفوفك)","Measured parallel total (mean of your rows)")}</span><b dir="ltr">${RpMeas.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("المتوقعة على التوازي: حاصل الضرب على المجموع من قياسيك","Expected parallel: product over sum from your measurements")}</span><b dir="ltr">${RpExp.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("نسبة فرق التوازي","Parallel percentage difference")}</span><b dir="ltr">${dP.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("انقسام الجهد على التوالي: فرق V1 + V2 عن جهد المصدر (متوسط)","Series voltage split: difference of V1 + V2 from the supply voltage (mean)")}</span><b dir="ltr">${splitDiff.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("المقاومتان المقبولتان لهذا الزوج","Accepted resistances of this pair")}</span><b dir="ltr">R1 = ${b.R1.toFixed(1)} Ω · R2 = ${b.R2.toFixed(1)} Ω</b></div>
     <div class="lab-xrow"><span>${T("متوسط نسب الفرق الثلاث","Mean of the three percentage differences")}</span><b dir="ltr">${meanDiff.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="spFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#spFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "قست المقاومتين أولًا كلًا على حدة بطريقة قانون أوم فحصلت من قراءاتك على R1 تساوي "+R1m.toFixed(2)+" أوم وR2 تساوي "+R2m.toFixed(2)+" أوم، والمقبولتان للجلسة "+b.R1.toFixed(1)+" و"+b.R2.toFixed(1)+" أوم. ثم على التوالي جاءت مقاومتك الكلية المقيسة "+RsMeas.toFixed(2)+" أوم مقابل مجموع قياسيك "+RsExp.toFixed(2)+" أوم بنسبة فرق "+dS.toFixed(1)+"٪، وانقسم الجهد على المقاومتين فكان مجموع V1 وV2 قريبًا من جهد المصدر بفرق متوسط "+splitDiff.toFixed(1)+"٪، لأن التيار الواحد نفسه يمر فيهما ويتوزع الجهد بنسبة المقاومتين. وعلى التوازي جاءت الكلية المقيسة "+RpMeas.toFixed(2)+" أوم مقابل حاصل الضرب على المجموع من قياسيك "+RpExp.toFixed(2)+" أوم بنسبة فرق "+dP.toFixed(1)+"٪، وهي أصغر من أصغر فرع كما يجب، لأن كل فرع يفتح مسارًا إضافيًا للتيار. كل المقارنات مبنية على قياساتك أنت، فتحريك أسلاك الفولتميتر والأميتر بين مواضعهما وقراءتك الهادئة للشاشتين هما صلب هذه التجربة.",
        "You first measured the two resistors one at a time by the Ohm's law method, obtaining from your readings R1 of "+R1m.toFixed(2)+" ohms and R2 of "+R2m.toFixed(2)+" ohms; the accepted values of the session are "+b.R1.toFixed(1)+" and "+b.R2.toFixed(1)+" ohms. In series, your measured total resistance came out as "+RsMeas.toFixed(2)+" ohms against the sum of your own measurements, "+RsExp.toFixed(2)+" ohms, a percentage difference of "+dS.toFixed(1)+"%, and the voltage split across the two resistors, with the sum V1 plus V2 close to the supply voltage by a mean difference of "+splitDiff.toFixed(1)+"%, because one and the same current passes through both and the voltage divides in proportion to the resistances. In parallel, your measured total came out as "+RpMeas.toFixed(2)+" ohms against the product over the sum of your measurements, "+RpExp.toFixed(2)+" ohms, a percentage difference of "+dP.toFixed(1)+"%, and it is smaller than the smallest branch, as it must be, because every branch opens an extra path for the current. Every comparison is built on your own measurements, so moving the voltmeter and the ammeter between their positions and reading the two displays calmly are the heart of this experiment.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);buildSPBench(session);};});
}

/* The shipped extraction, pure: from one pair's own rows it
   applies exactly the gates and the computation paintSPData
   applies (both individual measurements present, at least two
   series rows and at least two parallel rows, the series and
   parallel totals as the means of the learner's rows, the
   expected totals from the learner's own individual
   measurements, the voltage split difference, the mean of the
   three percentage differences and the score 100 minus that
   mean), and returns them. The accepted resistances of the pair
   are the bench's hidden state, so they are not returned here;
   the bench's own paint path states them from the session. */
function spExtractRows(rows){
  rows=rows||[];
  const ind=rows.filter(r=>r.kind==="ind"),ser=rows.filter(r=>r.kind==="series"),par=rows.filter(r=>r.kind==="parallel");
  const r1=ind.find(r=>r.which===1),r2=ind.find(r=>r.which===2);
  const R1m=r1?r1.R:null,R2m=r2?r2.R:null;
  if(R1m===null||R2m===null)return {ok:false,reason:"ind",n:rows.length,nSer:ser.length,nPar:par.length};
  if(ser.length<2||par.length<2)return {ok:false,reason:"rows",n:rows.length,nSer:ser.length,nPar:par.length,R1m:R1m,R2m:R2m};
  const RsExp=R1m+R2m,RpExp=R1m*R2m/(R1m+R2m);
  const RsMeas=ser.reduce((s,r)=>s+r.Vt/r.I,0)/ser.length;
  const RpMeas=par.reduce((s,r)=>s+r.Vt/r.It,0)/par.length;
  const splitDiff=ser.reduce((s,r)=>s+Math.abs(r.V1+r.V2-r.Vt)/r.Vt*100,0)/ser.length;
  const dS=Math.abs(RsMeas-RsExp)/RsExp*100;
  const dP=Math.abs(RpMeas-RpExp)/RpExp*100;
  const meanDiff=(dS+dP+splitDiff)/3;
  const score=Math.max(0,Math.min(100,Math.round(100-meanDiff)));
  return {ok:true,R1m:R1m,R2m:R2m,RsMeas:RsMeas,RsExp:RsExp,RpMeas:RpMeas,RpExp:RpExp,
    splitDiff:splitDiff,dS:dS,dP:dP,meanDiff:meanDiff,score:score,
    n:rows.length,nSer:ser.length,nPar:par.length};
}

/* The shipped record gates, pure: mirrors, condition for
   condition, the refusal logic of the record button inside
   buildSPBench for the bench's current state, and returns the
   name of the gate that would refuse the press (or null when
   the press would record). It computes with the bench state
   only and names gates only; it never exposes a hidden value. */
function spGateKey(session){
  const b=session.bench;if(!b)return null;
  const c=sp2Calc(b);
  if(b.mode==="r1"||b.mode==="r2")return c.dispI<0.7?"indfloor":null;
  if(b.mode==="series"){
    if(b.cap.Vt==null||b.cap.V1==null||b.cap.V2==null)return "caps";
    return elecRoundI(b.Vset/(b.R1+b.R2))<0.42?"serfloor":null;
  }
  if(b.cap.Vt==null||b.cap.It==null||b.cap.I1==null||b.cap.I2==null)return "caps";
  return elecRoundI(b.Vset/(b.R1*b.R2/(b.R1+b.R2)))<0.8?"parfloor":null;
}

/* ---------- Exp 12 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[12]=buildSPBench;
window.ORB_LAB_12={meta:{id:12,engine:"1.0"},
  mount:function(session){return buildSPBench(session);},
  paintData:function(session){return paintSPData(session);},
  extract:spExtractRows,calc:sp2Calc,genPair:sp2GenPair,gateKey:spGateKey};
