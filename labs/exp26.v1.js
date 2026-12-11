"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 26 (alternating
   current and impedance: a function generator of stated
   amplitude 6.0 V drives a pure inductor of hidden inductance
   in series with a stated 2 ohm sense resistor; the
   oscilloscope shows the supply wave on channel 1 at a fixed
   stated 2 V per division and the sense resistor wave on
   channel 2 at a learner-chosen setting; the learner reads
   both amplitudes in divisions at the scope's 0.2 division
   least count, works the current out from the sense resistor,
   records the impedance at the five stated frequencies, and
   extracts the inductance from the slope of Z against f,
   which equals 2 pi L).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 26; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#acState) is composed as the
   batch standard three short lines (Step / Recorded / Next),
   every value still read from the same bench state.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[26] = buildAcBench) and publishes
   window.ORB_LAB_26 = { meta: { id: 26, engine: "1.0" },
   mount, paintData, extract, calc, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12, Exp 16, Exp 17, Exp 18 and Exp 19 splits: the
   LAB_DEFS[26] descriptor, with its init and instructions
   (platform registry data; its init deals the session's
   inductance through acPickL and runs only through
   startBenchLab, which the loader wraps, so this module's
   functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 26, and
   the fs26 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind
   their existing typeof guards, exactly as the fs19 shell
   reads its module's functions.
   Shared pieces that stay in the monolith: the record-path
   rounding acRoundDiv and the scope helpers oscTbText and
   oscAmpGuard (read by the bench of Experiment 27 as well as
   by this module, so they remain monolith globals and this
   module reads them at run time), the shared oscilloscope
   instrument in LAB_INSTRUMENTS, and the shared bench
   plumbing the builder calls at run time (labFit,
   feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, T, AR, ri and the LAB_BENCH_BUILDERS
   registry). No ac or ac2 helper (acTrue, acPerfectRow,
   acAcceptable, acPickL, acTrigAmp, acTrigOK, acTrigOKBoth,
   ac2GenSamples, ac2Calc, ac2Post, ac2Wire, ac2LCD,
   ac2Screw, ac2ScreenInner, ac2SceneInner, buildAcBench,
   paintAcData) is called by any other experiment's bench
   (grep-proven across index.html and labs/*.js before the
   move: the only outside references were the LAB_DEFS[26]
   init call to acPickL, which runs through the wrapped
   startBenchLab after this module loads, and the
   registration line itself, replaced by a stub); the only
   cross references are the fs26 shell blocks in index.html
   reading window.ORB_LAB_26 at run time.
   ===================================================================== */

/* ---------- Exp 26 constants ----------
   Supply amplitude V0 = 6.0 V (stated), channel 1 at a
   stated 2 V/div. The inductor (hidden L) is in series with
   the stated sense resistor Rs = 2 ohm; channel 2 shows the
   sense resistor waveform, so I0 = Vs / Rs and the total
   impedance the learner computes is Z = V0 / I0. The hidden
   inductance is dealt by the acceptance gate below, not
   from a fixed set: the shipped fixed set failed the
   standing 3.5 percent rule on single rows (worst 4.52
   percent), because at the higher frequencies the sense
   voltage is small against the 0.2 division least count on
   the only channel 2 setting that keeps it on screen. */
const LAB_AC={V0:6,Rs:2,vd1:2,freqs:[100,200,300,400,500],vd2s:[0.02,0.05,0.1,0.2,0.5],LmHMin:40,LmHMax:100};
function acTrue(b,f){
  const X=2*Math.PI*f*b.L,Z=Math.sqrt(LAB_AC.Rs*LAB_AC.Rs+X*X),I0=LAB_AC.V0/Z;
  return {Z:Z,I0:I0,Vs:I0*LAB_AC.Rs};
}
/* One perfect record at frequency f for a candidate L,
   replayed exactly as the bench records it: the finest
   channel 2 setting whose true amplitude stays on screen
   and at least 1.5 divisions, both amplitudes rounded to
   0.2 division, then V0, I0 and Z derived from the rounded
   readings alone. Null when no setting can hold the trace. */
function acPerfectRow(L,f){
  const tr=acTrue({L:L},f);
  let vd=null;
  for(let i=0;i<LAB_AC.vd2s.length;i++){const a=tr.Vs/LAB_AC.vd2s[i];if(a<=4.02&&a>=1.5){vd=LAB_AC.vd2s[i];break;}}
  if(vd===null)return null;
  const V0=acRoundDiv(LAB_AC.V0/LAB_AC.vd1)*LAB_AC.vd1,I0=acRoundDiv(tr.Vs/vd)*vd/LAB_AC.Rs;
  return {f:f,V0:V0,I0:I0,Z:V0/I0,trueZ:tr.Z};
}
/* The generator acceptance gate: a candidate inductance is
   dealable only when a perfect learner's worst single row
   impedance error and the extracted inductance error from
   the shipped free intercept least squares fit of Z
   against f both stay at or under 3.0 percent, inside the
   standing 3.5 percent rule with margin. */
function acAcceptable(L){
  const rows=[];
  for(let i=0;i<LAB_AC.freqs.length;i++){
    const r=acPerfectRow(L,LAB_AC.freqs[i]);
    if(!r)return false;
    if(Math.abs(r.Z-r.trueZ)/r.trueZ*100>3)return false;
    rows.push(r);
  }
  const fit=labFit(rows,"f","Z");
  if(!fit||!(fit.slope>0))return false;
  const LmH=fit.slope/(2*Math.PI)*1000;
  return Math.abs(LmH-L*1000)/(L*1000)*100<=3;
}
function acPickL(){
  const ok=[];
  for(let m=LAB_AC.LmHMin;m<=LAB_AC.LmHMax;m++){const L=m/1000;if(acAcceptable(L))ok.push(L);}
  if(!ok.length)return 0.08;
  return ok[ri(0,ok.length-1)];
}
/* The trigger state of the bench's oscilloscope: the trace
   is triggered (steady) only while the trigger level, in
   screen divisions, lies strictly inside the peak of the
   wave it is set against. Outside the peak the trace rolls
   and no amplitude on it can be read honestly. */
function acTrigAmp(b){
  const tr=acTrue(b,b.f);
  return b.chan==="ch1"?LAB_AC.V0/LAB_AC.vd1:tr.Vs/b.vd2;
}
function acTrigOK(b){
  return Math.abs(b.trig||0)<acTrigAmp(b)-1e-9;
}
/* Recording needs BOTH waves steady, not only the displayed
   one: the row is built from the channel 1 reading and the
   channel 2 reading together, so the level must lie inside
   the channel 1 peak (always 3.0 divisions) and inside the
   channel 2 peak at the chosen setting as well. */
function acTrigOKBoth(b){
  const t=Math.abs(b.trig||0);
  return t<LAB_AC.V0/LAB_AC.vd1-1e-9&&t<acTrue(b,b.f).Vs/b.vd2-1e-9;
}

/* ============================================================
   Exp 26: AC AND IMPEDANCE BENCH — FLAGSHIP REBUILD on the
   Exp 11 template. The old bench (a small composed scene, HTML
   chips for the frequency, the channel and the volts per
   division, a separate HTML trigger knob panel, and two typed
   amplitude boxes) is gone. In its place: one composed
   apparatus scene on the dark lab table, drawn as detailed
   SVG in the Exp 11 style — a function generator with a
   digital display and a five-detent frequency knob the
   learner turns by circular dragging (or taps to step); a
   circuit board carrying the fitted coil on its iron core in
   series with the stated 2 ohm sense resistor, with the two
   oscilloscope probes clipped across the supply posts (CH1,
   amber) and across the sense resistor (CH2, teal); and a
   real oscilloscope whose front panel carries the channel
   buttons CH1/CH2, a five-detent rotary volts-per-division
   switch for channel 2, and a trigger level knob — every
   control worked by direct manipulation on the devices
   themselves. The scope screen keeps the shipped reading
   geometry exactly: the same 10 by 8 graticule, the same
   minor ticks every 0.2 division (the stated least count),
   the dashed trigger level line, a steady trace at phase
   zero while the level lies inside the displayed wave's
   peak, and a rolling trace while it lies outside.
   SINGLE SOURCE OF TRUTH: acTrue(b, f) computes the circuit
   at full precision (unchanged), and the record button
   captures the two wave amplitudes exactly as they are
   displayed on the screen, estimated at the instrument's
   least count through the same acRoundDiv rounding the
   shipped bench applied at record time — so the displayed,
   stored and scored numbers are one and the same, exactly
   the perfect record path (acPerfectRow) the generator's
   acceptance gate was calibrated against. The generator is
   untouched: LAB_AC constants, acPickL and its acceptance
   gate (worst per-row impedance error and extracted
   inductance error both at or under 3.0 percent) stand
   exactly as shipped.
   SAMPLES (the standing samples rule): the coil is the
   measured unknown, so the bench carries THREE coil samples
   on a tray at the top of the table; sample 1 is exactly the
   inductance acPickL dealt at init, the other two are drawn
   from the same acceptance-gated candidate set and kept at
   least 8 mH from every other. Tapping a tray sample fits it
   on the board; each sample keeps its own rows, graph and
   extraction (bench.rowsSet; session.rows always points at
   the fitted sample's rows), and completing any one sample
   completes the experiment exactly as before.
   GATES AND SCORING UNCHANGED: recording still requires the
   trigger level inside BOTH waves' peaks (acTrigOKBoth) and
   the channel 2 wave readable at the chosen setting (the
   oscAmpGuard clip / below-1.5-division guards, judged on
   the true amplitude at the learner's chosen setting, as
   shipped); extraction still needs rows at all five stated
   frequencies; the fit is still the free-intercept least
   squares of Z against f, the extracted inductance is still
   slope / (2 pi), and the score is still 100 minus the
   percentage error. Interaction is direct manipulation
   only: pointer events with pointer capture on the
   persistent SVG root (its inner content repaints, the root
   — and so the capture — survives), repaint throttled by
   requestAnimationFrame, with generous hit areas covering
   each control whole. One animation loop on the app-wide
   window.__raf slot rolls the trace while the trigger level
   lies outside the displayed wave's peak, repainting only
   the scene from the single bench state, so the trace the
   learner sees rolling is the trace the record gate judges. */
function ac2GenSamples(firstL){
  /* three coil inductances per attempt: the first is the
     value acPickL dealt at init; the others come from the
     same acceptance-gated candidate set (acAcceptable over
     40 to 100 mH) and are kept at least 8 mH from every other
     sample (relaxed to 4 mH only if the gated set ever ran
     dry), so each sample's extracted inductance is
     unmistakably its own */
  const ok=[];
  for(let m=LAB_AC.LmHMin;m<=LAB_AC.LmHMax;m++){const L=m/1000;if(acAcceptable(L))ok.push(L);}
  const vals=[firstL];
  let guard=0;
  while(vals.length<3&&guard++<400){
    const v=ok[ri(0,ok.length-1)];
    if(v!==undefined&&vals.every(u=>Math.abs(u-v)>=0.008))vals.push(v);
  }
  guard=0;
  while(vals.length<3&&guard++<400){
    const v=ok[ri(0,ok.length-1)];
    if(v!==undefined&&vals.every(u=>Math.abs(u-v)>=0.004))vals.push(v);
  }
  return vals;
}
function ac2Calc(b){
  const tr=acTrue(b,b.f);
  return {tr:tr,
    ampShown:b.chan==="ch1"?LAB_AC.V0/LAB_AC.vd1:tr.Vs/b.vd2,
    trigDisp:acTrigOK(b),trigBoth:acTrigOKBoth(b),
    d1:acRoundDiv(LAB_AC.V0/LAB_AC.vd1),d2:acRoundDiv(tr.Vs/b.vd2)};
}
/* The bench state line of the Lab System V2 workspace, composed
   as the batch standard three short lines (Step / Recorded /
   Next) from the live bench state alone: the set frequency, the
   displayed channel and its setting, whether the trace is
   steady, how many of the five stated frequencies the fitted
   sample holds, and the single next action the bench's own
   gates imply. It states procedure and the learner's own
   progress only; it never reads the fitted sample's hidden
   inductance. */
function acStateText(session){
  const b=session.bench,rows=session.rows||[];
  const c=ac2Calc(b);
  const distinct=new Set(rows.map(r=>r.f)).size;
  const guard=oscAmpGuard(c.tr.Vs/b.vd2);
  const hasCur=rows.some(r=>r.f===b.f);
  let next;
  if(distinct>=5)next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ حثك الذاتي المستخرج من ميل خطك، ثم اضغط زر الإنهاء.","Next: open the graph and extraction panel and read your extracted inductance from the slope of your line, then press the finish button.");
  else if(!c.trigBoth)next=T("التالي: أعد مستوى الزناد بمقبض الزناد على واجهة الراسم إلى داخل قمة الموجة الأصغر حتى يثبت الأثر.","Next: bring the trigger level back inside the smaller wave's peak with the trigger knob on the scope's front panel until the trace holds steady.");
  else if(guard==="clip")next=T("التالي: أدر مفتاح الفولت لكل قسم الدوّار إلى إعداد أكبر حتى ترى موجة القناة الثانية كاملة داخل الشاشة.","Next: turn the rotary volts per division switch to a larger setting until the whole channel 2 wave is inside the screen.");
  else if(guard==="small")next=T("التالي: أدر مفتاح الفولت لكل قسم الدوّار إلى إعداد أنعم حتى تكبر موجة القناة الثانية عن قسم ونصف.","Next: turn the rotary volts per division switch to a finer setting until the channel 2 wave grows beyond one and a half divisions.");
  else if(hasCur)next=T("التالي: غيّر التردد ببكرة المولد إلى تردد لم تسجله بعد على هذه العينة.","Next: change the frequency with the generator knob to a frequency you have not recorded yet on this sample.");
  else next=T("التالي: اضغط «تسجيل القراءة» لالتقاط سعتي الموجتين المعروضتين عند هذا التردد.","Next: press «Record reading» to capture the two displayed wave amplitudes at this frequency.");
  return T("الخطوة: ","Step: ")+"f = "+b.f+" Hz · "+(b.chan==="ch1"?"CH1 · "+LAB_AC.vd1+" V/div":"CH2 · "+b.vd2+" V/div")+" · "+(c.trigDisp?T("الأثر ثابت","the trace is steady"):T("الأثر متدحرج","the trace is rolling"))
    +"\n"+T("المسجل: ","Recorded: ")+rows.length+T(" قراءة عند "," readings at ")+distinct+T(" من 5 ترددات · العينة "," of 5 frequencies · sample ")+(b.sampleIx+1)+T(" من 3"," of 3")
    +"\n"+next;
}
/* one binding post rising from a device's top edge (ty): stem,
   coloured cap; cables plug into the cap centre (x, ty-24) */
function ac2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#ac2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function ac2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function ac2LCD(x,y,w,val,unit,on){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
}
function ac2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
/* The oscilloscope screen of THIS bench, drawn inside the
   composed scene: the shipped 10 by 8 graticule, minor ticks
   every 0.2 division along the centre lines, the trace at
   its true amplitude, the dashed trigger level line at the
   knob's level, a steady trace at phase zero while the level
   lies inside the wave's peak, and a rolling trace at the
   bench's roll phase while it lies outside. */
function ac2ScreenInner(b){
  const c=ac2Calc(b);
  const X0=272,Y0=272,DWx=25.6,DWy=20,W=256,H=160,CX=X0+W/2,CY=Y0+H/2,perDiv=5;
  let grid="";
  for(let i=0;i<=10;i++){const x=X0+i*DWx;grid+=`<line x1="${x.toFixed(1)}" y1="${Y0}" x2="${x.toFixed(1)}" y2="${Y0+H}" stroke="rgba(125,211,252,${i===5?0.38:0.15})" stroke-width="1"/>`;}
  for(let j=0;j<=8;j++){const y=Y0+j*DWy;grid+=`<line x1="${X0}" y1="${y}" x2="${X0+W}" y2="${y}" stroke="rgba(125,211,252,${j===4?0.38:0.15})" stroke-width="1"/>`;}
  let ticks="";
  for(let k=0;k<=50;k++){const x=X0+k*DWx/5;ticks+=`<line x1="${x.toFixed(1)}" y1="${CY-4}" x2="${x.toFixed(1)}" y2="${CY+4}" stroke="rgba(125,211,252,.4)" stroke-width="1"/>`;}
  for(let k=0;k<=40;k++){const y=Y0+k*DWy/5;ticks+=`<line x1="${CX-4}" y1="${y.toFixed(1)}" x2="${CX+4}" y2="${y.toFixed(1)}" stroke="rgba(125,211,252,.4)" stroke-width="1"/>`;}
  const phase=c.trigDisp?0:(b.trigPhase||0);
  let dAttr="";
  for(let x=0;x<=W;x+=4){
    const y=CY-c.ampShown*DWy*Math.sin(2*Math.PI*((x/DWx)-phase)/perDiv);
    dAttr+=(x===0?"M":"L")+(X0+x).toFixed(1)+" "+y.toFixed(1)+" ";
  }
  const ty=CY-b.trig*DWy;
  return `
   <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#0b1a21"/>
   ${grid}
   ${ticks}
   <defs><clipPath id="ac2ScrClip"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}"/></clipPath></defs>
   <g clip-path="url(#ac2ScrClip)">
     <line x1="${X0}" y1="${ty.toFixed(1)}" x2="${X0+W}" y2="${ty.toFixed(1)}" stroke="#f5c542" stroke-width="1.6" stroke-dasharray="7 5" opacity=".9"/>
     <path d="${dAttr}" fill="none" stroke="#57e389" stroke-width="6" opacity="0.16" stroke-linejoin="round"/>
     <path d="${dAttr}" fill="none" stroke="#57e389" stroke-width="2.4" stroke-linejoin="round"/>
   </g>
   <path d="M ${X0+W+3} ${ty.toFixed(1)} l 9 -5 l 0 10 z" fill="#f5c542"/>
   <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.4"/>
   <text x="${X0+8}" y="${Y0+16}" font-size="11" font-weight="700" fill="${c.trigDisp?"#57e389":"#f5c542"}">${c.trigDisp?"TRIG'D":"NO TRIG · ROLLING"}</text>
   <text x="${X0+W-8}" y="${Y0+16}" text-anchor="end" font-size="11" font-weight="700" fill="#7dd3fc">${b.chan==="ch1"?"CH1":"CH2"}</text>`;
}
function ac2SceneInner(b){
  const c=ac2Calc(b);
  const RED="#cf3a2c",BLK="#23262b";
  /* generator frequency knob: five detents, -135 to +135 deg */
  const fIx=Math.max(0,LAB_AC.freqs.indexOf(b.f));
  const fa=(-135+67.5*fIx)*Math.PI/180;
  const fkx=(76+21*Math.sin(fa)).toFixed(1),fky=(398-21*Math.cos(fa)).toFixed(1);
  let fTicks="",fLabels="";
  for(let i=0;i<5;i++){
    const a=(-135+67.5*i)*Math.PI/180;
    fTicks+=`<line x1="${(76+35*Math.sin(a)).toFixed(1)}" y1="${(398-35*Math.cos(a)).toFixed(1)}" x2="${(76+41*Math.sin(a)).toFixed(1)}" y2="${(398-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
    fLabels+=`<text x="${(76+52*Math.sin(a)).toFixed(1)}" y="${(398-52*Math.cos(a)+3).toFixed(1)}" text-anchor="middle" font-size="9" fill="${i===fIx?"#e8eef4":"#8b96a1"}" font-weight="${i===fIx?800:400}">${LAB_AC.freqs[i]}</text>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+24.5*Math.sin(a)).toFixed(1)}" y1="${(398-24.5*Math.cos(a)).toFixed(1)}" x2="${(76+29*Math.sin(a)).toFixed(1)}" y2="${(398-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  /* channel 2 volts-per-division rotary switch: five detents */
  const vIx=Math.max(0,LAB_AC.vd2s.indexOf(b.vd2));
  const va=(-135+67.5*vIx)*Math.PI/180;
  const vkx=(578+16*Math.sin(va)).toFixed(1),vky=(378-16*Math.cos(va)).toFixed(1);
  let vTicks="",vLabels="";
  for(let i=0;i<5;i++){
    const a=(-135+67.5*i)*Math.PI/180;
    vTicks+=`<line x1="${(578+27*Math.sin(a)).toFixed(1)}" y1="${(378-27*Math.cos(a)).toFixed(1)}" x2="${(578+31*Math.sin(a)).toFixed(1)}" y2="${(378-31*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="1.6"/>`;
    vLabels+=`<text x="${(578+40*Math.sin(a)).toFixed(1)}" y="${(378-40*Math.cos(a)+2.5).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="${i===vIx?"#e8eef4":"#8b96a1"}" font-weight="${i===vIx?800:400}">${LAB_AC.vd2s[i]}</text>`;
  }
  /* trigger level knob: continuous, -135 deg = -4 div */
  const ta=(b.trig/4*135)*Math.PI/180;
  const tkx=(652+16*Math.sin(ta)).toFixed(1),tky=(378-16*Math.cos(ta)).toFixed(1);
  let tTicks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180;
    tTicks+=`<line x1="${(652+27*Math.sin(a)).toFixed(1)}" y1="${(378-27*Math.cos(a)).toFixed(1)}" x2="${(652+31*Math.sin(a)).toFixed(1)}" y2="${(378-31*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="1.6"/>`;
  }
  /* the samples tray: three coil samples on iron cores, each
     with its own former tint, numbered; the fitted one is
     ghosted and marked, the others invite a tap */
  const sampTints=["url(#ac2Samp1)","url(#ac2Samp2)","url(#ac2Samp3)"];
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
  const chBtn=(ch,x,label,cap)=>{
    const on=b.chan===ch;
    return `<rect x="${x}" y="274" width="62" height="32" rx="7" fill="${on?"#23403a":"#1b1f24"}" stroke="${on?"#3ddc74":"#101216"}" stroke-width="1.4"/>
    <text x="${x+31}" y="295" text-anchor="middle" font-size="12.5" font-weight="800" fill="${on?"#e8eef4":"#8b96a1"}">${label}</text>
    <text x="${x+31}" y="319" text-anchor="middle" font-size="8" letter-spacing="1" fill="#7d8791">${cap}</text>
    <rect x="${x-3}" y="268" width="68" height="44" fill="#ffffff" opacity="0" style="cursor:pointer"/>`;
  };
  return `
   <defs>
    <linearGradient id="ac2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="ac2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="ac2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="ac2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="ac2Res" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8d9b0"/><stop offset=".55" stop-color="#cbb27a"/><stop offset="1" stop-color="#a8894e"/>
    </linearGradient>
    <linearGradient id="ac2Core" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8b939b"/><stop offset="1" stop-color="#565d64"/>
    </linearGradient>
    <linearGradient id="ac2Samp1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d59a58"/><stop offset="1" stop-color="#96601f"/>
    </linearGradient>
    <linearGradient id="ac2Samp2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9c4cd"/><stop offset="1" stop-color="#7e8b96"/>
    </linearGradient>
    <linearGradient id="ac2Samp3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a8bf9a"/><stop offset="1" stop-color="#6d8560"/>
    </linearGradient>
    <radialGradient id="ac2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#ac2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="476" cy="456" rx="200" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="576" cy="246" rx="130" ry="6" fill="#000" opacity=".28"/>
   <g>
    <rect x="40" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="33" width="178" height="112" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="132" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات الملفات","COIL SAMPLES")}</text>
    ${trayRows}
   </g>
   ${ac2Wire("M 178 228 L 230 228 L 230 44 L 484 44 L 484 60",RED)}
   ${ac2Wire("M 644 60 L 692 60 L 692 22 L 28 22 L 28 228 L 44 228",BLK)}
   <g>
    <rect x="452" y="84" width="248" height="156" rx="8" fill="url(#ac2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${ac2Screw(464,96)}${ac2Screw(688,96)}${ac2Screw(464,228)}${ac2Screw(688,228)}
    ${ac2Post(484,84,"#353a41")}
    ${ac2Post(644,84,"#26292e")}
    <circle cx="484" cy="60" r="8.5" fill="none" stroke="#cf3a2c" stroke-width="2"/>
    <circle cx="644" cy="60" r="8.5" fill="none" stroke="#0c0e10" stroke-width="2"/>
    <line x1="484" y1="92" x2="484" y2="150" stroke="#cfd4da" stroke-width="3"/>
    <line x1="484" y1="150" x2="498" y2="150" stroke="#cfd4da" stroke-width="3"/>
    <rect x="496" y="139" width="84" height="22" rx="3" fill="url(#ac2Core)" stroke="#14171b" stroke-width="1"/>
    <rect x="496" y="139" width="84" height="22" rx="3" fill="${sampTints[sampIx]}" opacity=".30"/>
    <path d="M 500 150 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0 a 6.5 14 0 0 1 13 0" fill="none" stroke="#7a4d16" stroke-width="2.6"/>
    <line x1="580" y1="150" x2="584" y2="150" stroke="#cfd4da" stroke-width="3"/>
    <rect x="584" y="141" width="60" height="18" rx="9" fill="url(#ac2Res)" stroke="#14171b" stroke-width="1.1"/>
    <line x1="596" y1="141" x2="596" y2="159" stroke="#c0392b" stroke-width="3.4"/>
    <line x1="605" y1="141" x2="605" y2="159" stroke="#26221c" stroke-width="3.4"/>
    <line x1="626" y1="141" x2="626" y2="159" stroke="#c9a227" stroke-width="3.4"/>
    <line x1="644" y1="150" x2="644" y2="92" stroke="#cfd4da" stroke-width="3"/>
    <text x="538" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#ece5d3">L = ?</text>
    <text x="614" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#ece5d3">Rs = ${LAB_AC.Rs} Ω</text>
    <text x="576" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="#ece5d3">${T("العينة ","SAMPLE ")}${sampIx+1}</text>
    <text x="576" y="214" text-anchor="middle" font-size="9" letter-spacing="1" fill="#b9b09a">${T("ملف ومقاومة استشعار على التوالي","INDUCTOR AND SENSE RESISTOR IN SERIES")}</text>
   </g>
   <path d="M 490 54 C 540 28 596 28 638 54" fill="none" stroke="#d9932c" stroke-width="2" opacity=".8"/>
   <path d="M 484 60 C 430 130 360 190 296 244" fill="none" stroke="#d9932c" stroke-width="2.6"/>
   <circle cx="484" cy="60" r="5" fill="#d9932c" stroke="#101216" stroke-width="1.2"/>
   <text x="330" y="138" font-size="10" font-weight="700" fill="#d9932c">CH1</text>
   <path d="M 590 143 C 606 126 630 126 642 143" fill="none" stroke="#2ea8a0" stroke-width="2" opacity=".8"/>
   <path d="M 584 150 C 592 185 592 210 580 232 C 540 252 430 250 344 244" fill="none" stroke="#2ea8a0" stroke-width="2.6"/>
   <circle cx="584" cy="150" r="4.5" fill="#2ea8a0" stroke="#101216" stroke-width="1.2"/>
   <text x="452" y="228" font-size="10" font-weight="700" fill="#2ea8a0">CH2</text>
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#ac2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${ac2Post(44,252,"#26292e")}
    ${ac2Post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">FUNCTION GENERATOR</text>
    ${ac2LCD(38,292,140,b.f,"Hz",true)}
    <text x="118" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT ${LAB_AC.V0.toFixed(1)} V</text>
    ${fTicks}
    ${fLabels}
    <circle cx="76" cy="398" r="30" fill="url(#ac2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${fkx}" y2="${fky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="56" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <rect x="128" y="376" width="72" height="44" rx="6" fill="#101216"/>
    <path d="M 134 398 q 8 -14 16 0 q 8 14 16 0 q 8 -14 16 0 q 8 14 12 7" fill="none" stroke="#57e389" stroke-width="2"/>
    <text x="164" y="436" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">SINE</text>
   </g>
   <g>
    <rect x="252" y="252" width="448" height="200" rx="12" fill="url(#ac2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="252" y="252" width="448" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="296" cy="252" r="7" fill="url(#ac2Steel)" stroke="#101216" stroke-width="1.2"/>
    <circle cx="296" cy="252" r="2.6" fill="#0c0e10"/>
    <circle cx="344" cy="252" r="7" fill="url(#ac2Steel)" stroke="#101216" stroke-width="1.2"/>
    <circle cx="344" cy="252" r="2.6" fill="#0c0e10"/>
    ${ac2ScreenInner(b)}
    <text x="400" y="447" text-anchor="middle" font-size="9.5" fill="#7d8791">LC = 0.2 div</text>
    <text x="268" y="447" font-size="9.5" letter-spacing="1.5" fill="#7d8791">OSCILLOSCOPE</text>
    ${chBtn("ch1",548,"CH1","SUPPLY")}
    ${chBtn("ch2",618,"CH2","SENSE Rs")}
    <text x="578" y="334" text-anchor="middle" font-size="9" letter-spacing="1" fill="#7d8791">CH2 V/div</text>
    ${vTicks}
    ${vLabels}
    <circle cx="578" cy="378" r="23" fill="url(#ac2KnobG)" stroke="#101216" stroke-width="1.3"/>
    <line x1="578" y1="378" x2="${vkx}" y2="${vky}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="578" cy="378" r="3.2" fill="#1e2227" stroke="#79838e" stroke-width=".8"/>
    <circle cx="578" cy="378" r="34" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="578" y="426" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4">${b.vd2} V/div</text>
    <text x="652" y="334" text-anchor="middle" font-size="9" letter-spacing="1" fill="#7d8791">TRIG LEVEL</text>
    ${tTicks}
    <text x="624" y="356" text-anchor="middle" font-size="8" fill="#8b96a1">−4</text>
    <text x="680" y="356" text-anchor="middle" font-size="8" fill="#8b96a1">+4</text>
    <circle cx="652" cy="378" r="23" fill="url(#ac2KnobG)" stroke="#101216" stroke-width="1.3"/>
    <line x1="652" y1="378" x2="${tkx}" y2="${tky}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="652" cy="378" r="3.2" fill="#1e2227" stroke="#79838e" stroke-width=".8"/>
    <circle cx="652" cy="378" r="34" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="652" y="426" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4">${(b.trig>0?"+":"")+b.trig.toFixed(1)} div</text>
    ${ac2Screw(264,264)}${ac2Screw(688,264)}
   </g>`;
}
function buildAcBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.trig===undefined)b.trig=0;
  if(b.trigPhase===undefined)b.trigPhase=0;
  if(b.chan===undefined)b.chan="ch2";
  if(b.vd2===undefined)b.vd2=0.1;
  if(b.f===undefined)b.f=100;
  if(!b.samples||b.samples.length!==3)b.samples=ac2GenSamples(b.L);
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
   <p class="small" style="margin:0 0 8px">${T("مولد دوال بسعة معلنة ","A function generator of stated amplitude ")}<b dir="ltr">V0 = ${LAB_AC.V0} V</b>${T(" يغذي ملفًا حثه مخفي حتى الاستخراج على التوالي مع مقاومة استشعار معلنة "," feeds an inductor whose inductance is hidden until the extraction, in series with a stated sense resistor ")}<b dir="ltr">Rs = ${LAB_AC.Rs} Ω</b>${T(". راسم الإشارات أداة القياس الوحيدة هنا: أصغر تدريج له 0.2 قسم، وكل التحكمات على واجهات الأجهزة نفسها.",". The oscilloscope is the only measuring instrument here: its least count is 0.2 division, and every control sits on the devices' own front panels.")}</p>
   <p class="small" id="acSettings" dir="ltr" style="margin:0 0 4px"></p>
   <p class="small" id="acTrigState" style="margin:0 0 10px"></p>
    <p class="small" id="acState" style="margin:0 0 10px;white-space:pre-line"></p>
   <div class="lab-scene" id="acScene" dir="ltr"><svg id="ac2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة التيار المتردد والمعاوقة: مولد دوال ببكرة تردد وشاشة رقمية يغذي ملفًا على قلب حديدي ومقاومة استشعار على لوحة دائرة، وراسم إشارات بزرّي قناة ومفتاح فولت لكل قسم دوّار ومقبض مستوى زناد، وصينية عليها ثلاث عينات ملفات تُركَّب إحداها بالضغط عليها","AC and impedance bench: a function generator with a frequency knob and a digital display feeding an inductor on an iron core and a sense resistor on a circuit board, an oscilloscope with channel buttons, a rotary volts per division switch and a trigger level knob, and a tray of three coil samples of which one is fitted by tapping it")}"></svg></div>
   <button class="btn amber block" id="acRecord" style="margin-top:12px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="acHint"></p>
   <div id="acData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#acHint");
  const svg=q("#ac2Svg");
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=ac2SceneInner(b);
    const st=q("#acSettings"),ts=q("#acTrigState");
    if(st)st.textContent=b.chan==="ch1"
      ?"CH1 · "+LAB_AC.vd1+" V/div · "+oscTbText(b.f)
      :"CH2 · "+b.vd2+" V/div · "+oscTbText(b.f);
    if(ts)ts.innerHTML=acTrigOK(b)
      ?T("مستوى الزناد داخل قمة الموجة المعروضة: الأثر ثابت، والتسجيل مفتوح ما دام المستوى داخل الموجتين معًا.","The trigger level is inside the peak of the displayed wave: the trace is steady, and recording is open while the level stays inside both waves.")
      :T("مستوى الزناد خارج قمة الموجة المعروضة: الأثر يتدحرج على الشاشة، والتسجيل مغلق حتى تعيد المستوى داخل الموجة بمقبض الزناد.","The trigger level is outside the peak of the displayed wave: the trace is rolling across the screen, and recording is locked until you bring the level back inside the wave with the trigger knob.");
    const ss=q("#acState");if(ss)ss.textContent=acStateText(session);
  };
  const paintAll=()=>{paintScene();paintAcData(session);};
  /* Fitting a sample: the bench state points at the sample's own
     inductance and its own saved rows (session.rows follows), so
     the table, graph and extraction below show that sample's
     data; every other sample's rows stay untouched in rowsSet. */
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.L=b.samples[ix];session.rows=b.rowsSet[ix];
    if(acTrigOK(b))b.trigPhase=0;
    paintAll();
    hint.textContent=T("رُكّبت العينة "+AR(ix+1)+" على لوحة الدائرة مكان العينة السابقة: الراسم يقيسها هي الآن، والجدول والرسم المعروضان هما بياناتها هي ("+AR(session.rows.length)+" قراءة محفوظة لها). قراءات العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Sample "+(ix+1)+" is now fitted on the circuit board in place of the previous sample: the scope measures it now, and the table and graph shown are its own ("+session.rows.length+" readings saved for it). The other samples' readings are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: circular drags on the three knobs
     (the generator's frequency knob and the scope's volts per
     division switch snap between their five stated detents, and
     a tap steps to the next detent; the trigger knob is
     continuous at the 0.2 division least count, and a tap
     returns its level to zero), taps on the channel buttons and
     on the tray samples. Handlers live on the persistent SVG
     root and hit-test by coordinates, so the rAF-throttled
     repaints (which replace only the SVG's inner content) never
     drop a drag or its pointer capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  /* knob angle in degrees: 0 pointing up, positive clockwise */
  const knobDeg=(p,cx,cy)=>Math.atan2(p.x-cx,-(p.y-cy))*180/Math.PI;
  const detentIx=(p,cx,cy)=>Math.max(0,Math.min(4,Math.round((knobDeg(p,cx,cy)+135)/67.5)));
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=220&&p.y>=63&&p.y<=145)?Math.floor((p.y-63)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.sampleIx){mountSample(trayHit);return;}
    if(p.x>=545&&p.x<=616&&p.y>=268&&p.y<=312){if(b.chan!=="ch1"){b.chan="ch1";paintScene();}return;}
    if(p.x>=615&&p.x<=686&&p.y>=268&&p.y<=312){if(b.chan!=="ch2"){b.chan="ch2";paintScene();}return;}
    if(Math.hypot(p.x-76,p.y-398)<=56)drag={m:"f",moved:false};
    else if(Math.hypot(p.x-578,p.y-378)<=36)drag={m:"v",moved:false};
    else if(Math.hypot(p.x-652,p.y-378)<=36)drag={m:"t",moved:false};
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup before the tap logic (Round 5 drag
     audit): a genuine drag whose travel arrives with the pointerup
     itself must land on its detent (or its trigger level), not be
     read as a tap and stepped — or, for the trigger knob, reset. */
  const applyDrag=p=>{
    if(drag.m==="f"){
      const ix=detentIx(p,76,398);
      if(LAB_AC.freqs[ix]!==b.f){b.f=LAB_AC.freqs[ix];drag.moved=true;paintSoon();}
    }else if(drag.m==="v"){
      const ix=detentIx(p,578,378);
      if(LAB_AC.vd2s[ix]!==b.vd2){b.vd2=LAB_AC.vd2s[ix];drag.moved=true;paintSoon();}
    }else if(drag.m==="t"){
      let a=knobDeg(p,652,378);
      if(a>135)a=135;if(a<-135)a=-135;
      const nt=acRoundDiv(a/135*4);
      if(nt!==b.trig){b.trig=nt;drag.moved=true;if(acTrigOK(b))b.trigPhase=0;paintSoon();}
    }
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    applyDrag(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    applyDrag(svgPt(e));
    if(drag.m==="f"&&!drag.moved){b.f=LAB_AC.freqs[(Math.max(0,LAB_AC.freqs.indexOf(b.f))+1)%5];paintScene();}
    else if(drag.m==="v"&&!drag.moved){b.vd2=LAB_AC.vd2s[(Math.max(0,LAB_AC.vd2s.indexOf(b.vd2))+1)%5];paintScene();}
    else if(drag.m==="t"&&!drag.moved){b.trig=0;b.trigPhase=0;paintScene();}
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#acRecord").onclick=()=>{
    const cc=ac2Calc(b);
    if(!cc.trigBoth){hint.textContent=T("الأثر متدحرج لأن مستوى الزناد خارج قمة إحدى الموجتين: أعد مستوى الزناد بمقبض الزناد على واجهة الراسم إلى داخل قمة الموجة الأصغر حتى يثبت الأثر، فلا قراءة صادقة على أثر متدحرج.","The trace is rolling because the trigger level is outside the peak of one of the two waves: bring the trigger level back with the trigger knob on the scope's front panel to inside the smaller wave's peak until the trace holds steady, because no reading on a rolling trace is honest.");return;}
    const amp2=cc.tr.Vs/b.vd2,guard=oscAmpGuard(amp2);
    if(guard==="clip"){hint.textContent=T("موجة القناة الثانية تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي، فلا يمكن قراءة قمتها بصدق: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أكبر (فولت لكل قسم أعلى) حتى ترى الموجة كاملة.","The channel 2 wave runs off the screen at the current volts per division setting, so its peak cannot be read honestly: turn the rotary volts per division switch on the scope's front panel to a larger setting (more volts per division) until you see the whole wave.");return;}
    if(guard==="small"){hint.textContent=T("موجة القناة الثانية أصغر من قسم ونصف عند الإعداد الحالي، فلا يمكن قراءتها بصدق بدقة 0.2 قسم: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أنعم (فولت لكل قسم أقل) حتى تكبر الموجة.","The channel 2 wave is smaller than one and a half divisions at the current setting, so it cannot be read honestly at 0.2 division granularity: turn the rotary volts per division switch on the scope's front panel to a finer setting (fewer volts per division) until the wave grows.");return;}
    /* Displayed equals used: the captured amplitudes are the
       displayed waves estimated at the instrument's least count
       of 0.2 division, and every stored and scored quantity
       below is derived from those captured readings alone. */
    const V0r=cc.d1*LAB_AC.vd1,Vsr=cc.d2*b.vd2,I0r=Vsr/LAB_AC.Rs;
    const row={f:b.f,V0:V0r,I0:I0r,Z:V0r/I0r,d1:cc.d1,d2:cc.d2,vd2:b.vd2};
    const ix=session.rows.findIndex(rw=>rw.f===row.f);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((a,c2)=>a.f-c2.f);
    paintAcData(session);
    hint.textContent=T("سُجلت القراءة في الجدول وظهرت نقطتها على الرسم. غيّر التردد ببكرة المولد وكرر القياس.","Reading recorded in the table and its point has appeared on the graph. Change the frequency with the generator knob and repeat the measurement.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: while
     the trigger level lies outside the displayed wave's peak,
     the trace rolls: the roll phase advances with real time
     and only the scene is repainted, from the single bench
     state, so the trace the learner sees rolling is the trace
     the record gate judges. Bringing the level back inside
     the peak stops the roll at phase zero. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._ac2Loop=false;return;}
    if(!acTrigOK(b)){
      const now=performance.now();
      if(b._trigLast==null)b._trigLast=now;
      const dt=Math.min(120,now-b._trigLast);
      b._trigLast=now;
      b.trigPhase=(b.trigPhase+dt*0.0016)%5;
      if(svg)svg.innerHTML=ac2SceneInner(b);
    }else{
      b._trigLast=null;
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._ac2Loop){session._ac2Loop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintAcData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#acData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML=`<p class="small" style="margin:10px 0 0">${T("لا قراءات مسجلة بعد للعينة "+AR(b.sampleIx+1)+": اضبط التردد وبكرة المولد وإعداد القناة الثانية ومستوى الزناد، ثم اضغط «تسجيل القراءة».","No readings recorded yet for sample "+(b.sampleIx+1)+": set the frequency with the generator knob, the channel 2 setting and the trigger level, then press «Record reading».")}</p>`;return;}
  const head=`<th>${T("التردد f (هرتز)","Frequency f (Hz)")}</th><th>${T("سعة الجهد V0 (فولت)","Voltage amplitude V0 (V)")}</th><th>${T("سعة التيار I0 (أمبير)","Current amplitude I0 (A)")}</th><th>${T("المعاوقة Z (أوم)","Impedance Z (Ω)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.f}</td><td dir="ltr">${(+r.V0).toFixed(1)}</td><td dir="ltr">${(+r.I0).toFixed(3)}</td><td dir="ltr">${(+r.Z).toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العينة","Sample")} ${b.sampleIx+1}</h3>`;
  /* automatic graph: axes, titles and units are drawn from the
     first reading; every point plots at once; from two readings
     the best-fit line is drawn and its slope updates with every
     new reading */
  const fit=rows.length>=2?labFit(rows,"f","Z"):null;
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r.f);my=Math.max(my,r.Z);});
  const xMax=Math.max(100,Math.ceil(mx*1.15/50)*50),yMax=Math.max(5,Math.ceil(my*1.15));
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.f).toFixed(1)}" cy="${Y(r.Z).toFixed(1)}" r="4.5"/>`).join("");
  html+=`
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم المعاوقة مقابل التردد مع خط أفضل مطابقة","Scatter graph of impedance against frequency with the best fit line")}">
     <defs><clipPath id="acClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#acClip)">
       ${fit?`<line class="lab-fit" x1="${X(0)}" y1="${Y(fit.inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(fit.inter+fit.slope*xMax).toFixed(1)}"/>`:""}
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("التردد f (هرتز)","Frequency f (Hz)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("المعاوقة Z (أوم)","Impedance Z (Ω)")}</text>
   </svg></div>`;
  if(fit&&fit.slope>0){
    html+=`<p class="lab-eq" dir="ltr">Z = ${fit.slope.toFixed(3)} · f ${(fit.inter<0?"-":"+")+" "+Math.abs(fit.inter).toFixed(2)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة الحالي (يُحدَّث مع كل قراءة)","Current slope of the best fit line (updates with every reading)")}</span><b dir="ltr">${fit.slope.toFixed(3)} Ω/Hz</b></div>
     <div class="lab-xrow"><span>${T("حثك الذاتي من ميلك الحالي: L = الميل ÷ 2π","Your inductance from your current slope: L = slope / 2π")}</span><b dir="ltr">${(fit.slope/(2*Math.PI)*1000).toFixed(1)} mH</b></div>
   </div>`;
  }else if(rows.length<2){
    html+=`<p class="small" style="margin:6px 0 0">${T("أضف قراءة ثانية على الأقل ليُرسم خط أفضل مطابقة ويُحسب ميله.","Add at least a second reading for the best fit line to be drawn and its slope computed.")}</p>`;
  }
  const distinct=new Set(rows.map(r=>r.f)).size;
  if(distinct<5){
    html+=`<p class="small" style="margin:10px 0 0">${T("سجّل قراءات عند الترددات الخمسة كلها لفتح الاستخراج. عندك الآن "+AR(distinct)+" من "+AR(5)+".","Record readings at all five frequencies to unlock the extraction. You currently have "+distinct+" of 5.")}</p>`;
    wrap.innerHTML=html;
  }else if(!fit||!(fit.slope>0)){
    html+=`<p class="small" style="margin:10px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const slope=fit.slope,inter=fit.inter;
    const LmH=slope/(2*Math.PI)*1000,Lacc=b.L*1000;
    const pctErr=Math.abs(LmH-Lacc)/Lacc*100;
    const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
    html+=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${slope.toFixed(3)} Ω/Hz</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">slope = 2πL</p>
     <div class="lab-xrow"><span>${T("حثك الذاتي المستخرج من ميلك","Your extracted inductance from your slope")}</span><b dir="ltr">${LmH.toFixed(1)} mH</b></div>
     <div class="lab-xrow"><span>${T("الحث الذاتي المقبول للملف","Accepted inductance of the coil")}</span><b dir="ltr">${Lacc.toFixed(0)} mH</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="acFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#acFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "قست المعاوقة عند الترددات الخمسة المعلنة من راسم الإشارات وحده: قرأت سعة جهد المصدر على القناة الأولى وسعة جهد مقاومة الاستشعار 2 أوم على القناة الثانية، وحسبت التيار من مقاومة الاستشعار، فجاءت معاوقاتك من قراءاتك أنت. ورسمت Z مقابل f فجاء ميل خط أفضل مطابقة "+slope.toFixed(3)+" أوم لكل هرتز. ولأن الميل يساوي 2πL، استخرجت حثًا ذاتيًا "+LmH.toFixed(1)+" ملي هنري، مقابل القيمة المقبولة "+Lacc.toFixed(0)+" ملي هنري، بنسبة خطأ "+pctErr.toFixed(1)+"٪. الذي جعل الرسم خطًا مستقيمًا هو أن المفاعلة الحثية تتناسب مع التردد نفسه، ومقاومة الاستشعار الصغيرة لم تكسر هذا التناسب إلا بمقدار لا يكاد يُرى.",
        "You measured the impedance at the five stated frequencies with the oscilloscope alone: you read the supply voltage amplitude on channel 1 and the sense resistor voltage amplitude on channel 2, worked the current out from the 2 ohm sense resistor, and your impedances came from your own readings. You plotted Z against f and the slope of the best fit line came out as "+slope.toFixed(3)+" ohms per hertz. Because the slope equals 2 pi L, you extracted an inductance of "+LmH.toFixed(1)+" mH, against the accepted value of "+Lacc.toFixed(0)+" mH, a percentage error of "+pctErr.toFixed(1)+"%. What made the graph a straight line is that the inductive reactance is proportional to the frequency itself, and the small sense resistance disturbed that proportionality by a barely visible amount.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintAcData(session);};});
}
/* ---------- Exp 26 extraction, standing values and gate mirror
   (pure reads of the bench state, for the fs26 shell) ---------- */

/* The bench's extraction on the learner's own rows, pure: for
   each of the three coil samples, its recorded rows, its count
   of distinct frequencies, the free intercept least squares
   fit of Z against f exactly as paintAcData computes it, the
   extracted inductance (slope / 2 pi), its percentage error
   against that sample's accepted inductance and the bench's
   score (100 minus the percentage error). A sample is done
   when its rows cover all five stated frequencies and its fit
   has a positive slope, exactly the condition under which
   paintAcData shows its finish button. It reads the hidden
   inductances only to score the learner's own extraction, the
   same comparison the extraction panel itself states. */
function acExtract(b){
  if(!b||!b.samples||!b.rowsSet)return {ok:false,samples:[],fitted:null,doneSample:null};
  const per=b.samples.map(function(L,ix){
    const rows=(b.rowsSet[ix]||[]).slice().sort(function(a,c){return a.f-c.f;});
    const distinct=new Set(rows.map(function(r){return r.f;})).size;
    let fit=null,LmH=null,pctErr=null,score=null,done=false;
    if(rows.length>=2)fit=labFit(rows,"f","Z");
    if(fit&&fit.slope>0){
      LmH=fit.slope/(2*Math.PI)*1000;
      pctErr=Math.abs(LmH-L*1000)/(L*1000)*100;
      score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      done=distinct>=5;
    }
    return {ix:ix,rows:rows.length,distinct:distinct,fit:fit,LmH:LmH,pctErr:pctErr,score:score,done:done};
  });
  const fitted=per[b.sampleIx||0]||null;
  const doneSample=per.find(function(p){return p.done;})||null;
  return {ok:!!doneSample,samples:per,fitted:fitted,doneSample:doneSample};
}

/* The bench's standing display values, pure: everything the
   scene itself states openly for the fitted sample (the set
   frequency, the displayed channel and its volts per division
   setting, the trigger level and whether the trace is steady
   and recordable, the displayed wave's amplitude in divisions
   and its least-count captures on both channels, and the
   channel 2 readability guard at the chosen setting), read
   exactly as ac2Calc computes them for the scene. It never
   exposes the fitted sample's hidden inductance. */
function acCalcOf(b){
  const c=ac2Calc(b);
  return {ix:b.sampleIx||0,f:b.f,chan:b.chan,vd2:b.vd2,trig:b.trig,
    amp:c.ampShown,trigDisp:c.trigDisp,trigBoth:c.trigBoth,d1:c.d1,d2:c.d2,
    guard:oscAmpGuard(c.tr.Vs/b.vd2)};
}

/* The shipped record gates, pure: mirrors, condition for
   condition and in the shipped order, the refusal logic of
   the Record reading button inside buildAcBench for the
   bench's current state, and returns the name of the gate
   that would refuse the press (or null when the press would
   record). It computes with the bench state only and names
   gates only; it never exposes a hidden value. */
function acGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  const c=ac2Calc(b);
  if(!c.trigBoth)return "trig";
  const g=oscAmpGuard(c.tr.Vs/b.vd2);
  if(g)return g;
  return null;
}

/* ---------- Exp 26 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[26]=buildAcBench;
window.ORB_LAB_26={meta:{id:26,engine:"1.0"},
  mount:function(session){return buildAcBench(session);},
  paintData:function(session){return paintAcData(session);},
  extract:acExtract,calc:acCalcOf,gateKey:acGateKey};
