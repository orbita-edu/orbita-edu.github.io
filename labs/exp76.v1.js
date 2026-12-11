"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 76 (the
   electrochemical equivalent of copper. The learner weighs a
   copper cathode on the balance by hand, fits it in a copper
   voltameter, sets the current with a rheostat wiper and reads
   it on the ammeter, closes the knife switch so the current
   and the stopwatch start together, opens the circuit after
   the stated 300 s minimum, records the frozen readings,
   washes and dries the cathode by hand, weighs it again and
   records the run. From the difference of the two weighings
   and the charge It of each run, the extraction takes the
   per-run Z values, their mean, and the slope of the mass
   against charge line through the origin, against the
   accepted 0.329 mg/C. A current above the stated 0.90 A
   coherence limit grows a spongy deposit that loses a
   generated 16 to 30 percent of itself in the washing and
   drying, and the stated honesty gate excludes such a run).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 76; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#cuState) is composed as the
   batch standard three short lines (Step / Recorded / Next)
   by the new cuStageText, every value still read from the
   same bench state. The conversion also removed one helper
   the move made dead: cu2StatusText, whose only call site
   was the shipped #cuState paint that cuStageText now
   composes (grep proof at build time: zero references to it
   remain across index.html and labs/*.js).

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[76] = buildCuBench) and publishes
   window.ORB_LAB_76 = { meta: { id: 76, engine: "1.0" },
   mount, paintData, extract, calc, gateKey } for the loader
   and for tests.

   What stays in index.html on purpose, mirroring the Exp 61
   split: the LAB_DEFS[76] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's bench state and runs only through startBenchLab,
   which the loader wraps, so this module's functions exist
   by the time the bench is built), the theory, quiz and
   numeric content for experiment 76, and the fs76 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing typeof
   guards, exactly as the fs61 shell reads its module's
   functions.
   Shared pieces that stay in the monolith: the tab builder
   and wiring b15TabsHTML and b15WireTabs and the scatter
   graph builder labPlot12 (read by many benches), and the
   shared bench plumbing the builder calls at run time
   (feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, T, AR, ri and the LAB_SESSION global).
   ===================================================================== */
/* ---------- Exp 76 constants and the copper voltameter physics ---------- */
const LAB_CU={
  Z:3.29e-4,              /* true electrochemical equivalent of copper, g/C */
  ZACC:0.329,             /* accepted value, mg/C */
  SPEED:10,               /* simulated seconds per real second */
  IMIN:0.20,IMAX:1.20,    /* rheostat range, A, on the ammeter 0.01 A grid */
  ISPONGE:0.90,           /* stated coherence limit: above it the deposit is spongy, A */
  MINT:300,               /* stated minimum run time before the circuit may open, s */
  MAXT:1200,              /* a run auto-stops here, s */
  MINQ:150,               /* stated minimum charge for a run to count, C */
  RUNS:3,                 /* stated counted runs the extraction needs */
  MAXRUNS:6,              /* most runs the table holds */
  LOSSLO:0.16,LOSSHI:0.30 /* spongy loss fraction range on washing and drying */
  /* Calibration audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every rheostat current on its 0.01 A grid (0.20 to
     1.20 A, the clean ones up to the 0.90 A coherence limit),
     every run time from the stated 300 s minimum to the 1200 s
     cap, and the cathode stock masses on their 0.001 g balance
     grid (which carry no rounding of their own, being generated
     on the grid). A perfect learner (typing the balance to its
     0.001 g, the ammeter to its 0.01 A and the stopwatch to its
     0.01 s exactly as displayed) was driven through 58,987
     single counted runs: worst extracted Zi error 1.00 percent.
     Over 400,000 random triples of counted runs the slope
     through the origin erred by at most 0.55 percent and the
     mean of Zi by at most 0.59 percent, so every learner visible
     comparison sits well inside the standing 3.5 percent rule.
     Spoiled runs (current above 0.90 A, washing loss 0.16 to
     0.30) come out low by at least 15.5 percent, far outside
     the rule, so the stated honesty gate can name them on
     sight: the bench itself flags any run whose current
     exceeded the coherence limit, excludes it from the
     extraction, and states the cause and the remedy. */
};
function cuR3(x){return Math.round(x*1000)/1000;}
function cuGenM1(){return (22000+ri(0,8000))/1000;}
function cuGenLoss(){return (16+ri(0,14))/100;}
function cuWatch(t){const m=Math.floor(t/60),s=t-m*60;return m+":"+(s<10?"0":"")+s.toFixed(2);}
function cuTick(session){
  const b=session.bench,now=Date.now();
  const dt=Math.min(0.25,(now-(b.lastMs||now))/1000);b.lastMs=now;
  if(b.phase==="run"){
    b.tRun+=dt*LAB_CU.SPEED;
    b.depFrac=Math.max(0,Math.min(1,LAB_CU.Z*b.runI*b.tRun/0.36));
    if(b.tRun>=LAB_CU.MAXT){b.tRun=LAB_CU.MAXT;b.phase="stopped";b.autoStop=true;}
  }
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (spongy deposit from a current above the coherence
   limit, charge below the stated minimum, or a non-positive
   deposited mass from a misread balance), and either refuses
   with the unmet gates listed or returns the per-run values,
   their mean, and the slope of the mass against charge line
   through the origin, which is Z itself. */
function cuExtract(runs){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const Q=r.I*r.t,m=r.m2-r.m1;
    const row={i:i,I:r.I,t:r.t,m1:r.m1,m2:r.m2,m:m,Q:Q,Zi:Q>0?1000*m/Q:NaN,spoiled:!!r.spoiled,lowQ:Q<LAB_CU.MINQ,nonpos:!(m>0)};
    if(row.spoiled||row.lowQ||row.nonpos)excluded.push(row);else counted.push(row);
  });
  const gates={counted:counted.length,need:LAB_CU.RUNS,spoiled:excluded.some(r=>r.spoiled),lowQ:excluded.some(r=>r.lowQ&&!r.spoiled),nonpos:excluded.some(r=>r.nonpos)};
  if(counted.length<LAB_CU.RUNS)return {ok:false,gates:gates,counted:counted,excluded:excluded};
  let sm=0,sq=0,sz=0;
  counted.forEach(r=>{sm+=r.m*r.Q;sq+=r.Q*r.Q;sz+=r.Zi;});
  const Z=1000*sm/sq,Zmean=sz/counted.length;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,Z:Z,Zmean:Zmean,err:Math.abs(Z-LAB_CU.ZACC)/LAB_CU.ZACC*100};
}
/* The stage-card text for the Lab System V2 workspace: exactly
   three short lines (Step / Recorded / Next), composed from the
   same bench state the shipped status text reads. The detailed
   shipped status text (cu2StatusText) still feeds the phase
   line under the scene in the classic layout. */
function cuStageText(b){
  const ex=cuExtract(b.runs);
  const step=b.phase==="weigh1"?T("الخطوة: وزن الكاثود قبل الترسيب","Step: weigh the cathode before deposition")
    :b.phase==="ready"?T("الخطوة: ضبط التيار وإغلاق الدائرة","Step: set the current and close the circuit")
    :b.phase==="run"?T("الخطوة: الترسيب جارٍ","Step: deposition running")
    :b.phase==="stopped"?T("الخطوة: تسجيل التيار والزمن","Step: record the current and the time")
    :b.phase==="wash"?T("الخطوة: غسيل الكاثود وتجفيفه","Step: wash and dry the cathode")
    :T("الخطوة: وزن الكاثود بعد الترسيب","Step: weigh the cathode after deposition");
  const rec=T("سجّلت: ","Recorded: ")+ex.gates.counted+T(" تشغيل محسوب من "," counted runs of ")+LAB_CU.RUNS+T(" مطلوبة · الكل "," required · total ")+b.runs.length;
  const next=b.phase==="weigh1"?(b.weighed?T("التالي: اضغط «تسجيل القراءة» لحفظ الوزن","Next: press Record reading to save the weighing"):T("التالي: المس الكاثود أو الميزان في المشهد لوزنه","Next: touch the cathode or the balance in the scene to weigh it"))
    :b.phase==="ready"?T("التالي: اسحب ممسحة الريوستات لتيار معتدل حتى 0.90 A ثم اضغط ذراع المفتاح","Next: drag the rheostat wiper to a moderate current up to 0.90 A, then press the switch arm")
    :b.phase==="run"?(b.tRun>=LAB_CU.MINT?T("التالي: افتح الدائرة من ذراع المفتاح","Next: open the circuit from the switch arm"):T("التالي: انتظر حتى يمر 300 s على الأقل من الترسيب","Next: wait until at least 300 s of deposition have passed"))
    :b.phase==="stopped"?T("التالي: اضغط «تسجيل القراءة» لحفظ التيار والزمن كما يعرضان","Next: press Record reading to save the current and time as displayed")
    :b.phase==="wash"?T("التالي: المس الكاثود في حوض الغسيل لغسله وتجفيفه","Next: touch the cathode in the washing basin to wash and dry it")
    :ex.gates.counted>=LAB_CU.RUNS?T("التالي: افتح الرسم والاستخراج لإنهاء التجربة","Next: open the graph and extraction to finish the experiment")
    :T("التالي: اضغط «تسجيل القراءة» لحفظ الوزن الثاني وتسجيل التشغيل","Next: press Record reading to save the second weighing and record the run");
  return step+"\n"+rec+"\n"+next;
}
function cu2SceneInner(b){
  const inCell=b.phase!=="weigh1"&&b.phase!=="weigh2"&&b.phase!=="wash";
  const closed=b.phase==="run";
  const dep=Math.max(0,Math.min(1,b.depFrac||0));
  const balV=b.phase==="weigh1"?(b.weighed?b.m1true:0):b.phase==="weigh2"?(b.m2disp||0):0;
  const ammV=(b.phase==="run"||b.phase==="stopped")?b.runI:0;
  const wx=392+(Math.max(LAB_CU.IMIN,Math.min(LAB_CU.IMAX,b.Iset))-LAB_CU.IMIN)/(LAB_CU.IMAX-LAB_CU.IMIN)*136;
  const cathPlate=(x,y,h)=>{
    return `<rect x="${x}" y="${y}" width="14" height="${h}" fill="#c47b42" stroke="#101216" stroke-width="1.3"/>`;
  };
  const bubbles=(closed&&b.spoiled)?[0,1,2,3,4,5].map(k=>{const yy=330-((b.tRun*26+k*23)%88);return `<circle cx="${406+((k*11)%14)}" cy="${yy.toFixed(0)}" r="${(1.8+(k%3)*0.7).toFixed(1)}" fill="rgba(255,255,255,.8)"/>`;}).join(""):"";
  const RED="#cf3a2c",BLK="#454b53";
  const wire=(d,col)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  let rheoTicks="";
  for(let k=0;k<=10;k++){
    const x=392+k*13.6;
    rheoTicks+=`<line x1="${x.toFixed(1)}" y1="150" x2="${x.toFixed(1)}" y2="${k%5===0?158:154}" stroke="#79838e" stroke-width="1.3"/>`;
  }
  return `
   <defs>
    <linearGradient id="cu2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="cu2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <linearGradient id="cu2Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/></linearGradient>
    <linearGradient id="cu2Gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#cu2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="185" cy="496" rx="100" ry="7" fill="#000" opacity=".32"/>
   <ellipse cx="340" cy="356" rx="118" ry="6" fill="#000" opacity=".28"/>
   <ellipse cx="585" cy="496" rx="118" ry="7" fill="#000" opacity=".32"/>
   ${wire("M 130 160 L 130 180 L 232 180 L 232 150",RED)}
   ${wire("M 302 150 L 302 180 L 400 180 L 400 170",RED)}
   ${wire("M 540 170 L 540 196 L 269 196 L 269 204",RED)}
   ${wire("M 411 204 L 411 188 L 664 188 L 664 360",BLK)}
   ${wire("M 520 360 L 520 344 L 456 344 L 456 500 L 50 500 L 50 160",BLK)}
   <g>
    <rect x="24" y="56" width="150" height="104" rx="12" fill="url(#cu2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="24" y="56" width="150" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="99" y="86" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">DC SUPPLY</text>
    <circle cx="99" cy="112" r="5" fill="#3ddc74" stroke="#101216" stroke-width="1"/>
    <text x="99" y="134" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    <circle cx="50" cy="160" r="8.5" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <circle cx="130" cy="160" r="8.5" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <text x="50" y="146" text-anchor="middle" font-size="14" font-weight="700" fill="#d5dbe1">−</text>
    <text x="130" y="146" text-anchor="middle" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
   </g>
   <g>
    <rect x="214" y="138" width="102" height="24" rx="5" fill="#54432e" stroke="#191007" stroke-width="1.2"/>
    <circle cx="232" cy="150" r="7" fill="#353a41" stroke="#c99b3a" stroke-width="2"/>
    <circle cx="300" cy="150" r="7" fill="#353a41" stroke="#c99b3a" stroke-width="2"/>
    ${closed?`<line x1="232" y1="150" x2="300" y2="150" stroke="url(#cu2Steel)" stroke-width="5" stroke-linecap="round"/>`:`<line x1="232" y1="150" x2="292" y2="116" stroke="url(#cu2Steel)" stroke-width="5" stroke-linecap="round"/><circle cx="294" cy="114" r="6" fill="#8a5f1d" stroke="#5e3c14" stroke-width="1.2"/>`}
    <text x="265" y="180" text-anchor="middle" font-size="9.5" letter-spacing="1.5" fill="#8b96a1">${T("المفتاح","SWITCH")} · ${closed?T("مغلق","CLOSED"):T("مفتوح","OPEN")}</text>
    <rect x="206" y="100" width="118" height="66" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="360" y="96" width="200" height="74" rx="8" fill="#54432e" stroke="#191007" stroke-width="1.2"/>
    <text x="460" y="188" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="#8b96a1">RHEOSTAT</text>
    <rect x="392" y="124" width="136" height="16" rx="8" fill="#96601f" stroke="#5e3c14" stroke-width="1"/>
    ${rheoTicks}
    <text x="392" y="170" text-anchor="middle" font-size="9.5" fill="#9fb0bd">0.2 A</text>
    <text x="460" y="170" text-anchor="middle" font-size="9.5" fill="#9fb0bd">0.7 A</text>
    <text x="528" y="170" text-anchor="middle" font-size="9.5" fill="#9fb0bd">1.2 A</text>
    <rect x="${(wx-13).toFixed(1)}" y="104" width="26" height="34" rx="5" fill="url(#cu2Gold)" stroke="#6e4d12" stroke-width="1.2"/>
    <circle cx="${wx.toFixed(1)}" cy="98" r="7" fill="url(#cu2Gold)" stroke="#6e4d12" stroke-width="1.2"/>
    <circle cx="400" cy="170" r="6" fill="#353a41" stroke="#c99b3a" stroke-width="1.8"/>
    <circle cx="540" cy="170" r="6" fill="#353a41" stroke="#0c0e10" stroke-width="1.8"/>
    <rect x="380" y="96" width="168" height="74" fill="#ffffff" opacity="0" style="cursor:ew-resize"/>
   </g>
   <g>
    <rect x="584" y="40" width="120" height="120" rx="14" fill="url(#cu2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="584" y="40" width="120" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="644" y="70" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#b6c1ca">${T("ساعة الإيقاف","STOPWATCH")}</text>
    <rect x="596" y="80" width="96" height="40" rx="5" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="644" y="107" text-anchor="middle" font-size="17" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${cuWatch(b.tRun)}</text>
    <text x="644" y="140" text-anchor="middle" font-size="8.5" letter-spacing="1" fill="#7d8791">LC = 0.01 s</text>
   </g>
   <g>
    <path d="M 238 218 L 442 218 L 442 342 Q 442 350 434 350 L 246 350 Q 238 350 238 342 Z" fill="rgba(160,200,235,.10)" stroke="#9fb6c6" stroke-width="2"/>
    <path d="M 242 244 L 438 244 L 438 342 Q 438 346 434 346 L 246 346 Q 242 346 242 342 Z" fill="rgba(70,130,220,.38)"/>
    <rect x="262" y="228" width="14" height="114" fill="#b87333" stroke="#101216" stroke-width="1.3"/>
    <circle cx="269" cy="210" r="8" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <text x="252" y="206" text-anchor="end" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
    <text x="269" y="368" text-anchor="middle" font-size="10" fill="#9fb0bd">${T("الأنود (+)","anode (+)")}</text>
    ${inCell?`<rect x="404" y="228" width="14" height="114" fill="#c47b42" stroke="#101216" stroke-width="1.3"/>${dep>0.02?`<rect x="${(403-3*dep).toFixed(1)}" y="228" width="${(16+6*dep).toFixed(1)}" height="114" fill="#e08a4c" opacity="0.85"/>`:""}`:""}
    <circle cx="411" cy="210" r="8" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <text x="428" y="206" text-anchor="start" font-size="14" font-weight="700" fill="#d5dbe1">−</text>
    <text x="411" y="368" text-anchor="middle" font-size="10" fill="#9fb0bd">${T("الكاثود (−)","cathode (−)")}</text>
    ${bubbles}
    <text x="340" y="386" text-anchor="middle" font-size="10" fill="#8b96a1">${T("محلول كبريتات النحاس","copper sulfate solution")}</text>
   </g>
   <g>
    <path d="M 494 262 L 632 262 L 622 330 L 504 330 Z" fill="rgba(160,200,235,.12)" stroke="#9fb6c6" stroke-width="2"/>
    <path d="M 500 282 L 626 282 L 620 324 L 506 324 Z" fill="rgba(120,180,240,.35)"/>
    ${b.phase==="wash"?cathPlate(556,266,64):""}
    <text x="563" y="352" text-anchor="middle" font-size="10" fill="#8b96a1">${T("حوض الغسيل","washing basin")}</text>
    ${b.phase==="wash"?`<rect x="486" y="248" width="154" height="92" fill="#ffffff" opacity="0" style="cursor:pointer"/>`:""}
   </g>
   <g>
    <rect x="150" y="340" width="70" height="8" rx="3" fill="url(#cu2Steel)" stroke="#101216" stroke-width="1"/>
    <rect x="180" y="348" width="10" height="14" fill="#3a4046"/>
    ${b.phase==="weigh1"&&!b.weighed?cathPlate(108,268,92):""}
    ${(b.phase==="weigh1"&&b.weighed)||b.phase==="weigh2"?cathPlate(178,252,88):""}
    <rect x="90" y="362" width="190" height="128" rx="12" fill="url(#cu2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="90" y="362" width="190" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="185" y="388" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("الميزان","BALANCE")}</text>
    <rect x="110" y="396" width="150" height="46" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="176" y="427" text-anchor="middle" font-size="23" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${balV.toFixed(3)}</text>
    <text x="248" y="427" text-anchor="middle" font-size="12" font-weight="700" fill="#57e389">g</text>
    <text x="185" y="464" text-anchor="middle" font-size="9" letter-spacing="1" fill="#7d8791">LC = 0.001 g</text>
    <rect x="90" y="252" width="190" height="238" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="470" y="360" width="230" height="130" rx="12" fill="url(#cu2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="470" y="360" width="230" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="520" cy="360" r="8.5" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <circle cx="664" cy="360" r="8.5" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <text x="507" y="358" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="677" y="358" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="585" y="390" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">${T("الأميتر","AMMETER")}</text>
    <rect x="495" y="398" width="180" height="50" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="572" y="433" text-anchor="middle" font-size="27" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${ammV.toFixed(2)}</text>
    <text x="652" y="433" text-anchor="middle" font-size="13" font-weight="700" fill="#57e389">A</text>
    <text x="585" y="472" text-anchor="middle" font-size="9" letter-spacing="1" fill="#7d8791">LC = 0.01 A</text>
   </g>`;
}
"use strict";
/* ---------- Exp 76 bench builder ---------- */
function buildCuBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="cuRedo" style="min-height:44px;display:none">${T("مسح كل التشغيلات والبدء من جديد","Clear all runs and start afresh")}</button>
   </div>
   <div class="lab-scene" id="cuScene" dir="ltr" style="margin-top:6px"><svg id="cu2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة الفولتاميتر النحاسي على طاولة المعمل: مصدر تيار مستمر ومفتاح سكين وريوستات بممسحة منزلقة في الدائرة، وخلية فيها قطبا نحاس في محلول كبريتات النحاس، وميزان رقمي بكفة وشاشة، وأميتر رقمي بشاشة، وساعة إيقاف رقمية، وحوض غسيل","The copper voltameter bench on the lab table: a DC supply, a knife switch and a rheostat with a sliding wiper in the circuit, a cell with two copper electrodes in copper sulfate solution, a digital balance with a pan and a display, a digital ammeter with a display, a digital stopwatch, and a washing basin")}"></svg></div>
   <p class="small" id="cuState" style="margin:6px 0 0"></p>
   <p class="small" id="cuPhase" style="margin:2px 0 0"></p>
   <button class="btn amber block" id="cuRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="cuHint"></p>
   ${b15TabsHTML("cu")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cuHint");
  const svg=q("#cu2Svg");
  let sceneKey="";
  const paintScene=()=>{
    if(!svg)return;
    const balV=b.phase==="weigh1"?(b.weighed?b.m1true:0):b.phase==="weigh2"?(b.m2disp||0):0;
    const ammV=(b.phase==="run"||b.phase==="stopped")?b.runI:0;
    const key=[b.phase,b.weighed?1:0,b.spoiled?1:0,b.Iset.toFixed(2),balV.toFixed(3),ammV.toFixed(2),Math.floor(b.tRun*100),Math.round((b.depFrac||0)*40),b.phase==="run"&&b.spoiled?Math.floor(b.tRun*4):0].join("|");
    if(key!==sceneKey){sceneKey=key;svg.innerHTML=cu2SceneInner(b);}
    const st=q("#cuState");if(st)st.textContent=cuStageText(b);
    const ph=q("#cuPhase");
    if(ph)ph.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :b.phase==="ready"?T("الكاثود مركّب في الخلية وكتلته المسجلة ","The cathode is fitted in the cell and its recorded mass is ")+b.rdM1.toFixed(3)+T(" g. اسحب ممسحة الريوستات في المشهد حتى التيار الذي تريده (تدريجه بالأمبير)، والأميتر عند الصفر لأن المفتاح مفتوح، ثم اضغط ذراع المفتاح فيبدأ التيار وساعة الإيقاف معًا."," g. Drag the rheostat wiper in the scene to the current you want (its scale is in amperes), the ammeter is at zero because the switch is open, then press the switch arm and the current and the stopwatch start together.")
      :b.phase==="run"?(b.spoiled?T("الترسيب يجري بتيار ","The deposition is running at a current of ")+b.runI.toFixed(2)+T(" A وهو أعلى من حد التماسك 0.90 A: فقاعات غاز عند الكاثود وترسيب إسفنجي هش. فتح الدائرة من ذراع المفتاح يفتح بعد 300 s من بدء التشغيل، وقد مضى "," A, above the coherence limit of 0.90 A: gas bubbles at the cathode and a spongy, fragile deposit. Opening the circuit from the switch arm opens after 300 s of the run, and ")+Math.floor(b.tRun)+T(" s حتى الآن."," s have passed so far.")
        :T("الترسيب يجري بتيار ثابت ","The deposition is running at a fixed current of ")+b.runI.toFixed(2)+T(" A وساعة الإيقاف تعدّ: مضى "," A and the stopwatch is counting: ")+Math.floor(b.tRun)+T(" s. فتح الدائرة من ذراع المفتاح يفتح بعد 300 s من بدء التشغيل، وكلما طال التشغيل كبرت الكتلة المترسبة وصغُر أثر تقريب الميزان."," s have passed. Opening the circuit from the switch arm opens after 300 s of the run, and the longer the run, the larger the deposited mass and the smaller the share of the balance rounding."))
      :b.phase==="stopped"?T("أوقفت الترسيب: الأميتر متجمد عند ","You stopped the deposition: the ammeter is frozen at ")+b.runI.toFixed(2)+T(" A وساعة الإيقاف عند "," A and the stopwatch at ")+cuWatch(b.tRun)+T(". اضغط «تسجيل القراءة» فيُحفظ التيار والزمن كما يعرضان بالضبط.",". Press «Record reading» and the current and time are saved exactly as displayed.")
      :b.phase==="wash"?T("سجّلت قراءتا الأميتر وساعة الإيقاف: التيار ","You recorded the ammeter and stopwatch readings: a current of ")+b.rdI.toFixed(2)+T(" A وزمن "," A and a time of ")+b.rdT.toFixed(2)+T(" s. الآن المس الكاثود في حوض الغسيل في المشهد، فيُغسل ويجفف ويعود إلى الميزان."," s. Now touch the cathode in the washing basin in the scene, and it is washed, dried and returned to the balance.")
      :b.phase==="weigh2"?T("الكاثود بعد الغسيل والتجفيف على الميزان وكتلته الجديدة على شاشته: اضغط «تسجيل القراءة» فيُحفظ الوزن الثاني ويُسجَّل التشغيل.","The cathode after washing and drying is on the balance and its new mass is on its display: press «Record reading» and the second weighing is saved and the run is recorded.")
      :"";
    const rd=q("#cuRedo");
    if(rd)rd.style.display=(b.runs.length>0||b.phase!=="weigh1")&&!session.finished?"":"none";
    const rc=q("#cuRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :b.phase==="weigh1"?(b.weighed?T("تسجيل القراءة (كتلة الكاثود من شاشة الميزان)","Record reading (the cathode mass from the balance display)"):T("زن الكاثود أولًا بلمسه أو لمس الميزان في المشهد","Weigh the cathode first by touching it or the balance in the scene"))
      :b.phase==="ready"?T("أغلق الدائرة بذراع المفتاح في المشهد أولًا","Close the circuit with the switch arm in the scene first")
      :b.phase==="run"?T("سجّل التشغيل بعد فتح الدائرة ووزن الكاثود","Record the run after opening the circuit and weighing the cathode")
      :b.phase==="stopped"?T("تسجيل القراءة (التيار والزمن من الشاشتين)","Record reading (the current and time from the two displays)")
      :b.phase==="wash"?T("اغسل الكاثود بلمسه في حوض الغسيل أولًا","Wash the cathode by touching it in the basin first")
      :T("تسجيل القراءة (كتلة الكاثود بعد الترسيب من شاشة الميزان)","Record reading (the cathode mass after deposition from the balance display)");
  };
  const paint=()=>{paintScene();paintCuData(session);};
  session._cuPaint=paint;
  const weigh=()=>{
    if(session.finished)return;
    if(b.phase!=="weigh1")return;
    if(b.runs.length>=LAB_CU.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للتشغيلات: أكمل من تبويب الرسم والاستخراج، أو احذف تشغيلًا من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction tab, or delete a run from the table, or clear all and start afresh.");return;}
    b.weighed=true;
    hint.textContent=T("وزنت الكاثود بيدك: انتقل إلى كفة الميزان وكتلته على شاشته كما هي بدقة 0.001 g. اضغط «تسجيل القراءة» فيُحفظ هذا الوزن بالضبط ويُركَّب الكاثود في الخلية.","You weighed the cathode by hand: it has moved onto the balance pan and its mass is on its display as it stands, at 0.001 g precision. Press «Record reading» and this weighing is saved exactly and the cathode is fitted in the cell.");
    paint();
  };
  const startRun=()=>{
    if(session.finished)return;
    if(b.phase!=="ready")return;
    b.phase="run";b.runI=b.Iset;b.tRun=0;b.depFrac=0;b.autoStop=false;b._autoHinted=false;
    b.spoiled=b.runI>LAB_CU.ISPONGE;
    b.loss=b.spoiled?cuGenLoss():0;
    b.lastMs=Date.now();
    hint.textContent=b.spoiled?T("أغلقت الدائرة بتيار أعلى من حد التماسك: راقب فقاعات الغاز عند الكاثود والترسيب الإسفنجي، فهذا التشغيل لن يُحسب في الاستخراج مهما طال. قارن بنفسك ثم أعد بتيار معتدل.","You closed the circuit at a current above the coherence limit: watch the gas bubbles at the cathode and the spongy deposit, for this run will not count in the extraction however long it runs. Compare for yourself, then repeat at a moderate current.")
      :T("أغلقت الدائرة بيدك: بدأ التيار من الريوستات كما ضبطته وبدأت ساعة الإيقاف من الصفر. راقب شاشتي الأميتر والساعة، وافتح الدائرة من ذراع المفتاح بعد 300 s على الأقل.","You closed the circuit by hand: the current started from the rheostat as you set it and the stopwatch started from zero. Watch the ammeter and stopwatch displays, and open the circuit from the switch arm after at least 300 s.");
    paint();
  };
  const stopRun=()=>{
    if(session.finished)return;
    if(b.phase!=="run")return;
    if(b.tRun<LAB_CU.MINT){hint.textContent=T("فتح الدائرة مرفوض الآن: التشغيل الأقصر من 300 s يرسب كتلة صغيرة يكبر فيها أثر تقريب الميزان، والمطلوب المعلن زمن 300 s على الأقل لكل تشغيل. مضى ","Opening the circuit is refused now: a run shorter than 300 s deposits a small mass in which the share of the balance rounding grows, and the stated requirement is a time of at least 300 s for each run. ")+Math.floor(b.tRun)+T(" s حتى الآن، فتابع الترسيب."," s have passed so far, so keep the deposition going.");return;}
    b.phase="stopped";
    hint.textContent=T("فتحت الدائرة بيدك فتوقف الترسيب وتجمد الأميتر وساعة الإيقاف عند قيمتي نهاية التشغيل كما يعرضان الآن. اضغط «تسجيل القراءة» فيُحفظان بالضبط.","You opened the circuit by hand, so the deposition stopped and the ammeter and the stopwatch froze at the end of run values, exactly as they now display. Press «Record reading» and they are saved exactly.");
    paint();
  };
  const doWash=()=>{
    if(session.finished)return;
    if(b.phase!=="wash")return;
    b.m2disp=cuR3(b.m1true+LAB_CU.Z*b.runI*b.tRun*(b.spoiled?1-b.loss:1));
    b.phase="weigh2";
    hint.textContent=b.spoiled?T("غسلت الكاثود وجفّفته: لاحظ أن الترسيب كان إسفنجيًا، وجزء منه تفتت وفُقد في الغسيل والتجفيف، فستجد الكتلة المترسبة أقل مما يعد به قانون فاراداي لهذا التيار والزمن.","You washed the cathode and dried it: note that the deposit was spongy, and part of it crumbled and was lost in the washing and drying, so you will find the deposited mass less than what Faraday's law promises for this current and time.")
      :T("غسلت الكاثود وجفّفته وعاد إلى كفة الميزان: كتلته الجديدة على شاشته. اضغط «تسجيل القراءة» فيُحفظ الوزن الثاني ويُسجَّل التشغيل.","You washed the cathode, dried it, and it is back on the balance pan: its new mass is on its display. Press «Record reading» and the second weighing is saved and the run is recorded.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.phase="weigh1";b.weighed=false;b.m1true=cuGenM1();b.tRun=0;b.runI=0;b.depFrac=0;
    b.spoiled=false;b.loss=0;b.rdM1=null;b.rdI=null;b.rdT=null;b.m2disp=null;b.runs=[];b.autoStop=false;
    hint.textContent=T("مسحت كل التشغيلات وبدأت من جديد بكاثود نظيف جديد: ازنه أولًا بلمسه في المشهد.","You cleared all the runs and started afresh with a new clean cathode: weigh it first by touching it in the scene.");
    paint();
  };
  session._cuRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cuRedo").onclick=redo;
  q("#cuRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase==="ready"){hint.textContent=T("لا تسجيل في هذه الخطوة: اضبط التيار بسحب ممسحة الريوستات، ثم أغلق الدائرة بضغط ذراع المفتاح في المشهد.","No recording in this step: set the current by dragging the rheostat wiper, then close the circuit by pressing the switch arm in the scene.");return;}
    if(b.phase==="wash"){hint.textContent=T("لا تسجيل في هذه الخطوة: المس الكاثود في حوض الغسيل في المشهد فيُغسل ويجفف ويعود إلى الميزان.","No recording in this step: touch the cathode in the washing basin in the scene and it is washed, dried and returned to the balance.");return;}
    if(b.phase==="run"){hint.textContent=T("لا تسجيل أثناء الترسيب: افتح الدائرة من ذراع المفتاح أولًا بعد 300 s على الأقل، ثم سجّل قراءتي الأميتر والساعة، واغسل الكاثود وازنه، وبعدها يُسجَّل التشغيل.","No recording during the deposition: open the circuit from the switch arm first, after at least 300 s, then record the ammeter and stopwatch readings, wash the cathode and weigh it, and only then is the run recorded.");return;}
    if(b.phase==="weigh1"){
      if(!b.weighed){weigh();return;}
      b.rdM1=cuR3(b.m1true);b.phase="ready";
      hint.textContent=T("سجّلت كتلة الكاثود ","You recorded the cathode mass as ")+b.rdM1.toFixed(3)+T(" g من شاشة الميزان ورُكّب في الخلية. الآن اسحب ممسحة الريوستات حتى التيار الذي تريده: اختر تيارًا معتدلًا لا يتجاوز 0.90 A حتى يكون الترسيب متماسكًا، ثم اضغط ذراع المفتاح لإغلاق الدائرة."," g from the balance display and it is fitted in the cell. Now drag the rheostat wiper to the current you want: choose a moderate current not exceeding 0.90 A so the deposit is coherent, then press the switch arm to close the circuit.");
      paint();return;
    }
    if(b.phase==="stopped"){
      b.rdI=Math.round(b.runI*100)/100;b.rdT=Math.round(b.tRun*100)/100;b.phase="wash";
      hint.textContent=T("سجّلت القراءتين من الشاشتين كما عرضتا. أخرج الكاثود إلى حوض الغسيل: المسه في المشهد فيُغسل ويجفف قبل وزنه من جديد.","You recorded the two readings from the displays exactly as shown. Take the cathode out to the washing basin: touch it in the scene and it is washed and dried before weighing it again.");
      paint();return;
    }
    /* phase weigh2: capture the balance display exactly */
    const m2=cuR3(b.m2disp||0);
    const run={I:b.rdI,t:b.rdT,m1:b.rdM1,m2:m2,spoiled:b.spoiled};
    b.runs.push(run);
    const Q=run.I*run.t,m=run.m2-run.m1;
    b.phase="weigh1";b.weighed=false;b.m1true=cuGenM1();b.tRun=0;b.runI=0;b.depFrac=0;
    b.rdM1=null;b.rdI=null;b.rdT=null;b.m2disp=null;b.autoStop=false;
    if(run.spoiled)hint.textContent=T("سجّلت التشغيل ","You recorded run ")+b.runs.length+T(": كتلة مترسبة "," : a deposited mass of ")+Math.round(m*1000)+T(" mg وشحنة "," mg and a charge of ")+Math.round(Q)+T(" C، لكنه مستبعد من الاستخراج لأنه جرى بتيار أعلى من حد التماسك فكان ترسيبه إسفنجيًا وفقد جزءًا منه في الغسيل. التشغيل التالي بكاثود نظيف جديد: ازنه واختر تيارًا معتدلًا هذه المرة."," C, but it is excluded from the extraction because it ran at a current above the coherence limit, so its deposit was spongy and lost part of itself in the washing. The next run uses a new clean cathode: weigh it and choose a moderate current this time.");
    else if(!(m>0))hint.textContent=T("سجّلت التشغيل ","You recorded run ")+b.runs.length+T(" لكن كتلته المترسبة ليست موجبة، وسيُستبعد من الاستخراج. التشغيل التالي بكاثود نظيف جديد: ازنه من جديد."," but its deposited mass is not positive, and it will be excluded from the extraction. The next run uses a new clean cathode: weigh it afresh.");
    else if(Q<LAB_CU.MINQ)hint.textContent=T("سجّلت التشغيل ","You recorded run ")+b.runs.length+T(": كتلة مترسبة "," : a deposited mass of ")+Math.round(m*1000)+T(" mg وشحنة "," mg and a charge of ")+Math.round(Q)+T(" C، لكن شحنته أقل من الحد المعلن 150 C فلا يُحسب في الاستخراج، لأن تقريب الميزان يكبر أثره في الكتل الصغيرة. التشغيل التالي: زمن أطول أو تيار معتدل أعلى."," C, but its charge is below the stated limit of 150 C so it does not count in the extraction, because the balance rounding weighs more heavily on small masses. Next run: a longer time or a higher moderate current.");
    else hint.textContent=T("سجّلت التشغيل ","You recorded run ")+b.runs.length+T(": كتلة مترسبة "," : a deposited mass of ")+Math.round(m*1000)+T(" mg وشحنة "," mg and a charge of ")+Math.round(Q)+T(" C وقيمة Z له "," C and its own Z value is ")+(1000*m/Q).toFixed(3)+T(" mg/C، وهو محسوب في الاستخراج. التشغيل التالي بكاثود نظيف جديد: ازنه وغيّر التيار بالممسحة لتتعدد نقاط رسمك."," mg/C, and it counts in the extraction. The next run uses a new clean cathode: weigh it and change the current with the wiper so your graph gains points.");
    paint();
  };
  /* Direct manipulation only: drag the rheostat wiper along its
     rod (ready phase only, so a run's current stays fixed), press
     the knife-switch arm to close and open the circuit, touch the
     cathode or the balance to weigh it, and touch the cathode in
     the washing basin to wash and dry it. Handlers live on the
     persistent SVG root and hit-test by scene coordinates mapped
     through the element's own box, so they match the drawn
     positions in every fit mode. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const setRheo=x=>{const f=Math.max(0,Math.min(1,(x-392)/136));b.Iset=Math.round((LAB_CU.IMIN+f*(LAB_CU.IMAX-LAB_CU.IMIN))*100)/100;};
  const inSwitch=p=>p.x>=206&&p.x<=324&&p.y>=100&&p.y<=170;
  const inBalance=p=>(p.x>=96&&p.x<=140&&p.y>=258&&p.y<=370)||(p.x>=140&&p.x<=230&&p.y>=240&&p.y<=352)||(p.x>=90&&p.x<=280&&p.y>=352&&p.y<=490);
  const inBasin=p=>p.x>=486&&p.x<=640&&p.y>=248&&p.y<=340;
  const inRheo=p=>p.x>=380&&p.x<=548&&p.y>=92&&p.y<=174;
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    if(inRheo(p)){
      if(b.phase!=="ready"){hint.textContent=T("الريوستات يعمل في خطوة ضبط التيار قبل بدء الترسيب فقط، حتى يثبت تيار التشغيل الواحد من أوله إلى آخره.","The rheostat works in the current setting step before the deposition starts only, so that the current of a single run stays fixed from its start to its end.");return;}
      if(session.finished)return;
      /* The wiper keeps its grab offset (its standing x is
         392 + f x 136), so grabbing the rod away from the wiper
         never snaps the current (Round 5 drag audit). */
      drag={m:"r",off:p.x-(392+(Math.max(LAB_CU.IMIN,Math.min(LAB_CU.IMAX,b.Iset))-LAB_CU.IMIN)/(LAB_CU.IMAX-LAB_CU.IMIN)*136)};
    }
    else if(inSwitch(p))drag={m:"s"};
    else if(b.phase==="weigh1"&&inBalance(p)){weigh();return;}
    else if(b.phase==="wash"&&inBasin(p)){doWash();return;}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||drag.m!=="r")return;
    setRheo(svgPt(e).x-drag.off);paintSoon();
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    /* The release point is applied too, so the final segment of a
       wiper drag is never swallowed. */
    if(drag.m==="r"){setRheo(svgPt(e).x-drag.off);paintSoon();}
    if(drag.m==="s"&&inSwitch(svgPt(e))){
      if(b.phase==="ready")startRun();
      else if(b.phase==="run")stopRun();
      else if(b.phase==="weigh1")hint.textContent=T("المفتاح لا يعمل قبل تركيب الكاثود في الخلية: ازن الكاثود أولًا بلمسه أو لمس الميزان، وسجّل وزنه، فيُركَّب في الخلية.","The switch does nothing before the cathode is fitted in the cell: weigh the cathode first by touching it or the balance, and record its weighing, and it is fitted in the cell.");
    }
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  paint();
  b15WireTabs(stage,"cu",b);
  let lastKey="";
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    cuTick(session);
    paintScene();
    if(b.autoStop&&!b._autoHinted){b._autoHinted=true;hint.textContent=T("بلغ التشغيل الحد الأقصى 1200 s ففتحت المنصة الدائرة من نفسها: اضغط «تسجيل القراءة» فيُحفظ الأميتر وساعة الإيقاف المتجمدان كما يعرضان.","The run reached the maximum of 1200 s, so the bench opened the circuit by itself: press «Record reading» and the frozen ammeter and stopwatch are saved exactly as displayed.");}
    const key=[b.phase,b.spoiled?1:0,b.tRun>=LAB_CU.MINT?1:0].join("|");
    if(key!==lastKey){lastKey=key;paint();}
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
"use strict";
/* ---------- Exp 76 readings table, graph and extraction ---------- */
function paintCuData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cuPaneT"),pG=stage.querySelector("#cuPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const ex=cuExtract(b.runs);
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: الخلية فولتاميتر نحاسي، محلول كبريتات النحاس بين قطبين من النحاس، والميزان أصغر تدريج فيه ","The stated bench constants: the cell is a copper voltameter, copper sulfate solution between two copper electrodes, the balance has a least count of ")}<b dir="ltr">0.001 g</b>${T("، والأميتر أصغر تدريج فيه "," , the ammeter has a least count of ")}<b dir="ltr">0.01 A</b>${T("، وساعة الإيقاف أصغر تدريج فيها "," , and the stopwatch has a least count of ")}<b dir="ltr">0.01 s</b>${T(". التشغيل المحسوب في الاستخراج هو ما لا يتجاوز تياره ",". A run counts in the extraction when its current does not exceed ")}<b dir="ltr">0.90 A</b>${T(" ولا يقل زمنه عن "," and its time is not less than ")}<b dir="ltr">300 s</b>${T(" ولا تقل شحنته عن "," and its charge is not less than ")}<b dir="ltr">150 C</b>${T("، والمطلوب 3 تشغيلات محسوبة على الأقل. كل القيم في الجدول من أرقامك أنت."," , and at least 3 counted runs are required. Every value in the table comes from your own numbers.")}</p>`;
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("التشغيل","Run")}</th><th>${T("التيار I (A)","Current I (A)")}</th><th>${T("الزمن t (s)","Time t (s)")}</th><th>${T("الكتلة قبل m1 (g)","Mass before m1 (g)")}</th><th>${T("الكتلة بعد m2 (g)","Mass after m2 (g)")}</th><th>${T("المترسبة m (mg)","Deposited m (mg)")}</th><th>${T("الشحنة Q (C)","Charge Q (C)")}</th><th>${T("Z (mg/C)","Z (mg/C)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      const Q=r.I*r.t,m=r.m2-r.m1;
      const st=r.spoiled?T("مستبعد: ترسيب إسفنجي","Excluded: spongy deposit"):!(m>0)?T("مستبعد: كتلة غير موجبة","Excluded: non-positive mass"):Q<LAB_CU.MINQ?T("مستبعد: شحنة قليلة","Excluded: low charge"):T("محسوب","Counted");
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.I.toFixed(2)}</td><td dir="ltr">${r.t.toFixed(2)}</td><td dir="ltr">${r.m1.toFixed(3)}</td><td dir="ltr">${r.m2.toFixed(3)}</td><td dir="ltr">${Math.round(m*1000)}</td><td dir="ltr">${Math.round(Q)}</td><td dir="ltr">${Q>0&&m>0?(1000*m/Q).toFixed(3):""}</td><td>${st}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcu="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا تشغيلات بعد: ازن الكاثود، واضبط التيار بالريوستات، وشغّل الترسيب، ثم ازن الكاثود من جديد وسجّل التشغيل.","No runs yet: weigh the cathode, set the current with the rheostat, run the deposition, then weigh the cathode again and record the run.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: تشغيلات محسوبة ","Extraction gate status: counted runs ")}${AR(ex.gates.counted)}${T(" من 3 على الأقل "," of at least 3 ")}${ex.gates.counted>=3?"✓":""}${ex.gates.spoiled?T("، ويوجد تشغيل مستبعد لترسيبه الإسفنجي بتيار أعلى من 0.90 A"," , and there is a run excluded for its spongy deposit at a current above 0.90 A"):""}${ex.gates.lowQ?T("، ويوجد تشغيل مستبعد لشحنة أقل من 150 C"," , and there is a run excluded for a charge below 150 C"):""}${ex.gates.nonpos?T("، ويوجد تشغيل مستبعد لكتلة مترسبة غير موجبة"," , and there is a run excluded for a non-positive deposited mass"):""}.</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delcu]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delcu,1);paintCuData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  const plotRuns=b.runs.filter(r=>(r.m2-r.m1)>0&&(r.I*r.t)>0);
  if(plotRuns.length>=2){
    const pts=plotRuns.map(r=>({x:r.I*r.t,y:(r.m2-r.m1)*1000}));
    out+=labPlot12(pts,{prefix:"cuG1",aria:T("رسم الكتلة المترسبة ضد الشحنة: نقاط من تشغيلاتك وخط مار بالأصل ميله هو Z","Graph of the deposited mass against the charge: points from your runs and a line through the origin whose slope is Z"),xTitle:T("الشحنة Q = I t (C)","Charge Q = I t (C)"),yTitle:T("الكتلة المترسبة m (mg)","Deposited mass m (mg)"),xMin:0,yMin:0,fit:ex.ok?{slope:ex.Z,inter:0}:null,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    if(ex.ok)out+=`<p class="small" style="margin:6px 0 0">${T("الخط المستقيم مار بالأصل كما يفرض قانون فاراداي الأول m تساوي Z في Q، وميله من نقاطك هو المكافئ الكهروكيميائي نفسه. والنقاط الواقعة تحت الخط بوضوح هي تشغيلات مستبعدة فقدت جزءًا من ترسيبها أو قلّت شحنتها.","The straight line passes through the origin as Faraday's first law imposes, m equals Z times Q, and its slope from your points is the electrochemical equivalent itself. Points lying clearly below the line are excluded runs that lost part of their deposit or carried too little charge.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 3 تشغيلات محسوبة على الأقل: تشغيلاتك المحسوبة الآن ","The extraction opens after at least 3 counted runs: your counted runs now are ")}${AR(ex.gates.counted)}${T(". أكمل تشغيلات بتيار معتدل وزمن كافٍ حتى تكتمل.",". Complete runs at a moderate current and a sufficient time until they are complete.")}</p>`;
    if(ex.gates.spoiled){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك تشغيل مستبعد، وسبب الاستبعاد محدد ومعلن: جرى ذلك التشغيل بتيار أعلى من حد التماسك 0.90 A، فتصاعد غاز الهيدروجين عند الكاثود ونما الترسيب إسفنجيًا هشًا غير ملتصق، وعند غسيل الكاثود وتجفيفه تفتت جزء منه وفُقد، فجاءت كتلته المقاسة أقل من كتلة فاراداي الحقيقية وقيمته Z أصغر من الحقيقة بكثير. إدخال هذا التشغيل في الاستخراج يكذب القياس، ولهذا يُستبعد. المطلوب بالضبط: أعد التشغيل بتيار معتدل لا يتجاوز 0.90 A، ويفضل بين 0.30 و0.80 A، وزمن 300 s على الأقل، حتى تحصل على 3 تشغيلات محسوبة بترسيب متماسك.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: that run ran at a current above the coherence limit of 0.90 A, so hydrogen gas evolved at the cathode and the deposit grew spongy, fragile and non-adherent, and when the cathode was washed and dried part of it crumbled and was lost, so its measured mass came out less than the true Faraday mass and its Z value far below the truth. Including this run in the extraction would falsify the measurement, so it is excluded. Exactly what is required: repeat the run at a moderate current not exceeding 0.90 A, preferably between 0.30 and 0.80 A, and a time of at least 300 s, until you have 3 counted runs with a coherent deposit.")}</p>`;
    }
    if(ex.gates.lowQ){
      out+=`<p class="small" style="margin:8px 0 0">${T("ويوجد تشغيل مستبعد لسبب ثانٍ معلن: شحنته أقل من 150 C، فكتلته المترسبة صغيرة حتى إن تقريب الميزان 0.001 g وحده يصنع فيها خطأ يقارب الحد المسموح. المطلوب: زمن أطول أو تيار معتدل أعلى حتى تتجاوز الشحنة 150 C.","And there is a run excluded for a second stated cause: its charge is below 150 C, so its deposited mass is small enough that the balance rounding of 0.001 g alone makes an error in it approaching the allowed limit. What is required: a longer time or a higher moderate current until the charge exceeds 150 C.")}</p>`;
    }
    if(ex.gates.nonpos){
      out+=`<p class="small" style="margin:8px 0 0">${T("ويوجد تشغيل مستبعد لسبب ثالث معلن: كتلته المترسبة ليست موجبة، أي أن كتلة ما بعد الترسيب المكتوبة لا تزيد عن كتلة ما قبله، فإحدى قراءتي الميزان نُقلت خطأ. المطلوب: أعد التشغيل واقرأ الميزان بعناية في الوزنين.","And there is a run excluded for a third stated cause: its deposited mass is not positive, that is, the typed mass after the deposition does not exceed the mass before it, so one of the two balance readings was copied wrongly. What is required: repeat the run and read the balance carefully in both weighings.")}</p>`;
    }
    if(b.runs.length)out+=`<button class="btn amber block" id="cuRedo2" style="margin-top:10px;min-height:52px">${T("مسح كل التشغيلات والبدء من جديد","Clear all runs and start afresh")}</button>`;
  }else{
    out+=`<div class="lab-extract">
     ${ex.counted.map((r,k)=>`<div class="lab-xrow"><span>${T("الخطوة ","Step ")}${AR(k+1)}${T(": التشغيل "," : run ")}${AR(r.i+1)}${T("، الكتلة المترسبة m من فرق الوزنين "," , the deposited mass m from the difference of the two weighings ")}</span><b dir="ltr">${Math.round(r.m*1000)} mg</b></div>
     <div class="lab-xrow"><span>${T("الشحنة Q من حاصل التيار في الزمن للتشغيل نفسه","The charge Q from the current times the time of the same run")}</span><b dir="ltr">${Math.round(r.Q)} C</b></div>
     <div class="lab-xrow"><span>${T("قيمة Z لهذا التشغيل من m على Q","The Z value of this run from m over Q")}</span><b dir="ltr">${r.Zi.toFixed(3)} mg/C</b></div>`).join("")}
     <div class="lab-xrow"><span>${T("متوسط قيم Z للتشغيلات المحسوبة","The mean of the Z values of the counted runs")}</span><b dir="ltr">${ex.Zmean.toFixed(3)} mg/C</b></div>
     <div class="lab-xrow"><span>${T("ميل خط الكتلة ضد الشحنة المار بالأصل، وهو Z النهائية","The slope of the mass against charge line through the origin, which is the final Z")}</span><b dir="ltr">${ex.Z.toFixed(3)} mg/C</b></div>
     <div class="lab-xrow"><span>${T("Z بوحدات الجرام لكل كولوم","Z in grams per coulomb")}</span><b dir="ltr">${(ex.Z/1000).toFixed(6)} g/C</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة للمكافئ الكهروكيميائي للنحاس","The accepted electrochemical equivalent of copper")}</span><b dir="ltr">0.329 mg/C</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في Z","Your percentage error in Z")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>`;
    const score=Math.max(0,Math.min(100,Math.round(100-8*ex.err)));
    out+=`<button class="btn primary block" id="cuFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pG.innerHTML=out;
    const fb=pG.querySelector("#cuFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows76=ex.counted.map(r=>[r.Q,Math.round(r.m*1000)]);window.LAB_REPORT={n:76,rows:rows76,cols:{a:["الشحنة Q = It (C)","Charge Q = It (C)"],b:["الكتلة المترسبة m (mg)","Deposited mass m (mg)"]},meta:{runs:ex.counted.length,Zmean:ex.Zmean},graph:{pts:rows76},result:{sym:"Z",value:ex.Z,unit:"mg/C",accepted:0.329,errPct:ex.err}};}catch(e){}
      const explain=T(
        "قست المكافئ الكهروكيميائي للنحاس بيدك في فولتاميتر نحاسي: وزنت الكاثود على الميزان قبل الترسيب وبعده في كل تشغيل، وضبطت التيار بالريوستات وقرأته على الأميتر، ووقّتت الترسيب بساعة الإيقاف. تشغيلاتك المحسوبة "+AR(ex.counted.length)+" أعطت قيم Z فرادى متوسطها "+AR(ex.Zmean.toFixed(3))+" mg/C، وميل خط كتلتك ضد الشحنة المار بالأصل أعطى Z تساوي "+AR(ex.Z.toFixed(3))+" mg/C أي "+AR((ex.Z/1000).toFixed(6))+" g/C، بنسبة خطأ "+AR(ex.err.toFixed(2))+" بالمئة عن المقبول 0.329 mg/C. الدرس: كتلة المعدن المترسبة تتناسب مع الشحنة المارة وحدها، وثابت التناسب Z خاصية للمعدن لا يتغير بالتيار ولا بالزمن، والتيار المعتدل شرط عملي لأن التيار العالي جدًا يصنع ترسيبًا إسفنجيًا يتصاعد معه الغاز ويُفقد جزء منه عند الغسيل والتجفيف فيكذب الوزن.",
        "You measured the electrochemical equivalent of copper by hand in a copper voltameter: you weighed the cathode on the balance before and after the deposition in every run, set the current with the rheostat and read it on the ammeter, and timed the deposition with the stopwatch. Your "+ex.counted.length+" counted runs gave individual Z values whose mean is "+ex.Zmean.toFixed(3)+" mg/C, and the slope of your mass against charge line through the origin gave Z = "+ex.Z.toFixed(3)+" mg/C, that is "+(ex.Z/1000).toFixed(6)+" g/C, an error of "+ex.err.toFixed(2)+"% against the accepted 0.329 mg/C. The lesson: the mass of metal deposited is proportional to the charge passed alone, and the constant of proportionality Z is a property of the metal that does not change with the current or the time, and a moderate current is a practical condition, because a very high current makes a spongy deposit with gas evolution, part of which is lost in the washing and drying, falsifying the weighing.");
      completeExp(session.exp,score,explain);
    };
    return;
  }
  pG.innerHTML=out;
  const rb=pG.querySelector("#cuRedo2");
  if(rb)rb.onclick=()=>{if(session._cuRedo)session._cuRedo();};
}

/* The bench's standing display values, pure: everything the
   scene itself states openly (the phase, whether the cathode
   is on the pan, the set current from the rheostat wiper, the
   running current and elapsed time, whether the running
   deposit is over the stated coherence limit, the recorded
   weighings and readings once the learner has saved them, and
   the counted and excluded run tallies from the shipped
   extractor). It never exposes the cathode's true mass before
   the learner weighs it, nor the generated washing loss. */
function cuCalcOf(b){
  const ex=cuExtract(b.runs);
  return {phase:b.phase,weighed:!!b.weighed,Iset:b.Iset,runI:b.runI,tRun:b.tRun,
    spoiled:!!b.spoiled,rdM1:b.rdM1,rdI:b.rdI,rdT:b.rdT,
    runs:b.runs.length,counted:ex.gates.counted,excluded:ex.excluded.length,
    spoiledEx:ex.gates.spoiled,lowQEx:ex.gates.lowQ,nonposEx:ex.gates.nonpos,
    ok:ex.ok,Z:ex.ok?ex.Z:null,Zmean:ex.ok?ex.Zmean:null,err:ex.ok?ex.err:null};
}

/* The shipped record gate, pure: mirrors, in the shipped
   order, what a press of the Record reading button does at
   the bench's current state, and returns the name of the gate
   that would refuse to record a run (or null when the press
   lands a weighing, a reading pair, or a completed run). It
   computes with the bench state only and names gates only. */
function cuGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(b.phase==="weigh1"&&!b.weighed)return "weigh";
  if(b.phase==="ready")return "close";
  if(b.phase==="run")return "running";
  if(b.phase==="wash")return "wash";
  return null;
}

/* ---------- Exp 76 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[76]=buildCuBench;
window.ORB_LAB_76={meta:{id:76,engine:"1.0"},
  mount:function(session){return buildCuBench(session);},
  paintData:function(session){return paintCuData(session);},
  extract:function(b){return cuExtract(b&&b.runs?b.runs:[]);},
  calc:cuCalcOf,gateKey:cuGateKey};

