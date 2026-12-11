"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 27 (resonance in a
   series RLC circuit: a stated R = 30 ohm, a stated
   C = 1.0 microfarad and a stated 10 ohm sense resistor in
   series with a hidden inductance; the generator frequency is
   read from its own LCD, a coarse knob stepping 10 Hz from
   400 to 1600 Hz plus a fine vernier of minus 9 to plus 9 Hz;
   the learner reads the current amplitude from the
   oscilloscope across the sense resistor, hunts the resonance
   peak by bracketing, locates the two half power points by
   interpolation on 1/I squared between his own rows, and
   extracts the resonance frequency as the square root of
   their product and the inductance from it and the stated
   capacitance).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 27; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#rlc2State) is composed as the
   batch standard three short lines (Step / Recorded / Next),
   every value still read from the same bench state.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[27] = buildRlc2Bench) and publishes
   window.ORB_LAB_27 = { meta: { id: 27, engine: "1.0" },
   mount, paintData, extract, calc, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12, Exp 16, Exp 17, Exp 18, Exp 19 and Exp 26 splits:
   the LAB_DEFS[27] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's three coil samples and runs only through
   startBenchLab, which the loader wraps, so this module's
   functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 27, and
   the fs27 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind
   their existing typeof guards, exactly as the fs26 shell
   reads its module's functions.
   Shared pieces that stay in the monolith: the record-path
   rounding acRoundDiv and the scope helpers oscTbText and
   oscAmpGuard (read by the bench of Experiment 26 as well as
   by this module, so they remain monolith globals and this
   module reads them at run time), the shared oscilloscope
   instrument in LAB_INSTRUMENTS, and the shared bench
   plumbing the builder calls at run time (feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, T,
   AR, ri and the LAB_BENCH_BUILDERS registry). No rlc or
   rlc2 helper (LAB_RLC, rlcTrueI, rlcAutoVd, rlcRowErrPct,
   rlcHalfPower, rlcFreq, rlcGraphSVG, rlc2Calc,
   rlc2ScreenInner, rlc2SceneInner, buildRlc2Bench,
   paintRlc2Data) is called by any other experiment's bench
   (grep-proven across index.html and labs/*.js before the
   move: the only outside references were the registration
   line itself, replaced by a stub); the only cross
   references are the fs27 shell blocks in index.html reading
   window.ORB_LAB_27 at run time.
   ===================================================================== */

/* ---------- Exp 27 constants and helpers ---------- */
const LAB_RLC={V0:6,R:30,Rs:10,C:1e-6,vds:[0.05,0.1,0.2,0.5,1],fMin:400,fMax:1600};
function rlcTrueI(b,f){
  const w=2*Math.PI*f,X=w*b.L-1/(w*LAB_RLC.C),Rt=LAB_RLC.R+LAB_RLC.Rs;
  return LAB_RLC.V0/Math.sqrt(Rt*Rt+X*X);
}
/* The bench's automatic range for one reading: the finest
   volts per division setting on the ladder whose true
   amplitude keeps the whole wave inside the screen, which
   is the largest amplitude the ladder can present for that
   sense voltage, in the upper part of the graticule
   whenever the ladder allows it. The bench applies it at
   the dealt frequency and again at every frequency change;
   the learner may still pick another setting from the
   chips before recording, and the screen, the settings
   line and the record path all read the one setting held
   in b.vd, so the presented range and the used range can
   never diverge. */
function rlcAutoVd(b,f){
  const Vs=rlcTrueI(b,f)*LAB_RLC.Rs;
  for(let i=0;i<LAB_RLC.vds.length;i++){if(Vs/LAB_RLC.vds[i]<=4.02)return LAB_RLC.vds[i];}
  return LAB_RLC.vds[LAB_RLC.vds.length-1];
}
/* The admission replay for one row, in the pattern of the
   Experiment 26 gate: one perfect record at frequency f on
   setting vd, its amplitude rounded to the 0.2 division
   least count at record time exactly as the record handler
   rounds it, and the percentage error that rounding alone
   puts into the stored current. The record handler refuses
   the row while this exceeds 3 percent, inside the standing
   3.5 percent rule with margin, because on this ladder a
   sense voltage between about 0.80 and 1.43 volts can be
   presented only at 0.5 volts per division, at an amplitude
   under three divisions, where the rounding of a trace that
   falls beside a half step costs up to 5.88 percent: no
   setting on the ladder can present those rows honestly,
   so the bench does not admit them at any setting, and a
   shift of a few hertz by the vernier always reaches a
   frequency whose trace does fall honestly. */
function rlcRowErrPct(b,f,vd){
  const amp=rlcTrueI(b,f)*LAB_RLC.Rs/vd;
  return Math.abs(acRoundDiv(amp)-amp)/amp*100;
}
/* The half power extraction on the learner's own rows:
   scan outward from the highest row for the first pair of
   neighbouring rows whose 1/I squared values straddle
   2/Imax squared, and interpolate the crossing frequency
   on each side. Returns null when either side is missing. */
function rlcHalfPower(rows){
  const srt=rows.slice().sort((a,c)=>a.f-c.f);
  let mi=0;srt.forEach((r,i)=>{if(r.I>srt[mi].I)mi=i;});
  if(mi===0||mi===srt.length-1)return {srt:srt,mi:mi,f1:null,f2:null,Imax:srt[mi].I,b1:null,b2:null};
  const Imax=srt[mi].I,target=2/(Imax*Imax);
  let f1=null,f2=null,b1=null,b2=null;
  for(let i=mi;i>0;i--){
    const y1=1/(srt[i].I*srt[i].I),y0=1/(srt[i-1].I*srt[i-1].I);
    if(y1<=target&&y0>=target){f1=srt[i-1].f+(srt[i].f-srt[i-1].f)*(target-y0)/(y1-y0);b1=srt[i].f-srt[i-1].f;break;}
  }
  for(let i=mi;i<srt.length-1;i++){
    const y1=1/(srt[i].I*srt[i].I),y2=1/(srt[i+1].I*srt[i+1].I);
    if(y1<=target&&y2>=target){f2=srt[i].f+(srt[i+1].f-srt[i].f)*(target-y1)/(y2-y1);b2=srt[i+1].f-srt[i].f;break;}
  }
  return {srt:srt,mi:mi,f1:f1,f2:f2,Imax:Imax,b1:b1,b2:b2};
}
/* The single source of the frequency this bench works at:
   the coarse slider setting plus the fine vernier offset,
   clamped to the stated generator range. The scene readout,
   the oscilloscope wave, the settings line and every
   recorded row all take their frequency from here, so the
   displayed frequency and the used frequency can never
   diverge. */
function rlcFreq(b){
  return Math.max(LAB_RLC.fMin,Math.min(LAB_RLC.fMax,(b.f||0)+(b.fine||0)));
}
function rlcGraphSVG(hp){
  const rows=hp.srt;
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mn=1e9,mx=0,my=0;
  rows.forEach(r=>{mn=Math.min(mn,r.f);mx=Math.max(mx,r.f);my=Math.max(my,r.I);});
  const xMin=Math.max(0,Math.floor((mn-(mx-mn)*0.08)/50)*50),xMax=Math.ceil((mx+(mx-mn)*0.08)/50)*50;
  const yMax=Math.ceil(my*1.25*20)/20;
  const X=v=>ml+(v-xMin)/(xMax-xMin)*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMin+(xMax-xMin)*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(2)}</text>`;
  }
  const line=rows.map((r,i)=>(i===0?"M":"L")+X(r.f).toFixed(1)+" "+Y(r.I).toFixed(1)).join(" ");
  const pts=rows.map((r,i)=>`<circle class="${i===hp.mi?"lab-pt-peak":"lab-pt"}" cx="${X(r.f).toFixed(1)}" cy="${Y(r.I).toFixed(1)}" r="${i===hp.mi?6:4.5}"/>`).join("");
  const yHp=Y(hp.Imax/Math.SQRT2);
  let marks=`<line x1="${ml}" y1="${yHp.toFixed(1)}" x2="${ml+pw}" y2="${yHp.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  if(hp.f1&&hp.f2){
    const f0=Math.sqrt(hp.f1*hp.f2);
    marks+=`<line x1="${X(hp.f1).toFixed(1)}" y1="${mt}" x2="${X(hp.f1).toFixed(1)}" y2="${mt+ph}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 4"/><line x1="${X(hp.f2).toFixed(1)}" y1="${mt}" x2="${X(hp.f2).toFixed(1)}" y2="${mt+ph}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 4"/><line x1="${X(f0).toFixed(1)}" y1="${mt}" x2="${X(f0).toFixed(1)}" y2="${mt+ph}" stroke="var(--teal)" stroke-width="2"/>`;
  }
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم سعة التيار مقابل التردد مع تعليم القمة ونقطتي نصف القدرة","Graph of current amplitude against frequency with the peak and the two half power points marked")}">
     ${grid}
     <path d="${line}" fill="none" stroke="var(--muted)" stroke-width="1.4" opacity=".65"/>
     ${marks}
     ${pts}
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("التردد f (هرتز)","Frequency f (Hz)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("سعة التيار I0 (أمبير)","Current amplitude I0 (A)")}</text>
   </svg></div>`;
}
/* ============================================================
   Exp 27 FLAGSHIP REBUILD (the Exp 11 / Exp 26 pattern): the
   bench is ONE composed 720x540 SVG scene on the dark lab
   table. A function generator with a digital frequency
   readout, a coarse frequency knob the learner drags in a
   circle (400 to 1600 Hz in the stated 10 Hz steps) and a
   fine vernier knob beside it (minus 9 to plus 9 Hz in 1 Hz
   steps, a tap resets it to zero); a series RLC board (the
   stated R = 30 ohm, the fitted coil sample, the stated
   C = 1.0 microfarad and the stated sense resistor
   Rs = 10 ohm) wired in fixed right-angle channels; and an
   oscilloscope whose screen shows the sense resistor wave
   and whose rotary volts-per-division switch the learner
   turns (the bench still auto-ranges at every frequency
   change, exactly as audited). Direct manipulation only:
   no HTML slider, no vernier widget, no setting chips and
   no typed amplitude anywhere. The Record button captures
   the amplitude the screen actually displays, estimated at
   the scope's 0.2 division least count (acRoundDiv, the
   single rounding of Experiments 26 and 27), and every
   stored and scored quantity derives from that captured
   reading alone, so displayed = stored = scored.
   PHYSICS, GENERATOR, GATES AND SCORING UNCHANGED: LAB_RLC,
   rlcTrueI, rlcAutoVd, rlcRowErrPct (the 3 percent admission
   replay), rlcHalfPower, rlcFreq (coarse plus fine from the
   one source) and every extraction gate in paintRlc2Data
   (7 rows, bracketed peak, half power crossings bracketed
   by rows at most 50 Hz apart, the highest row pinned
   within 50 Hz on both sides) are exactly as audited; the
   score is still 100 minus the mean of the frequency and
   inductance percentage errors.
   SAMPLES (the standing rule): the measured component is
   the coil, so the bench deals THREE coil samples per
   attempt, three distinct values drawn from the generator's
   own standing set (20, 25, 30, 35, 40 mH, at least 5 mH
   apart by construction of the set), each keeping its own
   rows, graph and extraction in bench.rowsSet (session.rows
   always points at the fitted sample's rows), and
   completing any one sample completes the experiment.
   The oscilloscope here has NO range switch of the Exp 11
   kind to add: its volts-per-division ladder IS its range
   control, and it is a real rotary switch on its front
   panel; its setting is part of the audited record path
   (auto-ranged by the bench, learner-adjustable after),
   never a second range layered on top.
   ============================================================ */
function rlc2Calc(b){
  const fEff=rlcFreq(b);
  const I=rlcTrueI(b,fEff),Vs=I*LAB_RLC.Rs,amp=Vs/b.vd;
  return {fEff:fEff,I:I,Vs:Vs,amp:amp,d:acRoundDiv(amp)};
}
/* The oscilloscope screen of THIS bench, drawn inside the
   composed scene: the shipped 10 by 8 graticule, minor ticks
   every 0.2 division along the centre lines, and the sense
   wave at its true amplitude on the one held setting b.vd,
   clipped by the screen edge exactly as on a real scope. */
function rlc2ScreenInner(b){
  const c=rlc2Calc(b);
  const X0=272,Y0=272,DWx=32,DWy=20,W=320,H=160,CX=X0+W/2,CY=Y0+H/2,perDiv=5;
  let grid="";
  for(let i=0;i<=10;i++){const x=X0+i*DWx;grid+=`<line x1="${x.toFixed(1)}" y1="${Y0}" x2="${x.toFixed(1)}" y2="${Y0+H}" stroke="rgba(125,211,252,${i===5?0.38:0.15})" stroke-width="1"/>`;}
  for(let j=0;j<=8;j++){const y=Y0+j*DWy;grid+=`<line x1="${X0}" y1="${y.toFixed(1)}" x2="${X0+W}" y2="${y.toFixed(1)}" stroke="rgba(125,211,252,${j===4?0.38:0.15})" stroke-width="1"/>`;}
  let ticks="";
  for(let k=0;k<=50;k++){const x=X0+k*DWx/5;ticks+=`<line x1="${x.toFixed(1)}" y1="${CY-4}" x2="${x.toFixed(1)}" y2="${CY+4}" stroke="rgba(125,211,252,.4)" stroke-width="1"/>`;}
  for(let k=0;k<=40;k++){const y=Y0+k*DWy/5;ticks+=`<line x1="${CX-4}" y1="${y.toFixed(1)}" x2="${CX+4}" y2="${y.toFixed(1)}" stroke="rgba(125,211,252,.4)" stroke-width="1"/>`;}
  let dAttr="";
  for(let x=0;x<=W;x+=4){
    const y=CY-c.amp*DWy*Math.sin(2*Math.PI*(x/DWx)/perDiv);
    dAttr+=(x===0?"M":"L")+(X0+x).toFixed(1)+" "+y.toFixed(1)+" ";
  }
  return `
   <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#0b1a21"/>
   ${grid}
   ${ticks}
   <defs><clipPath id="rlc2ScrClip"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}"/></clipPath></defs>
   <g clip-path="url(#rlc2ScrClip)">
     <path d="${dAttr}" fill="none" stroke="#57e389" stroke-width="6" opacity="0.16" stroke-linejoin="round"/>
     <path d="${dAttr}" fill="none" stroke="#57e389" stroke-width="2.4" stroke-linejoin="round"/>
   </g>
   <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.4"/>
   <text x="${X0+8}" y="${Y0+16}" font-size="11" font-weight="700" fill="#7dd3fc">SENSE Rs</text>
   <text x="${X0+W-8}" y="${Y0+16}" text-anchor="end" font-size="11" font-weight="700" fill="#7dd3fc">${b.vd} V/div</text>`;
}
function rlc2SceneInner(b){
  const c=rlc2Calc(b);
  const RED="#cf3a2c",BLK="#23262b";
  const wire=(d,color)=>`<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const post=(x,ty,cap)=>`<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#rlc2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
  const screw=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
  const lcd=(x,y,w,val,unit)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
  /* generator coarse knob: continuous, -135 deg = 400 Hz,
     +135 deg = 1600 Hz, the pointer at the coarse setting */
  const cfrac=Math.max(0,Math.min(1,(b.f-LAB_RLC.fMin)/(LAB_RLC.fMax-LAB_RLC.fMin)));
  const ca=(-135+270*cfrac)*Math.PI/180;
  const ckx=(70+20*Math.sin(ca)).toFixed(1),cky=(398-20*Math.cos(ca)).toFixed(1);
  let cTicks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180;
    cTicks+=`<line x1="${(70+34*Math.sin(a)).toFixed(1)}" y1="${(398-34*Math.cos(a)).toFixed(1)}" x2="${(70+40*Math.sin(a)).toFixed(1)}" y2="${(398-40*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(70+23.5*Math.sin(a)).toFixed(1)}" y1="${(398-23.5*Math.cos(a)).toFixed(1)}" x2="${(70+28*Math.sin(a)).toFixed(1)}" y2="${(398-28*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  /* fine vernier knob: -135 deg = -9 Hz, +135 deg = +9 Hz */
  const fa=((b.fine||0)/9*135)*Math.PI/180;
  const fkx=(168+13*Math.sin(fa)).toFixed(1),fky=(398-13*Math.cos(fa)).toFixed(1);
  let fTicks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180;
    fTicks+=`<line x1="${(168+24*Math.sin(a)).toFixed(1)}" y1="${(398-24*Math.cos(a)).toFixed(1)}" x2="${(168+28*Math.sin(a)).toFixed(1)}" y2="${(398-28*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="1.6"/>`;
  }
  /* scope volts-per-division rotary switch: five detents */
  const vIx=Math.max(0,LAB_RLC.vds.indexOf(b.vd));
  const va=(-135+67.5*vIx)*Math.PI/180;
  const vkx=(640+16*Math.sin(va)).toFixed(1),vky=(378-16*Math.cos(va)).toFixed(1);
  let vTicks="",vLabels="";
  for(let i=0;i<5;i++){
    const a=(-135+67.5*i)*Math.PI/180;
    vTicks+=`<line x1="${(640+27*Math.sin(a)).toFixed(1)}" y1="${(378-27*Math.cos(a)).toFixed(1)}" x2="${(640+31*Math.sin(a)).toFixed(1)}" y2="${(378-31*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="1.6"/>`;
    vLabels+=`<text x="${(640+41*Math.sin(a)).toFixed(1)}" y="${(378-41*Math.cos(a)+2.5).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="${i===vIx?"#e8eef4":"#8b96a1"}" font-weight="${i===vIx?800:400}">${LAB_RLC.vds[i]}</text>`;
  }
  /* the samples tray: three coil samples on iron cores, each
     with its own former tint, numbered; the fitted one is
     ghosted and marked, the others invite a tap */
  const sampTints=["url(#rlc2Samp1)","url(#rlc2Samp2)","url(#rlc2Samp3)"];
  const sampIx=b.sampleIx||0;
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=76+s*28,fitted=s===sampIx;
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <rect x="86" y="${cy-7}" width="42" height="14" rx="3" fill="${sampTints[s]}" stroke="#14171b" stroke-width=".9"/>
      <path d="M 90 ${cy} a 4.5 9 0 0 1 9 0 a 4.5 9 0 0 1 9 0 a 4.5 9 0 0 1 9 0 a 4.5 9 0 0 1 9 0" fill="none" stroke="#5e3c14" stroke-width="1.6"/>
    </g>
    <text x="142" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="44" y="${cy-13}" width="176" height="26" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  return `
   <defs>
    <linearGradient id="rlc2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="rlc2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="rlc2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="rlc2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="rlc2Res" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8d9b0"/><stop offset=".55" stop-color="#cbb27a"/><stop offset="1" stop-color="#a8894e"/>
    </linearGradient>
    <linearGradient id="rlc2Core" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8b939b"/><stop offset="1" stop-color="#565d64"/>
    </linearGradient>
    <linearGradient id="rlc2Cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5b7a99"/><stop offset=".55" stop-color="#3c5a78"/><stop offset="1" stop-color="#2a4258"/>
    </linearGradient>
    <linearGradient id="rlc2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d59a58"/><stop offset="1" stop-color="#96601f"/>
    </linearGradient>
    <linearGradient id="rlc2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9c4cd"/><stop offset="1" stop-color="#7e8b96"/>
    </linearGradient>
    <linearGradient id="rlc2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a8bf9a"/><stop offset="1" stop-color="#6d8560"/>
    </linearGradient>
    <radialGradient id="rlc2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#rlc2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="476" cy="456" rx="200" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="246" rx="130" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="40" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="33" width="178" height="112" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="132" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات الملفات","COIL SAMPLES")}</text>
    ${trayRows}
   </g>
   ${wire("M 178 228 L 230 228 L 230 46 L 452 46",RED)}
   ${wire("M 668 46 L 692 46 L 692 22 L 28 22 L 28 228 L 44 228",BLK)}
   <g>
    <rect x="420" y="70" width="280" height="170" rx="8" fill="url(#rlc2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${screw(432,82)}${screw(688,82)}${screw(432,228)}${screw(688,228)}
    ${post(452,70,"#353a41")}
    ${post(668,70,"#26292e")}
    <circle cx="452" cy="46" r="8.5" fill="none" stroke="#cf3a2c" stroke-width="2"/>
    <circle cx="668" cy="46" r="8.5" fill="none" stroke="#0c0e10" stroke-width="2"/>
    <line x1="452" y1="70" x2="452" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <line x1="668" y1="70" x2="668" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <text x="483" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">R = ${LAB_RLC.R} Ω</text>
    <line x1="452" y1="140" x2="460" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <rect x="460" y="131" width="46" height="18" rx="9" fill="url(#rlc2Res)" stroke="#14171b" stroke-width="1.1"/>
    <line x1="470" y1="131" x2="470" y2="149" stroke="#e07b39" stroke-width="3.4"/>
    <line x1="479" y1="131" x2="479" y2="149" stroke="#26221c" stroke-width="3.4"/>
    <line x1="496" y1="131" x2="496" y2="149" stroke="#c9a227" stroke-width="3.4"/>
    <line x1="506" y1="140" x2="514" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <text x="542" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ece5d3">L = ?</text>
    <rect x="514" y="129" width="56" height="22" rx="3" fill="url(#rlc2Core)" stroke="#14171b" stroke-width="1"/>
    <rect x="514" y="129" width="56" height="22" rx="3" fill="${sampTints[sampIx]}" opacity=".30"/>
    <path d="M 518 140 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0" fill="none" stroke="#7a4d16" stroke-width="2.6"/>
    <line x1="570" y1="140" x2="578" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <text x="592" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">C = 1.0 µF</text>
    <rect x="578" y="126" width="28" height="28" rx="6" fill="url(#rlc2Cap)" stroke="#14171b" stroke-width="1.1"/>
    <line x1="578" y1="134" x2="606" y2="134" stroke="#dfe9f2" stroke-width="2" opacity=".65"/>
    <line x1="606" y1="140" x2="614" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <text x="637" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">Rs = ${LAB_RLC.Rs} Ω</text>
    <rect x="614" y="131" width="46" height="18" rx="9" fill="url(#rlc2Res)" stroke="#14171b" stroke-width="1.1"/>
    <line x1="626" y1="131" x2="626" y2="149" stroke="#c0392b" stroke-width="3.4"/>
    <line x1="635" y1="131" x2="635" y2="149" stroke="#26221c" stroke-width="3.4"/>
    <line x1="650" y1="131" x2="650" y2="149" stroke="#c9a227" stroke-width="3.4"/>
    <line x1="660" y1="140" x2="668" y2="140" stroke="#cfd4da" stroke-width="3"/>
    <text x="560" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="#ece5d3">${T("العينة ","SAMPLE ")}${sampIx+1}</text>
    <text x="560" y="214" text-anchor="middle" font-size="9" letter-spacing="1" fill="#b9b09a">${T("دائرة RLC على التوالي","SERIES RLC CIRCUIT")}</text>
   </g>
   <path d="M 614 150 C 590 215 460 244 352 247" fill="none" stroke="#2ea8a0" stroke-width="2.6"/>
   <path d="M 660 150 C 655 215 420 246 304 247" fill="none" stroke="#d9932c" stroke-width="2.6"/>
   <circle cx="614" cy="150" r="4.5" fill="#2ea8a0" stroke="#101216" stroke-width="1.2"/>
   <circle cx="660" cy="150" r="4.5" fill="#d9932c" stroke="#101216" stroke-width="1.2"/>
   <text x="452" y="232" font-size="10" font-weight="700" fill="#2ea8a0">SENSE PROBES</text>
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#rlc2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${post(44,252,"#26292e")}
    ${post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">FUNCTION GENERATOR</text>
    ${lcd(38,292,140,c.fEff,"Hz")}
    <text x="76" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT ${LAB_RLC.V0.toFixed(1)} V</text>
    <text x="168" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">FINE Hz</text>
    ${cTicks}
    <text x="32" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">400</text>
    <text x="108" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">1600</text>
    <circle cx="70" cy="398" r="30" fill="url(#rlc2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="70" y1="398" x2="${ckx}" y2="${cky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="70" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="70" cy="398" r="52" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="70" y="450" text-anchor="middle" font-size="8" letter-spacing="1.5" fill="#7d8791">COARSE</text>
    ${fTicks}
    <text x="141" y="428" text-anchor="middle" font-size="9" fill="#8b96a1">−9</text>
    <text x="195" y="428" text-anchor="middle" font-size="9" fill="#8b96a1">+9</text>
    <circle cx="168" cy="398" r="20" fill="url(#rlc2KnobG)" stroke="#101216" stroke-width="1.3"/>
    <line x1="168" y1="398" x2="${fkx}" y2="${fky}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="168" cy="398" r="3.4" fill="#1e2227" stroke="#79838e" stroke-width=".8"/>
    <circle cx="168" cy="398" r="30" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="168" y="448" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4">${(b.fine>0?"+":"")+(b.fine||0)} Hz</text>
   </g>
   <g>
    <rect x="252" y="252" width="448" height="200" rx="12" fill="url(#rlc2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="252" y="252" width="448" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="296" cy="252" r="7" fill="url(#rlc2Steel)" stroke="#101216" stroke-width="1.2"/>
    <circle cx="296" cy="252" r="2.6" fill="#0c0e10"/>
    <circle cx="344" cy="252" r="7" fill="url(#rlc2Steel)" stroke="#101216" stroke-width="1.2"/>
    <circle cx="344" cy="252" r="2.6" fill="#0c0e10"/>
    ${rlc2ScreenInner(b)}
    <text x="268" y="447" font-size="9.5" letter-spacing="1.5" fill="#7d8791">OSCILLOSCOPE</text>
    <text x="430" y="447" text-anchor="middle" font-size="9.5" fill="#7d8791">LC = 0.2 div</text>
    <text x="640" y="334" text-anchor="middle" font-size="9" letter-spacing="1" fill="#7d8791">V/div</text>
    ${vTicks}
    ${vLabels}
    <circle cx="640" cy="378" r="23" fill="url(#rlc2KnobG)" stroke="#101216" stroke-width="1.3"/>
    <line x1="640" y1="378" x2="${vkx}" y2="${vky}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="640" cy="378" r="3.2" fill="#1e2227" stroke="#79838e" stroke-width=".8"/>
    <circle cx="640" cy="378" r="34" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="640" y="426" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4">${b.vd} V/div</text>
    ${screw(264,264)}${screw(688,264)}
   </g>`;
}
/* The bench state line of the Lab System V2 workspace, composed
   as the batch standard three short lines (Step / Recorded /
   Next) from the live bench state alone: the effective
   frequency, the held volts per division setting and the
   displayed wave's peak, how many readings the fitted sample
   holds, and the single next action the bench's own gates
   imply. It states procedure and the learner's own progress
   only; it never reads the fitted sample's hidden inductance. */
function rlc2StateText(session){
  const b=session.bench,rows=session.rows||[];
  const c=rlc2Calc(b);
  const guard=oscAmpGuard(c.amp);
  const errPct=rlcRowErrPct(b,c.fEff,b.vd);
  const ex=rlcExtract(b);
  const fit=ex.fitted||{rows:rows.length,stage:rows.length<7?"few":"half",done:false,missL:false,missR:false};
  let next;
  if(session.finished)next=T("التالي: انتهت التجربة وحُفظت نتيجتها. راجع استخراجك في لوحة الرسم والاستخراج.","Next: the experiment is finished and its result is saved. Review your extraction in the graph and extraction panel.");
  else if(fit.done)next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ تردد رنينك وحثك الذاتي المستخرجين من صفوفك، ثم اضغط زر الإنهاء.","Next: open the graph and extraction panel and read your resonance frequency and inductance extracted from your rows, then press the finish button.");
  else if(guard==="clip")next=T("التالي: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أكبر حتى ترى الموجة كاملة داخل الشاشة.","Next: turn the rotary volts per division switch on the scope's front panel to a larger setting until the whole wave is inside the screen.");
  else if(guard==="small")next=T("التالي: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أنعم حتى تكبر الموجة عن قسم ونصف.","Next: turn the rotary volts per division switch to a finer setting until the wave grows beyond one and a half divisions.");
  else if(errPct>3)next=T("التالي: حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق أو غيّر إعداد الفولت لكل قسم حتى تقع سعة الموجة حيث تُقرأ بصدق، ثم سجّل.","Next: nudge the frequency by a few hertz with the fine tuning knob or change the volts per division setting until the wave amplitude falls where it can be read honestly, then record.");
  else if(fit.stage==="few")next=T("التالي: سجّل صفوفًا تحصر القمة من الجانبين حتى تبلغ 7 صفوف على الأقل (عندك الآن ","Next: record rows bracketing the peak from both sides until you reach at least 7 rows (you now have ")+rows.length+T(").", ").");
  else if(fit.stage==="edge")next=T("التالي: سجّل صفوفًا أبعد من الطرف الذي يقف عنده أعلى صفوفك حتى يبدأ التيار في الانخفاض بعده، فالقمة لم تُحصر بعد.","Next: record rows beyond the end where your highest row stands until the current starts falling past it, for the peak is not bracketed yet.");
  else if(fit.stage==="half")next=T("التالي: واصل التسجيل أبعد عن القمة في ","Next: keep recording further from the peak on ")+(fit.missL&&fit.missR?T("الجانبين","both sides"):fit.missL?T("الجانب الأيسر","the left side"):T("الجانب الأيمن","the right side"))+T(" حتى ينخفض التيار دون القمة مقسومة على الجذر التربيعي لاثنين هناك."," until the current falls below the peak divided by the square root of two there.");
  else if(fit.stage==="peakgap")next=T("التالي: سجّل صفوفًا ضمن 50 هرتز من أعلى صف عندك في الجانب الذي فيه الفاصل الواسع، حتى يُثبَّت مستوى القمة بصفوف قريبة من جانبيه.","Next: record rows within 50 Hz of your highest row on the side where the gap is wide, until the peak level is pinned by close rows on both of its sides.");
  else if(fit.stage==="wide")next=T("التالي: سجّل صفوفًا إضافية بين الصفين المحيطين بنقطة نصف القدرة في الجانب الواسع، أقرب إلى موضع الانخفاض، حتى يضيق الفاصل إلى 50 هرتز أو أقل.","Next: record extra rows between the two rows around the half power point on the wide side, closer to where the fall happens, until the gap narrows to 50 Hz or less.");
  else next=T("التالي: اضغط «تسجيل القراءة» لالتقاط سعة الموجة المعروضة عند هذا التردد.","Next: press «Record reading» to capture the displayed wave amplitude at this frequency.");
  return T("الخطوة: ","Step: ")+"f = "+c.fEff+" Hz · "+b.vd+" V/div · "+T("قمة الموجة ","wave peak ")+c.amp.toFixed(1)+" div"
    +"\n"+T("المسجل: ","Recorded: ")+rows.length+T(" قراءة · العينة "," readings · sample ")+(b.sampleIx+1)+T(" من 3"," of 3")+(fit.done?T(" · الاستخراج جاهز"," · extraction ready"):"")
    +"\n"+next;
}
function buildRlc2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.f===undefined)b.f=1000;
  if(b.fine===undefined)b.fine=0;
  if(!b.samples||b.samples.length!==3){
    const Ls=[0.020,0.025,0.030,0.035,0.040],pool=Ls.slice(),S=[];
    if(b.L&&pool.indexOf(b.L)>=0)S.push(pool.splice(pool.indexOf(b.L),1)[0]);
    while(S.length<3&&pool.length)S.push(pool.splice(ri(0,pool.length-1),1)[0]);
    b.samples=S;
  }
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.sampleIx];
  b.L=b.samples[b.sampleIx];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 8px">${T("دائرة RLC على التوالي: مقاومة معلنة ","A series RLC circuit: a stated resistance ")}<b dir="ltr">R = ${LAB_RLC.R} Ω</b>${T(" وسعة معلنة "," and a stated capacitance ")}<b dir="ltr">C = 1.0 µF</b>${T(" وحث ذاتي مخفي حتى الاستخراج، مع مقاومة استشعار معلنة "," and an inductance hidden until the extraction, with a stated sense resistor ")}<b dir="ltr">Rs = ${LAB_RLC.Rs} Ω</b>${T(" يقرأ راسم الإشارات جهدها (أصغر تدريج 0.2 قسم)، وسعة مصدر "," whose voltage the oscilloscope reads (least count 0.2 division), and a supply amplitude of ")}<b dir="ltr">${LAB_RLC.V0} V</b>.</p>
   <p class="small" id="rlc2Settings" dir="ltr" style="margin:0 0 4px"></p>
   <p class="small" id="rlc2State" style="margin:0 0 10px;white-space:pre-line"></p>
   <div class="lab-scene" id="rlc2Scene" dir="ltr"><svg id="rlc2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة رنين RLC: مولد دوال ببكرة تردد خشنة وبكرة ضبط دقيق وشاشة رقمية يغذي دائرة RLC على التوالي على لوحة دائرة، وراسم إشارات بمفتاح فولت لكل قسم دوّار يقرأ جهد مقاومة الاستشعار، وصينية عليها ثلاث عينات ملفات تُركَّب إحداها بالضغط عليها","RLC resonance bench: a function generator with a coarse frequency knob, a fine vernier knob and a digital display feeding a series RLC circuit on a circuit board, an oscilloscope with a rotary volts per division switch reading the sense resistor voltage, and a tray of three coil samples of which one is fitted by tapping it")}"></svg></div>
   <button class="btn amber block" id="rlc2Record" style="margin-top:12px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="rlc2Hint"></p>
   <div id="rlc2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#rlc2Hint");
  const svg=q("#rlc2Svg");
  /* The bench auto-ranges at every frequency change, exactly
     as audited: the setting it presents for a reading is its
     own choice, recomputed from the single frequency source,
     and a learner turn of the scope's switch afterwards lasts
     only until the next frequency change. */
  const autoRange=()=>{b.vd=rlcAutoVd(b,rlcFreq(b));};
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=rlc2SceneInner(b);
    const st=q("#rlc2Settings");
    if(st)st.textContent="SENSE Rs · "+b.vd+" V/div · "+oscTbText(rlcFreq(b));
    const ss=q("#rlc2State");if(ss)ss.textContent=rlc2StateText(session);
  };
  const paintAll=()=>{paintScene();paintRlc2Data(session);};
  /* Fitting a sample: the bench state points at the sample's
     own inductance and its own saved rows (session.rows
     follows), so the table, graph and extraction below show
     that sample's data; every other sample's rows stay
     untouched in rowsSet. */
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.L=b.samples[ix];session.rows=b.rowsSet[ix];
    autoRange();
    paintAll();
    hint.textContent=T("رُكّبت العينة "+AR(ix+1)+" على لوحة الدائرة مكان العينة السابقة: الراسم يقيسها هي الآن، والجدول والرسم المعروضان هما بياناتها هي ("+AR(session.rows.length)+" قراءة محفوظة لها). قراءات العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Sample "+(ix+1)+" is now fitted on the circuit board in place of the previous sample: the scope measures it now, and the table and graph shown are its own ("+session.rows.length+" readings saved for it). The other samples' readings are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: circular drags on the two
     generator knobs (the coarse knob steps the stated 10 Hz
     steps, the vernier steps 1 Hz), a tap on the vernier
     resets it to zero, and the scope's rotary volts per
     division switch snaps between its five stated detents
     (a tap steps to the next detent). Handlers live on the
     persistent SVG root and hit-test by coordinates, so the
     rAF-throttled repaints (which replace only the SVG's
     inner content) never drop a drag or its pointer
     capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const circDeg=(p,cx,cy)=>Math.atan2(p.y-cy,p.x-cx)*180/Math.PI;
  const knobDeg=(p,cx,cy)=>Math.atan2(p.x-cx,-(p.y-cy))*180/Math.PI;
  const detentIx=(p,cx,cy)=>Math.max(0,Math.min(4,Math.round((knobDeg(p,cx,cy)+135)/67.5)));
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=220&&p.y>=63&&p.y<=145)?Math.floor((p.y-63)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.sampleIx){mountSample(trayHit);return;}
    if(Math.hypot(p.x-70,p.y-398)<=52)drag={m:"c",last:circDeg(p,70,398),acc:0,moved:false};
    else if(Math.hypot(p.x-168,p.y-398)<=30)drag={m:"n",last:circDeg(p,168,398),acc:0,moved:false};
    else if(Math.hypot(p.x-640,p.y-378)<=34)drag={m:"v",moved:false};
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup before the tap logic (Round 5 drag
     audit): a genuine drag whose travel arrives with the pointerup
     itself must land, not be read as a tap and stepped. */
  const applyDrag=p=>{
    if(drag.m==="c"){
      const a=circDeg(p,70,398);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      let changed=false;
      while(drag.acc>=2.25){drag.acc-=2.25;if(b.f<LAB_RLC.fMax){b.f+=10;changed=true;}}
      while(drag.acc<=-2.25){drag.acc+=2.25;if(b.f>LAB_RLC.fMin){b.f-=10;changed=true;}}
      if(changed){drag.moved=true;autoRange();paintSoon();}
    }else if(drag.m==="n"){
      const a=circDeg(p,168,398);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      let changed=false;
      while(drag.acc>=15){drag.acc-=15;if(b.fine<9){b.fine+=1;changed=true;}}
      while(drag.acc<=-15){drag.acc+=15;if(b.fine>-9){b.fine-=1;changed=true;}}
      if(changed){drag.moved=true;autoRange();paintSoon();}
    }else if(drag.m==="v"){
      const ix=detentIx(p,640,378);
      if(LAB_RLC.vds[ix]!==b.vd){b.vd=LAB_RLC.vds[ix];drag.moved=true;paintSoon();}
    }
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    applyDrag(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    applyDrag(svgPt(e));
    if(drag.m==="c"&&!drag.moved){b.f=b.f>=LAB_RLC.fMax?LAB_RLC.fMin:b.f+10;autoRange();paintScene();}
    else if(drag.m==="n"&&!drag.moved){if(b.fine!==0){b.fine=0;autoRange();}paintScene();}
    else if(drag.m==="v"&&!drag.moved){b.vd=LAB_RLC.vds[(Math.max(0,LAB_RLC.vds.indexOf(b.vd))+1)%5];paintScene();}
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#rlc2Record").onclick=()=>{
    const c=rlc2Calc(b);
    const guard=oscAmpGuard(c.amp);
    if(guard==="clip"){hint.textContent=T("الموجة تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي، فلا يمكن قراءة قمتها بصدق: اختر إعدادًا أكبر (فولت لكل قسم أعلى) حتى ترى الموجة كاملة.","The wave runs off the screen at the current volts per division setting, so its peak cannot be read honestly: choose a larger setting (more volts per division) until you see the whole wave.");return;}
    if(guard==="small"){hint.textContent=T("الموجة أصغر من قسم ونصف عند الإعداد الحالي، فلا يمكن قراءتها بصدق بدقة 0.2 قسم: اختر إعدادًا أنعم (فولت لكل قسم أقل) حتى تكبر الموجة.","The wave is smaller than one and a half divisions at the current setting, so it cannot be read honestly at 0.2 division granularity: choose a finer setting (fewer volts per division) until the wave grows.");return;}
    /* Admission, in the pattern of the Experiment 26 gate:
       the bench replays this exact row as a perfect record
       and refuses it while the 0.2 division rounding alone
       would put more than 3 percent into the stored current,
       so no row that reaches the table, on any setting the
       learner chooses, can carry a rounding error above
       that bound. */
    if(rlcRowErrPct(b,c.fEff,b.vd)>3){hint.textContent=T("عند هذا التردد والإعداد بعينهما تقع سعة الموجة حيث لا يمكن لقراءة 0.2 قسم أن تكون صادقة: تقريب القراءة وحده يحرّك التيار أكثر من 3 بالمئة. حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق، أو اختر إعداد فولت لكل قسم آخر، ثم سجّل من جديد.","At this exact frequency and setting the wave amplitude falls where a 0.2 division reading cannot be honest: rounding the reading alone would move the current by more than 3 percent. Nudge the frequency by a few hertz with the fine tuning knob, or choose another volts per division setting, then record again.");return;}
    /* Displayed equals used: the captured amplitude is the
       displayed wave estimated at the instrument's least
       count of 0.2 division, and every stored and scored
       quantity below is derived from the captured reading
       alone. */
    if(!(c.d>0)){hint.textContent=T("قراءتك أصغر من نصف أصغر تدريج للأداة (0.2 قسم) فتقرّب إلى الصفر: أعد قراءة السعة من خط المنتصف إلى القمة.","Your reading is smaller than half the instrument's least count (0.2 division) and rounds to zero: read the amplitude again from the centre line to the peak.");return;}
    const Vs=c.d*b.vd;
    const row={f:c.fEff,Vs:Vs,I0:Vs/LAB_RLC.Rs,d:c.d,vd:b.vd};
    const ix=session.rows.findIndex(rw=>rw.f===row.f);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    paintRlc2Data(session);
    hint.textContent=T("سُجل الصف في الجدول. غيّر التردد وكرر القراءة، واصطاد القمة بالحصر من الجانبين.","Row recorded in the table. Change the frequency and repeat the reading, and hunt the peak by bracketing from both sides.");
  };
  autoRange();
  paintAll();
}
function paintRlc2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#rlc2Data");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  const ss=stage.querySelector("#rlc2State");if(ss)ss.textContent=rlc2StateText(session);
  if(!rows.length){wrap.innerHTML=`<p class="small" style="margin:10px 0 0">${T("لا قراءات مسجلة بعد للعينة "+AR(b.sampleIx+1)+": اضبط التردد ببكرتي المولد، ولاحظ موجة مقاومة الاستشعار على شاشة الراسم، ثم اضغط «تسجيل القراءة».","No readings recorded yet for sample "+(b.sampleIx+1)+": set the frequency with the two generator knobs, watch the sense resistor wave on the scope screen, then press «Record reading».")}</p>`;return;}
  const head=`<th>${T("التردد f (هرتز)","Frequency f (Hz)")}</th><th>${T("جهد الاستشعار Vs (فولت)","Sense voltage Vs (V)")}</th><th>${T("سعة التيار I0 (أمبير)","Current amplitude I0 (A)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.f}</td><td dir="ltr">${(+r.Vs).toFixed(2)}</td><td dir="ltr">${(+r.I0).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  /* Recorded rows store their current as I0; the half power
     helper and the graph read I. Hand the helper the rows in
     its own shape: without this mapping its peak scan compares
     undefined values, mi never leaves zero, and the extraction
     can never open. */
  const hp=rlcHalfPower(rows.map(r=>({f:r.f,I:r.I0})));
  if(rows.length<7){
    html+=`<p class="small" style="margin:0">${T("سجّل "+AR(7)+" صفوف على الأقل تحصر القمة من الجانبين لفتح الرسم والاستخراج. عندك الآن "+AR(rows.length)+" من "+AR(7)+".","Record at least 7 rows bracketing the peak from both sides to unlock the graph and extraction. You currently have "+rows.length+" of 7.")}</p>`;
    wrap.innerHTML=html;
  }else if(hp.mi===0||hp.mi===hp.srt.length-1){
    html+=`<p class="small" style="margin:0">${T("أعلى صفوفك عند طرف مدى تردداتك، فالقمة لم تُحصر بعد: سجّل صفوفًا أبعد من الطرف الأعلى تيارًا حتى يبدأ التيار في الانخفاض بعده.","Your highest row is at the edge of your frequency range, so the peak is not bracketed yet: record rows beyond the highest current end until the current starts falling past it.")}</p>`;
    wrap.innerHTML=html;
  }else if(!hp.f1||!hp.f2){
    const miss=[];
    if(!hp.f1)miss.push(T("الجانب الأيسر من القمة","the left side of the peak"));
    if(!hp.f2)miss.push(T("الجانب الأيمن من القمة","the right side of the peak"));
    html+=`<p class="small" style="margin:0">${T("القمة محصورة، لكن التيار لم ينخفض بعد دون القمة مقسومة على الجذر التربيعي لاثنين في: ","The peak is bracketed, but the current has not yet fallen below the peak divided by the square root of two on: ")}${miss.join(T(" و"," and "))}${T(". واصل التسجيل أبعد عن القمة في ذلك الجانب حتى ينخفض التيار بما يكفي.",". Keep recording further from the peak on that side until the current falls far enough.")}</p>`;
    wrap.innerHTML=html;
  }else if((hp.srt[hp.mi].f-hp.srt[hp.mi-1].f)>50||(hp.srt[hp.mi+1].f-hp.srt[hp.mi].f)>50){
    const pgaps=[];
    if((hp.srt[hp.mi].f-hp.srt[hp.mi-1].f)>50)pgaps.push(T("يسار أعلى صف (الفاصل "+AR(hp.srt[hp.mi].f-hp.srt[hp.mi-1].f)+" هرتز)","to the left of your highest row (a gap of "+(hp.srt[hp.mi].f-hp.srt[hp.mi-1].f)+" Hz)"));
    if((hp.srt[hp.mi+1].f-hp.srt[hp.mi].f)>50)pgaps.push(T("يمين أعلى صف (الفاصل "+AR(hp.srt[hp.mi+1].f-hp.srt[hp.mi].f)+" هرتز)","to the right of your highest row (a gap of "+(hp.srt[hp.mi+1].f-hp.srt[hp.mi].f)+" Hz)"));
    html+=`<p class="small" style="margin:0">${T("قمتك محصورة، لكن أعلى صف عندك ليس مثبّتًا بصفوف قريبة من الجانبين: توجد فواصل أوسع من 50 هرتز ","Your peak is bracketed, but your highest row is not pinned by close rows on both sides: there are gaps wider than 50 Hz ")}${pgaps.join(T(" و"," and "))}${T(". مستوى القمة الذي تُبنى عليه نقطتا نصف القدرة يأتي من أعلى صف نفسه، فإذا كان أقرب جار له بعيدًا لم يكن ذلك المستوى صادقًا. سجّل صفوفًا ضمن 50 هرتز من أعلى صفك في الجانب الفارغ، ومقبض الضبط الدقيق يساعدك على الوقوف على الترددات البينية.",". The peak level that both half power points are built on comes from the highest row itself, so if its nearest neighbour is far away that level is not honest. Record rows within 50 Hz of your highest row on the empty side. The fine tuning knob helps you stand on the in-between frequencies.")}</p>`;
    wrap.innerHTML=html;
  }else if((hp.b1&&hp.b1>50)||(hp.b2&&hp.b2>50)){
    const wide=[];
    if(hp.b1&&hp.b1>50)wide.push(T("الجانب الأيسر من القمة (الصفان حول نقطة نصف القدرة متباعدان "+AR(hp.b1)+" هرتز)","the left side of the peak (the two rows around the half power point are "+hp.b1+" Hz apart)"));
    if(hp.b2&&hp.b2>50)wide.push(T("الجانب الأيمن من القمة (الصفان حول نقطة نصف القدرة متباعدان "+AR(hp.b2)+" هرتز)","the right side of the peak (the two rows around the half power point are "+hp.b2+" Hz apart)"));
    html+=`<p class="small" style="margin:0">${T("نقطتا نصف القدرة موجودتان، لكن الاستيفاء بين صفين متباعدين أكثر من 50 هرتز لا يحدد موضع النقطة بصدق في: ","Both half power points exist, but interpolating between two rows more than 50 Hz apart cannot locate the point honestly on: ")}${wide.join(T(" و"," and "))}${T(". سجّل صفوفًا إضافية بين هذين الصفين، أقرب إلى موضع الانخفاض، حتى يضيق الفاصل إلى 50 هرتز أو أقل، ومقبض الضبط الدقيق يساعدك على الوقوف على الترددات البينية.",". Record extra rows between those two rows, closer to where the fall happens, until the gap narrows to 50 Hz or less. The fine tuning knob helps you stand on the in-between frequencies.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const f0L=Math.sqrt(hp.f1*hp.f2);
    const f0acc=1/(2*Math.PI*Math.sqrt(b.L*LAB_RLC.C));
    const errF=Math.abs(f0L-f0acc)/f0acc*100;
    const LmH=1/Math.pow(2*Math.PI*f0L,2)/LAB_RLC.C*1000,Lacc=b.L*1000;
    const errL=Math.abs(LmH-Lacc)/Lacc*100;
    const score=Math.max(0,Math.min(100,Math.round(100-(errF+errL)/2)));
    html+=`
   ${rlcGraphSVG(hp)}
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("أعلى صفوفك: القمة المقيسة عند","Your highest row: the measured peak at")}</span><b dir="ltr">f = ${hp.srt[hp.mi].f} Hz · I0 = ${hp.Imax.toFixed(3)} A</b></div>
     <div class="lab-xrow"><span>${T("نقطتا نصف القدرة المستوفتان من صفوفك","The two half power points interpolated from your rows")}</span><b dir="ltr">f1 = ${hp.f1.toFixed(0)} Hz · f2 = ${hp.f2.toFixed(0)} Hz</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">f0 = √(f1 · f2)</p>
     <div class="lab-xrow"><span>${T("تردد رنينك المستخرج","Your extracted resonance frequency")}</span><b dir="ltr">${f0L.toFixed(0)} Hz</b></div>
     <div class="lab-xrow"><span>${T("تردد الرنين المقبول من الحث المخفي والسعة المعلنة","Accepted resonance frequency from the hidden inductance and the stated capacitance")}</span><b dir="ltr">${f0acc.toFixed(0)} Hz</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ ترددك","Percentage error of your frequency")}</span><b dir="ltr">${errF.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("حثك المحسوب من ترددك والسعة المعلنة","Your inductance computed from your frequency and the stated capacitance")}</span><b dir="ltr">${LmH.toFixed(1)} mH</b></div>
     <div class="lab-xrow"><span>${T("الحث الذاتي المقبول للملف","Accepted inductance of the coil")}</span><b dir="ltr">${Lacc.toFixed(0)} mH</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ حثك","Percentage error of your inductance")}</span><b dir="ltr">${errL.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="rlc2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#rlc2Finish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "اصطدت قمة الرنين بالحصر: قرأت سعة التيار من راسم الإشارات عبر مقاومة الاستشعار 10 أوم عند ترددات كثيرة، فرسمت صفوفك قمة بلغت "+hp.Imax.toFixed(3)+" أمبير عند "+hp.srt[hp.mi].f+" هرتز. ومن نقطتي نصف القدرة المستوفتين من صفوفك، "+hp.f1.toFixed(0)+" و"+hp.f2.toFixed(0)+" هرتز، جاء تردد رنينك "+f0L.toFixed(0)+" هرتز، مقابل التردد المقبول "+f0acc.toFixed(0)+" هرتز المحسوب من الحث المخفي والسعة المعلنة 1.0 ميكروفاراد، بنسبة خطأ "+errF.toFixed(1)+"٪. ومن ترددك حسبت حثًا "+LmH.toFixed(1)+" ملي هنري مقابل المقبول "+Lacc.toFixed(0)+" ملي هنري، بنسبة خطأ "+errL.toFixed(1)+"٪. قوة طريقة نصف القدرة أنها لا تطلب الوقوف على القمة نفسها: جانبا القمة الحادان يحملان معلومة موضعها بدقة أعلى من رأسها المسطح.",
        "You hunted the resonance peak by bracketing: you read the current amplitude from the oscilloscope across the 10 ohm sense resistor at many frequencies, and your rows drew a peak reaching "+hp.Imax.toFixed(3)+" A at "+hp.srt[hp.mi].f+" Hz. From the two half power points interpolated from your rows, "+hp.f1.toFixed(0)+" and "+hp.f2.toFixed(0)+" Hz, your resonance frequency came out as "+f0L.toFixed(0)+" Hz, against the accepted frequency of "+f0acc.toFixed(0)+" Hz computed from the hidden inductance and the stated capacitance of 1.0 microfarad, a percentage error of "+errF.toFixed(1)+"%. From your frequency you computed an inductance of "+LmH.toFixed(1)+" mH against the accepted "+Lacc.toFixed(0)+" mH, a percentage error of "+errL.toFixed(1)+"%. The strength of the half power method is that it never asks you to stand exactly on the peak: the steep sides of the peak carry the information about its position more precisely than its flat top.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintRlc2Data(session);};});
}

/* ---------- Exp 27 extraction, standing values and gate mirror
   (pure reads of the bench state, for the fs27 shell) ---------- */

/* The bench's extraction state on the learner's own rows,
   pure: for each of the three coil samples, its recorded row
   count, its measured peak (the highest row's current and
   frequency), the stage its rows have reached through the
   very gates paintRlc2Data applies (at least 7 rows, the
   peak bracketed, both half power crossings found, the
   highest row pinned within 50 Hz on both sides, each
   crossing bracketed by rows at most 50 Hz apart), and, when
   every gate passes, the extracted resonance frequency (the
   square root of the product of the two half power
   frequencies), its percentage error against the accepted
   frequency, the inductance computed from it and its
   percentage error, and the bench's score (100 minus the
   mean of the two errors), exactly as paintRlc2Data computes
   them. A sample is done exactly when paintRlc2Data shows
   its extraction and finish button. It reads the hidden
   inductances only to score the learner's own extraction,
   the same comparison the extraction panel itself states. */
function rlcExtract(b){
  if(!b||!b.samples||!b.rowsSet)return {ok:false,samples:[],fitted:null,doneSample:null};
  const per=b.samples.map(function(L,ix){
    const rows=(b.rowsSet[ix]||[]).slice();
    let stage="few",done=false,Imax=null,peakF=null,f1=null,f2=null,f0L=null,f0acc=null,errF=null,LmH=null,Lacc=null,errL=null,score=null,missL=false,missR=false;
    if(rows.length){
      const hp=rlcHalfPower(rows.map(function(r){return {f:r.f,I:r.I0};}));
      Imax=hp.Imax;peakF=hp.srt[hp.mi].f;f1=hp.f1;f2=hp.f2;
      if(rows.length<7)stage="few";
      else if(hp.mi===0||hp.mi===hp.srt.length-1)stage="edge";
      else if(!hp.f1||!hp.f2){stage="half";missL=!hp.f1;missR=!hp.f2;}
      else if((hp.srt[hp.mi].f-hp.srt[hp.mi-1].f)>50||(hp.srt[hp.mi+1].f-hp.srt[hp.mi].f)>50)stage="peakgap";
      else if((hp.b1&&hp.b1>50)||(hp.b2&&hp.b2>50))stage="wide";
      else{
        stage="done";done=true;
        f0L=Math.sqrt(hp.f1*hp.f2);
        f0acc=1/(2*Math.PI*Math.sqrt(L*LAB_RLC.C));
        errF=Math.abs(f0L-f0acc)/f0acc*100;
        LmH=1/Math.pow(2*Math.PI*f0L,2)/LAB_RLC.C*1000;Lacc=L*1000;
        errL=Math.abs(LmH-Lacc)/Lacc*100;
        score=Math.max(0,Math.min(100,Math.round(100-(errF+errL)/2)));
      }
    }
    return {ix:ix,rows:rows.length,stage:stage,done:done,Imax:Imax,peakF:peakF,f1:f1,f2:f2,f0L:f0L,f0acc:f0acc,errF:errF,LmH:LmH,Lacc:Lacc,errL:errL,score:score,missL:missL,missR:missR};
  });
  const fitted=per[b.sampleIx||0]||null;
  const doneSample=per.find(function(p){return p.done;})||null;
  return {ok:!!doneSample,samples:per,fitted:fitted,doneSample:doneSample};
}

/* The bench's standing display values, pure: everything the
   scene itself states openly for the fitted sample (the
   effective frequency from the single coarse plus fine
   source, the held volts per division setting, the displayed
   wave's amplitude in divisions and its least count capture,
   the readability guard at the held setting, and the
   percentage error the 0.2 division rounding alone would put
   into a row recorded now), read exactly as rlc2Calc and the
   record path compute them. It never exposes the fitted
   sample's hidden inductance. */
function rlcCalcOf(b){
  const c=rlc2Calc(b);
  return {ix:b.sampleIx||0,fEff:c.fEff,f:b.f,fine:b.fine||0,vd:b.vd,
    amp:c.amp,d:c.d,guard:oscAmpGuard(c.amp),
    errPct:rlcRowErrPct(b,c.fEff,b.vd)};
}

/* The shipped record gates, pure: mirrors, condition for
   condition and in the shipped order, the refusal logic of
   the Record reading button inside buildRlc2Bench for the
   bench's current state, and returns the name of the gate
   that would refuse the press (or null when the press would
   record). It computes with the bench state only and names
   gates only; it never exposes a hidden value. */
function rlcGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  const c=rlc2Calc(b);
  const g=oscAmpGuard(c.amp);
  if(g)return g;
  if(rlcRowErrPct(b,c.fEff,b.vd)>3)return "adm";
  if(!(c.d>0))return "zero";
  return null;
}

/* ---------- Exp 27 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[27]=buildRlc2Bench;
window.ORB_LAB_27={meta:{id:27,engine:"1.0"},
  mount:function(session){return buildRlc2Bench(session);},
  paintData:function(session){return paintRlc2Data(session);},
  extract:rlcExtract,calc:rlcCalcOf,gateKey:rlcGateKey};
