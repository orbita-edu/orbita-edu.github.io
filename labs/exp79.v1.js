"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 79 (resistance
   measurement with the analog avometer. The learner adjusts the
   zero with the leads shorted until the needle stands on zero
   ohm, fits one of five unknown resistors, chooses the
   multiplier range (times 1, 10, 100 or 1000) that puts the
   needle near the centre of the reversed nonlinear ohm scale,
   connects the unknown, reads the needle by hand and records
   the scale reading times the range multiplier. The extraction
   averages the counted runs of each unknown, compares every
   average with the true value of that unknown (revealed in the
   extraction steps only) and returns the mean percentage error
   and the mean accuracy over at least four counted unknowns.
   Runs recorded with the zero adjustment unconfirmed, with the
   needle outside the honest deflection window (below a quarter
   or above four fifths of full deflection), or with both
   terminals touched on a large resistance are excluded by the
   stated honesty gates, each with its named cause and remedy).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 79; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#avState) is composed as the
   batch standard three short lines (Step / Recorded / Next)
   by the new avStageText, every value still read from the
   same bench state. No helper was made dead by the move: the
   old state-line composition was inline in the paint path, so
   nothing had to be removed with it.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[79] = buildAvBench) and publishes
   window.ORB_LAB_79 = { meta: { id: 79, engine: "1.0" },
   mount, paintData, extract, calc, gateKey } for the loader
   and for tests.

   What stays in index.html on purpose, mirroring the Exp 78
   split: the LAB_DEFS[79] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's bench state through avGenK, avGenUnk and
   avGenBody and runs only through startBenchLab, which the
   loader wraps, so this module's functions exist by the time
   the bench is built), the theory, quiz and numeric content
   for experiment 79, and the fs79 workspace shell, the
   accordion prep contract and prediction, free play, sound
   and the Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards,
   exactly as the fs78 shell reads its module's functions.
   Shared pieces that stay in the monolith: the tab builder
   and wiring b15TabsHTML and b15WireTabs and the scatter
   graph builder labPlot12 (read by many benches), and the
   platform helpers T, AR, ri, feedbackBox, typesetInlineTex,
   renderLabInstructions and completeExp. No av helper is
   called directly by any other experiment's bench.
   ===================================================================== */
/* ---------- Exp 79 constants and the series ohmmeter physics ---------- */
const LAB_AV={
  C:20,                   /* printed centre-scale value of the ohm scale, ohm */
  RANGES:[1,10,100,1000], /* the multiplier ranges of the ohmmeter section */
  KTOL:0.0025,            /* zero-adjust tolerance on the knob error k: the confirm gate accepts the needle as standing on zero while the residual scale offset |S| = C times |k| stays within 0.05 ohm, the width of the printed zero line itself; its effect on any counted reading is at most a quarter of a percent of the centre-scale value, negligible beside the 3.5 percent rule */
  FMIN:0.25,FMAX:0.80,    /* counted deflection window: outside it the scale resolution is too poor */
  RUNS:4,                 /* stated counted runs at distinct unknowns the extraction needs */
  MAXRUNS:10,             /* most runs the table holds */
  UNK:[                   /* generatable true values of the five unknowns, ohm */
    [12,15,18,22,27],
    [39,47,56],
    [150,220,330,470],
    [1500,2200,3300,4700],
    [15000,22000,33000,47000]
  ]
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable value of every unknown (19 values)
     with its suitable range (the range that puts the printed
     reading between 12 and 56 ohm, deflection fraction between
     0.263 and 0.625), every confirmable residual zero error k in
     the tolerance band (worst at plus and minus 0.0025), and the
     needle displayed at the stated reading resolution of one
     160th of full-scale deflection (the scale carries 40 minor
     divisions, read to a quarter division). A perfect learner
     (zero confirmed inside tolerance, suitable range, reading
     the needle exactly where it stands) measures with a worst
     error of 1.45 percent, far inside the standing 3.5 percent
     rule. Skipping the zero adjustment leaves the generated
     knob error of 0.048 to 0.120 in the circuit, which shifts
     every reading systematically by k times the internal
     resistance (1.7 to 20 percent across the space), so the
     gate excludes every such run and names the cause. Holding
     both terminals puts the generated body resistance of 80 to
     200 kohm in parallel with the unknown: the error exceeds
     3.5 percent for every value of the largest unknown and the
     gate excludes the run, while for small unknowns the
     parallel error stays under 0.6 percent and the run counts
     with its small honest error. A reading whose needle falls
     outside the deflection window (below a quarter or above
     four fifths of full scale) sits in the compressed end or
     hard against the zero end, where a quarter division is a
     large fraction of the reading, so the gate excludes it and
     names the range change that brings the needle mid-scale. */
};
function avGenK(){const mag=(48+4*ri(0,18))/1000;return (ri(0,1)?1:-1)*mag;}
function avGenBody(){return (80+10*ri(0,12))*1000;}
function avGenUnk(){return LAB_AV.UNK.map(list=>list[ri(0,list.length-1)]);}
function avRint(m){return LAB_AV.C*m;}
function avRxEff(b,Rx){return b.touch?Rx*b.body/(Rx+b.body):Rx;}
function avFrac(b,Rxe){
  const Ri=avRint(b.range);
  return 1/((1+b.k)+Rxe/Ri);
}
function avFdisp(f){return Math.max(1/160,Math.min(161/160,Math.round(f*160)/160));}
function avScaleVal(f){return LAB_AV.C*(1-f)/f;}
function avFmtR(v){
  if(v>=1000){const k=v/1000;return (Math.round(k*100)/100)+" kΩ";}
  return (Math.round(v*10)/10)+" Ω";
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (zero never confirmed, needle outside the honest
   deflection window, or body resistance in parallel on a large
   unknown), groups the counted runs by unknown, averages each
   unknown's measured values, and compares every average with
   the true value of that unknown. With at least four counted
   unknowns it returns the mean percentage error and the mean
   accuracy; otherwise it refuses and lists the unmet gates. */
function avExtract(runs){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const row={i:i,u:r.u,m:r.m,S:r.S,Rm:r.Rm,Rt:r.Rt,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const byU={};
  counted.forEach(r=>{(byU[r.u]=byU[r.u]||[]).push(r);});
  const per=Object.keys(byU).map(u=>{
    const rs=byU[u],Rm=rs.reduce((a,r)=>a+r.Rm,0)/rs.length,Rt=rs[0].Rt;
    return {u:+u,rs:rs,Rm:Rm,Rt:Rt,err:Math.abs(Rm-Rt)/Rt*100};
  }).sort((a,b)=>a.u-b.u);
  const gates={counted:counted.length,distinct:per.length,need:LAB_AV.RUNS,
    zero:excluded.some(r=>r.cause==="zero"),range:excluded.some(r=>r.cause==="range"),touch:excluded.some(r=>r.cause==="touch")};
  if(per.length<LAB_AV.RUNS)return {ok:false,gates:gates,counted:counted,excluded:excluded,per:per};
  const meanErr=per.reduce((a,p)=>a+p.err,0)/per.length;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,per:per,meanErr:meanErr,acc:100-meanErr};
}
/* ============================================================
   Exp 79: AVOMETER OHMMETER — FLAGSHIP REBUILD on the Exp 11
   template. ONE dark-bench scene holds the real instrument: a
   full analog avometer body whose cream dial keeps the shipped
   reading geometry EXACTLY (same centre-relative scale function
   pt(r,f) with the 135 to 45 degree sweep, the same 40 minor
   divisions, the same printed labels 0..500 and infinity, the
   same displayed fraction avFdisp at one 160th of full scale),
   a rotary range switch with four detents (times 1, 10, 100,
   1000) turned by circular drag or by tapping a detent label,
   the zero adjustment knob turned by circular drag (a tap on
   either half applies its step at the press itself: five fine
   steps, 0.0025 in k, 0.05 ohm on the scale), its + and −
   terminals, and
   two test leads
   run in right-angle channels (red at y 492, black at y 516)
   to a test socket on the right-hand board. Above the socket
   a tray holds the five unknown resistors: tapping one fits it
   in the socket (the fitted one is ringed green and marked
   FITTED), tapping the fitted resistor in the socket connects
   it, and a finger pad beside the socket toggles the
   fingers-touching-both-terminals state, drawn gripping the
   resistor while it is on. In the zero phase the socket shows
   the shorting bar joining the leads, and the tray and range
   switch rest dimmed. Direct manipulation only: no HTML
   slider and no typed reading anywhere; the Record button
   captures the scale value exactly where the needle stands
   (avScaleVal of the displayed fraction). One source of
   truth: avFrac over the bench state drives the needle, the
   captured reading and the gates, and the generators,
   extraction and scoring are untouched.
   ============================================================ */
function av2SceneInner(b){
  const P={x:239,y:208},R=165;
  const pt=(r,f)=>{const th=(135-90*f)*Math.PI/180;return [P.x+r*Math.cos(th),P.y-r*Math.sin(th)];};
  let fNeedle;
  /* In the zero phase the needle renders the EXACT fraction the
     confirm gate judges (1/(1+k), gated on the raw |k|): the
     1/160 display quantisation (avFdisp) belongs to measured
     readings, whose record captures the displayed position, but
     applied here it hid knob movements of up to a dozen fine
     steps and showed the needle standing on zero across a band
     wider than the gate's own tolerance, so the learner could
     not see the deflection being judged. */
  if(b.phase==="zero")fNeedle=1/(1+b.k);
  else if(b.connected)fNeedle=avFdisp(avFrac(b,avRxEff(b,b.unks[b.unk])));
  else fNeedle=1/160;
  const fVis=Math.max(0.004,Math.min(1.05,fNeedle));
  const np=pt(R-6,fVis),np2=pt(14,fVis);
  let ticks="";
  for(let j=0;j<=40;j++){
    const f=j/40,a=pt(R,f),c=pt(R-(j%5===0?13:7),f);
    ticks+='<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+c[0].toFixed(1)+'" y2="'+c[1].toFixed(1)+'" stroke="#3a3f45" stroke-width="'+(j%5===0?1.6:0.9)+'"/>';
  }
  const labels=[0,1,2,3,4,5,6,8,10,15,20,30,40,50,100,200,500];
  let nums="";
  labels.forEach(S=>{
    const f=S===0?1:LAB_AV.C/(LAB_AV.C+S),p=pt(R-26,f);
    nums+='<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+4).toFixed(1)+'" text-anchor="middle" font-size="11" font-weight="600" fill="#7a1f16" dir="ltr">'+S+'</text>';
  });
  const infP=pt(R-26,0);
  nums+='<text x="'+infP[0].toFixed(1)+'" y="'+(infP[1]+4).toFixed(1)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#7a1f16">∞</text>';
  const arcA=pt(R,0),arcB=pt(R,1);
  /* zero knob pointer: angle 200 + k*900 deg in screen coords,
     so the pointer turns WITH the dragging finger (a clockwise
     drag raises k and rotates the pointer clockwise by the
     same gearing); the shipped minus sign ran the pointer
     counter to the drag, which read as an irregular response */
  const knobA=(200+b.k*900)*Math.PI/180;
  const zeroOkNow=Math.abs(b.k)<=LAB_AV.KTOL;
  /* range switch detents: angle a, direction (sin a, -cos a) */
  const DET=[{m:1,a:-120},{m:10,a:-40},{m:100,a:40},{m:1000,a:120}];
  const RC={x:239,y:452};
  const detPt=(a,r)=>{const q=a*Math.PI/180;return [RC.x+r*Math.sin(q),RC.y-r*Math.cos(q)];};
  const curDet=DET.find(d=>d.m===b.range)||DET[1];
  const rp=detPt(curDet.a,30);
  let detLabels="";
  DET.forEach(d=>{
    const lp=detPt(d.a,68),on=d.m===b.range;
    detLabels+='<text x="'+lp[0].toFixed(1)+'" y="'+(lp[1]+4).toFixed(1)+'" text-anchor="middle" font-size="'+(on?13:11.5)+'" font-weight="'+(on?800:600)+'" fill="'+(on?"#7ee2a0":"#9fb0bd")+'" dir="ltr">×'+d.m+'</text>';
  });
  const zeroPhase=b.phase==="zero";
  const dim=zeroPhase?' opacity=".38"':"";
  /* tray rows for the five unknowns */
  const bandCols=["#23262b","#7a4a21","#cf3a2c","#e8b13c"];
  let tray="";
  for(let i=0;i<5;i++){
    const cy=86+i*34,fitted=i===b.unk;
    tray+='<g'+(fitted?'':' opacity=".92"')+'>'
      +(fitted?'<rect x="484" y="'+(cy-16)+'" width="204" height="32" rx="7" fill="none" stroke="#7ee2a0" stroke-width="2"/>':"")
      +'<circle cx="502" cy="'+cy+'" r="11" fill="#39424c" stroke="#14171b" stroke-width="1"/><text x="502" y="'+(cy+4)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">'+(i+1)+'</text>'
      +'<line x1="516" y1="'+cy+'" x2="524" y2="'+cy+'" stroke="#cfd4da" stroke-width="2.5"/>'
      +'<rect x="524" y="'+(cy-9)+'" width="52" height="18" rx="4" fill="#d9c9a3" stroke="#14171b" stroke-width=".9"/>'
      +'<rect x="533" y="'+(cy-9)+'" width="5" height="18" fill="'+bandCols[i%4]+'" opacity=".85"/>'
      +'<rect x="546" y="'+(cy-9)+'" width="5" height="18" fill="'+bandCols[(i+1)%4]+'" opacity=".85"/>'
      +'<rect x="559" y="'+(cy-9)+'" width="5" height="18" fill="#c99b3a" opacity=".9"/>'
      +'<line x1="576" y1="'+cy+'" x2="584" y2="'+cy+'" stroke="#cfd4da" stroke-width="2.5"/>'
      +'<text x="592" y="'+(cy+4)+'" font-size="'+(fitted?10.5:9.5)+'" font-weight="'+(fitted?700:400)+'" fill="'+(fitted?"#7ee2a0":"#8b96a1")+'">'+(fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT"))+'</text>'
      +'</g>';
  }
  /* socket content */
  let socket="";
  if(zeroPhase){
    socket='<rect x="532" y="300" width="100" height="15" rx="4" fill="#2ea8a0" stroke="#14171b" stroke-width="1.1"/>'
      +'<text x="586" y="342" text-anchor="middle" font-size="10" fill="#7ee2a0">'+T("الطرفان مقصّران بسلك","LEADS SHORTED BY A WIRE")+'</text>';
  }else{
    socket='<rect x="540" y="298" width="92" height="28" rx="7" fill="#d9c9a3" stroke="#14171b" stroke-width="1.1"/>'
      +'<rect x="552" y="298" width="7" height="28" fill="#23262b" opacity=".85"/><rect x="568" y="298" width="7" height="28" fill="#7a4a21" opacity=".85"/><rect x="584" y="298" width="7" height="28" fill="#c99b3a" opacity=".9"/>'
      +(b.connected?'<rect x="534" y="292" width="104" height="40" rx="9" fill="none" stroke="#7ee2a0" stroke-width="2"/>':"")
      +'<text x="586" y="346" text-anchor="middle" font-size="10" fill="'+(b.connected?"#7ee2a0":"#8b96a1")+'">'+(b.connected?T("موصّلة — اضغط لفصلها","CONNECTED — TAP TO RELEASE"):T("اضغط المقاومة للتوصيل","TAP THE RESISTOR TO CONNECT"))+'</text>'
      +(b.touch&&b.connected?'<ellipse cx="562" cy="290" rx="13" ry="7" fill="#e8b98a" stroke="#8a5a2e" stroke-width="1.1"/><ellipse cx="610" cy="290" rx="13" ry="7" fill="#e8b98a" stroke="#8a5a2e" stroke-width="1.1"/><text x="586" y="282" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ff8d7e">'+T("أصابعك تلمس الطرفين معًا","YOUR FINGERS TOUCH BOTH ENDS")+'</text>':"");
  }
  return ''
  +'<defs>'
  +'<linearGradient id="av2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>'
  +'<linearGradient id="av2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>'
  +'<linearGradient id="av2Board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/></linearGradient>'
  +'<radialGradient id="av2Dial" cx=".42" cy=".36" r=".95"><stop offset="0" stop-color="#fdfaf1"/><stop offset="1" stop-color="#e9e2cd"/></radialGradient>'
  +'<radialGradient id="av2KnobG" cx=".38" cy=".34" r=".95"><stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/></radialGradient>'
  +'</defs>'
  +'<rect x="0" y="0" width="720" height="560" fill="url(#av2Bg)"/>'
  +'<rect x="0" y="470" width="720" height="90" fill="#22262c"/>'
  +'<rect x="0" y="470" width="720" height="8" fill="#39414b"/>'
  /* test leads in right-angle channels below the devices */
  +'<path d="M 408 463 L 408 492 L 664 492 L 664 352" fill="none" stroke="#cf3a2c" stroke-width="3" stroke-linejoin="round"/>'
  +'<path d="M 352 463 L 352 516 L 508 516 L 508 352" fill="none" stroke="#c8ccd2" stroke-width="3" stroke-linejoin="round"/>'
  /* ---- avometer body ---- */
  +'<g>'
  +'<rect x="26" y="26" width="426" height="508" rx="16" fill="url(#av2Body)" stroke="#14171b" stroke-width="1.6"/>'
  +'<circle cx="'+P.x+'" cy="'+P.y+'" r="'+(R+15)+'" fill="url(#av2Dial)" stroke="#14171b" stroke-width="1.4"/>'
  +'<path d="M '+arcA[0].toFixed(1)+' '+arcA[1].toFixed(1)+' A '+R+' '+R+' 0 0 1 '+arcB[0].toFixed(1)+' '+arcB[1].toFixed(1)+'" fill="none" stroke="#cf3a2c" stroke-width="2.2"/>'
  + ticks + nums
  +'<text x="'+P.x+'" y="86" text-anchor="middle" font-size="17" font-weight="800" fill="#cf3a2c">Ω</text>'
  +'<text x="'+P.x+'" y="322" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.2" fill="#4a4238">AVOMETER · OHMMETER</text>'
  +'<line x1="'+np2[0].toFixed(1)+'" y1="'+np2[1].toFixed(1)+'" x2="'+np[0].toFixed(1)+'" y2="'+np[1].toFixed(1)+'" stroke="#cf3a2c" stroke-width="2.8" stroke-linecap="round"/>'
  +'<circle cx="'+P.x+'" cy="'+P.y+'" r="7" fill="#333a42" stroke="#14171b" stroke-width="1.2"/>'
  /* zero adjustment knob */
  +'<g>'
  +'<circle cx="92" cy="452" r="33" fill="none" stroke="'+(zeroOkNow?"#7ee2a0":"#79838e")+'" stroke-width="2"/>'
  +'<circle cx="92" cy="452" r="29" fill="url(#av2KnobG)" stroke="#14171b" stroke-width="1.3"/>'
  +'<line x1="92" y1="452" x2="'+(92+22*Math.cos(knobA)).toFixed(1)+'" y2="'+(452+22*Math.sin(knobA)).toFixed(1)+'" stroke="#e8eef4" stroke-width="3" stroke-linecap="round"/>'
  +'<circle cx="92" cy="452" r="4.5" fill="#14171b"/>'
  +'<text x="92" y="508" text-anchor="middle" font-size="10" font-weight="700" fill="#9fb0bd">0Ω ADJ</text>'
  +'<text x="92" y="400" text-anchor="middle" font-size="9" fill="#8b96a1">'+T("اسحب دائريًا","DRAG ROUND")+'</text>'
  +'</g>'
  /* range rotary switch */
  +'<g'+dim+'>'
  + detLabels
  +'<circle cx="'+RC.x+'" cy="'+RC.y+'" r="44" fill="url(#av2KnobG)" stroke="#14171b" stroke-width="1.4"/>'
  +'<line x1="'+RC.x+'" y1="'+RC.y+'" x2="'+rp[0].toFixed(1)+'" y2="'+rp[1].toFixed(1)+'" stroke="#e8eef4" stroke-width="4" stroke-linecap="round"/>'
  +'<circle cx="'+RC.x+'" cy="'+RC.y+'" r="6" fill="#14171b"/>'
  +'<text x="'+RC.x+'" y="530" text-anchor="middle" font-size="9.5" fill="#8b96a1">'+T("مفتاح المدى","RANGE")+'</text>'
  +'</g>'
  /* terminals */
  +'<circle cx="352" cy="452" r="11" fill="#23262b" stroke="#c8ccd2" stroke-width="2"/>'
  +'<circle cx="408" cy="452" r="11" fill="#7a1f16" stroke="#cf3a2c" stroke-width="2"/>'
  +'<text x="352" y="432" text-anchor="middle" font-size="14" font-weight="800" fill="#dfe7ee">−</text>'
  +'<text x="408" y="432" text-anchor="middle" font-size="14" font-weight="800" fill="#ff8d7e">+</text>'
  +'<text x="352" y="486" text-anchor="middle" font-size="9.5" fill="#9fb0bd">COM</text>'
  +'<text x="408" y="486" text-anchor="middle" font-size="9.5" fill="#9fb0bd">Ω +</text>'
  +'</g>'
  /* ---- unknowns tray ---- */
  +'<g'+dim+'>'
  +'<rect x="478" y="36" width="216" height="216" rx="10" fill="url(#av2Board)" stroke="#17130c" stroke-width="1.4"/>'
  +'<text x="586" y="60" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#e3d9c8">'+T("المقاومات المجهولة","UNKNOWN RESISTORS")+'</text>'
  + tray
  +'</g>'
  /* ---- test socket ---- */
  +'<g>'
  +'<rect x="478" y="262" width="216" height="90" rx="10" fill="url(#av2Board)" stroke="#17130c" stroke-width="1.4"/>'
  +'<text x="586" y="282" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1" fill="#e3d9c8">'+T("مقبس القياس","TEST SOCKET")+'</text>'
  +'<path d="M 508 352 L 508 321" stroke="#c8ccd2" stroke-width="3"/><path d="M 664 352 L 664 321" stroke="#cf3a2c" stroke-width="3"/>'
  +'<line x1="508" y1="312" x2="540" y2="312" stroke="#cfd4da" stroke-width="3"/><line x1="632" y1="312" x2="664" y2="312" stroke="#cfd4da" stroke-width="3"/>'
  +'<circle cx="508" cy="312" r="6" fill="#353a41" stroke="#c8ccd2" stroke-width="1.6"/><circle cx="664" cy="312" r="6" fill="#353a41" stroke="#cf3a2c" stroke-width="1.6"/>'
  +'<text x="496" y="300" font-size="12" font-weight="800" fill="#dfe7ee">−</text>'
  +'<text x="668" y="300" font-size="12" font-weight="800" fill="#ff8d7e">+</text>'
  + socket
  +'</g>'
  /* ---- fingers touch pad ---- */
  +'<g>'
  +'<rect x="478" y="368" width="216" height="60" rx="10" fill="'+(b.touch?"#4a3436":"#2c3138")+'" stroke="'+(b.touch?"#ff8d7e":"#14171b")+'" stroke-width="'+(b.touch?2:1.4)+'"/>'
  +'<ellipse cx="520" cy="392" rx="14" ry="8" fill="#e8b98a" stroke="#8a5a2e" stroke-width="1.1"/>'
  +'<ellipse cx="520" cy="410" rx="14" ry="8" fill="#e8b98a" stroke="#8a5a2e" stroke-width="1.1"/>'
  +'<text x="606" y="392" text-anchor="middle" font-size="10.5" font-weight="700" fill="'+(b.touch?"#ff8d7e":"#9fb0bd")+'">'+T("لمس الطرفين بالأصابع","TOUCH BOTH ENDS")+'</text>'
  +'<text x="606" y="412" text-anchor="middle" font-size="9.5" fill="#8b96a1">'+(b.touch?T("شغّال: مقاومة جسمك بالتوازي","ON: BODY RESISTANCE IN PARALLEL"):T("مطفأ","OFF"))+'</text>'
  +'</g>';
}

/* ---------- Exp 79 stage-card text (Lab System V2) ----------
   The batch standard three short lines (Step / Recorded /
   Next), composed from the same bench state the shipped
   state line read. It states only what the bench shows openly
   (the phase, the fitted unknown, the chosen range and its
   stated internal resistance, the zero confirmation and the
   learner's own recorded counts); it never states a hidden
   true value, the knob error, the body resistance or the
   scale reading the learner is to read off the dial. */
function avStageText(session,b,ex){
  const rec=T("سجّلت: محسوب ","Recorded: counted ")+ex.gates.counted+T(" من "," of ")+LAB_AV.RUNS
    +T(" مطلوبة بمجهولات مختلفة · المميز "," required at different unknowns · distinct ")+ex.gates.distinct
    +T(" · الكل "," · total ")+b.runs.length
    +(ex.excluded.length?T(" · مستبعد "," · excluded ")+ex.excluded.length:"");
  let step,next;
  if(session.finished){
    step=T("الخطوة: انتهت التجربة وحُفظت نتيجتها","Step: the experiment is finished and its result is saved");
    next=T("التالي: راجع جدولك ورسمك واستخراجك من لوحتيهما","Next: review your table, graph and extraction from their panels");
  }else if(b.phase==="zero"){
    step=T("الخطوة: الضبط الصفري والطرفان مقصّران في مقبس القياس","Step: the zero adjustment, with the leads shorted in the test socket");
    next=b.zeroOk
      ?T("التالي: أكّد الضبط من جديد والمؤشر على صفر أوم لتعود إلى القياس","Next: confirm the adjustment anew with the needle on zero ohm to return to measuring")
      :T("التالي: اسحب مقبض الضبط الصفري دائريًا حتى يقف المؤشر على 0 Ω ثم أكّد الضبط","Next: drag the zero adjustment knob in a circle until the needle stands on 0 ohm, then confirm the adjustment");
  }else if(b.connected){
    step=T("الخطوة: المجهولة ","Step: unknown ")+(b.unk+1)+T(" موصّلة على مدى "," is connected on the ")+("×"+b.range)+T(""," range")
      +(b.touch?T(" وأصابعك تلمس طرفيها"," and your fingers touch both its ends"):"");
    next=T("التالي: اقرأ موضع المؤشر على تدريج الأوم ثم سجّل القراءة","Next: read the position of the needle on the ohm scale, then record the reading");
  }else if(ex.ok){
    step=T("الخطوة: الاستخراج مكتمل من قياساتك المحسوبة","Step: the extraction is complete from your counted runs");
    next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ نتيجتك ثم اضغط زر الإنهاء","Next: open the graph and extraction panel, read your result, then press the finish button");
  }else{
    step=T("الخطوة: اختيار المجهولة والمدى وتوصيلها، والضبط الصفري ","Step: choosing the unknown and the range and connecting it, with the zero adjustment ")
      +(b.zeroOk?T("مؤكد","confirmed"):T("غير مؤكد","unconfirmed"))
      +T(" · المركبة "," · fitted ")+(b.unk+1)+T(" على مدى "," on the ")+("×"+b.range)+T(""," range");
    next=b.zeroOk
      ?T("التالي: المس المقاومة في مقبس القياس لتوصيلها، واختر مدى يضع المؤشر قرب منتصف المقياس","Next: tap the resistor in the test socket to connect it, choosing a range that puts the needle near the centre of the scale")
      :T("التالي: ارجع إلى الضبط الصفري وأكّده أولًا، فلا قياس يُحسب قبله","Next: return to the zero adjustment and confirm it first, for no run counts before it");
  }
  return step+"\n"+rec+"\n"+next;
}

/* ---------- Exp 79 bench builder ---------- */
function buildAvBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="avConfirm" style="min-height:44px;display:none">${T("تأكيد الضبط الصفري: المؤشر على صفر أوم","Confirm zero adjustment: the needle is on zero ohm")}</button>
     <button type="button" class="btn ghost sm" id="avSkip" style="min-height:44px;display:none">${T("تخطي الضبط الصفري والانتقال إلى القياس","Skip the zero adjustment and go to measuring")}</button>
     <button type="button" class="btn ghost sm" id="avRezero" style="min-height:44px;display:none">${T("قصّر الطرفين وإعادة الضبط الصفري","Short the leads and repeat the zero adjustment")}</button>
     <button type="button" class="btn ghost sm" id="avRedo" style="min-height:44px;display:none">${T("مسح كل القياسات والبدء من جديد","Clear all runs and start afresh")}</button>
   </div>
   <div class="lab-scene" id="avScene" dir="ltr" style="margin-top:6px"><svg id="av2Svg" viewBox="0 0 720 560" role="img" aria-label="${T("أفوميتر تناظري في قسم الأومميتر على طاولة المعمل: قرص أوم أحمر غير خطي معكوس صفره يمينًا ولانهايته يسارًا، ومقبض ضبط صفري يُسحب دائريًا، ومفتاح مدى دوّار بأربعة مواضع، وصينية خمس مقاومات مجهولة تُركَّب بالضغط، ومقبس قياس توصل فيه المقاومة المركبة بالضغط عليها، ولوحة لمس الطرفين بالأصابع","An analog avometer in its ohmmeter section on the lab bench: a red nonlinear reversed ohm dial with zero on the right and infinity on the left, a zero adjustment knob turned by circular drag, a rotary range switch with four detents, a tray of five unknown resistors fitted by tapping, a test socket where the fitted resistor connects by tapping it, and a touch-both-ends finger pad")}"></svg></div>
   <p class="small" id="avState" style="margin:6px 0 0"></p>
   <button class="btn amber block" id="avRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="avHint"></p>
   ${b15TabsHTML("av")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#avHint");
  const svg=q("#av2Svg");
  const exNow=()=>avExtract(b.runs);
  const paint=()=>{
    const ex=exNow();
    const cf=q("#avConfirm");if(cf)cf.style.display=b.phase==="zero"&&!session.finished?"":"none";
    const sk=q("#avSkip");if(sk)sk.style.display=b.phase==="zero"&&!session.finished?"":"none";
    const rz=q("#avRezero");if(rz)rz.style.display=b.phase==="measure"&&!b.connected&&!session.finished?"":"none";
    const rd=q("#avRedo");if(rd)rd.style.display=(b.runs.length>0||b.zeroOk)&&!session.finished?"":"none";
    const stx=q("#avState");
    if(stx)stx.textContent=avStageText(session,b,ex);
    const rc=q("#avRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :b.phase==="zero"?T("أتمم الضبط الصفري أولًا","Complete the zero adjustment first")
      :(b.connected?T("تسجيل القراءة وحساب المقاومة","Record the reading and compute the resistance"):T("وصّل المقاومة المجهولة بالأفوميتر أولًا","Connect the unknown resistor to the avometer first"));
    if(svg)svg.innerHTML=av2SceneInner(b);
    paintAvData(session);
  };
  session._avPaint=paint;
  const setKnob=v=>{
    /* the knob error k is held in fine units of 0.0005 (one unit
       moves the shorted-leads scale reading by 0.01 ohm), twice
       the resolution of the old thousandth steps, so the needle
       can be settled smoothly inside the zero tolerance band;
       a press on the knob steps five units at once (0.0025 in
       k, 0.05 ohm on the scale) at the pointerdown itself */
    v=Math.max(-300,Math.min(300,Math.round(v)));
    b.k=v/2000;
    if(b.zeroOk){b.zeroOk=false;hint.textContent=T("حرّكت مقبض الضبط الصفري بعد تأكيده فبطل التأكيد: أعد ضبط المؤشر على الصفر وأكّد من جديد قبل أي قياس محسوب.","You moved the zero adjustment knob after confirming it, so the confirmation is void: set the needle on zero again and confirm anew before any counted run.");}
  };
  const doConfirm=()=>{
    if(session.finished||b.phase!=="zero")return;
    if(Math.abs(b.k)>LAB_AV.KTOL){
      hint.textContent=b.k>0?T("المؤشر لم يبلغ علامة الصفر بعد: ما زال يقف قبلها لأن المقاومة الداخلية أعلى مما يجب. اسحب مقبض الضبط الصفري دائريًا في الاتجاه الذي يقرّب المؤشر من الصفر حتى يقف عليه تمامًا ثم أكّد.","The needle has not reached the zero mark yet: it still stands before it because the internal resistance is higher than it should be. Drag the zero adjustment knob in a circle in the direction that brings the needle closer to zero until it stands exactly on it, then confirm.")
        :T("المؤشر تجاوز علامة الصفر إلى ما بعدها: المقاومة الداخلية أقل مما يجب. اسحب مقبض الضبط الصفري دائريًا في الاتجاه الذي يعيد المؤشر إلى الصفر حتى يقف عليه تمامًا ثم أكّد.","The needle has passed the zero mark beyond it: the internal resistance is lower than it should be. Drag the zero adjustment knob in a circle in the direction that returns the needle to zero until it stands exactly on it, then confirm.");
      paint();return;
    }
    b.zeroOk=true;b.phase="measure";
    hint.textContent=T("أكّدت الضبط الصفري والمؤشر على صفر أوم تمامًا مع تقصير الطرفين: المقاومة الداخلية الآن معايرة، وكل قياس قادم بمدى مناسب يُحسب. ركّب أول مجهولة من الصينية واختر مداها بمفتاح المدى الدوّار.","You confirmed the zero adjustment with the needle exactly on zero ohm with the leads shorted: the internal resistance is now calibrated, and every coming run at a suitable range counts. Fit the first unknown from the tray and choose its range with the rotary range switch.");
    paint();
  };
  const doSkip=()=>{
    if(session.finished||b.phase!=="zero")return;
    b.zeroOk=false;b.phase="measure";
    hint.textContent=T("تخطيت الضبط الصفري: المؤشر لا يقف على الصفر عند تقصير الطرفين، فكل قياس تسجّله الآن منزاح إزاحة منهجية وسيُستبعد من الاستخراج بسبب معلن حتى ترجع من زر «قصّر الطرفين وإعادة الضبط الصفري» وتؤكد الضبط.","You skipped the zero adjustment: the needle does not stand on zero when the leads are shorted, so every run you record now is shifted by a systematic shift and will be excluded from the extraction for a stated cause until you return from the short the leads and repeat the zero adjustment button and confirm the adjustment.");
    paint();
  };
  const doRezero=()=>{
    if(session.finished||b.connected)return;
    b.phase="zero";b.connected=false;
    hint.textContent=T("عدت إلى خطوة الضبط الصفري والطرفان مقصّران في المقبس: اسحب مقبض الضبط الصفري دائريًا حتى يقف المؤشر على 0 Ω تمامًا ثم اضغط زر «تأكيد الضبط الصفري: المؤشر على صفر أوم».","You returned to the zero adjustment step with the leads shorted in the socket: drag the zero adjustment knob in a circle until the needle stands exactly on 0 ohm, then press the confirm zero adjustment: the needle is on zero ohm button.");
    paint();
  };
  const doConnect=()=>{
    if(session.finished||b.phase!=="measure"||b.connected)return;
    if(b.runs.length>=LAB_AV.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقياسات: أكمل من تبويب الرسم والاستخراج، أو احذف قياسًا من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction tab, or delete a run from the table, or clear all and start afresh.");return;}
    b.connected=true;
    hint.textContent=b.touch?T("وصّلت المجهولة وأصابعك تلمس طرفيها معًا: مقاومة جسمك الآن على التوازي معها فانحرف المؤشر عن موضعه الطبيعي، وستقرأ قيمة أهبط من الحقيقية خصوصًا مع المقاومات الكبيرة. سجّل القراءة إن شئت لترى الاستبعاد بنفسك.","You connected the unknown with your fingers touching both its ends together: your body resistance is now in parallel with it, so the needle deflected from its natural position, and you will read a value lower than the true one, especially with large resistances. Record the reading if you wish to see the exclusion yourself.")
      :T("وصّلت المقاومة المجهولة بلمسها في المقبس فانغلقت الدائرة التسلسلية: المؤشر يقف عند قيمته على تدريج الأوم. سجّل القراءة فيلتقط الزر قيمته كما تقف.","You connected the unknown resistor by tapping it in the socket and the series circuit closed: the needle stands at its value on the ohm scale. Record the reading and the button captures its value exactly as it stands.");
    paint();
  };
  const doDisconnect=()=>{
    if(!b.connected)return;
    b.connected=false;
    hint.textContent=T("فصلت المقاومة عن الأفوميتر فعاد المؤشر إلى اللانهاية يسارًا: بدّل المجهولة من الصينية أو المدى من مفتاحه الدوّار متى شئت، ثم المس المقاومة في المقبس لتوصيلها من جديد.","You released the resistor from the avometer and the needle returned to infinity on the left: change the unknown from the tray or the range from its rotary switch whenever you wish, then tap the resistor in the socket to connect it again.");
    paint();
  };
  const recordRun=()=>{
    if(session.finished||!b.connected)return;
    /* Record captures the displayed scale value: the value at
       which the needle stands, at the scale's own displayed
       resolution (avFdisp), converted back through avScaleVal —
       exactly what a careful learner reads off the dial. */
    const Rt=b.unks[b.unk];
    const Rxe=avRxEff(b,Rt);
    const pS=Math.round(avScaleVal(avFdisp(avFrac(b,Rxe)))*100)/100;
    if(!(pS>0&&pS<=2000)){hint.textContent=T("المؤشر خارج مدى التدريج المقروء: بدّل مضاعف المدى من مفتاحه الدوّار حتى يقف المؤشر داخل المقياس ثم سجّل.","The needle is outside the readable span of the scale: change the range multiplier from its rotary switch until the needle stands inside the scale, then record.");return;}
    const fN=avFrac(b,Rxe);
    const touchErr=b.touch?Math.abs(Rxe-Rt)/Rt*100:0;
    let cause=null;
    if(!b.zeroOk)cause="zero";
    else if(fN<LAB_AV.FMIN||fN>LAB_AV.FMAX)cause="range";
    else if(b.touch&&touchErr>3.5)cause="touch";
    const run={u:b.unk,m:b.range,S:pS,Rm:pS*b.range,Rt:Rt,counted:!cause,cause:cause,touch:b.touch};
    b.runs.push(run);
    b.connected=false;
    if(cause==="zero")hint.textContent=T("سجّلت القياس ","You recorded run ")+b.runs.length+T(" للمجهولة "," for unknown ")+(run.u+1)+T("، لكنه مستبعد من الاستخراج: سُجّل والضبط الصفري غير مؤكد، فإزاحة المقبض المنهجية تزيح كل القراءات معًا ولا يصح إدخالها في الاستخراج. المطلوب: ارجع من زر «قصّر الطرفين وإعادة الضبط الصفري»، اسحب المقبض حتى يقف المؤشر على الصفر، أكّد الضبط، ثم أعد هذا القياس."," , but it is excluded from the extraction: it was recorded with the zero adjustment unconfirmed, so the systematic knob shift displaces all the readings together and it cannot be let into the extraction. What is required: return from the short the leads and repeat the zero adjustment button, drag the knob until the needle stands on zero, confirm the adjustment, then repeat this run.");
    else if(cause==="range")hint.textContent=fN<LAB_AV.FMIN?T("سجّلت القياس ","You recorded run ")+b.runs.length+T(" للمجهولة "," for unknown ")+(run.u+1)+T("، لكنه مستبعد من الاستخراج: وقف المؤشر في الطرف الأيسر المضغوط من المقياس (تحت ربع الانحراف الكامل) حيث تتزاحم التدريجات فتسوء دقة القراءة. المطلوب: ارفع مضاعف المدى خطوة بمفتاح المدى الدوّار (مثلًا من ×1 إلى ×10) حتى يقف المؤشر قرب منتصف المقياس ثم أعد القياس."," , but it is excluded from the extraction: the needle stood in the compressed left end of the scale (below a quarter of full deflection), where the divisions crowd and the reading resolution is poor. What is required: raise the range multiplier one step with the rotary range switch (for example from times 1 to times 10) until the needle stands near the centre of the scale, then repeat the run.")
      :T("سجّلت القياس ","You recorded run ")+b.runs.length+T(" للمجهولة "," for unknown ")+(run.u+1)+T("، لكنه مستبعد من الاستخراج: وقف المؤشر ملتصقًا بالصفر يمينًا (فوق أربعة أخماس الانحراف الكامل) حيث أي خطأ صغير في القراءة نسبة كبيرة من القيمة. المطلوب: اخفض مضاعف المدى خطوة بمفتاح المدى الدوّار (مثلًا من ×100 إلى ×10) حتى يقف المؤشر قرب منتصف المقياس ثم أعد القياس."," , but it is excluded from the extraction: the needle stood pressed against zero on the right (above four fifths of full deflection), where any small reading error is a large fraction of the value. What is required: lower the range multiplier one step with the rotary range switch (for example from times 100 to times 10) until the needle stands near the centre of the scale, then repeat the run.");
    else if(cause==="touch")hint.textContent=T("سجّلت القياس ","You recorded run ")+b.runs.length+T(" للمجهولة "," for unknown ")+(run.u+1)+T("، لكنه مستبعد من الاستخراج: كنت تلمس الطرفين معًا أثناء القياس، فدخلت مقاومة جسمك على التوازي مع المجهولة فأهبطت مقاومتها الفعالة بنحو "," , but it is excluded from the extraction: you were touching both terminals together during the run, so your body resistance entered in parallel with the unknown and lowered its effective resistance by about ")+touchErr.toFixed(1)+T(" بالمئة. المطلوب: أطفئ لوحة «لمس الطرفين بالأصابع» في المشهد، ثم أعد القياس."," percent. What is required: switch off the touch both ends pad in the scene, then repeat the run.");
    else hint.textContent=T("سجّلت القياس ","You recorded run ")+b.runs.length+T(" للمجهولة "," for unknown ")+(run.u+1)+T(": قراءة المؤشر "," : the needle reading ")+run.S+T(" Ω في مضاعف "," ohm times the multiplier ")+run.m+T(" تساوي مقاومة مقاسة "," gives a measured resistance of ")+avFmtR(run.Rm)+T("، وهو محسوب في الاستخراج. بدّل المجهولة أو المدى للقياس التالي حتى تتعدد مجهولاتك المحسوبة."," , and it counts in the extraction. Change the unknown or the range for the next run so your counted unknowns multiply.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.phase="zero";b.k=avGenK();b.zeroOk=false;b.range=10;b.unk=0;b.touch=false;b.connected=false;
    b.unks=avGenUnk();b.body=avGenBody();b.runs=[];
    hint.textContent=T("مسحت كل القياسات وبدأت من جديد بأفوميتر بطاريته ضعيفة من جديد: أتمم الضبط الصفري أولًا والطرفان مقصّران.","You cleared all the runs and started afresh with an avometer whose battery is weak again: complete the zero adjustment first with the leads shorted.");
    paint();
  };
  session._avRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#avConfirm").onclick=doConfirm;
  q("#avSkip").onclick=doSkip;
  q("#avRezero").onclick=doRezero;
  q("#avRedo").onclick=redo;
  q("#avRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase==="zero"){hint.textContent=T("أتمم الضبط الصفري أولًا: اسحب المقبض دائريًا حتى يقف المؤشر على الصفر ثم أكّد، أو تخطَّ الضبط من زره على مسؤوليتك.","Complete the zero adjustment first: drag the knob in a circle until the needle stands on zero, then confirm, or skip the adjustment from its button at your own risk.");return;}
    if(b.connected){recordRun();return;}
    doConnect();
  };
  /* Direct manipulation only: circular drag on the zero knob
     (a tap on either half applies its step at the pointerdown
     itself — five fine steps of 0.0005 in k, 0.05 ohm on the
     scale — anywhere inside the drawn knob circle, and the
     drag, which begins only when the pointer actually moves
     after the press, runs at 200 fine steps per full turn,
     reads pointer angles only out at a sane radius from the
     hub, and clamps any single move's turn so the setting can
     never jump),
     circular drag or a detent tap on the rotary range switch
     (a tap on the knob itself steps to the next detent), taps
     on the tray rows to fit an unknown, a tap on the socket
     resistor to connect or release it, and a tap on the finger
     pad to toggle touching both ends. Handlers live on the
     persistent SVG root and hit-test by coordinates converted
     through the letterbox-aware svgPt below (meet scale plus
     centred offsets), so the mapping matches the drawn scene
     at every workspace fit, hug, upscale and zoom state. */
  const DETS=[{m:1,a:-120},{m:10,a:-40},{m:100,a:40},{m:1000,a:120}];
  const RC={x:239,y:452},ZC={x:92,y:452};
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paint();});};
  /* Pointer conversion MUST mirror how the browser actually
     draws this SVG: the scene is width:100% with a height cap
     in the desktop workspace fit (and the fit may also hug,
     upscale or zoom the box), so the element box is routinely
     WIDER than the 720:560 viewBox ratio and the drawing sits
     letterboxed (preserveAspectRatio meet, centred) inside it.
     The old whole-box division mapped a click on the DRAWN knob
     tens of units away from the knob in scene coordinates —
     outside its hit circle or in its wrong half, worst at the
     left-hand zero knob — and bent drag angles around a false
     centre, so taps and drags at the drawn positions adjusted
     the wrong way or not at all (the Exp 12 defect class, on
     the live site under the workspace fit with scene upscale,
     where the hug compensation is skipped for ws-up scenes).
     Convert through the meet scale and the centred offsets
     instead, exactly as the fixed benches 12, 17 and 76 do:
     correct at every fit, hug, upscale and zoom state. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/560),ox=(r.width-720*s)/2,oy=(r.height-560*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const angOf=(p,c)=>Math.atan2(p.y-c.y,p.x-c.x)*180/Math.PI;
  const detAngOf=p=>{let a=Math.atan2(p.x-RC.x,-(p.y-RC.y))*180/Math.PI;return a;};
  const nearestDet=a=>{let best=DETS[0],bd=1e9;DETS.forEach(d=>{let dd=Math.abs(a-d.a);if(dd>180)dd=360-dd;if(dd<bd){bd=dd;best=d;}});return best;};
  const setRange=m=>{
    if(m===b.range)return;
    b.range=m;paint();
    hint.textContent=T("مدى المضاعفة الآن ","The multiplier range is now ")+"×"+m+T(": المقاومة الداخلية على هذا المدى "," : the internal resistance on this range is ")+avFmtR(avRint(m))+T("، وهي قيمة منتصف المقياس نفسه. اختر المدى الذي يقف بمؤشر مجهولتك قرب منتصف المقياس."," , which is the centre-scale value itself. Choose the range that puts the needle of your unknown near the centre of the scale.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e);
    /* finger pad */
    if(p.x>=478&&p.x<=694&&p.y>=368&&p.y<=428){
      if(b.phase==="measure"&&!b.connected){b.touch=!b.touch;paint();
        hint.textContent=b.touch?T("شغّلت لمس الطرفين بالأصابع: حين توصّل المجهولة ستقف أصابع مرسومة على طرفيها وتدخل مقاومة جسمك على التوازي معها، فاحذر قياس المقاومات الكبيرة بهذا الوضع.","You switched on touching both ends with the fingers: when you connect the unknown, drawn fingers will grip both its ends and your body resistance will enter in parallel with it, so beware measuring large resistances in this state.")
          :T("أطفأت لمس الطرفين بالأصابع: القياس القادم نظيف من مقاومة الجسم.","You switched off touching both ends with the fingers: the coming measurement is clean of body resistance.");}
      return;
    }
    /* socket resistor: connect / release */
    if(b.phase==="measure"&&p.x>=478&&p.x<=694&&p.y>=262&&p.y<=352){
      if(b.connected)doDisconnect();else doConnect();
      return;
    }
    /* tray rows: fit an unknown */
    if(b.phase==="measure"&&!b.connected&&p.x>=478&&p.x<=694&&p.y>=62&&p.y<=252){
      const ix=Math.floor((p.y-69)/34);
      if(ix>=0&&ix<5&&ix!==b.unk){b.unk=ix;paint();
        hint.textContent=T("رُكّبت المجهولة ","Unknown ")+(ix+1)+T(" في مقبس القياس مكان السابقة: اختر مداها بمفتاح المدى الدوّار ثم المسها في المقبس لتوصيلها. قياساتك المسجلة لكل المجهولات محفوظة كما هي في الجدول."," is fitted in the test socket in place of the previous one: choose its range with the rotary range switch, then tap it in the socket to connect it. Your recorded runs for all the unknowns are kept exactly as they are in the table.");}
      return;
    }
    /* range detent labels: tap to select directly */
    if(b.phase==="measure"&&!b.connected){
      for(const d of DETS){
        const q2={x:RC.x+68*Math.sin(d.a*Math.PI/180),y:RC.y-68*Math.cos(d.a*Math.PI/180)};
        if(Math.hypot(p.x-q2.x,p.y-q2.y)<=32){setRange(d.m);return;}
      }
    }
    if(Math.hypot(p.x-ZC.x,p.y-ZC.y)<=46){
      /* the tap step lands HERE, at the press itself, anywhere
         inside the drawn knob circle: one step of five fine
         units (0.0025 in k, 0.05 ohm on the scale) toward the
         half that was pressed. Applying it at pointerdown —
         not at release — means no later repaint, capture quirk
         or release-target can swallow it, and with the ±0.05
         ohm tolerance band a 0.05 step always settles inside
         the band, so clicks alone zero the needle from any
         generated offset (1–2.4 ohm) in at most a few dozen
         presses. The drag then only adds its own steps once
         the pointer actually moves after the press. */
      setKnob(Math.round(b.k*2000)+(p.x<ZC.x?-5:5));paint();
      drag={m:"z",pid:e.pointerId,last:Math.hypot(p.x-ZC.x,p.y-ZC.y)>=14?angOf(p,ZC):null,acc:0,moved:false};
    }
    else if(b.phase==="measure"&&!b.connected&&Math.hypot(p.x-RC.x,p.y-RC.y)<=58){drag={m:"r",pid:e.pointerId,acc:0,moved:false,lastA:detAngOf(p)};}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    /* The drag is tracked by pointerId (SWEEP FIX ROUND 8, the
       Round 7 pattern): moves from any other pointer are ignored,
       and a move never cancels the drag — some pipelines deliver
       a genuinely held drag's moves with the button bit unset,
       which the old buttons guard mistook for a released press
       and dropped the drag mid-travel. The press's own pointerup
       or pointercancel is what ends the drag. */
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    applyDrag(svgPt(e));
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit): a rotation whose
     travel arrives with the pointerup itself still earns its
     steps / its detent. */
  const applyDrag=p=>{
    if(drag.m==="z"){
      /* fine, regular gearing around zero: pointer angles are
         read only out at a sane radius from the hub (near the
         centre a tiny pointer shift swings the angle wildly,
         which is what made the old drag jump by large uneven
         amounts), the first valid angle only seeds the tracker,
         and any single move is clamped to a small turn, so the
         setting advances smoothly in fine steps of 0.0005 in k
         (0.01 ohm on the scale), 200 steps per full turn */
      const rad=Math.hypot(p.x-ZC.x,p.y-ZC.y);
      if(rad>=14){
        const a=angOf(p,ZC);
        if(drag.last===null||drag.last===undefined){drag.last=a;}
        else{
          let d=a-drag.last;
          if(d>180)d-=360;if(d<-180)d+=360;
          if(d>24)d=24;if(d<-24)d=-24;
          drag.last=a;drag.acc+=d;
          /* every turned degree counts toward the 200 steps per
             full turn from the start (the pre-threshold turn is
             banked in frac, not dropped), and stepping stays
             gated on the drag threshold so a tap never fires it */
          drag.frac=(drag.frac||0)+d/360*200;
          if(Math.abs(drag.acc)>5)drag.moved=true;
          if(drag.moved){
            const step=Math.round(drag.frac);
            if(step!==0){drag.frac-=step;setKnob(Math.round(b.k*2000)+step);paintSoon();}
          }
        }
      }else{drag.last=null;}
    }else if(drag.m==="r"){
      const a=detAngOf(p);let d=a-drag.lastA;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.lastA=a;drag.acc+=d;
      if(Math.abs(drag.acc)>8)drag.moved=true;
      if(drag.moved){const nd=nearestDet(a);if(nd.m!==b.range)setRange(nd.m);}
    }
  };
  svg.addEventListener("pointerup",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    const p=svgPt(e);
    applyDrag(p);
    const m=drag.m,wasMoved=drag.moved;drag=null;
    if(m==="r"&&!wasMoved&&Math.hypot(p.x-RC.x,p.y-RC.y)<=58){
      const ix=DETS.findIndex(d=>d.m===b.range);
      setRange(DETS[(ix+1)%DETS.length].m);
    }
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  paint();
  b15WireTabs(stage,"av",b);
}

/* ---------- Exp 79 readings table, graph and extraction ---------- */
function paintAvData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#avPaneT"),pG=stage.querySelector("#avPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const ex=avExtract(b.runs);
  const causeTxt=c=>c==="zero"?T("مستبعد: الضبط الصفري غير مؤكد","Excluded: zero adjustment unconfirmed")
    :c==="range"?T("مستبعد: المؤشر خارج نافذة الانحراف الصادقة","Excluded: needle outside the honest deflection window")
    :c==="touch"?T("مستبعد: لمس الطرفين معًا، مقاومة الجسم بالتوازي","Excluded: both terminals touched, body resistance in parallel")
    :T("محسوب","Counted");
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: أفوميتر تناظري قسمه الأومميتر دائرة تسلسلية، وقيمة منتصف مقياسه المطبوعة ","The stated bench constants: an analog avometer whose ohmmeter section is a series circuit, whose printed centre-scale value is ")}<b dir="ltr">20 Ω</b>${T(" فمقاومته الداخلية على المديات "," , so its internal resistance on the ranges ")}<b dir="ltr">×1, ×10, ×100, ×1000</b>${T(" هي "," is ")}<b dir="ltr">20, 200, 2000, 20000 Ω</b>${T(" على الترتيب، وتدريج الأوم فيه 40 تدريجًا صغيرًا على الانحراف الكامل يُقرأ إلى ربع تدريج، ونافذة الانحراف الصادقة للقياس المحسوب بين ربع الانحراف الكامل وأربعة أخماسه حيث دقة التدريج مقبولة، ومقاومة جسم الإنسان بين اليدين بعشرات إلى مئات الكيلو أوم. القياس المحسوب في الاستخراج هو ما سُجّل بضبط صفري مؤكد ومؤشر داخل النافذة وبلا لمس للطرفين معًا على مقاومة كبيرة، والمطلوب 4 قياسات محسوبة لأربع مجهولات مختلفة. كل القيم في الجدول من أرقامك أنت."," in order, its ohm scale carries 40 minor divisions over the full deflection read to a quarter division, the honest deflection window of a counted run lies between a quarter of full deflection and four fifths of it, where the resolution of the scale is acceptable, and the resistance of the human body between the hands is tens to hundreds of kilo-ohms. A run counts in the extraction when it was recorded with a confirmed zero adjustment, a needle inside the window, and no touching of both terminals together on a large resistance, and 4 counted runs for four different unknowns are required. Every value in the table comes from your own numbers.")}</p>`;
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة الضبط الصفري: ","Zero adjustment status: ")}${b.zeroOk?T("مؤكد، والمؤشر يقف على صفر أوم عند تقصير الطرفين.","confirmed, and the needle stands on zero ohm when the leads are shorted."):T("غير مؤكد بعد: لا يُحسب أي قياس حتى تؤكده من خطوة الضبط الصفري.","not confirmed yet: no run counts until you confirm it from the zero adjustment step.")}</p>`;
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("المجهولة","Unknown")}</th><th>${T("المدى","Range")}</th><th>${T("قراءة التدريج S (Ω)","Scale reading S (Ω)")}</th><th>${T("المقاومة المحسوبة S في المدى (Ω)","Computed resistance S times range (Ω)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.u+1}</td><td dir="ltr">×${r.m}</td><td dir="ltr">${r.S}</td><td dir="ltr">${avFmtR(r.Rm)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delav="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد: أتمم الضبط الصفري، ثم اختر مجهولة ومدى ووصّلها واقرأ المؤشر وسجّل قراءتك.","No runs yet: complete the zero adjustment, then choose an unknown and a range, connect it, read the needle, and record your reading.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: قياسات محسوبة ","Extraction gate status: counted runs ")}${AR(ex.gates.counted)}${T(" لمجهولات مختلفة عددها "," for distinct unknowns numbering ")}${AR(ex.gates.distinct)}${(ex.gates.distinct>=4)?" ✓":""}${ex.gates.zero?T("، ويوجد قياس مستبعد لأن الضبط الصفري كان غير مؤكد"," , and there is a run excluded because the zero adjustment was unconfirmed"):""}${ex.gates.range?T("، ويوجد قياس مستبعد لأن مؤشره وقف خارج نافذة الانحراف الصادقة"," , and there is a run excluded because its needle stood outside the honest deflection window"):""}${ex.gates.touch?T("، ويوجد قياس مستبعد لأن الطرفين لُمسا معًا على مقاومة كبيرة"," , and there is a run excluded because both terminals were touched together on a large resistance"):""}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delav]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delav,1);if(session._avPaint)session._avPaint();else paintAvData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  if(ex.per.length>=1){
    const pts=ex.per.map(p=>({x:p.u+1,y:p.err}));
    out+=labPlot12(pts,{prefix:"avG1",aria:T("رسم نسبة خطأ كل مجهولة محسوبة ضد قيمتها الحقيقية، والخط المتقطع عند قاعدة الدقة 3.5 بالمئة","Graph of the percentage error of every counted unknown against its true value, with the dashed line at the 3.5 percent accuracy rule"),xTitle:T("المجهولة","Unknown"),yTitle:T("نسبة الخطأ (%)","Error (%)"),xMin:0,xMax:6,yMin:0,hline:3.5,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة هي مجهولة محسوبة: موضعها الأفقي رقم المجهولة وارتفاعها نسبة خطأ متوسط قياساتك لها عن قيمتها الحقيقية، والخط المتقطع عند 3.5 بالمئة هو حد قاعدة الدقة التي يجب أن تبقى قياسات المتعلم الدقيق تحتها.","Every point is a counted unknown: its horizontal position is the number of the unknown and its height is the percentage error of the mean of your measurements of it against its true value, and the dashed line at 3.5 percent is the limit of the accuracy rule under which the measurements of a careful learner must stay.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 4 قياسات محسوبة لأربع مجهولات مختلفة: قياساتك المحسوبة الآن ","The extraction opens after 4 counted runs for four different unknowns: your counted runs now are ")}${AR(ex.gates.counted)}${T(" لمجهولات مختلفة عددها "," for distinct unknowns numbering ")}${AR(ex.gates.distinct)}${T(". أكمل قياسات بضبط صفري مؤكد ومديات تجعل المؤشر قرب منتصف المقياس حتى تكتمل.",". Complete runs with a confirmed zero adjustment and ranges that put the needle near the centre of the scale until they are complete.")}</p>`;
    if(ex.gates.zero){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل ذلك القياس والضبط الصفري غير مؤكد، فمقبض الضبط الذي لم يُعايَر يترك مقاومة داخلية مزاحة عن قيمتها المعايرة، فينزاح كل قياس بعده بالمقدار نفسه انزاحًا منهجيًا لا يزول بتكرار القياس ولا بمتوسطه. إدخال هذا القياس في الاستخراج يكذب نتيجتك كلها، ولهذا يُستبعد. المطلوب بالضبط: ارجع من زر «قصّر الطرفين وإعادة الضبط الصفري»، وحرّك مقبض الضبط الصفري حتى يقف المؤشر على علامة 0 Ω تمامًا والطرفان مقصّران، واضغط زر «تأكيد الضبط الصفري: المؤشر على صفر أوم»، ثم أعد قياس المجهولة نفسها بمدى مناسب.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: that run was recorded with the zero adjustment unconfirmed, so an uncalibrated adjustment knob leaves an internal resistance shifted from its calibrated value, and every measurement after it is displaced by the same amount in a systematic shift that neither repetition nor averaging removes. Including this run in the extraction would falsify your whole result, so it is excluded. Exactly what is required: return from the short the leads and repeat the zero adjustment button, move the zero adjustment knob until the needle stands exactly on the 0 ohm mark with the leads shorted, press the confirm zero adjustment: the needle is on zero ohm button, then repeat the measurement of the same unknown at a suitable range.")}</p>`;
    }
    if(ex.gates.range){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: وقف مؤشر ذلك القياس خارج نافذة الانحراف الصادقة، إما في الطرف الأيسر المضغوط من مقياس الأوم حيث تتزاحم التدريجات حتى تكاد تنطبق فتصير قراءة ربع تدريج نسبة كبيرة من القيمة، وإما ملتصقًا بالصفر يمينًا حيث أي خطأ صغير في موضع المؤشر نسبة كبيرة من القراءة الصغيرة. القراءة في هذين الموضعين ليست قياسًا صادق الدقة مهما بدت ثابتة، ولهذا تُستبعد. المطلوب بالضبط: غيّر مضاعف المدى خطوة واحدة في الاتجاه الذي ينقل المؤشر نحو منتصف المقياس (ارفع المضاعف إن كان المؤشر يسارًا مضغوطًا، واخفضه إن كان ملتصقًا بالصفر)، ثم أعد قياس المجهولة نفسها.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: the needle of that run stood outside the honest deflection window, either in the compressed left end of the ohm scale, where the divisions crowd until they nearly coincide so that reading a quarter division is a large fraction of the value, or pressed against zero on the right, where any small error in the position of the needle is a large fraction of the small reading. A reading in either of these two positions is not an honestly accurate measurement however steady it looks, so it is excluded. Exactly what is required: change the range multiplier one step in the direction that moves the needle toward the centre of the scale (raise the multiplier if the needle was compressed on the left, and lower it if it was pressed against zero), then repeat the measurement of the same unknown.")}</p>`;
    }
    if(ex.gates.touch){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: لامست أصابعك طرفي القياس معًا أثناء ذلك القياس، فدخلت مقاومة جسمك بين يديك على التوازي مع المقاومة المجهولة، فصارت المقاومة الفعالة في الدائرة هي توازي الاثنين وهي أصغر من المجهولة وحدها دائمًا، فانحرف المؤشر وقرأت قيمة أهبط من الحقيقية، والانحراف مع مجهولة بعشرات الكيلو أوم يبلغ عشرات بالمئة. المطلوب بالضبط: أطفئ زر «لمس الطرفين بالأصابع»، وأمسك طرف قياس واحدًا فقط أو اترك المقاومة مستقرة على المنصة دون أن تلمس طرفيها معًا، ثم أعد قياس المجهولة نفسها.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: your fingers touched both test terminals together during that run, so your body resistance between your hands entered in parallel with the unknown resistance, and the effective resistance in the circuit became the parallel combination of the two, which is always smaller than the unknown alone, so the needle deflected and you read a value lower than the true one, and the deflection with an unknown of tens of kilo-ohms reaches tens of percent. Exactly what is required: switch off the touching both terminals with the fingers button, hold one test lead only, or leave the resistor resting on the bench without touching both of its terminals together, then repeat the measurement of the same unknown.")}</p>`;
    }
    if(b.runs.length)out+=`<button class="btn amber block" id="avRedo2" style="margin-top:10px;min-height:52px">${T("مسح كل القياسات والبدء من جديد","Clear all runs and start afresh")}</button>`;
  }else{
    let rows="";
    ex.per.forEach((p,pi)=>{
      p.rs.forEach((r,k)=>{
        rows+=`<div class="lab-xrow"><span>${T("الخطوة ","Step ")}${AR(pi+1)}${T(" أ: المجهولة "," a: unknown ")}${AR(p.u+1)}${T("، قراءتك على التدريج "," , your scale reading ")}${r.S}${T(" Ω على مدى "," ohm on the range ")}×${r.m}</span><b dir="ltr">${r.S} × ${r.m} = ${avFmtR(r.Rm)}</b></div>`;
      });
      rows+=`<div class="lab-xrow"><span>${T("الخطوة ","Step ")}${AR(pi+1)}${T(" ب: متوسط قياساتك للمجهولة "," b: the mean of your measurements of unknown ")}${AR(p.u+1)}${T(" ضد قيمتها الحقيقية "," against its true value ")}${avFmtR(p.Rt)}</span><b dir="ltr">${avFmtR(p.Rm)} , ${T("خطأ","error")} ${p.err.toFixed(2)}%</b></div>`;
    });
    out+=`<div class="lab-extract">
     ${rows}
     <div class="lab-xrow"><span>${T("متوسط نسب الخطأ على مجهولاتك المحسوبة، وهو نتيجة الاستخراج","The mean of the percentage errors over your counted unknowns, which is the result of the extraction")}</span><b dir="ltr">${ex.meanErr.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("دقتك المتوسطة المقابلة","Your corresponding mean accuracy")}</span><b dir="ltr">${ex.acc.toFixed(2)}%</b></div>
   </div>`;
    const score=Math.max(0,Math.min(100,Math.round(100-8*ex.meanErr)));
    out+=`<button class="btn primary block" id="avFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pG.innerHTML=out;
    const fb=pG.querySelector("#avFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows79=ex.per.map(p=>[+p.Rm.toFixed(1),p.Rt]);window.LAB_REPORT={n:79,rows:rows79,cols:{a:["المقاومة المقاسة (Ω)","Measured resistance (Ω)"],b:["القيمة الحقيقية (Ω)","True value (Ω)"]},meta:{runs:ex.counted.length,meanErr:+ex.meanErr.toFixed(2),acc:+ex.acc.toFixed(2)},graph:{pts:rows79},result:{sym:"⟨A⟩",value:+ex.acc.toFixed(2),unit:"%",accepted:100,errPct:ex.meanErr}};}catch(e){}
      const explain=T(
        "قست مقاومات مجهولة بالأفوميتر التناظري بيدك: ضبطت الصفر بمقبض الضبط الصفري والطرفان مقصّران حتى وقف المؤشر على صفر أوم، ثم اخترت المجهولات ومدياتها بنفسك وقرأت المؤشر على مقياس الأوم المعكوس غير الخطي وضربت كل قراءة في مضاعف مداها، فحصلت على "+AR(ex.per.length)+" مجهولات محسوبة بمتوسط نسبة خطأ "+AR(ex.meanErr.toFixed(2))+" بالمئة ودقة متوسطة "+AR(ex.acc.toFixed(2))+" بالمئة ضد القيم الحقيقية. الدرس: مقياس الأوم معكوس وغير خطي لأن دائرته تسلسلية وكسر انحرافه يساوي المقاومة الداخلية على مجموعها مع المجهولة، وقيمة منتصف المقياس هي المقاومة الداخلية نفسها على المدى المختار، والضبط الصفري ليس شكليًا فتخطيه يزيح كل القياسات إزاحة منهجية، والقراءة الصادقة تكون قرب منتصف المقياس لا في طرفه المضغوط، ولمس الطرفين معًا يدخل مقاومة جسمك بالتوازي فيفسد قياس المقاومات الكبيرة.",
        "You measured unknown resistances with the analog avometer by hand: you adjusted the zero with the zero adjustment knob with the leads shorted until the needle stood on zero ohm, then you chose the unknowns and their ranges yourself, read the needle on the reversed nonlinear ohm scale, and multiplied every reading by its range multiplier, obtaining "+ex.per.length+" counted unknowns with a mean percentage error of "+ex.meanErr.toFixed(2)+" percent and a mean accuracy of "+ex.acc.toFixed(2)+" percent against the true values. The lesson: the ohm scale is reversed and nonlinear because its circuit is in series and its deflection fraction equals the internal resistance over its sum with the unknown, the centre-scale value is the internal resistance itself on the chosen range, the zero adjustment is not a formality, for skipping it shifts every measurement by a systematic shift, the honest reading is taken near the centre of the scale and not in its compressed end, and touching both terminals together brings your body resistance in parallel and spoils the measurement of large resistances.");
      completeExp(session.exp,score,explain);
    };
    return;
  }
  pG.innerHTML=out;
  const rb=pG.querySelector("#avRedo2");
  if(rb)rb.onclick=()=>{if(session._avRedo)session._avRedo();};
}

/* ---------- Exp 79 extraction, calc and gate mirror ----------
   Added by the Lab System V2 conversion for the workspace
   shell, the Orbi guidance strip and tests. They only read
   the bench state; the shipped extraction above is unchanged
   and is what extract runs on the learner's recorded runs.
   calc states only what the bench shows openly and what the
   learner's own work shows: the phase, the zero confirmation,
   the fitted unknown, the chosen range and its stated
   internal resistance, the touch pad and connection state,
   and the recorded, counted, distinct and excluded counts
   with their named causes. It never states a hidden true
   value, the knob error, the body resistance or the scale
   reading standing on the dial. */
function avExtractBench(b){
  return avExtract(b.runs);
}
function avCalcOf(b){
  const ex=avExtract(b.runs);
  const per=[];
  for(let k=0;k<5;k++){
    const rs=b.runs.filter(r=>r.u===k);
    per.push({k:k,runs:rs.length,
      counted:rs.filter(r=>r.counted).length,
      excluded:rs.filter(r=>!r.counted).length});
  }
  const last=b.runs.length?b.runs[b.runs.length-1]:null;
  return {phase:b.phase,zeroOk:!!b.zeroOk,
    zeroSide:b.phase==="zero"?(b.k>LAB_AV.KTOL?"before":b.k<-LAB_AV.KTOL?"past":"on"):null,
    range:b.range,ri:avRint(b.range),unk:b.unk,
    touch:!!b.touch,connected:!!b.connected,
    runs:b.runs.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    excluded:ex.excluded.length,ok:ex.ok,
    meanErr:ex.ok?ex.meanErr:null,acc:ex.ok?ex.acc:null,
    causeZero:ex.excluded.filter(r=>r.cause==="zero").length,
    causeRange:ex.excluded.filter(r=>r.cause==="range").length,
    causeTouch:ex.excluded.filter(r=>r.cause==="touch").length,
    lastCause:last?last.cause:null,lastU:last?last.u:null,
    per:per};
}
/* The shipped record gate, pure: mirrors, in the shipped
   order, what a press of the record button does at the
   bench's current state, and returns the name of the gate
   that would refuse it (or null when the press connects the
   unknown or lands a recorded run, counted or excluded with
   its named cause). It computes with the bench state only
   and names gates only. */
function avGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(b.phase==="zero")return "zeroFirst";
  if(!b.connected)return b.runs.length>=LAB_AV.MAXRUNS?"maxRuns":null;
  const pS=Math.round(avScaleVal(avFdisp(avFrac(b,avRxEff(b,b.unks[b.unk]))))*100)/100;
  if(!(pS>0&&pS<=2000))return "offScale";
  return null;
}

/* ---------- Exp 79 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[79]=buildAvBench;
window.ORB_LAB_79={meta:{id:79,engine:"1.0"},
  mount:function(session){return buildAvBench(session);},
  paintData:function(session){return paintAvData(session);},
  extract:avExtractBench,calc:avCalcOf,gateKey:avGateKey};
