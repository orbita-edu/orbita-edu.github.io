/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 23 (friction: the
   coefficients of static friction mus and kinetic friction muk
   of a chosen surface extracted from the slopes of the two best
   fit lines through the origin of the friction forces against
   the normal force N, the block dragged by the learner's own
   hand in the scene, the static peak and the steady kinetic
   value read off the spring force meter's needle and its red
   peak-hold marker, and the total mass stamped from the dial
   balance reading of the block alone plus the stamped slotted
   masses). This file is the bench code that used to live inline
   in index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 23; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line is composed as the batch standard three
   short lines (Step / Recorded / Next), every value still read
   from the same bench state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[23] = buildFricBench) and publishes
   window.ORB_LAB_23 = { meta: { id: 23, engine: "1.0" }, mount,
   paintData, extract, scene, FRIC }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 21
   and Exp 22 splits: the LAB_DEFS[23] descriptor, with its
   init and instructions (platform registry data; its init
   reads LAB_FRIC, fricJitterPairs and fricPairOK, which
   therefore stay in the monolith as the generator source the
   descriptor itself runs on, and the loader wraps
   startBenchLab so this module exists before any bench is
   built), the theory, quiz and numeric content for experiment
   23, and the fs23 workspace shell, accordion prep contract
   and prediction, free play, sound and Orbi guidance blocks,
   which read this module's functions at run time behind their
   existing typeof guards, exactly as the fs22 shell reads its
   module's functions. Shared pieces that stay in the monolith:
   LAB_FRIC with fricTrueForces, fricJitterPairs, fricPairOK
   and FRIC_ADMIT_PCT (the session generator source, read by
   LAB_DEFS[23].init in the monolith and by this module's bench
   at run time); LAB_INSTRUMENTS, the platform instrument
   registry (its dial balance among it), likewise stays in the
   monolith as registry data, together with the shared bench
   plumbing the builder calls at run time (b15TabsHTML,
   b15WireTabs, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, T, AR, LANG,
   LAB_SESSION). No friction helper (fricTraySVG, fricSceneSVG,
   fricMeterSVG, buildFricBench, paintFricData) is called
   directly by any other experiment's bench; the only readers
   outside this module are Experiment 23's own fs23 shell and
   its Orbi guidance blocks in index.html, at run time behind
   their typeof guards, so nothing else had to stay behind for
   other benches. The pure fricExtract below mirrors, formula
   for formula, the gate and the fits the bench itself applies
   inside paintFricData (four distinct added masses for one
   surface, the through-origin least squares slopes
   sum(N f)/sum(N squared) for both series, the score from the
   mean of the two percentage errors against the surface's
   accepted pair when that pair is passed in), so tests can
   drive the extraction without a DOM; the bench's own paint
   path remains the one that runs for the learner.
   ===================================================================== */
"use strict";
/* One sliding tray assembly: a steel tray with a pull handle,
   the surface slab in its material, the wooden block with its
   eye screw, and the stamped slotted masses stacked on the
   block's pin. With withIds set (the settled tray) the block
   group and the cord carry the ids the pull loop drives, and
   the cord runs to the force meter's end cap at the right. */
function fricTraySVG(sk,added,withIds,dragHL,slidePx){
  const sl=withIds?(slidePx||0):0;
  let slab="";
  if(sk==="wood"){
    slab=`<rect x="21" y="130" width="318" height="18" fill="url(#fricWoodSlabG)" stroke="var(--ink)" stroke-width="1"/>`;
    for(let x=74;x<339;x+=53)slab+=`<line x1="${x}" y1="131" x2="${x}" y2="147" stroke="#5f3d17" stroke-width="1.4" opacity=".55"/>`;
    slab+=`<path d="M30 137 q30 -3 62 0 M120 142 q34 -3 70 0 M215 136 q30 3 58 0 M285 142 q22 -2 44 0" fill="none" stroke="#5f3d17" stroke-width="1" opacity=".35"/>`;
  }else if(sk==="glass"){
    slab=`<rect x="21" y="130" width="318" height="18" fill="url(#fricGlassG)" stroke="var(--ink)" stroke-width="1"/>
    <polygon points="36,133 168,133 118,145 26,145" fill="#ffffff" opacity=".38"/>
    <line x1="21" y1="146" x2="339" y2="146" stroke="#5d7d90" stroke-width="1.4" opacity=".6"/>`;
  }else{
    slab=`<rect x="21" y="130" width="318" height="18" fill="url(#fricRoughG)" stroke="var(--ink)" stroke-width="1"/>`;
    let zz="M21 130";for(let x=29;x<=339;x+=8)zz+=` L${x-4} 126 L${x} 130`;
    slab+=`<path d="${zz}" fill="none" stroke="#3c372f" stroke-width="1.6"/>`;
    for(let x=34;x<332;x+=17)slab+=`<line x1="${x}" y1="146" x2="${x+8}" y2="134" stroke="#3c372f" stroke-width="1.3" opacity=".6"/>`;
  }
  let masses="";
  const nDisc=Math.round(added/200);
  if(nDisc>0){
    masses=`<rect x="89" y="60" width="3.4" height="36" fill="url(#fricSteelG)" stroke="var(--ink)" stroke-width=".7"/><circle cx="90.7" cy="60" r="2.8" fill="url(#fricMassG)" stroke="var(--ink)" stroke-width=".8"/>`;
    for(let i=0;i<nDisc;i++){
      const y=96-10*(i+1);
      masses+=`<rect x="68" y="${y}" width="46" height="10" rx="3" fill="url(#fricMassG)" stroke="var(--ink)" stroke-width="1"/><line x1="114" y1="${y+5}" x2="93" y2="${y+5}" stroke="var(--ink)" stroke-width="1.4" opacity=".55"/><text x="79" y="${y+7.6}" font-size="7.5" fill="#e8ecf0" text-anchor="middle">200</text>`;
    }
  }
  return `
   <ellipse cx="180" cy="200" rx="158" ry="5" fill="#000" opacity=".10"/>
   <rect x="14" y="160" width="332" height="9" rx="3" fill="url(#fricSteelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="14" y="148" width="332" height="12" rx="3" fill="url(#fricSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
   <rect class="pp-shade" x="16" y="150" width="328" height="3.4" rx="1.7"/>
   <rect x="14" y="122" width="7" height="38" fill="url(#fricSteelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="339" y="120" width="13" height="42" rx="5" fill="url(#fricSteelG)" stroke="var(--ink)" stroke-width="1.1"/>
   <line x1="343" y1="128" x2="343" y2="154" stroke="#5d646a" stroke-width="1.6" opacity=".8"/>
   <line x1="348" y1="128" x2="348" y2="154" stroke="#5d646a" stroke-width="1.6" opacity=".8"/>
   ${slab}
   <g ${withIds?`id="fricBlock" transform="translate(${sl.toFixed(1)} 0)"`:""}>
     ${withIds&&dragHL?`<rect x="49" y="47" width="88" height="90" rx="8" fill="none" stroke="var(--amber)" stroke-width="2.6"/>`:""}
     ${masses}
     <rect x="58" y="96" width="66" height="34" rx="2" fill="url(#fricBlockG)" stroke="var(--ink)" stroke-width="1.2"/>
     <rect class="pp-shade" x="60" y="98" width="62" height="5" rx="2"/>
     <path d="M62 108 q28 -4 58 0 M62 118 q30 3 58 -1 M62 125 q26 -3 56 1" fill="none" stroke="#6e4416" stroke-width="1.1" opacity=".45"/>
     <line x1="118" y1="99" x2="118" y2="127" stroke="#6e4416" stroke-width="1" opacity=".4"/>
     <rect class="ins-metal" x="124" y="109.5" width="5" height="7" rx="1"/>
     <circle cx="133" cy="113" r="3.6" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
   </g>
   ${withIds?`<line id="fricCord" x1="${(137+sl).toFixed(1)}" y1="113" x2="318" y2="113" stroke="var(--ink)" stroke-width="2"/>
   <path d="M318 113 q-7 -7 -12 -1" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <rect x="318" y="102" width="17" height="22" rx="3" fill="url(#fricMassG)" stroke="var(--ink)" stroke-width="1.1"/>
   <line x1="322" y1="106" x2="322" y2="120" stroke="#c7d0d8" stroke-width="1.4" opacity=".7"/>`:""}`;
}
function fricSceneSVG(b){
  let inner="";
  if(b.trayBusy&&b.trayFrom){
    const p=b.trayP||0;
    inner=`<g transform="translate(${Math.round(p*400)} 0)">${fricTraySVG(b.trayFrom,b.added,false)}</g><g transform="translate(${Math.round((p-1)*400)} 0)">${fricTraySVG(b.surf,b.added,false)}</g>`;
  }else{
    inner=fricTraySVG(b.surf,b.added,true,!!b.dragBlock,b.slide||0)+`<rect id="fricTrayHit" x="8" y="116" width="344" height="58" fill="#ffffff" opacity="0" role="button" aria-label="${T("صينية الأسطح: المسها لزلق السطح التالي إلى مكانه","The surface tray: tap it to slide the next surface in")}" style="cursor:pointer"/>`;
  }
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("قالب خشبي عليه كتل مشقوقة مختومة على سطح في صينية منزلقة، يُسحب بحبل إلى مقياس قوة","A wooden block with stamped slotted masses on a surface in a sliding tray, pulled by a cord toward a force meter")}">
   <defs>
    <linearGradient id="fricSteelG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dde2e6"/><stop offset=".5" stop-color="#9aa2a8"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
    <linearGradient id="fricWoodSlabG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bd8c4e"/><stop offset="1" stop-color="#8a5a2b"/>
    </linearGradient>
    <linearGradient id="fricBlockG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d3a566"/><stop offset="1" stop-color="#a06a34"/>
    </linearGradient>
    <linearGradient id="fricGlassG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d8ecf6" stop-opacity=".92"/><stop offset="1" stop-color="#9db8c8" stop-opacity=".92"/>
    </linearGradient>
    <linearGradient id="fricRoughG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d7466"/><stop offset="1" stop-color="#554d43"/>
    </linearGradient>
    <linearGradient id="fricMassG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#79828a"/><stop offset="1" stop-color="#3f4449"/>
    </linearGradient>
   </defs>
   <rect class="pp-bench" x="8" y="200" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="207" width="344" height="9"/>
   ${inner}
   <text class="ins-num-sm" x="180" y="190" text-anchor="middle">${LANG==="en"?LAB_FRIC.surfaces[b.surf].en:LAB_FRIC.surfaces[b.surf].ar}</text>
  </svg>`;
}
/* The Exp 23 force meter: the kit spring force meter drawing
   (same scale geometry, read once from LAB_FRIC.METER) plus a
   red peak-hold marker, the drag pointer of a real spring
   balance: it travels with the needle while the force climbs
   and stays at the highest value reached, so after a pull the
   static peak stands displayed next to the needle's steady
   kinetic value. F and peak are shown at the meter's 0.1 N
   granularity, exactly the values the record stamps. */
function fricMeterSVG(F,peak){
  const M=LAB_FRIC.METER;
  const Fd=Math.round(F*10)/10,Pd=Math.round(peak*10)/10;
  const xOf=v=>M.X0+v*M.PPN;
  let ticks="";
  for(let d=0;d<=100;d++){
    const v=d/10,x=xOf(v),len=d%10===0?14:(d%5===0?10:6);
    ticks+=`<line class="${d%10===0?"ins-tick-l":"ins-tick"}" x1="${x.toFixed(1)}" y1="46" x2="${x.toFixed(1)}" y2="${(46+len).toFixed(1)}"/>`;
    if(d%10===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="36" text-anchor="middle">${v}</text>`;
  }
  const px=xOf(Fd);
  const sx=24,ex=Math.max(sx+34,px-16);
  let pts=sx+",94";
  for(let i=1;i<16;i++){const x=sx+(ex-sx)*i/16;pts+=" "+x.toFixed(1)+","+(i%2?84:104);}
  pts+=" "+ex.toFixed(1)+",94";
  const pk=Pd>0?`<line x1="${xOf(Pd).toFixed(1)}" y1="44" x2="${xOf(Pd).toFixed(1)}" y2="122" stroke="var(--red)" stroke-width="2.4"/><polygon points="${(xOf(Pd)-5).toFixed(1)},44 ${(xOf(Pd)+5).toFixed(1)},44 ${xOf(Pd).toFixed(1)},52" fill="var(--red)"/>`:"";
  return `<svg viewBox="0 0 360 162" role="img" aria-label="${T("مقياس قوة زنبركي أفقي بتدريج نيوتن ومؤشر منزلق ومؤشر قمة أحمر يثبت عند أعلى قوة","A horizontal spring force meter with a newton scale, a sliding pointer and a red peak marker that holds the highest force")}">
    <rect class="ins-plate" x="14" y="42" width="332" height="84" rx="10"/>
    ${ticks}
    <text class="ins-unit" x="330" y="36" text-anchor="end">N</text>
    <rect class="ins-metal" x="18" y="86" width="10" height="16" rx="2"/>
    <polyline points="${pts}" fill="none" stroke="var(--ink)" stroke-width="2"/>
    <line x1="${(px-16).toFixed(1)}" y1="94" x2="${px.toFixed(1)}" y2="94" stroke="var(--ink)" stroke-width="2"/>
    <rect class="ins-metal" x="${(px-5).toFixed(1)}" y="80" width="10" height="28" rx="2"/>
    ${pk}
    <line class="ins-needle" x1="${px.toFixed(1)}" y1="46" x2="${px.toFixed(1)}" y2="120"/>
    <line x1="${px.toFixed(1)}" y1="94" x2="338" y2="94" stroke="var(--ink)" stroke-width="2"/>
    <path d="M338 94 q10 -8 14 0 q-4 8 -14 0" fill="none" stroke="var(--ink)" stroke-width="2"/>
    <text class="ins-lc" x="180" y="152" text-anchor="middle">LC = 0.1 N${Pd>0?T(" · المؤشر الأحمر يثبت عند القمة"," · the red marker holds the peak"):""}</text>
  </svg>`;
}
function buildFricBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.tab===undefined)b.tab="t";
  if(b.held===undefined)b.held=null;
  if(b.peak===undefined)b.peak=0;
  if(b.dragBlock===undefined)b.dragBlock=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سطح التجربة:","Experiment surface:")}</p>
   <div class="lab-matrow" id="fricSurfs"></div>
   <p class="small" style="margin:0 0 6px">${T("الكتلة المضافة على القالب:","Added mass on the block:")}</p>
   <div class="lab-matrow" id="fricAdded"></div>
   <p class="small" style="margin:0 0 10px">${T("عجلة الجاذبية المعلنة ","Stated gravitational acceleration ")}<b dir="ltr">g = ${LAB_FRIC.g} m/s²</b>${T(" · قوة التماس العمودية N تساوي الكتلة الكلية في g."," · the normal force N equals the total mass times g.")}</p>
   <div class="lab-duo">
     <div>
       <div id="fricBal"></div>
       <p class="small" style="margin:4px 0 0">${T("الميزان يزن القالب وحده؛ الكتل المشقوقة على القالب مختومة بقيمها، فالكتلة الكلية هي قراءة الميزان زائد القيمة المختومة.","The balance weighs the block alone; the slotted masses on the block are stamped with their values, so the total mass is the balance reading plus the stamped value.")}</p>
     </div>
     <div>
       <p class="small" id="fricState" style="margin-top:2px"></p>
       <p class="small" id="fricRead" style="margin-top:6px"></p>
     </div>
   </div>
   <div class="lab-scene" id="fricScene" dir="ltr" style="margin-top:10px"></div>
   <p class="small" id="fricTrayNote" style="margin-top:8px"></p>
   <div class="lab-scene" id="fricMeter" dir="ltr" style="margin-top:10px"></div>
   <button class="btn amber block" id="fricRecord" style="margin-top:12px;min-height:52px">${T("تسجيل الصف","Record row")}</button>
   <p class="small lab-hint" id="fricHint"></p>
   ${b15TabsHTML("fr")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#fricHint");
  const totalMassG=()=>b.baseMass+b.added;
  /* A pull lives entirely in bench state: b.F is the force the
     meter needle stands at, b.peak the red peak marker, b.slide
     the block's slide in scene units, and b.held the pair of
     readings held standing after a completed drag. Any change
     of surface or added mass clears the pull state, so a row
     can only ever carry the surface and mass it was measured
     at. */
  const clearPull=()=>{b.F=0;b.slide=0;b.peak=0;b.held=null;};
  /* Surface changes run through the sliding tray: the tray
     carries the current surface out and the chosen one in, and
     while it is mid-change the block cannot be dragged.
     Starting a slide also voids any held readings. */
  const setSurface=k=>{
    if(drag||b.trayBusy||k===b.surf)return;
    b.trayFrom=b.surf;b.surf=k;b.trayBusy=true;b.trayT0=performance.now();b.trayP=0;
    clearPull();paintAll();
    hint.textContent=T("الصينية تنزلق: انتظر حتى تستقر على السطح الجديد قبل الشد.","The tray is sliding: wait until it settles on the new surface before pulling.");
  };
  const paintChips=()=>{
    const w=q("#fricSurfs");if(!w)return;
    w.innerHTML=Object.keys(LAB_FRIC.surfaces).map(k=>`<button type="button" class="lab-chip${k===b.surf?" on":""}" data-surf="${k}">${LANG==="en"?LAB_FRIC.surfaces[k].en:LAB_FRIC.surfaces[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-surf]").forEach(x=>{x.onclick=()=>setSurface(x.dataset.surf);});
    const a=q("#fricAdded");if(!a)return;
    a.innerHTML=LAB_FRIC.added.map(v=>`<button type="button" class="lab-chip${v===b.added?" on":""}${session.rows.some(r=>r.surf===b.surf&&r.added===v)?" done":""}" data-add="${v}">${v} g</button>`).join("");
    a.querySelectorAll("button[data-add]").forEach(x=>{x.onclick=()=>{if(drag||b.trayBusy)return;b.added=+x.dataset.add;clearPull();paintAll();};});
  };
  const paintScene=()=>{
    const bal=q("#fricBal"),sc=q("#fricScene"),mt=q("#fricMeter");if(!bal||!sc||!mt)return;
    bal.innerHTML=LAB_INSTRUMENTS.balance(b.baseMass);
    sc.innerHTML=fricSceneSVG(b);
    mt.innerHTML=fricMeterSVG(b.F,b.peak);
  };
  /* During a drag only the meter, the block transform and the
     state line move; the rest of the bench is not repainted. */
  const paintPull=()=>{
    const mt=q("#fricMeter");if(mt)mt.innerHTML=fricMeterSVG(b.F,b.peak);
    const sc=q("#fricScene");
    if(sc){
      const blk=sc.querySelector("#fricBlock"),cord=sc.querySelector("#fricCord");
      if(blk)blk.setAttribute("transform","translate("+b.slide.toFixed(1)+" 0)");
      if(cord)cord.setAttribute("x1",(137+b.slide).toFixed(1));
    }
    paintState();
  };
  const paintState=()=>{
    const st=q("#fricState"),rd=q("#fricRead");if(!st||!rd)return;
    /* Stage card, three short lines (Step / Recorded / Next),
       the batch standard of the Lab System V2 conversions: text
       composition only, every value still read from the same
       bench state and the same session rows as before. */
    const sn23=LANG==="en"?LAB_FRIC.surfaces[b.surf].en:LAB_FRIC.surfaces[b.surf].ar;
    const dist23=new Set(session.rows.filter(r=>r.surf===b.surf).map(r=>r.added)).size;
    const step23=b.trayBusy
      ?T("الصينية تنزلق بين سطحين.","the tray is sliding between two surfaces.")
      :drag&&!drag.slipped
      ?T("بتشد والقالب ساكن بعد والقوة تصعد على المقياس.","you are pulling, the block is still at rest and the force is climbing on the meter.")
      :drag
      ?T("القالب ينساب مع سحبك عند القوة الحركية الثابتة.","the block is sliding with your drag at the steady kinetic force.")
      :b.held
      ?T("القراءتان واقفتان على المقياس: المؤشر عند الحركية والمؤشر الأحمر عند قمة الساكنة.","the two readings stand on the meter: the pointer at the kinetic value and the red marker at the static peak.")
      :T("القالب جاهز على السطح.","the block is ready on the surface.");
    const next23=b.trayBusy
      ?T("انتظر حتى تستقر الصينية على السطح الجديد قبل الشد.","Wait until the tray settles on the new surface before pulling.")
      :drag&&!drag.slipped
      ?T("واصل السحب حتى ينزلق القالب.","Keep dragging until the block slips.")
      :drag
      ?T("اترك القالب ينساب مسافة واضحة ثم أفلته لتثبت القراءتان.","Let the block slide a clear distance, then release it so the two readings stand held.")
      :b.held
      ?T("اضغط «تسجيل الصف» لختم القراءتين مع الكتلة الكلية، أو اسحب من جديد لإعادة الشد.","Press Record row to stamp the two readings with the total mass, or drag again to repeat the pull.")
      :T("اسحب القالب نفسه في المشهد إلى اليمين حتى ينزلق وينساب، ثم أفلته بعد انسياب واضح.","Drag the block itself in the scene to the right until it slips and slides, then release it after a clear slide.");
    st.textContent=T("الخطوة: ","Step: ")+sn23+T(" · كتلة مضافة "," · added mass ")+b.added+" g"+T(" · "," · ")+step23
      +"\n"+T("اتسجل: صفوف ","Recorded: rows ")+session.rows.length+T(" · كتل مختلفة لهذا السطح "," · distinct masses for this surface ")+dist23+"/4"
      +"\n"+T("اللي جاي: ","Next: ")+next23;
    rd.textContent=T("الكتلة الكلية m = قراءة الميزان (القالب) ","Total mass m = balance reading (block) ")+b.baseMass+" g + "+T("الكتلة المضافة المختومة ","stamped added mass ")+b.added+" g = "+totalMassG()+" g"+(b.held?T(" · القراءتان الواقفتان: الساكنة "," · held readings: static ")+b.held.Fs.toFixed(1)+" N"+T(" والحركية "," and kinetic ")+b.held.Fk.toFixed(1)+" N":"");
    const nt=q("#fricTrayNote");
    if(nt){
      const sn=LANG==="en"?LAB_FRIC.surfaces[b.surf].en:LAB_FRIC.surfaces[b.surf].ar;
      if(b.trayBusy){
        const so=b.trayFrom?(LANG==="en"?LAB_FRIC.surfaces[b.trayFrom].en:LAB_FRIC.surfaces[b.trayFrom].ar):"";
        nt.textContent=T("الصينية في منتصف التبديل: سطح "+so+" يخرج وسطح "+sn+" يدخل. لا يمكن شد القالب حتى تستقر الصينية.","The tray is mid-change: the "+so+" surface is sliding out and the "+sn+" surface is sliding in. The block cannot be pulled until the tray settles.");
      }else{
        nt.textContent=T("الصينية مستقرة على سطح "+sn+": المس الصينية في المشهد، أو استخدم شرائح الأسطح، لزلق سطح آخر إلى مكانه. كل صف مسجل يحمل السطح الذي قيس عليه.","The tray is settled on the "+sn+" surface: tap the tray in the scene, or use the surface chips, to slide another surface in. Every recorded row carries the surface it was measured on.");
      }
    }
  };
  const paintAll=()=>{paintChips();paintScene();paintState();paintFricData(session);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fricRecord").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(drag){hint.textContent=T("أفلت القالب أولًا حتى تثبت القراءتان على المقياس، ثم سجّل.","Release the block first so the two readings stand held on the meter, then record.");return;}
    if(b.trayBusy){hint.textContent=T("الصينية ما زالت تنزلق: انتظر حتى تستقر قبل التسجيل.","The tray is still sliding: wait until it settles before recording.");return;}
    if(!b.held){hint.textContent=T("لا قراءات واقفة لتسجيلها: اسحب القالب بيدك حتى ينزلق وينساب مسافة واضحة، وأفلته فتثبت قمة المقياس وقيمته المستقرة، ثم سجّل الصف.","No held readings to record: drag the block by hand until it slips and slides a clear distance, release it so the meter peak and steady value stand held, then record the row.");return;}
    /* The row stamps the standing displayed values only: the
       total mass from the balance's standing reading plus the
       stamped added mass, and the two forces exactly as the
       meter's needle and red peak marker stand (both already
       at the meter's 0.1 N granularity from fricTrueForces).
       N is stored rounded once to 0.01 N, the precision the
       table displays, so the table, the graph and the
       extraction all work on exactly the numbers shown. */
    const mG=totalMassG(),mKg=mG/1000;
    const row={surf:b.surf,added:b.added,m:mKg,N:Math.round(mKg*LAB_FRIC.g*100)/100,Fs:b.held.Fs,Fk:b.held.Fk};
    const ix=session.rows.findIndex(rw=>rw.surf===row.surf&&rw.added===row.added);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    clearPull();
    paintAll();
    hint.textContent=T("سُجل الصف في الجدول من القراءات الواقفة. غيّر الكتلة المضافة واسحب من جديد.","Row recorded in the table from the standing readings. Change the added mass and drag again.");
  };
  /* Direct manipulation on the scene: handlers live on the
     persistent scene container and hit-test by coordinates
     converted through the letterbox-aware svgPt (meet scale
     plus centred offsets), so taps and drags land on the drawn
     controls at every workspace fit. The tray tap applies at
     pointerdown itself. The block drag is tracked by pointer
     id under pointer capture and ends only at pointerup or
     pointercancel: a move that reports buttons = 0 never
     cancels it, and the drag works in both directions (a
     leftward drag before the slip eases the force back down). */
  const sceneBox=q("#fricScene");
  let drag=null;
  if(sceneBox){
    const svgPt=e=>{
      const svg=sceneBox.querySelector("svg");if(!svg)return null;
      const r=svg.getBoundingClientRect();if(!r.width||!r.height)return null;
      const s=Math.min(r.width/360,r.height/216),ox=(r.width-360*s)/2,oy=(r.height-216*s)/2;
      return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
    };
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished||b.trayBusy||drag)return;
      const p=svgPt(e);if(!p)return;
      /* the block and its mass stack: drag it to pull */
      if(p.x>=44&&p.x<=144&&p.y>=44&&p.y<=140){
        drag={id:e.pointerId,x0:p.x,slipped:false,maxSlide:0,tf:fricTrueForces(b.coeff[b.surf],totalMassG()/1000)};
        b.held=null;b.peak=0;b.F=0;b.slide=0;b.dragBlock=true;
        try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
        paintScene();paintState();
        hint.textContent=T("الشد بدأ: واصل سحب القالب يمينًا حتى ينزلق وينساب، وراقب مؤشر المقياس ومؤشر القمة الأحمر.","The pull has started: keep dragging the block to the right until it slips and slides, and watch the meter pointer and the red peak marker.");
        e.preventDefault();
        return;
      }
      /* the tray: tap it to slide the next surface in */
      if(p.x>=8&&p.x<=352&&p.y>=104&&p.y<=184){
        const ks=Object.keys(LAB_FRIC.surfaces);
        setSurface(ks[(ks.indexOf(b.surf)+1)%ks.length]);
      }
    });
    /* The pull math, factored out so the release point can be run
       through it at drag end (Round 5 drag audit): a drag that only
       slips in its final segment must be judged on that segment. */
    const applyPull=p=>{
      const dd=Math.max(0,p.x-drag.x0),tf=drag.tf;
      if(!drag.slipped){
        if(dd>=LAB_FRIC.RISE){
          /* the slip instant: the needle passes through the
             static peak, so the red marker stands at it from
             here on, and the force drops to the kinetic value */
          drag.slipped=true;b.peak=tf.Fs;b.F=tf.Fk;b.slide=0;
        }else{
          b.F=tf.Fs*dd/LAB_FRIC.RISE;b.slide=0;
        }
      }else{
        const sl=Math.max(0,Math.min(LAB_FRIC.SLIDE,dd-LAB_FRIC.RISE));
        if(sl>drag.maxSlide)drag.maxSlide=sl;
        b.slide=drag.maxSlide;
        b.F=dd>=LAB_FRIC.RISE?tf.Fk:tf.Fk*Math.max(0,dd)/LAB_FRIC.RISE;
      }
      const dispF=Math.round(b.F*10)/10;
      if(dispF>b.peak)b.peak=dispF;
      paintPull();
    };
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const p=svgPt(e);if(!p)return;
      applyPull(p);
    });
    const endDrag=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      if(e.type==="pointerup"){const p=svgPt(e);if(p)applyPull(p);}
      const tf=drag.tf,ok=drag.slipped&&drag.maxSlide>=20;
      b.dragBlock=false;
      if(ok){
        b.held={Fs:tf.Fs,Fk:tf.Fk};
        b.F=tf.Fk;b.peak=tf.Fs;b.slide=drag.maxSlide;
        hint.textContent=T("ثبتت القراءتان على المقياس: القمة (الساكنة) ","The two readings stand held on the meter: the peak (static) ")+tf.Fs.toFixed(1)+" N"+T(" والقيمة المستقرة (الحركية) "," and the steady value (kinetic) ")+tf.Fk.toFixed(1)+" N"+T(". اضغط «تسجيل الصف» لختمهما مع الكتلة الكلية.",". Press «Record row» to stamp them with the total mass.");
      }else{
        const slipped=drag.slipped;
        clearPull();
        hint.textContent=slipped
          ?T("انزلق القالب لكنه لم ينسَب مسافة كافية: اسحب من جديد واتركه ينساب بوضوح (٢٠ وحدة على الأقل على الصينية) قبل الإفلات.","The block slipped but did not slide far enough: drag again and let it slide clearly (at least 20 units along the tray) before releasing.")
          :T("أفلت القالب قبل أن ينزلق: القوة لم تبلغ قمة الاحتكاك الساكن بعد، فلا قراءة تثبت. اسحب أبعد حتى ينزلق القالب.","You released the block before it slipped: the force had not reached the static friction peak yet, so no reading is held. Drag further until the block slips.");
      }
      drag=null;
      paintScene();paintState();
    };
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
  }
  paintAll();
  b15WireTabs(stage,"fr",b);
  /* One animation loop on the app-wide window.__raf slot: it
     drives only the tray slide; the pull itself is driven by
     the learner's own drag events. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._fricLoop=false;return;}
    if(b.trayBusy){
      const p=Math.min(1,(performance.now()-b.trayT0)/1300);
      b.trayP=p*p*(3-2*p);
      if(p>=1){b.trayBusy=false;b.trayFrom=null;b.trayP=0;paintScene();paintState();}
      else{const sc=q("#fricScene");if(sc)sc.innerHTML=fricSceneSVG(b);}
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._fricLoop){session._fricLoop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintFricData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#frPaneT"),pG=stage.querySelector("#frPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  /* ----- readings table pane ----- */
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:0">${T("لا صفوف بعد: اقرأ كتلة القالب على الميزان، واسحب القالب بيدك حتى ينزلق وينساب، وأفلته لتثبت القراءتان على المقياس، ثم اضغط «تسجيل الصف».","No rows yet: read the block mass on the balance, drag the block by hand until it slips and slides, release it so the two readings stand held on the meter, then press «Record row».")}</p>`;
  }else{
    const head=`<th>${T("السطح","Surface")}</th><th>${T("الكتلة m (كجم)","Mass m (kg)")}</th><th>${T("قوة التماس N (N)","Normal force N (N)")}</th><th>${T("الساكنة (N)","Static (N)")}</th><th>${T("الحركية (N)","Kinetic (N)")}</th><th></th>`;
    const body=rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_FRIC.surfaces[r.surf].en:LAB_FRIC.surfaces[r.surf].ar}</td><td dir="ltr">${(+r.m).toFixed(3)}</td><td dir="ltr">${(+r.N).toFixed(2)}</td><td dir="ltr">${(+r.Fs).toFixed(1)}</td><td dir="ltr">${(+r.Fk).toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
    pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintFricData(session);buildFricBench(session);};});
  }
  /* ----- graph and extraction pane ----- */
  if(!rows.length){
    pG.innerHTML=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(4)+" كتل مختلفة لسطح واحد لفتح الرسم والاستخراج.","Record rows at 4 different masses for one surface to unlock the graph and extraction.")}</p>`;
    return;
  }
  let html="";
  const surfs=Object.keys(LAB_FRIC.surfaces).filter(sk=>rows.some(r=>r.surf===sk));
  if(!b.gSurf||surfs.indexOf(b.gSurf)<0){
    let best=surfs[0],bn=0;
    surfs.forEach(sk=>{const c=new Set(rows.filter(r=>r.surf===sk).map(r=>r.added)).size;if(c>bn){bn=c;best=sk;}});
    b.gSurf=best;
  }
  html+=`<div class="lab-matrow" id="fricGSurfs">${surfs.map(sk=>`<button type="button" class="lab-chip${sk===b.gSurf?" on":""}" data-gsurf="${sk}">${LANG==="en"?LAB_FRIC.surfaces[sk].en:LAB_FRIC.surfaces[sk].ar} (${new Set(rows.filter(r=>r.surf===sk).map(r=>r.added)).size})</button>`).join("")}</div>`;
  const rs=rows.filter(r=>r.surf===b.gSurf);
  const distinct=new Set(rs.map(r=>r.added)).size;
  if(distinct<4){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند "+AR(4)+" كتل مختلفة لسطح واحد لفتح الرسم والاستخراج. سطحك المختار له الآن "+AR(distinct)+" من "+AR(4)+".","Record rows at 4 different masses for one surface to unlock the graph and extraction. Your selected surface currently has "+distinct+" of 4.")}</p>`;
    pG.innerHTML=html;
  }else{
    /* Through-origin least squares for both series, as in
       Experiments 3 and 22: the friction law f = mu N passes
       through the origin (a zero normal force means zero
       friction), and a free intercept lets the 0.1 N meter
       granularity lever the four bunched points into a tilted
       slope (audit at LAB_DEFS 23). */
    const fitO=yf=>{let sxy=0,sxx=0;rs.forEach(r=>{sxy+=r.N*r[yf];sxx+=r.N*r.N;});return sxx?sxy/sxx:0;};
    const mus=fitO("Fs"),muk=fitO("Fk");
    if(!(mus>0)||!(muk>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطوطًا صالحة للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give usable fit lines. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      pG.innerHTML=html;
    }else{
      const coeff=b.coeff[b.gSurf];
      const errS=Math.abs(mus-coeff.mus)/coeff.mus*100,errK=Math.abs(muk-coeff.muk)/coeff.muk*100;
      const score=Math.max(0,Math.min(100,Math.round(100-(errS+errK)/2)));
      const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
      let mx=0,my=0;rs.forEach(r=>{mx=Math.max(mx,r.N);my=Math.max(my,r.Fs);});
      const xMax=Math.max(2,Math.ceil(mx*1.15)),yMax=Math.max(1,Math.ceil(my*1.15));
      const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
      let grid="";
      for(let i=0;i<=4;i++){
        const xv=xMax*i/4,yv=yMax*i/4;
        grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(1)}</text>`;
      }
      const ptsS=rs.map(r=>`<circle class="lab-pt" style="fill:var(--teal)" cx="${X(r.N).toFixed(1)}" cy="${Y(r.Fs).toFixed(1)}" r="4.5"/>`).join("");
      const ptsK=rs.map(r=>`<circle class="lab-pt" cx="${X(r.N).toFixed(1)}" cy="${Y(r.Fk).toFixed(1)}" r="4.5"/>`).join("");
      const sn=LANG==="en"?LAB_FRIC.surfaces[b.gSurf].en:LAB_FRIC.surfaces[b.gSurf].ar;
      /* The slope steps made explicit, as in Experiments 2 to
         4 and 22: the change of each fitted force across the
         learner's own normal force span, divided by that span,
         is that line's slope, and the slope is the coefficient. */
      let nMin=Infinity,nMax=0;rs.forEach(r=>{nMin=Math.min(nMin,r.N);nMax=Math.max(nMax,r.N);});
      const nSpan=nMax-nMin,dFs=mus*nSpan,dFk=muk*nSpan;
      html+=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: قوتا الاحتكاك مقابل قوة التماس العمودية N، مع خطي أفضل مطابقة يمران بنقطة الأصل، لأن قوة تماس صفرية تعني احتكاكًا صفريًا.","Your graph, from your own readings: both friction forces against the normal force N, with best fit lines through the origin, because a zero normal force means zero friction.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم قوتي الاحتكاك الساكن والحركي مقابل قوة التماس العمودية مع خطي أفضل مطابقة يمران بنقطة الأصل","Scatter graph of the static and kinetic friction forces against the normal force with two best fit lines through the origin")}">
     <defs><clipPath id="fricClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#fricClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(0).toFixed(1)}" x2="${X(xMax)}" y2="${Y(mus*xMax).toFixed(1)}"/>
       <line style="stroke:var(--amber);stroke-width:2.5" x1="${X(0)}" y1="${Y(0).toFixed(1)}" x2="${X(xMax)}" y2="${Y(muk*xMax).toFixed(1)}"/>
       ${ptsS}
       ${ptsK}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("قوة التماس العمودية N (N)","Normal force N (N)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("قوة الاحتكاك f (N)","Friction force f (N)")}</text>
   </svg></div>
   <p class="small" style="text-align:center;margin:8px 0 0"><span style="color:var(--teal)">●</span> ${T("الاحتكاك الساكن","Static friction")} &nbsp; <span style="color:var(--amber)">●</span> ${T("الاحتكاك الحركي","Kinetic friction")}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("مدى قوة التماس لقراءاتك ΔN","Normal force span of your readings, ΔN")}</span><b dir="ltr">${nSpan.toFixed(2)} N</b></div>
     <div class="lab-xrow"><span>${T("تغيّر قوة الاحتكاك الساكن على خطك عبر هذا المدى Δf","Change of the static force along your line across this span, Δf")}</span><b dir="ltr">${dFs.toFixed(2)} N</b></div>
     <div class="lab-xrow"><span>${T("ميل خط الاحتكاك الساكن = Δf ÷ ΔN","Slope of the static line = Δf ÷ ΔN")}</span><b dir="ltr">${dFs.toFixed(2)} ÷ ${nSpan.toFixed(2)} = ${mus.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("معامل الاحتكاك الساكن μs الذي استخرجته","Your extracted μs")}</span><b dir="ltr">${mus.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة μs لسطح ","Accepted μs for the ")}${sn}</span><b dir="ltr">${coeff.mus.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ μs","Percentage error of μs")}</span><b dir="ltr">${errS.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("تغيّر قوة الاحتكاك الحركي على خطك عبر هذا المدى Δf","Change of the kinetic force along your line across this span, Δf")}</span><b dir="ltr">${dFk.toFixed(2)} N</b></div>
     <div class="lab-xrow"><span>${T("ميل خط الاحتكاك الحركي = Δf ÷ ΔN","Slope of the kinetic line = Δf ÷ ΔN")}</span><b dir="ltr">${dFk.toFixed(2)} ÷ ${nSpan.toFixed(2)} = ${muk.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("معامل الاحتكاك الحركي μk الذي استخرجته","Your extracted μk")}</span><b dir="ltr">${muk.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة μk لسطح ","Accepted μk for the ")}${sn}</span><b dir="ltr">${coeff.muk.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ μk","Percentage error of μk")}</span><b dir="ltr">${errK.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="fricFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      pG.innerHTML=html;
      const fb=pG.querySelector("#fricFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "رسمت قوتي الاحتكاك مقابل قوة التماس العمودية N من قراءاتك أنت على الميزان ومقياس القوة لسطح "+sn+"، فجاء ميل خط الاحتكاك الساكن المار بنقطة الأصل "+mus.toFixed(3)+" وميل خط الاحتكاك الحركي المار بنقطة الأصل "+muk.toFixed(3)+". ولأن الميل هو معامل الاحتكاك نفسه، استخرجت μs مساويًا "+mus.toFixed(3)+" مقابل المقبول "+coeff.mus.toFixed(2)+" بنسبة خطأ "+errS.toFixed(1)+"٪، وμk مساويًا "+muk.toFixed(3)+" مقابل المقبول "+coeff.muk.toFixed(2)+" بنسبة خطأ "+errK.toFixed(1)+"٪. قراءة قمة المؤشر في لحظة الانزلاق هي قلب هذه التجربة، فهي اللحظة الوحيدة التي يبلغ فيها الاحتكاك الساكن حده الأقصى.",
          "You plotted both friction forces against the normal force N from your own balance and force meter readings for the "+sn+" surface, and the slope of the static line through the origin came out as "+mus.toFixed(3)+" and the slope of the kinetic line through the origin as "+muk.toFixed(3)+". Because the slope is the friction coefficient itself, you extracted mus as "+mus.toFixed(3)+" against the accepted "+coeff.mus.toFixed(2)+", a percentage error of "+errS.toFixed(1)+"%, and muk as "+muk.toFixed(3)+" against the accepted "+coeff.muk.toFixed(2)+", a percentage error of "+errK.toFixed(1)+"%. Reading the pointer peak at the instant of slipping is the heart of this experiment, because that is the only instant at which static friction reaches its maximum.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  pG.querySelectorAll("button[data-gsurf]").forEach(x=>{x.onclick=()=>{b.gSurf=x.dataset.gsurf;paintFricData(session);};});
}

/* Register the EC2 friction builder with the existing bench engine. */
LAB_BENCH_BUILDERS[23]=buildFricBench;
/* The shipped extraction, pure: from the learner's own rows it
   applies exactly the gate and the fits paintFricData applies
   (at least four distinct added masses for one surface, the
   through-origin least squares slopes sum(N f) / sum(N
   squared) for the static and kinetic series, both positive).
   When the session's accepted coefficient map is passed as the
   second argument, it also returns the chosen surface's two
   percentage errors and the bench's score rule (100 minus the
   mean of the two errors, clamped to 0..100); without it, it
   reports the gate and the slopes only, and never invents an
   accepted value. */
function fricExtract(rows,coeff){
  rows=rows||[];
  var best=null;
  Object.keys(LAB_FRIC.surfaces).forEach(function(sk){
    var rs=rows.filter(function(r){return r.surf===sk;});
    var seen={},distinct=0;
    rs.forEach(function(r){if(!seen[r.added]){seen[r.added]=1;distinct++;}});
    if(distinct<4)return;
    var sxyS=0,sxyK=0,sxx=0;
    rs.forEach(function(r){sxyS+=r.N*r.Fs;sxyK+=r.N*r.Fk;sxx+=r.N*r.N;});
    var mus=sxx?sxyS/sxx:0,muk=sxx?sxyK/sxx:0;
    if(!(mus>0)||!(muk>0))return;
    var cand={surf:sk,distinct:distinct,rows:rs.length,mus:mus,muk:muk};
    if(coeff&&coeff[sk]){
      cand.accMus=coeff[sk].mus;cand.accMuk=coeff[sk].muk;
      cand.errS=Math.abs(mus-coeff[sk].mus)/coeff[sk].mus*100;
      cand.errK=Math.abs(muk-coeff[sk].muk)/coeff[sk].muk*100;
      cand.score=Math.max(0,Math.min(100,Math.round(100-(cand.errS+cand.errK)/2)));
    }
    if(!best||cand.distinct>best.distinct)best=cand;
  });
  if(!best){
    var seenAll={},dAll=0;
    rows.forEach(function(r){var k=r.surf+":"+r.added;if(!seenAll[k]){seenAll[k]=1;dAll++;}});
    return {ok:false,distinct:dAll,need:4};
  }
  best.ok=true;best.need=4;
  return best;
}

/* ---------- Exp 23 registration glue (was inline in index.html) ---------- */
window.ORB_LAB_23={meta:{id:23,engine:"1.0"},
  mount:function(session){return buildFricBench(session);},
  paintData:function(session){return paintFricData(session);},
  extract:fricExtract,scene:fricSceneSVG,FRIC:LAB_FRIC};
