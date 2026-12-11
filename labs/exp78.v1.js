"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 78 (the lead-acid
   accumulator. The learner measures the electrolyte density
   of one of three lead-acid cells with a hydrometer by hand
   and infers its state of charge, reads the open-circuit
   voltage on the voltmeter by hand, then discharges the cell
   on a variable load whose current he sets himself, recording
   the terminal voltage and the current at several currents.
   The extraction fits the terminal voltage against the
   current for at least four counted runs at four distinct
   currents; its intercept at zero current is the EMF, against
   the accepted 2.05 V, and the negative of its slope is the
   internal resistance. Violent discharge at the heavy 4.0 A
   load heats the cell and bends its readings, so any run
   recorded while the cell is hot is excluded by the stated
   honesty gate. The cycle closes by recharging the cell to
   at least 85 percent and recording the post-charge density
   and voltage).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 78; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#laState) is composed as the
   batch standard three short lines (Step / Recorded / Next)
   by the new laStageText, every value still read from the
   same bench state. The conversion also removed one helper
   the move made dead: la2StatusText, whose only call site
   was the shipped #laState paint that laStageText now
   composes (grep proof at build time: zero references to it
   remain across index.html and labs/*.js).

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[78] = buildLaBench) and publishes
   window.ORB_LAB_78 = { meta: { id: 78, engine: "1.0" },
   mount, paintData, extract, calc, gateKey } for the loader
   and for tests.

   What stays in index.html on purpose, mirroring the Exp 77
   split: the LAB_DEFS[78] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's bench state through la2GenCells and runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built),
   the theory, quiz and numeric content for experiment 78,
   and the fs78 workspace shell, the accordion prep contract
   and prediction, free play, sound and the Orbi guidance
   blocks, which read this module's functions at run time
   behind their existing typeof guards, exactly as the fs77
   shell reads its module's functions.
   Shared pieces that stay in the monolith: the tab builder
   and wiring b15TabsHTML and b15WireTabs and the scatter
   graph builder labPlot12 (read by many benches), and the
   platform helpers T, AR, ri, feedbackBox, typesetInlineTex,
   renderLabInstructions and completeExp. No la helper is
   called directly by any other experiment's bench.
   ===================================================================== */
/* ---------- Exp 78 constants and the lead-acid cell physics ---------- */
const LAB_LA={
  EACC:2.05,              /* accepted EMF of a fully charged lead-acid cell, V */
  RHO_F:1.28,             /* electrolyte density fully charged, g/cm^3 */
  RHO_E:1.10,             /* electrolyte density fully discharged, g/cm^3 */
  DE:0.05,                /* EMF fall from full charge to full discharge, V */
  CAP:36000,              /* stated cell capacity, C (10 Ah) */
  DUR:600,                /* stated duration of one discharge connection, s */
  LOADS:[0.5,1.0,1.5,2.0,2.5], /* gentle load currents the learner may choose, A */
  HEAVY:4.0,              /* the violent load current, A */
  CHG:0.15,               /* state of charge restored by one charge step */
  RUNS:4,                 /* stated counted runs at distinct currents the extraction needs */
  MAXRUNS:8               /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generated full-charge EMF on its 0.01 V grid
     (2.03 to 2.07), every generated internal resistance on its
     0.005 ohm grid (0.040 to 0.080), and every ordered sequence
     of four or five distinct gentle load currents drawn from
     the five stated loads, with the state of charge falling by
     I times 600 s over the stated 36000 C capacity after every
     recorded run exactly as the bench applies it. A perfect
     learner (typing the ammeter exactly as displayed and the
     voltmeter exactly as displayed at its 0.01 V resolution)
     extracts the EMF with a worst error of 2.28 percent,
     far inside the standing 3.5 percent rule. A run recorded
     while the cell is hot (the violent 4.0 A load itself, or
     any run before the cell has rested and cooled) carries an
     extra heat sag of 0.05 plus 0.04 times I volts that bends
     the V against I line, so the bench flags such a run,
     excludes it from the extraction, and states the cause and
     the remedy. */
};
function laGenE(){return (203+ri(0,4))/100;}
function laGenR(){return (40+5*ri(0,8))/1000;}
function laGenT(){return (230+ri(0,40))/10;}
function laRho(soc){return LAB_LA.RHO_E+(LAB_LA.RHO_F-LAB_LA.RHO_E)*soc;}
function laEoc(soc,Ef){return Ef-LAB_LA.DE*(1-soc);}
function laSocFromRho(rho){return (rho-LAB_LA.RHO_E)/(LAB_LA.RHO_F-LAB_LA.RHO_E);}
function laRhoDisp(soc){return Math.round(laRho(soc)*100)/100;}
function laVocDisp(b){return Math.round(laEoc(b.soc,b.Ef)*100)/100;}
function laTermV(b,I){
  let v=laEoc(b.soc,b.Ef)-I*b.rTrue;
  if(b.hot)v-=0.05+0.04*I;
  return Math.round(v*100)/100;
}
function laChargeV(b){return Math.round((laEoc(b.soc,b.Ef)+1.5*b.rTrue+0.22)*100)/100;}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the spoiled
   ones (recorded while the cell was hot after violent
   discharge), and with at least four counted runs at four
   distinct currents fits the terminal voltage against the
   current by least squares; the intercept at zero current is
   the EMF and the negative slope is the internal resistance.
   Otherwise it refuses and lists the unmet gates. */
function laExtract(runs){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const row={i:i,I:r.I,V:r.V,abused:!!r.abused};
    if(row.abused)excluded.push(row);else counted.push(row);
  });
  const distinct={};counted.forEach(r=>{distinct[r.I]=1;});
  const gates={counted:counted.length,distinct:Object.keys(distinct).length,need:LAB_LA.RUNS,abused:excluded.length>0};
  if(counted.length<LAB_LA.RUNS||gates.distinct<LAB_LA.RUNS)return {ok:false,gates:gates,counted:counted,excluded:excluded};
  let sx=0,sy=0,sxx=0,sxy=0;const n=counted.length;
  counted.forEach(r=>{sx+=r.I;sy+=r.V;sxx+=r.I*r.I;sxy+=r.I*r.V;});
  const slope=(n*sxy-sx*sy)/(n*sxx-sx*sx),E=sy/n-slope*(sx/n);
  return {ok:true,gates:gates,counted:counted,excluded:excluded,slope:slope,r:-slope,E:E,err:Math.abs(E-LAB_LA.EACC)/LAB_LA.EACC*100};
}
function la2GenCells(){
  /* Three accumulator cells (samples) per attempt, each with
     its own hidden EMF and internal resistance drawn from the
     standing generators (laGenE: 2.03 to 2.07 V on its 0.01 V
     grid; laGenR: 0.040 to 0.080 ohm on its 0.005 ohm grid),
     the internal resistances kept at least 0.010 ohm apart so
     each cell's extracted slope is unmistakably its own. Each
     cell keeps its own state of charge, runs, graph and
     extraction in its state object; completing any one cell
     (extraction plus recharge plus post-charge readings)
     completes the experiment, exactly as with the samples of
     the earlier benches. */
  const cells=[];let guard=0;
  while(cells.length<3&&guard++<600){
    const Ef=laGenE(),r=laGenR();
    if(cells.every(c=>Math.abs(c.rTrue-r)>=0.010)){
      const Tamb=laGenT();
      cells.push({Ef:Ef,rTrue:r,Tamb:Tamb,temp:Tamb,soc:1,load:1.0,hot:false,measuring:false,connected:false,curI:null,curAbused:false,justCharged:false,initRho:null,initV:null,runs:[],charges:0,postRho:null,postV:null,recharged:false,phase:"inspect"});
    }
  }
  while(cells.length<3){const Tamb=laGenT();cells.push({Ef:laGenE(),rTrue:laGenR(),Tamb:Tamb,temp:Tamb,soc:1,load:1.0,hot:false,measuring:false,connected:false,curI:null,curAbused:false,justCharged:false,initRho:null,initV:null,runs:[],charges:0,postRho:null,postV:null,recharged:false,phase:"inspect"});}
  return cells;
}
function la2Sample(b){return b.cells[b.cur];}
/* The stage card text, composed as the batch standard three
   short lines (Step / Recorded / Next) from the same bench
   state the shipped status line read. This text composition
   is the single deliberate difference from the inline
   original; every value is read from the bench state. */
function laStageText(b){
  const s=la2Sample(b);
  const ex=laExtract(s.runs);
  const step=s.phase==="inspect"?(s.measuring?T("الخطوة: تسجيل كثافة الإلكتروليت وجهد الدائرة المفتوحة","Step: record the electrolyte density and the open-circuit voltage"):T("الخطوة: القياس الابتدائي بالهيدروميتر والفولتميتر","Step: the initial measurement with the hydrometer and the voltmeter"))
    :s.phase==="verify"?(s.measuring?T("الخطوة: تسجيل الكثافة والجهد بعد الشحن","Step: record the density and voltage after charging"):T("الخطوة: قياس الكثافة والجهد بعد الشحن بالهيدروميتر","Step: measure the density and voltage after charging with the hydrometer"))
    :s.connected?T("الخطوة: تسجيل تيار التفريغ والجهد الطرفي","Step: record the discharge current and the terminal voltage")
    :s.hot?T("الخطوة: إراحة الخلية الساخنة حتى تبرد","Step: rest the hot cell until it cools")
    :(ex.ok&&!s.recharged?T("الخطوة: إعادة شحن الخلية","Step: recharge the cell"):T("الخطوة: ضبط تيار التفريغ وتوصيل الحمل","Step: set the discharge current and connect the load"));
  const rec=T("سجّلت: الخلية ","Recorded: cell ")+"ABC"[b.cur]+T(" · محسوب "," · counted ")+ex.gates.counted+T(" من "," of ")+LAB_LA.RUNS+T(" مطلوبة بتيارات مختلفة · المميز "," required at different currents · distinct ")+ex.gates.distinct+T(" · الكل "," · total ")+s.runs.length;
  const next=s.phase==="inspect"?(s.measuring?T("التالي: اضغط «تسجيل القراءة» لحساب حالة الشحن","Next: press Record reading to compute the state of charge"):T("التالي: المس الهيدروميتر في المشهد","Next: touch the hydrometer in the scene"))
    :s.phase==="verify"?(s.measuring?T("التالي: اضغط «تسجيل القراءة» لتوثيق صعود الكثافة والجهد","Next: press Record reading to document the rise of the density and voltage"):T("التالي: المس الهيدروميتر في المشهد من جديد","Next: touch the hydrometer in the scene again"))
    :s.connected?T("التالي: اضغط «تسجيل القراءة» لحفظ التيار والجهد كما يعرضان","Next: press Record reading to save the current and voltage as displayed")
    :s.hot?T("التالي: المس الخلية في المشهد فتتركها ترتاح حتى تبرد","Next: touch the cell in the scene and let it rest until it cools")
    :(ex.ok&&!s.recharged?T("التالي: المس الشاحن في المشهد حتى تبلغ حالة الشحن 85 بالمئة على الأقل","Next: touch the charger in the scene until the state of charge reaches at least 85 percent"):T("التالي: اسحب ممسحة الحمل إلى التيار الذي تريده ثم اضغط ذراع المفتاح","Next: drag the load wiper to the current you want, then press the switch arm"));
  return step+"\n"+rec+"\n"+next;
}
function la2SceneInner(b){
  const s=la2Sample(b);
  const measuring=s.measuring,connected=s.connected;
  const rho=laRho(s.soc);
  const frac=Math.max(0,Math.min(1,(rho-LAB_LA.RHO_E)/(LAB_LA.RHO_F-LAB_LA.RHO_E)));
  const floatTop=322-frac*56;
  const vTxt=measuring?laVocDisp(s).toFixed(2):connected?laTermV(s,s.curI).toFixed(2):"- - -";
  const aTxt=connected?s.curI.toFixed(2):"0.00";
  const rhoTxt=measuring?laRhoDisp(s.soc).toFixed(2):"- - -";
  const chgTxt=s.justCharged?laChargeV(s).toFixed(2):"- - -";
  const doneK=k=>{const c=b.cells[k];return c.recharged&&laExtract(c.runs).ok;};
  const trayCell=(k,x)=>{
    const sel=b.cur===k;
    return `<g>
     ${sel?`<rect x="${x-6}" y="30" width="64" height="98" rx="9" fill="none" stroke="#3ddc74" stroke-width="3"/>`:""}
     <rect x="${x+6}" y="44" width="40" height="52" rx="5" fill="rgba(210,160,70,${(0.25+0.35*b.cells[k].soc).toFixed(2)})" stroke="#9fb6c6" stroke-width="1.4" opacity="${sel?1:0.82}"/>
     <rect x="${x+14}" y="52" width="7" height="36" fill="#6b7280"/>
     <rect x="${x+31}" y="52" width="7" height="36" fill="#8a5a2b"/>
     <text x="${x+26}" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="${sel?"#d5dbe1":"#8b96a1"}">${T("خلية ","Cell ")}${"ABC"[k]}${doneK(k)?" ✓":""}</text>
     <rect x="${x-8}" y="30" width="68" height="100" fill="#ffffff" opacity="0" style="cursor:pointer"/>
    </g>`;
  };
  const wire=(d,col)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  const RED="#cf3a2c",BLK="#454b53";
  const LOADS6=[0.5,1.0,1.5,2.0,2.5,4.0];
  const detX=i=>520+i*29.6;
  const li=LOADS6.indexOf(s.load);
  const wipX=detX(li<0?1:li);
  const tempFrac=Math.max(0,Math.min(1,(s.temp-20)/30));
  return `
   <defs>
    <linearGradient id="la2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="la2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <linearGradient id="la2Gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eec96a"/><stop offset=".55" stop-color="#c99b3a"/><stop offset="1" stop-color="#a1762a"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#la2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="380" cy="404" rx="118" ry="6" fill="#000" opacity=".28"/>
   <ellipse cx="594" cy="456" rx="110" ry="6" fill="#000" opacity=".25"/>
   <text x="36" y="24" font-size="10" letter-spacing="1.5" fill="#7d8791">${T("صينية الخلايا: المس خلية لتركيبها","CELL TRAY: TOUCH A CELL TO FIT IT")}</text>
   ${trayCell(0,36)}${trayCell(1,118)}${trayCell(2,200)}
   ${(measuring||connected)?wire("M 648 140 L 648 176 L 433 176 L 433 190",RED)+wire("M 540 140 L 540 164 L 319 164 L 319 190",BLK):""}
   ${wire("M 440 196 L 534 196",RED)}
   ${wire("M 656 196 L 706 196 L 706 388 L 692 388",RED)}
   ${wire("M 496 388 L 496 414 L 440 414",BLK)}
   ${wire("M 338 414 L 244 414 L 244 199 L 313 199",BLK)}
   <g>
    <rect x="496" y="36" width="196" height="104" rx="12" fill="url(#la2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="496" y="36" width="196" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="594" y="62" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("الفولتميتر","VOLTMETER")}</text>
    <rect x="516" y="70" width="156" height="44" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="578" y="101" text-anchor="middle" font-size="23" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${vTxt}</text>
    <text x="656" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="#57e389">V</text>
    <circle cx="540" cy="146" r="7" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <circle cx="648" cy="146" r="7" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <text x="540" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#d5dbe1">−</text>
    <text x="648" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#ff8a7a">+</text>
    <text x="594" y="128" text-anchor="middle" font-size="8.5" letter-spacing="1" fill="#7d8791">LC = 0.01 V</text>
   </g>
   <g>
    <rect x="496" y="196" width="196" height="104" rx="12" fill="url(#la2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="496" y="196" width="196" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="594" y="222" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("الأميتر","AMMETER")}</text>
    <rect x="516" y="230" width="156" height="44" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="578" y="261" text-anchor="middle" font-size="23" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${aTxt}</text>
    <text x="656" y="261" text-anchor="middle" font-size="12" font-weight="700" fill="#57e389">A</text>
    <circle cx="540" cy="196" r="7" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <circle cx="648" cy="196" r="7" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <text x="526" y="192" text-anchor="end" font-size="13" font-weight="700" fill="#ff8a7a">+</text>
    <text x="662" y="192" text-anchor="start" font-size="13" font-weight="700" fill="#d5dbe1">−</text>
    <text x="594" y="288" text-anchor="middle" font-size="8.5" letter-spacing="1" fill="#7d8791">LC = 0.05 A</text>
   </g>
   <g>
    <rect x="280" y="210" width="200" height="186" rx="7" fill="rgba(200,150,60,${(0.08+0.20*s.soc).toFixed(2)})" stroke="${s.hot?"#d64545":"#9fb6c6"}" stroke-width="${s.hot?3:2}"/>
    <path d="M 284 248 L 476 248 L 476 392 Q 476 396 472 396 L 288 396 Q 284 396 284 392 Z" fill="rgba(210,160,70,.30)"/>
    <rect x="310" y="228" width="18" height="152" fill="#6b7280" stroke="#101216" stroke-width="1"/>
    <rect x="424" y="228" width="18" height="152" fill="#8a5a2b" stroke="#101216" stroke-width="1"/>
    <line x1="319" y1="228" x2="319" y2="204" stroke="#4a525b" stroke-width="4"/>
    <line x1="433" y1="228" x2="433" y2="204" stroke="#4a525b" stroke-width="4"/>
    <circle cx="319" cy="196" r="8" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <circle cx="433" cy="196" r="8" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <text x="305" y="224" text-anchor="end" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="447" y="224" text-anchor="start" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <rect x="456" y="252" width="9" height="118" rx="4" fill="#22262c" stroke="#101216" stroke-width="1"/>
    <rect x="457.5" y="${(370-118*s.soc).toFixed(1)}" width="6" height="${(118*s.soc).toFixed(1)}" fill="#3ddc74"/>
    <text x="460" y="242" text-anchor="middle" font-size="9" fill="#9fb0bd">${Math.round(s.soc*100)}%</text>
    <rect x="290" y="252" width="5" height="104" rx="2.5" fill="#e8eef2" stroke="#101216" stroke-width="0.8"/>
    <rect x="291" y="${(352-104*tempFrac).toFixed(1)}" width="3" height="${Math.max(4,104*tempFrac).toFixed(1)}" fill="#d64545"/>
    <circle cx="292" cy="362" r="6" fill="${s.hot?"#d64545":"#9db3c0"}" stroke="#101216" stroke-width="0.8"/>
    <text x="300" y="242" text-anchor="middle" font-size="9.5" fill="#9fb0bd">${s.temp.toFixed(0)} °C</text>
    ${s.justCharged?`<g fill="rgba(255,255,255,.75)"><circle cx="352" cy="330" r="3.4"/><circle cx="366" cy="300" r="2.6"/><circle cx="392" cy="322" r="3"/><circle cx="404" cy="286" r="2.2"/><circle cx="376" cy="352" r="2.4"/></g>`:""}
    ${s.hot?`<text x="380" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#ff8a7a">${T("الخلية ساخنة","CELL HOT")}</text>`:""}
    <text x="380" y="462" text-anchor="middle" font-size="10" fill="#9fb0bd">${T("رصاص Pb (سالب) · ثاني أكسيد الرصاص PbO₂ (موجب)","lead Pb (−) · lead dioxide PbO₂ (+)")}</text>
    <text x="380" y="478" text-anchor="middle" font-size="10" fill="#8b96a1">${T("إلكتروليت: حمض كبريتيك مخفف","electrolyte: dilute sulfuric acid")}</text>
    <rect x="280" y="196" width="200" height="200" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <path d="M 56 226 L 100 226 L 100 340 Q 100 346 94 346 L 62 346 Q 56 346 56 340 Z" fill="rgba(160,200,235,.12)" stroke="#9fb6c6" stroke-width="1.6"/>
    <path d="M 59 252 L 97 252 L 97 340 Q 97 343 94 343 L 62 343 Q 59 343 59 340 Z" fill="rgba(210,160,70,.35)"/>
    ${measuring?`<rect x="71" y="${floatTop.toFixed(0)}" width="14" height="36" rx="6" fill="rgba(200,220,240,.4)" stroke="#9fb6c6" stroke-width="1.1"/>
    <rect x="75" y="${(floatTop+8).toFixed(0)}" width="6" height="24" fill="#d64545"/>
    <circle cx="78" cy="${(floatTop+44).toFixed(0)}" r="7" fill="#d64545" stroke="#101216" stroke-width="0.8"/>`
    :`<rect x="124" y="238" width="14" height="36" rx="6" fill="rgba(200,220,240,.4)" stroke="#9fb6c6" stroke-width="1.1"/>
    <rect x="128" y="246" width="6" height="24" fill="#d64545"/>
    <circle cx="131" cy="282" r="7" fill="#d64545" stroke="#101216" stroke-width="0.8"/>
    <rect x="118" y="230" width="26" height="66" rx="4" fill="none" stroke="#4a525b" stroke-width="1.4"/>`}
    <text x="100" y="218" text-anchor="middle" font-size="10" fill="#9fb0bd">${T("الهيدروميتر","hydrometer")} · LC = 0.01</text>
    <rect x="30" y="352" width="140" height="44" rx="8" fill="url(#la2Body)" stroke="#101216" stroke-width="1.4"/>
    <text x="72" y="382" text-anchor="middle" font-size="16" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${rhoTxt}</text>
    <text x="140" y="382" text-anchor="middle" font-size="9" font-weight="700" fill="#57e389">g/cm³</text>
    <rect x="26" y="210" width="148" height="192" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   ${s.justCharged?`<g>
    <rect x="296" y="164" width="160" height="30" rx="8" fill="url(#la2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="311" y="190" width="16" height="12" fill="#353a41" stroke="#c99b3a" stroke-width="1.6"/>
    <rect x="425" y="190" width="16" height="12" fill="#353a41" stroke="#c23a2e" stroke-width="1.6"/>
    <text x="352" y="184" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="#b6c1ca">${T("الشاحن","CHARGER")}</text>
    <text x="424" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${chgTxt} V</text>
    <circle cx="306" cy="179" r="4" fill="#3ddc74" stroke="#101216" stroke-width="0.8"/>
   </g>`:`<g>
    <rect x="36" y="420" width="176" height="104" rx="12" fill="url(#la2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="36" y="420" width="176" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="124" y="448" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("الشاحن","CHARGER")}</text>
    <rect x="58" y="458" width="132" height="36" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="124" y="483" text-anchor="middle" font-size="16" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${chgTxt}</text>
    <circle cx="70" cy="420" r="7" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <circle cx="178" cy="420" r="7" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <text x="56" y="416" text-anchor="end" font-size="13" font-weight="700" fill="#ff8a7a">+</text>
    <text x="192" y="416" text-anchor="start" font-size="13" font-weight="700" fill="#d5dbe1">−</text>
    <text x="124" y="514" text-anchor="middle" font-size="8.5" letter-spacing="1" fill="#7d8791">${T("المس الشاحن فيشحن الخلية خطوة","TOUCH THE CHARGER TO CHARGE ONE STEP")}</text>
    <rect x="30" y="412" width="188" height="118" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>`}
   <g>
    <rect x="330" y="398" width="120" height="30" rx="5" fill="#54432e" stroke="#191007" stroke-width="1.2"/>
    <circle cx="345" cy="414" r="5.5" fill="#353a41" stroke="#c99b3a" stroke-width="1.8"/>
    <circle cx="435" cy="414" r="5.5" fill="#353a41" stroke="#c99b3a" stroke-width="1.8"/>
    ${connected?`<line x1="345" y1="414" x2="435" y2="414" stroke="#e4e9ee" stroke-width="4.5" stroke-linecap="round"/>`:`<line x1="345" y1="414" x2="422" y2="399" stroke="#e4e9ee" stroke-width="4.5" stroke-linecap="round"/><circle cx="424" cy="398" r="5.5" fill="url(#la2Gold)" stroke="#6e4d12" stroke-width="1.1"/>`}
    <text x="390" y="444" text-anchor="middle" font-size="9.5" letter-spacing="1" fill="#8b96a1">${T("المفتاح","SWITCH")} · ${connected?T("مغلق","CLOSED"):T("مفتوح","OPEN")}</text>
    <rect x="324" y="380" width="132" height="52" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="496" y="340" width="196" height="116" rx="12" fill="url(#la2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="496" y="340" width="196" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="594" y="368" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("حمل التفريغ","DISCHARGE LOAD")}</text>
    <circle cx="692" cy="388" r="7" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <circle cx="496" cy="388" r="7" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <line x1="520" y1="404" x2="668" y2="404" stroke="#96601f" stroke-width="7" stroke-linecap="round"/>
    ${LOADS6.map((L,i)=>`<line x1="${detX(i)}" y1="398" x2="${detX(i)}" y2="410" stroke="#79838e" stroke-width="1.6"/><text x="${detX(i)}" y="430" text-anchor="middle" font-size="9.5" font-weight="${L===4?"700":"400"}" fill="${L===4?"#ff8a7a":"#9fb0bd"}">${L.toFixed(1)}</text>`).join("")}
    <rect x="${(wipX-13).toFixed(1)}" y="388" width="26" height="30" rx="5" fill="url(#la2Gold)" stroke="#6e4d12" stroke-width="1.2"/>
    <circle cx="${wipX.toFixed(1)}" cy="383" r="6.5" fill="url(#la2Gold)" stroke="#6e4d12" stroke-width="1.1"/>
    <text x="594" y="448" text-anchor="middle" font-size="8.5" letter-spacing="1" fill="#7d8791">${T("تيار التفريغ (A) · الأحمر 4.0 حمل ثقيل","DISCHARGE CURRENT (A) · RED 4.0 IS THE HEAVY LOAD")}</text>
    <rect x="500" y="376" width="188" height="52" fill="#ffffff" opacity="0" style="cursor:ew-resize"/>
   </g>`;
}

/* ---------- Exp 78 bench builder ---------- */
function buildLaBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="laRedo" style="min-height:44px;display:none">${T("مسح قياسات هذه الخلية والبدء من جديد","Clear this cell's runs and start afresh")}</button>
   </div>
   <div class="lab-scene" id="laScene" dir="ltr" style="margin-top:6px"><svg id="la2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة المركم الرصاصي الحمضي على طاولة المعمل: صينية عليها ثلاث خلايا عينات، وخلية زجاجية فيها لوح رصاص ولوح ثاني أكسيد الرصاص في حمض كبريتيك مخفف، وهيدروميتر بشاشة كثافة، وفولتميتر وأميتر رقميان بشاشتين، وحمل تفريغ بممسحة منزلقة ومفتاح سكين، وشاحن يثبت على طرفي الخلية عند الشحن","The lead-acid accumulator bench on the lab table: a tray with three sample cells, a glass cell holding a lead plate and a lead dioxide plate in dilute sulfuric acid, a hydrometer with a density display, digital voltmeter and ammeter with displays, a discharge load with a sliding wiper and a knife switch, and a charger that clamps onto the cell terminals when charging")}"></svg></div>
   <p class="small" id="laState" style="margin:6px 0 0"></p>
   <p class="small" id="laPhase" style="margin:2px 0 0"></p>
   <button class="btn amber block" id="laRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="laHint"></p>
   ${b15TabsHTML("la")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#laHint");
  const svg=q("#la2Svg");
  const exNow=()=>laExtract(la2Sample(b).runs);
  let sceneKey="";
  const paintScene=()=>{
    if(!svg)return;
    const s=la2Sample(b);
    const ex=exNow();
    const key=[b.cur,s.phase,s.measuring?1:0,s.connected?1:0,s.hot?1:0,s.soc.toFixed(3),s.temp.toFixed(0),s.load,s.curI,s.justCharged?1:0,s.runs.length,s.initRho,s.recharged?1:0,b.cells.map(c=>c.recharged&&laExtract(c.runs).ok?1:0).join("")].join("|");
    if(key!==sceneKey){sceneKey=key;svg.innerHTML=la2SceneInner(b);}
    const st=q("#laState");if(st)st.textContent=laStageText(b);
    const ph=q("#laPhase");
    if(ph)ph.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :s.phase==="inspect"?(s.measuring?T("الهيدروميتر يعرض كثافة الإلكتروليت ","The hydrometer shows an electrolyte density of ")+laRhoDisp(s.soc).toFixed(2)+T(" g/cm³ والفولتميتر يعرض جهد الدائرة المفتوحة "," g/cm cubed and the voltmeter shows an open-circuit voltage of ")+laVocDisp(s).toFixed(2)+T(" V. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو وتُحسب حالة الشحن."," V. Press «Record reading» and the displays are captured exactly as they stand and the state of charge is computed.")
        :T("المنصة جاهزة بثلاث خلايا مركم على الصينية (أ، ب، ج)، لكل خلية قوتها الدافعة ومقاومتها الداخلية مختلفتان تستخرجهما بنفسك، والمركبة الآن هي الخلية ","The bench is ready with three accumulator cells on the tray (A, B, C), each with its own different EMF and internal resistance that you will extract yourself, and the fitted one now is cell ")+"ABC"[b.cur]+T("، إلكتروليتها حمض كبريتيك مخفف وسعتها المعلنة 10 Ah أي 36000 C. الخطوة الأولى هي القياس الابتدائي: المس الهيدروميتر في المشهد."," , its electrolyte is dilute sulfuric acid and its stated capacity is 10 Ah, that is 36000 C. The first step is the initial measurement: touch the hydrometer in the scene."))
      :s.phase==="verify"?(s.measuring?T("الهيدروميتر يعرض الكثافة بعد الشحن ","The hydrometer shows a density after charging of ")+laRhoDisp(s.soc).toFixed(2)+T(" g/cm³ والفولتميتر يعرض الجهد "," g/cm cubed and the voltmeter shows a voltage of ")+laVocDisp(s).toFixed(2)+T(" V: قارن بنفسك بينهما وبين قراءتيك الابتدائيتين، ثم اضغط «تسجيل القراءة» لتوثيقهما."," V: compare them yourself with your two initial readings, then press «Record reading» to document them.")
        :T("اكتمل الشحن المطلوب وحالة الشحن الآن ","The required charging is complete and the state of charge is now ")+Math.round(s.soc*100)+T(" بالمئة. المس الهيدروميتر في المشهد لقياس الكثافة والجهد من جديد وتوثيق صعودهما."," percent. Touch the hydrometer in the scene to measure the density and the voltage again and document their rise."))
      :s.connected?(s.curAbused?T("التفريغ جارٍ عند ","Discharging is running at ")+s.curI.toFixed(1)+T(" A والخلية ساخنة: الفولتميتر يعرض "," A and the cell is hot: the voltmeter shows ")+laTermV(s,s.curI).toFixed(2)+T(" V، وهو أهبط مما يعطيه الخط المستقيم لأن الحرارة أسقطت الجهد سقوطًا إضافيًا. اضغط «تسجيل القراءة» إن شئت لترى الاستبعاد بنفسك، وسيُستبعد هذا القياس من الاستخراج."," V, lower than the straight line gives because the heat dropped the voltage by an extra amount. Press «Record reading» if you wish to see the exclusion yourself; this run will be excluded from the extraction.")
        :T("التفريغ جارٍ عند ","Discharging is running at ")+s.curI.toFixed(1)+T(" A لمدة 600 s: الأميتر يعرض "," A for 600 s: the ammeter shows ")+s.curI.toFixed(2)+T(" A والفولتميتر يعرض الجهد الطرفي "," A and the voltmeter shows a terminal voltage of ")+laTermV(s,s.curI).toFixed(2)+T(" V. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو في الجدول."," V. Press «Record reading» and the displays are captured exactly as they stand into the table."))
      :s.hot?T("الخلية ساخنة وحرارتها ","The cell is hot, its temperature ")+s.temp.toFixed(0)+T(" °C من التفريغ العنيف: أي قياس الآن يهبط جهده هبوطًا غير خطي ويُستبعد. المس الخلية في المشهد فتتركها ترتاح حتى تبرد أولًا. قياساتك المسجلة حتى الآن: "," °C from the violent discharge: any run now has its voltage dropped nonlinearly and is excluded. Touch the cell in the scene and let it rest until it cools first. Your recorded runs so far: ")+s.runs.length+T(" من أصل 8 كحد أقصى."," of at most 8.")
      :(ex.ok&&!s.recharged?T("اكتملت قياسات الاستخراج: حالة الشحن الآن ","The extraction runs are complete: the state of charge is now ")+Math.round(s.soc*100)+T(" بالمئة والكثافة نحو "," percent and the density is about ")+laRhoDisp(s.soc).toFixed(2)+T(" g/cm³. اقرأ استخراجك في تبويب «الرسم والاستخراج»، ثم أعد الشحن بلمس الشاحن في المشهد حتى تبلغ حالة الشحن 85 بالمئة على الأقل. قياساتك المسجلة: "," g/cm cubed. Read your extraction in the graph and extraction tab, then recharge by touching the charger in the scene until the state of charge reaches at least 85 percent. Your recorded runs: ")+s.runs.length+T(".",".")
        :T("حالة الشحن ","The state of charge is ")+Math.round(s.soc*100)+T(" بالمئة والكثافة نحو "," percent and the density is about ")+laRhoDisp(s.soc).toFixed(2)+T(" g/cm³. اسحب ممسحة الحمل في المشهد حتى التيار الذي تريده ثم اضغط ذراع المفتاح فيبدأ التفريغ. قياساتك المسجلة حتى الآن: "," g/cm cubed. Drag the load wiper in the scene to the current you want, then press the switch arm and the discharge starts. Your recorded runs so far: ")+s.runs.length+T(" من أصل 8 كحد أقصى."," of at most 8."));
    const rd=q("#laRedo");
    if(rd)rd.style.display=(s.runs.length>0||s.initRho!=null||s.recharged)&&!session.finished?"":"none";
    const rc=q("#laRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :s.phase==="inspect"?(s.measuring?T("تسجيل القراءة (الكثافة والجهد من الشاشتين وحساب حالة الشحن)","Record reading (the density and voltage from the two displays, and compute the state of charge)"):T("المس الهيدروميتر في المشهد أولًا","Touch the hydrometer in the scene first"))
      :s.phase==="verify"?(s.measuring?T("تسجيل القراءة (الكثافة والجهد بعد الشحن من الشاشتين)","Record reading (the density and voltage after charging from the two displays)"):T("المس الهيدروميتر في المشهد أولًا","Touch the hydrometer in the scene first"))
      :(s.connected?T("تسجيل القراءة (التيار والجهد الطرفي من الشاشتين)","Record reading (the current and terminal voltage from the two displays)"):T("وصّل الحمل بضغط ذراع المفتاح في المشهد أولًا","Connect the load by pressing the switch arm in the scene first"));
  };
  const paint=()=>{paintScene();paintLaData(session);};
  session._laPaint=paint;
  const doMeasure=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    if(s.phase!=="inspect"&&s.phase!=="verify")return;
    if(s.measuring)return;
    s.measuring=true;s.justCharged=false;
    hint.textContent=s.phase==="verify"?T("سحبت عينة بالهيدروميتر ووصّلت الفولتميتر بعد الشحن: الكثافة على شاشة الهيدروميتر والجهد على شاشة الفولتميتر، وقد صعد الاثنان مع الشحن كما ترى. اضغط «تسجيل القراءة» فيُلتقط المعروض بالضبط.","You drew a sample with the hydrometer and connected the voltmeter after charging: the density is on the hydrometer display and the voltage on the voltmeter display, and both have risen with the charging as you see. Press «Record reading» and the displays are captured exactly.")
      :T("سحبت عينة بالهيدروميتر ووصّلت الفولتميتر بلمسه: الكثافة على شاشة الهيدروميتر والجهد على شاشة الفولتميتر. اضغط «تسجيل القراءة» فيُلتقط المعروض بالضبط.","You drew a sample with the hydrometer and connected the voltmeter by touching it: the density is on the hydrometer display and the voltage on the voltmeter display. Press «Record reading» and the displays are captured exactly.");
    paint();
  };
  const recordInit=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    const pA=laRhoDisp(s.soc),pB=laVocDisp(s);
    s.initRho=pA;s.initV=pB;s.measuring=false;
    s.phase="discharge";
    const socPct=Math.round(Math.max(0,Math.min(1,laSocFromRho(pA)))*100);
    hint.textContent=T("سجّلت قراءتيك الابتدائيتين من الشاشتين: الكثافة ","You recorded your two initial readings from the displays: a density of ")+pA.toFixed(2)+T(" g/cm³ تعطي حالة شحن "," g/cm cubed gives a state of charge of ")+socPct+T(" بالمئة من علاقة الكثافة بحالة الشحن، وجهد الدائرة المفتوحة "," percent from the density and state of charge relation, and an open-circuit voltage of ")+pB.toFixed(2)+T(" V وهو الجهد عند تيار صفر، أقرب قراءة مفردة للقوة الدافعة لكن الاستخراج الكامل يأتي من خط الرسم. الآن اسحب ممسحة الحمل إلى أول تيار تفريغ واضغط ذراع المفتاح."," V, the voltage at zero current, the closest single reading to the EMF, but the full extraction comes from the line of the graph. Now drag the load wiper to the first discharge current and press the switch arm.");
    paint();
  };
  const doConnect=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    if(s.phase!=="discharge"||s.connected)return;
    if(s.runs.length>=LAB_LA.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقياسات: أكمل من تبويب الرسم والاستخراج، أو احذف قياسًا من الجدول، أو امسح قياسات هذه الخلية وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction tab, or delete a run from the table, or clear this cell's runs and start afresh.");return;}
    s.curI=s.load;
    if(s.curI===LAB_LA.HEAVY){s.hot=true;s.temp=s.Tamb+28;}
    s.curAbused=s.hot;
    s.connected=true;s.justCharged=false;
    hint.textContent=s.curI===LAB_LA.HEAVY?T("ضغطت ذراع المفتاح فوصّلت الحمل الثقيل: التيار العنيف 4.0 A يسخن الخلية بسرعة، لاحظ حرارة الخلية على ترمومترها في المشهد وهبوط الجهد الطرفي عن خطه المستقيم. هذا القياس سيُسجَّل مستبعدًا، والخلية ستبقى ساخنة حتى تلمسها لتتركها ترتاح.","You pressed the switch arm and connected the heavy load: the violent 4.0 A current heats the cell fast; note the temperature of the cell on its thermometer in the scene and the terminal voltage dropping below its straight line. This run will be recorded excluded, and the cell will stay hot until you touch it to let it rest.")
      :s.curAbused?T("وصّلت الحمل والخلية ما زالت ساخنة من تفريغ عنيف سابق: الجهد المعروض أهبط من خطه المستقيم، وسيُسجَّل هذا القياس مستبعدًا أيضًا. الأصح أن تلمس الخلية لتتركها ترتاح حتى تبرد أولًا.","You connected the load while the cell is still hot from an earlier violent discharge: the displayed voltage is below its straight line, and this run will be recorded excluded too. The right course is to touch the cell and let it rest until it cools first.")
      :T("ضغطت ذراع المفتاح فبدأ التفريغ عند ","You pressed the switch arm and the discharge started at ")+s.curI.toFixed(1)+T(" A: التيار على شاشة الأميتر والجهد الطرفي على شاشة الفولتميتر. اضغط «تسجيل القراءة» فيُلتقط المعروض بالضبط."," A: the current is on the ammeter display and the terminal voltage on the voltmeter display. Press «Record reading» and the displays are captured exactly.");
    paint();
  };
  const recordRun=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    const pA=s.curI,pB=laTermV(s,s.curI);
    const run={I:pA,V:pB,abused:s.curAbused};
    s.runs.push(run);
    s.soc=Math.max(0.05,s.soc-s.curI*LAB_LA.DUR/LAB_LA.CAP);
    run.socAfter=s.soc;
    s.connected=false;s.curI=null;s.curAbused=false;
    if(run.abused)hint.textContent=T("سجّلت القياس ","You recorded run ")+s.runs.length+T(" عند تيار "," at a current of ")+run.I.toFixed(1)+T(" A، لكنه مستبعد من الاستخراج: سُجّل والخلية ساخنة من تفريغ عنيف، فأسقطت الحرارة جهده سقوطًا إضافيًا غير خطي لا يصح إدخاله في الخط المستقيم. المس الخلية لتتركها ترتاح حتى تبرد ثم أعد هذا التيار بهدوء."," A, but it is excluded from the extraction: it was recorded while the cell was hot from violent discharge, so the heat dropped its voltage by an extra nonlinear amount that cannot be let into the straight line. Touch the cell to let it rest until it cools, then repeat this current gently.");
    else hint.textContent=T("سجّلت القياس ","You recorded run ")+s.runs.length+T(" عند تيار "," at a current of ")+run.I.toFixed(1)+T(" A وجهد طرفي "," A and a terminal voltage of ")+run.V.toFixed(2)+T(" V، وهو محسوب في الاستخراج، وحالة الشحن الآن "," V, and it counts in the extraction, and the state of charge is now ")+Math.round(s.soc*100)+T(" بالمئة. غيّر التيار بسحب ممسحة الحمل للقياس التالي حتى تتعدد نقاط رسمك."," percent. Change the current by dragging the load wiper for the next run so the points of your graph multiply.");
    paint();
  };
  const doRest=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    if(!s.hot||s.connected)return;
    s.hot=false;s.temp=s.Tamb;
    hint.textContent=T("تركت الخلية ترتاح حتى بردت وعادت حرارتها إلى حرارة الغرفة: زال السقوط الحراري الإضافي، والقياسات التالية بهدوء تُحسب في الاستخراج من جديد. أعد التيارات التي فُسدت وهي ساخنة.","You let the cell rest until it cooled and its temperature returned to room temperature: the extra heat sag is gone, and the following gentle runs count in the extraction again. Repeat the currents that were spoiled while it was hot.");
    paint();
  };
  const doCharge=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    if(s.phase!=="discharge"||s.connected||s.recharged)return;
    if(!exNow().ok){hint.textContent=T("الشاحن لا يعمل قبل اكتمال قياسات الاستخراج: أكمل 4 قياسات محسوبة بأربعة تيارات مختلفة والخلية باردة أولًا، فدورة المركم تُختم بالشحن بعد قياس التفريغ لا قبله.","The charger does not work before the extraction runs are complete: complete 4 counted runs at four different currents with the cell cool first, for the accumulator cycle is sealed with charging after the discharge measurement, not before it.");return;}
    s.soc=Math.min(1,s.soc+LAB_LA.CHG);
    s.charges++;s.justCharged=true;
    const cv=laChargeV(s);
    if(s.soc>=0.85){
      s.phase="verify";s.measuring=false;
      hint.textContent=T("ثبّت الشاحن على طرفي الخلية وشحنتها ","You clamped the charger onto the terminals of the cell and charged it ")+s.charges+T(" خطوة: جهد الشحن الذي طبّقه الشاحن نحو "," step: the charging voltage the charger applied was about ")+cv.toFixed(2)+T(" V، أعلى من جهد التفريغ لأنه يدفع التيار عكس اتجاهه الطبيعي ويتغلب على المقاومة الداخلية، وتصاعدت فقاعات غاز الهيدروجين أثناء الشحن، وحالة الشحن الآن "," V, higher than the discharge voltage because it drives the current against its natural direction and overcomes the internal resistance, and hydrogen gas bubbles rose during the charging, and the state of charge is now ")+Math.round(s.soc*100)+T(" بالمئة. المس الهيدروميتر الآن لقياس الكثافة والجهد من جديد وتوثيق صعودهما."," percent. Touch the hydrometer now to measure the density and the voltage again and document their rise.");
    }else{
      hint.textContent=T("ثبّت الشاحن على طرفي الخلية وشحنتها خطوة واحدة: جهد الشحن نحو ","You clamped the charger onto the terminals of the cell and charged it one step: the charging voltage was about ")+cv.toFixed(2)+T(" V وتصاعدت فقاعات الهيدروجين، وحالة الشحن الآن "," V and the hydrogen bubbles rose, and the state of charge is now ")+Math.round(s.soc*100)+T(" بالمئة. المس الشاحن من جديد حتى تبلغ 85 بالمئة على الأقل."," percent. Touch the charger again until it reaches at least 85 percent.");
    }
    paint();
  };
  const recordPost=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    const pA=laRhoDisp(s.soc),pB=laVocDisp(s);
    s.postRho=pA;s.postV=pB;s.measuring=false;s.recharged=true;
    s.phase="discharge";
    hint.textContent=T("وثّقت قراءتي ما بعد الشحن من الشاشتين: الكثافة ","You documented the two post-charge readings from the displays: a density of ")+pA.toFixed(2)+T(" g/cm³ والجهد "," g/cm cubed and a voltage of ")+pB.toFixed(2)+T(" V، وقد صعد الاثنان من جديد مع عودة الحمض إلى الإلكتروليت كما تنبأت التفاعلات العكسية. اكتملت دورة المركم: افتح تبويب «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة»."," V, and both have risen again with the return of the acid to the electrolyte, as the reversed reactions predicted. The accumulator cycle is complete: open the graph and extraction tab and press the finish the experiment and save my result button.");
    paint();
  };
  const fitCell=k=>{
    if(session.finished)return;
    if(b.cur===k)return;
    b.cur=k;
    const s=la2Sample(b);
    hint.textContent=T("ركّبت الخلية ","You fitted cell ")+"ABC"[k]+T(" على المنصة: لكل خلية حالتها وقياساتها ورسمها المحفوظة كما تركتها، وإكمال خلية واحدة يكفي لإنهاء التجربة. حالة هذه الخلية الآن: "," on the bench: every cell keeps its own state, runs and graph exactly as you left them, and completing any one cell is enough to finish the experiment. The state of this cell now: ")+(s.initRho==null?T("لم تُقَس ابتدائيًا بعد","not measured initially yet"):T("حالة شحنها ","its state of charge is ")+Math.round(s.soc*100)+T(" بالمئة وقياساتها المسجلة "," percent and its recorded runs are ")+s.runs.length)+T(".",".");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    const s=la2Sample(b);
    let r=laGenR(),guard=0;
    while(guard++<200&&b.cells.some((c,i)=>i!==b.cur&&Math.abs(c.rTrue-r)<0.010))r=laGenR();
    s.Ef=laGenE();s.rTrue=r;s.Tamb=laGenT();s.temp=s.Tamb;
    s.soc=1;s.load=1.0;s.hot=false;s.measuring=false;s.connected=false;s.curI=null;s.curAbused=false;s.justCharged=false;
    s.initRho=null;s.initV=null;s.runs=[];s.charges=0;s.postRho=null;s.postV=null;s.recharged=false;s.phase="inspect";
    hint.textContent=T("مسحت قياسات هذه الخلية وبدأت من جديد بخلية مشحونة جديدة: المس الهيدروميتر لقياس الكثافة والجهد الابتدائيين أولًا.","You cleared this cell's runs and started afresh with a new charged cell: touch the hydrometer to measure the initial density and voltage first.");
    paint();
  };
  session._laRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#laRedo").onclick=redo;
  q("#laRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const s=la2Sample(b);
    if(s.phase==="inspect"){if(s.measuring)recordInit();else hint.textContent=T("لا تسجيل قبل القياس: المس الهيدروميتر في المشهد فيسحب عينة ويوصّل الفولتميتر، ثم سجّل قراءتي الشاشتين.","No recording before measuring: touch the hydrometer in the scene and it draws a sample and connects the voltmeter, then record the two display readings.");return;}
    if(s.phase==="verify"){if(s.measuring)recordPost();else hint.textContent=T("لا تسجيل قبل القياس: المس الهيدروميتر في المشهد لقياس الكثافة والجهد بعد الشحن، ثم سجّلهما.","No recording before measuring: touch the hydrometer in the scene to measure the density and voltage after charging, then record them.");return;}
    if(s.connected){recordRun();return;}
    hint.textContent=T("لا تسجيل في هذه الخطوة: اسحب ممسحة الحمل إلى التيار الذي تريده ثم اضغط ذراع المفتاح فيبدأ التفريغ، وبعدها سجّل قراءتي الشاشتين.","No recording in this step: drag the load wiper to the current you want, then press the switch arm and the discharge starts, and after that record the two display readings.");
  };
  /* Direct manipulation only: touch a tray cell to fit it, touch
     the hydrometer to draw a sample and connect the voltmeter,
     drag the load wiper along its track (snapping to the stated
     detents) to set the discharge current, press the knife
     switch arm to connect the load, touch the cell to let it
     rest and cool, and touch the charger to charge one step.
     Handlers live on the persistent SVG root and hit-test by
     scene coordinates mapped through the element's own box, so
     they match the drawn positions in every fit mode. Touch
     areas cover each element whole, with its label. */
  const LOADS6=[0.5,1.0,1.5,2.0,2.5,4.0];
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const setLoad=x=>{
    const s=la2Sample(b);
    let best=0,bd=1e9;
    LOADS6.forEach((L,i)=>{const d=Math.abs(x-(520+i*29.6));if(d<bd){bd=d;best=i;}});
    s.load=LOADS6[best];
  };
  const inTray=p=>{if(!(p.y>=26&&p.y<=134))return -1;for(let k=0;k<3;k++){const tx=28+k*82;if(p.x>=tx&&p.x<=tx+76)return k;}return -1;};
  const inHydro=p=>p.x>=26&&p.x<=174&&p.y>=210&&p.y<=402;
  const inCharger=p=>{const s=la2Sample(b);return s.justCharged?(p.x>=290&&p.x<=462&&p.y>=158&&p.y<=208):(p.x>=30&&p.x<=218&&p.y>=412&&p.y<=530);};
  const inCell=p=>p.x>=280&&p.x<=480&&p.y>=196&&p.y<=400;
  const inSwitch=p=>p.x>=318&&p.x<=462&&p.y>=374&&p.y<=438;
  const inWiper=p=>p.x>=500&&p.x<=688&&p.y>=372&&p.y<=430;
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e),s=la2Sample(b);
    const tk=inTray(p);
    if(tk>=0){fitCell(tk);e.preventDefault();return;}
    if(inWiper(p)){
      if(s.phase!=="discharge"||s.connected){hint.textContent=T("ممسحة الحمل تعمل في خطوة ضبط التيار قبل توصيل الحمل فقط، حتى يثبت تيار القياس الواحد من أوله إلى آخره.","The load wiper works in the current setting step before the load is connected only, so that the current of a single run stays fixed from its start to its end.");return;}
      /* The wiper keeps its grab offset (the standing load stands at
         520 + ix x 29.6), so grabbing the track away from the wiper
         never snaps the load (Round 5 drag audit). */
      drag={m:"w",off:p.x-(520+LOADS6.indexOf(la2Sample(b).load)*29.6)};
    }
    else if(inSwitch(p))drag={m:"s"};
    else if(inHydro(p)){doMeasure();return;}
    else if(inCharger(p)){doCharge();return;}
    else if(inCell(p)){
      if(s.hot&&!s.connected)doRest();
      else if(s.connected)hint.textContent=T("التفريغ جارٍ: اضغط «تسجيل القراءة» فيُلتقط تيار الأميتر وجهد الفولتميتر كما يعرضان ويُفصل الحمل.","Discharging is running: press «Record reading» and the ammeter current and the voltmeter voltage are captured exactly as displayed and the load is disconnected.");
      else hint.textContent=T("هذه هي الخلية المركبة: لوحاها وإلكتروليتها وترمومترها ومقياس شحنها عليها. وهي باردة الآن فلا راحة لازمة؛ سخونتها تأتي من التفريغ العنيف بالحمل الثقيل وحده.","This is the fitted cell: its two plates, its electrolyte, its thermometer and its charge gauge are on it. It is cool now, so no rest is needed; its heating comes from violent discharge at the heavy load alone.");
      return;
    }
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||drag.m!=="w")return;
    setLoad(svgPt(e).x-drag.off);paintSoon();
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    /* The release point is applied too, so the final segment of a
       wiper drag is never swallowed. */
    if(drag.m==="w"){setLoad(svgPt(e).x-drag.off);paintSoon();}
    if(drag.m==="s"&&inSwitch(svgPt(e))){
      const s=la2Sample(b);
      if(s.phase==="discharge"&&!s.connected)doConnect();
      else if(s.connected)hint.textContent=T("المفتاح موصّل والتفريغ جارٍ: الفصل يكون بزر «تسجيل القراءة» الذي يلتقط القراءتين ويفصل الحمل معًا.","The switch is connected and discharging is running: disconnecting is done by the «Record reading» button, which captures the two readings and disconnects the load together.");
      else hint.textContent=T("المفتاح لا يعمل قبل القياس الابتدائي: المس الهيدروميتر وسجّل الكثافة والجهد أولًا.","The switch does nothing before the initial measurement: touch the hydrometer and record the density and the voltage first.");
    }
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  paint();
  b15WireTabs(stage,"la",b);
}

/* ---------- Exp 78 readings table, graph and extraction ---------- */
function paintLaData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#laPaneT"),pG=stage.querySelector("#laPaneG");
  if(!pT||!pG)return;
  const b=session.bench,s=la2Sample(b);
  const ex=laExtract(s.runs);
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: على الصينية ثلاث خلايا مركم (أ، ب، ج) لكل منها قوتها الدافعة ومقاومتها الداخلية مختلفتان تستخرجهما بنفسك، وإكمال خلية واحدة يحقق هدف التجربة. القوة الدافعة المقبولة للخلية المشحونة ","The stated bench constants: on the tray there are three accumulator cells (A, B, C), each with its own different EMF and internal resistance that you extract yourself, and completing any one cell achieves the aim of the experiment. The accepted EMF of the charged cell is ")}<b dir="ltr">2.05 V</b>${T("، وكثافة إلكتروليتها "," , and the density of its electrolyte is ")}<b dir="ltr">1.28 g/cm³</b>${T(" مشحونة و"," when charged and ")}<b dir="ltr">1.10 g/cm³</b>${T(" مفرغة، وسعتها "," when discharged, its capacity is ")}<b dir="ltr">36000 C</b>${T("، وكل وصلة تفريغ تدوم "," , and every discharge connection lasts ")}<b dir="ltr">600 s</b>${T("، وتيارات الحمل الهادئة من "," , and the gentle load currents run from ")}<b dir="ltr">0.5 A</b>${T(" إلى "," to ")}<b dir="ltr">2.5 A</b>${T(" والحمل الثقيل "," and the heavy load is ")}<b dir="ltr">4.0 A</b>${T("، والهيدروميتر أصغر تدريج فيه "," , the hydrometer has a least count of ")}<b dir="ltr">0.01 g/cm³</b>${T(" والفولتميتر "," and the voltmeter ")}<b dir="ltr">0.01 V</b>${T(" والأميتر "," and the ammeter ")}<b dir="ltr">0.05 A</b>${T(". القياس المحسوب في الاستخراج هو ما سُجّل والخلية باردة، والمطلوب 4 قياسات محسوبة بأربعة تيارات مختلفة، ثم إعادة الشحن وتسجيل قراءتي ما بعد الشحن. كل القيم في الجدول ملتقطة من الشاشات كما عرضت لحظة التسجيل.",". A run counts in the extraction when it was recorded with the cell cool, and 4 counted runs at four different currents are required, then the recharge and the recording of the two post-charge readings. Every value in the table is captured from the displays exactly as shown at the moment of recording.")}</p>`;
  th+=`<p class="small" style="margin:8px 0 0">${T("الخلايا الثلاث: ","The three cells: ")}${b.cells.map((c,k)=>{
    const e2=laExtract(c.runs);
    return T("الخلية ","Cell ")+"ABC"[k]+(c.initRho==null?T(" لم تُقَس ابتدائيًا بعد"," not measured initially yet"):T(" قياساتها المحسوبة "," its counted runs are ")+e2.gates.counted+(e2.ok&&c.recharged?T(" ودورتها مكتملة ✓"," and its cycle is complete ✓"):e2.ok?T(" والاستخراج مكتمل وبقي الشحن"," and its extraction is complete and the charging remains"):""));
  }).join(T("؛ ","; "))+T(". الجدول والرسم تحت لخلية ",". The table and graph below are for cell ")}${"ABC"[b.cur]}${T(" المركبة الآن."," currently fitted.")}</p>`;
  if(s.initRho!=null)th+=`<p class="small" style="margin:8px 0 0">${T("قراءتاك الابتدائيتان من الهيدروميتر والفولتميتر: الكثافة ","Your two initial readings from the hydrometer and the voltmeter: a density of ")}<b dir="ltr">${s.initRho.toFixed(2)} g/cm³</b>${T(" أي حالة شحن "," , that is a state of charge of ")}<b dir="ltr">${Math.round(Math.max(0,Math.min(1,laSocFromRho(s.initRho)))*100)}%</b>${T("، وجهد الدائرة المفتوحة "," , and an open-circuit voltage of ")}<b dir="ltr">${s.initV.toFixed(2)} V</b>.</p>`;
  else th+=`<p class="small" style="margin:8px 0 0">${T("القياس الابتدائي غير مسجل بعد: قس الكثافة بالهيدروميتر والجهد بالفولتميتر أولًا، فلا تفريغ ولا استخراج قبله.","The initial measurement is not recorded yet: measure the density with the hydrometer and the voltage with the voltmeter first, for there is no discharging and no extraction before it.")}</p>`;
  if(s.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("التيار I (A)","Current I (A)")}</th><th>${T("الجهد الطرفي V (V)","Terminal voltage V (V)")}</th><th>${T("حالة الشحن بعد القياس","State of charge after the run")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${s.runs.map((r,i)=>{
      const st=r.abused?T("مستبعد: سُجّل والخلية ساخنة","Excluded: recorded while the cell was hot"):T("محسوب","Counted");
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.I.toFixed(2)}</td><td dir="ltr">${r.V.toFixed(2)}</td><td dir="ltr">${r.socAfter!=null?Math.round(r.socAfter*100)+"%":""}</td><td>${st}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-della="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات تفريغ بعد: سجّل القياس الابتدائي، ثم اسحب ممسحة الحمل إلى تيار واضغط ذراع المفتاح وسجّل قراءتي التيار والجهد من الشاشتين.","No discharge runs yet: record the initial measurement, then drag the load wiper to a current, press the switch arm, and record the current and voltage readings from the two displays.")}</p>`;
  }
  if(s.recharged)th+=`<p class="small" style="margin:8px 0 0">${T("قراءتا ما بعد الشحن من الهيدروميتر والفولتميتر: الكثافة ","The two post-charge readings from the hydrometer and the voltmeter: a density of ")}<b dir="ltr">${s.postRho.toFixed(2)} g/cm³</b>${T(" والجهد "," and a voltage of ")}<b dir="ltr">${s.postV.toFixed(2)} V</b>${T("، وقد صعد الاثنان عن حالتهما بعد التفريغ كما تنبأت التفاعلات العكسية."," , and both rose from their state after the discharging, as the reversed reactions predicted.")}</p>`;
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: قياسات محسوبة ","Extraction gate status: counted runs ")}${AR(ex.gates.counted)}${T(" بأربعة تيارات مختلفة على الأقل، والمميز منها "," at at least four different currents, of which the distinct ones are ")}${AR(ex.gates.distinct)}${(ex.gates.counted>=4&&ex.gates.distinct>=4)?" ✓":""}${ex.gates.abused?T("، ويوجد قياس مستبعد لأنه سُجّل والخلية ساخنة من تفريغ عنيف"," , and there is a run excluded because it was recorded while the cell was hot from violent discharge"):""}${ex.ok?(s.recharged?T("، وبوابة الشحن مكتملة بقراءتي ما بعد الشحن."," , and the charging gate is complete with the two post-charge readings."):T("، وبوابة الشحن لم تكتمل بعد: أعد شحن الخلية وسجّل قراءتي ما بعد الشحن."," , and the charging gate is not complete yet: recharge the cell and record the two post-charge readings.")):""}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-della]").forEach(bt=>bt.onclick=()=>{s.runs.splice(+bt.dataset.della,1);if(session._laPaint)session._laPaint();else paintLaData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  const plotRuns=s.runs.map(r=>({x:r.I,y:r.V})).filter(p=>p.y>0);
  if(plotRuns.length>=2){
    out+=labPlot12(plotRuns,{prefix:"laG1",aria:T("رسم الجهد الطرفي ضد تيار التفريغ: نقاط من قياساتك والخط المستقيم الذي مقطعه هو القوة الدافعة وميله السالب هو المقاومة الداخلية","Graph of the terminal voltage against the discharge current: points from your runs and the straight line whose intercept is the EMF and whose negative slope is the internal resistance"),xTitle:T("تيار التفريغ I (A)","Discharge current I (A)"),yTitle:T("الجهد الطرفي V (V)","Terminal voltage V (V)"),xMin:0,yMin:0,fit:ex.ok?{slope:ex.slope,inter:ex.E}:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
    if(ex.ok)out+=`<p class="small" style="margin:6px 0 0">${T("الخط المستقيم هو خط أقل المربعات من نقاطك المحسوبة: امتداده إلى التيار صفر يقطع محور الجهد عند القوة الدافعة لأن السقوط الداخلي يختفي بلا تيار، وهبوطه مع التيار هو السقوط على المقاومة الداخلية. والنقاط المنحرفة بوضوح تحت الخط هي قياسات مستبعدة سُجّلت والخلية ساخنة.","The straight line is the least squares line from your counted points: its extension to zero current cuts the voltage axis at the EMF, because the internal drop vanishes with no current, and its fall with the current is the drop across the internal resistance. Points lying clearly below the line are excluded runs recorded while the cell was hot.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 4 قياسات محسوبة بأربعة تيارات مختلفة: قياساتك المحسوبة الآن ","The extraction opens after 4 counted runs at four different currents: your counted runs now are ")}${AR(ex.gates.counted)}${T(" والمميز من تياراتها "," and their distinct currents are ")}${AR(ex.gates.distinct)}${T(". أكمل قياسات هادئة والخلية باردة بتيارات مختلفة حتى تكتمل.",". Complete gentle runs with the cell cool at different currents until they are complete.")}</p>`;
    if(ex.gates.abused){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل ذلك القياس والخلية ساخنة بعد تفريغ عنيف بالحمل الثقيل أو بمواصلة التفريغ قبل أن تبرد، فأسقطت حرارة الخلية جهدها الطرفي سقوطًا إضافيًا غير خطي وسحبت كثافتها إلى أسفل بسرعة، فجاءت نقطته منحرفة تحت خط الجهد ضد التيار بقدر لا يصح معه إدخالها في الاستخراج. إدخال هذا القياس في الخط يكذب المقطع والميل معًا، ولهذا يُستبعد. المطلوب بالضبط: المس الخلية في المشهد فتتركها ترتاح حتى تبرد، ثم أعد قياس التيار المفسد بتفريغ هادئ لا يتجاوز 2.5 A، حتى تحصل على 4 قياسات محسوبة بأربعة تيارات مختلفة.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: that run was recorded while the cell was hot after violent discharge at the heavy load, or by continuing to discharge before it cooled, so the heat of the cell dropped its terminal voltage by an extra nonlinear amount and pulled its density down fast, and its point came out deflected below the voltage against current line by an amount that cannot be allowed into the extraction. Including this run in the line would falsify the intercept and the slope together, so it is excluded. Exactly what is required: touch the cell in the scene and let it rest until it cools, then repeat the spoiled current with a gentle discharge not exceeding 2.5 A, until you have 4 counted runs at four different currents.")}</p>`;
    }
    if(s.runs.length)out+=`<button class="btn amber block" id="laRedo2" style="margin-top:10px;min-height:52px">${T("مسح قياسات هذه الخلية والبدء من جديد","Clear this cell's runs and start afresh")}</button>`;
  }else if(!s.recharged){
    out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط الجهد ضد التيار من نقاطك المحسوبة بأقل المربعات","The slope of the voltage against current line from your counted points, by least squares")}</span><b dir="ltr">${ex.slope.toFixed(3)} V/A</b></div>
     <div class="lab-xrow"><span>${T("المقاومة الداخلية المستخرجة r تساوي سالب الميل","The extracted internal resistance r equals the negative of the slope")}</span><b dir="ltr">${ex.r.toFixed(3)} Ω</b></div>
     <div class="lab-xrow"><span>${T("مقطع الخط عند التيار صفر، وهو القوة الدافعة الكهربائية المستخرجة","The intercept of the line at zero current, which is the extracted EMF")}</span><b dir="ltr">${ex.E.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة للقوة الدافعة لخلية الرصاص المشحونة","The accepted EMF of a charged lead cell")}</span><b dir="ltr">2.05 V</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في القوة الدافعة","Your percentage error in the EMF")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>`;
    out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الشحن قبل الإنهاء: استخراجك مكتمل، لكن دورة المركم لا تكتمل بالتفريغ وحده. المطلوب بالضبط: ارجع إلى المشهد والمس الشاحن مرة أو أكثر حتى ترتفع حالة الشحن إلى 85 بالمئة على الأقل، ثم المس الهيدروميتر وقس الكثافة والجهد بعد الشحن وسجّلهما بزر «تسجيل القراءة»، فيظهر زر الإنهاء هنا.","The charging gate before finishing: your extraction is complete, but the cycle of an accumulator is not completed by discharging alone. Exactly what is required: return to the scene and touch the charger once or more until the state of charge rises to at least 85 percent, then touch the hydrometer, measure the density and the voltage after charging and record them with the «Record reading» button, and the finish button will appear here.")}</p>`;
    if(s.runs.length)out+=`<button class="btn amber block" id="laRedo2" style="margin-top:10px;min-height:52px">${T("مسح قياسات هذه الخلية والبدء من جديد","Clear this cell's runs and start afresh")}</button>`;
  }else{
    out+=`<div class="lab-extract">
     ${ex.counted.map((r,k)=>`<div class="lab-xrow"><span>${T("الخطوة ","Step ")}${AR(k+1)}${T(": القياس "," : run ")}${AR(r.i+1)}${T(" عند تيار "," at a current of ")}${r.I.toFixed(2)}${T(" A، نقطته في الرسم هي التيار نفسه والجهد الطرفي الذي سجّلته من الشاشة"," A, its point on the graph is the current itself and the terminal voltage you recorded from the display")}</span><b dir="ltr">(${r.I.toFixed(2)} A , ${r.V.toFixed(2)} V)</b></div>`).join("")}
     <div class="lab-xrow"><span>${T("ميل خط أقل المربعات عبر نقاطك المحسوبة","The slope of the least squares line through your counted points")}</span><b dir="ltr">${ex.slope.toFixed(3)} V/A</b></div>
     <div class="lab-xrow"><span>${T("المقاومة الداخلية المستخرجة r تساوي سالب الميل","The extracted internal resistance r equals the negative of the slope")}</span><b dir="ltr">${ex.r.toFixed(3)} Ω</b></div>
     <div class="lab-xrow"><span>${T("مقطع الخط عند التيار صفر، وهو القوة الدافعة الكهربائية المستخرجة","The intercept of the line at zero current, which is the extracted EMF")}</span><b dir="ltr">${ex.E.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة للقوة الدافعة لخلية الرصاص المشحونة","The accepted EMF of a charged lead cell")}</span><b dir="ltr">2.05 V</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في القوة الدافعة","Your percentage error in the EMF")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("الكثافة والجهد بعد الشحن من قراءتيك الموثقتين","The density and voltage after charging, from your two documented readings")}</span><b dir="ltr">${s.postRho.toFixed(2)} g/cm³ , ${s.postV.toFixed(2)} V</b></div>
   </div>`;
    const score=Math.max(0,Math.min(100,Math.round(100-8*ex.err)));
    out+=`<button class="btn primary block" id="laFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pG.innerHTML=out;
    const fb=pG.querySelector("#laFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows78=ex.counted.map(r=>[+r.I.toFixed(2),+r.V.toFixed(2)]);window.LAB_REPORT={n:78,rows:rows78,cols:{a:["تيار التفريغ I (A)","Discharge current I (A)"],b:["الجهد الطرفي V (V)","Terminal voltage V (V)"]},meta:{runs:ex.counted.length,r:+ex.r.toFixed(3),rho0:s.initRho,rhoPost:s.postRho,cell:"ABC"[b.cur]},graph:{pts:rows78},result:{sym:"ℰ",value:ex.E,unit:"V",accepted:2.05,errPct:ex.err}};}catch(e){}
      const explain=T(
        "قست القوة الدافعة الكهربائية والمقاومة الداخلية لخلية مركم رصاصي حمضي بيدك على الخلية "+"ABC"[b.cur]+": كثافة الإلكتروليت ابتداءً من الهيدروميتر "+AR(s.initRho.toFixed(2))+" g/cm³ وجهد الدائرة المفتوحة "+AR(s.initV.toFixed(2))+" V، ثم فرّغت الخلية عند تيارات ضبطتها بممسحة الحمل بنفسك وسجّلت "+AR(ex.counted.length)+" قياسات محسوبة رسمت خط جهد ضد تيار ميله "+AR(ex.slope.toFixed(3))+" V/A فكانت المقاومة الداخلية "+AR(ex.r.toFixed(3))+" Ω ومقطعه عند التيار صفر "+AR(ex.E.toFixed(2))+" V، بنسبة خطأ "+AR(ex.err.toFixed(2))+" بالمئة عن المقبول 2.05 V، ثم أعدت شحن الخلية فوثّقت صعود الكثافة إلى "+AR(s.postRho.toFixed(2))+" g/cm³ والجهد إلى "+AR(s.postV.toFixed(2))+" V. الدرس: الجهد الطرفي تحت الحمل أصغر من القوة الدافعة دائمًا بالسقوط على المقاومة الداخلية، والقوة الدافعة تُستخرج من مقطع الخط لا من قراءة واحدة تحت الحمل، وكثافة الإلكتروليت مقياس صادق لحالة الشحن لأن التفريغ يستهلك الحمض والشحن يعيده، والتفريغ العنيف يسخن الخلية فيكذب قياساتها حتى تبرد.",
        "You measured the electromotive force and the internal resistance of a lead-acid accumulator cell by hand on cell "+"ABC"[b.cur]+": an initial electrolyte density from the hydrometer of "+s.initRho.toFixed(2)+" g/cm cubed and an open-circuit voltage of "+s.initV.toFixed(2)+" V, then you discharged the cell at currents you set yourself with the load wiper and recorded "+ex.counted.length+" counted runs that drew a voltage against current line of slope "+ex.slope.toFixed(3)+" V/A, so the internal resistance was "+ex.r.toFixed(3)+" ohm and its intercept at zero current "+ex.E.toFixed(2)+" V, an error of "+ex.err.toFixed(2)+" percent against the accepted 2.05 V, then you recharged the cell and documented the density rising to "+s.postRho.toFixed(2)+" g/cm cubed and the voltage to "+s.postV.toFixed(2)+" V. The lesson: the terminal voltage under load is always smaller than the EMF by the drop across the internal resistance, the EMF is extracted from the intercept of the line and not from a single reading under load, the density of the electrolyte is an honest measure of the state of charge because discharging consumes the acid and charging restores it, and violent discharge heats the cell and falsifies its measurements until it cools.");
      completeExp(session.exp,score,explain);
    };
    return;
  }
  pG.innerHTML=out;
  const rb=pG.querySelector("#laRedo2");
  if(rb)rb.onclick=()=>{if(session._laRedo)session._laRedo();};
}

/* ---------- Exp 78 extraction, calc and gate mirror ----------
   Added by the Lab System V2 conversion for the workspace
   shell, the Orbi guidance strip and tests. They only read
   the bench state; the shipped extraction above is unchanged
   and is what extract runs on the fitted cell's own runs. */
function laExtractBench(b){
  const s=la2Sample(b);
  const ex=laExtract(s.runs);
  ex.cell=b.cur;ex.recharged=!!s.recharged;
  return ex;
}
function laCalcOf(b){
  const s=la2Sample(b);
  const ex=laExtract(s.runs);
  return {cur:b.cur,phase:s.phase,measuring:!!s.measuring,connected:!!s.connected,
    hot:!!s.hot,load:s.load,curI:s.curI,curAbused:!!s.curAbused,
    soc:s.soc,temp:s.temp,justCharged:!!s.justCharged,charges:s.charges,
    initRho:s.initRho,initV:s.initV,postRho:s.postRho,postV:s.postV,
    recharged:!!s.recharged,
    dispRho:s.measuring?laRhoDisp(s.soc):null,
    dispV:s.measuring?laVocDisp(s):(s.connected?laTermV(s,s.curI):null),
    dispI:s.connected?s.curI:null,
    runs:s.runs.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    excluded:ex.excluded.length,ok:ex.ok,
    E:ex.ok?ex.E:null,r:ex.ok?ex.r:null,slope:ex.ok?ex.slope:null,err:ex.ok?ex.err:null,
    cells:b.cells.map(function(c,k){
      const e2=laExtract(c.runs);
      return {k:k,init:c.initRho!=null,runs:c.runs.length,
        counted:e2.gates.counted,distinct:e2.gates.distinct,
        excluded:e2.excluded.length,ok:!!e2.ok,recharged:!!c.recharged,
        done:!!(e2.ok&&c.recharged)};
    })};
}
/* The shipped record gate, pure: mirrors, in the shipped
   order, what a press of the Record reading button does at
   the bench's current state, and returns the name of the gate
   that would refuse to record (or null when the press lands
   the initial readings, a discharge run or the post-charge
   readings). It computes with the bench state only and names
   gates only. */
function laGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  const s=la2Sample(b);
  if(s.phase==="inspect"&&!s.measuring)return "measure";
  if(s.phase==="verify"&&!s.measuring)return "measurePost";
  if(s.phase==="discharge"&&!s.connected)return "connect";
  return null;
}

/* ---------- Exp 78 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[78]=buildLaBench;
window.ORB_LAB_78={meta:{id:78,engine:"1.0"},
  mount:function(session){return buildLaBench(session);},
  paintData:function(session){return paintLaData(session);},
  extract:laExtractBench,calc:laCalcOf,gateKey:laGateKey};
