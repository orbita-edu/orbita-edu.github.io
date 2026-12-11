/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 58 (nanoparticle
   sizing by two independent rulers. The learner picks one of
   three latex suspensions, A, B and C, from the chips above the
   scene, each with a particle size that stays the unknown to
   measure. Stage one: a stated 532 nm laser illuminates a close
   packed monolayer of the suspension and the learner drags the
   measuring marker by hand on the centimetre screen ruler (the
   deck step pads and the keyboard arrows refine it by 0.5 cm) to
   the centres of the two first order diffraction spots and
   records both positions, so the particle spacing follows from
   the stated screen distance. Stage two, which opens once both
   spots are recorded: the same particles in warm water at a
   bath temperature the learner may set before stepping, read on
   the glass thermometer with the viscosity stated at it, and
   over five stated stopwatch intervals the particle settles at
   a new position whose coordinates the learner reads with the
   hand-dragged crosshair on the micrometre microscope grid
   (the deck step pads and the keyboard arrows refine it by
   0.1 micrometre), so the slope of step squared displacement
   against step time gives the diffusion constant and, by
   Stokes-Einstein, the radius, checked against the diffraction
   spacing. Completing one suspension achieves the goal, and
   each suspension keeps its own preserved spot records,
   Brownian rows, graph and extraction).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 58; it is cached by the
   browser after that first load. The one deliberate difference
   from the inline original is text composition only: the bench
   state line (#npState) is composed as the batch standard
   three short lines (Step / Recorded / Next) by the new
   npStageText, every value still read from the same bench
   state (the completed-suspensions count it used to compute
   inside paint is now computed inside npStageText, so the old
   line was removed as dead), and the two caption lines inside
   the scenes, which sat on the ruler and grid number rows in
   both languages, are shortened and set smaller in the clear
   band above each control deck so they read fully.
   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[58] = buildNpBench) and publishes
   window.ORB_LAB_58 = { meta: { id: 58, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.
   What stays in index.html on purpose, mirroring the Exp 57
   split: the LAB_DEFS[58] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls npMakeSamples from here), the theory, quiz and
   numeric content for experiment 58, and the fs58 workspace
   shell, prep contract and prediction, free play, sound and
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards. Shared
   primitives that stay in the shell and are named here: the
   platform helpers T, AR, filmScrew, feedbackBox,
   typesetInlineTex, renderLabInstructions and completeExp, the
   kit instruments LAB_INSTRUMENTS (the glass thermometer and
   the scaled stopwatch) and the kit graph helpers labPlot12
   and labFit. No other np helper is called directly by any
   other experiment's bench (grep proof at build time: zero
   references to LAB_NP, NP_GEOM or any np function outside
   this module and the LAB_DEFS[58] descriptor across
   index.html and labs/*.js, npMakeSamples in that
   descriptor's init excepted).
   ===================================================================== */
/* ============================================================
   EXP 58: NANOPARTICLE SIZING, TWO INDEPENDENT RULERS
   Stage 1 (diffraction): a stated 532 nm laser illuminates
   a close packed monolayer of the session nanoparticles;
   the first order spots fall at plus and minus x on the
   screen, read with the marker on the centimetre screen
   ruler (0.5 cm granularity) in the Experiment 45 pattern,
   and the particle spacing follows from the stated screen
   distance by d = lambda / sin(theta). Stage 2 (Brownian):
   the same particles in stated warm water at the session
   temperature, read on the kit thermometer, with the
   stated viscosity; over five stated stopwatch intervals
   the particle steps by the root mean square displacement
   of the declared model, the learner reads each new
   position with the crosshair on the micrometre grid
   (0.1 micrometre granularity), and the slope of step
   mean squared displacement against step time gives D
   and, by Stokes-Einstein, their radius. The extraction
   compares the radius with the accepted session radius
   and checks the diffraction spacing against twice their
   radius.
   ============================================================ */
const LAB_NP={KB:1.380649e-23,LAM:532,L:0.50,Rset:[350,400,450,500],Tset:[50,55,60],
  ETA:{50:0.55,55:0.50,60:0.47},TAUS:[10,20,30,40,50],SCALE:5,
  SAMPLES:[{r:350,Tc:50},{r:450,Tc:55},{r:500,Tc:60}]};
/* NP_GEOM: the ONE measurement-geometry definition of this
   bench (the Experiment 34 rule). Stage 1: the screen
   centre, the pixel-per-centimetre scale of the screen
   ruler and the spot row. Stage 2: the microscope grid
   centre and its pixel-per-micrometre scale. Both stages:
   the hit rectangles of the control deck drawn at the
   foot of each scene (power rocker, standing-value window,
   step pads). The scene drawing, the marker and crosshair
   drag conversions, the pad hit tests and the recorded
   values all read these numbers and nothing else, so the
   drawn instrument and the recorded value can never drift
   apart. Physical constants live once in LAB_NP above and
   are read by the model (npD, npXcm), the extraction
   (npDHat and the Stokes-Einstein inversion in
   paintNpData) alike. */
const NP_GEOM={
  s1:{W:360,H:352,cx:180,pxCm:2.4,spotY:222,
    deck:{x:8,y:316,w:344,h:30},
    pwr:{x:16,y:319,w:52,h:24},
    win:{x:76,y:319,w:140,h:24},
    padL:{x:252,y:319,w:42,h:24},padR:{x:302,y:319,w:42,h:24}},
  s2:{W:360,H:346,cx:180,cy:150,sc:3,
    deck:{x:8,y:310,w:344,h:30},
    pwr:{x:16,y:313,w:52,h:24},
    padXL:{x:118,y:313,w:38,h:24},padXR:{x:160,y:313,w:38,h:24},
    padYD:{x:230,y:313,w:38,h:24},padYU:{x:272,y:313,w:38,h:24}}
};
function npMarkerX(v){return NP_GEOM.s1.cx+v*NP_GEOM.s1.pxCm;}
function npMarkerVal(px){return Math.max(-65,Math.min(65,Math.round(((px-NP_GEOM.s1.cx)/NP_GEOM.s1.pxCm)*2)/2));}
function npCrossVal(px,py){return {
  x:Math.max(-45,Math.min(45,Math.round(((px-NP_GEOM.s2.cx)/NP_GEOM.s2.sc)*10)/10)),
  y:Math.max(-45,Math.min(45,Math.round(((NP_GEOM.s2.cy-py)/NP_GEOM.s2.sc)*10)/10))};}
function npEta(b){return LAB_NP.ETA[b.Tc]*1e-3;}
function npD(b){return LAB_NP.KB*(b.Tc+273.15)/(6*Math.PI*npEta(b)*b.r*1e-9)*1e12;}
function npXcm(b){const th=Math.asin(LAB_NP.LAM/(2*b.r));return LAB_NP.L*Math.tan(th)*100;}
function npDHat(spanCm){const x=(spanCm/2)/100;return LAB_NP.LAM/Math.sin(Math.atan(x/LAB_NP.L));}
function npMakeSamples(){return LAB_NP.SAMPLES.map(s=>({r:s.r,Tc:s.Tc,recL:null,recR:null,rows:[],step:1,settled:false,stepT:0,px:0,py:0,hintedShort:false,done2:false}));}
function npSample(b){return b.samples[b.ix||0];}
function npSaveSample(b){const s=npSample(b);s.Tc=b.Tc;s.recL=b.recL;s.recR=b.recR;s.step=b.step;s.settled=b.settled;s.stepT=b.stepT;s.px=b.px;s.py=b.py;s.hintedShort=b.hintedShort;s.done2=b.done2;}
function npMirror(session){const b=session.bench,s=npSample(b);b.r=s.r;b.Tc=s.Tc;b.recL=s.recL;b.recR=s.recR;b.step=s.step;b.settled=s.settled;b.stepT=s.stepT;b.px=s.px;b.py=s.py;b.hintedShort=s.hintedShort;b.done2=s.done2;session.rows=s.rows;}
function npDeckSVG(b,stage){
  const G=stage===1?NP_GEOM.s1:NP_GEOM.s2;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+16}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:9px;font-weight:700">${label}</text>`;
  let s=`<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   <rect x="${G.pwr.x}" y="${G.pwr.y}" width="${G.pwr.w}" height="${G.pwr.h}" rx="5" fill="${b.power?"#14532d":"#1c2025"}" stroke="${b.sel==="pwr"?"#fbbf24":"#5b6572"}" stroke-width="${b.sel==="pwr"?2:1.2}"/>
   <text x="${G.pwr.x+G.pwr.w/2}" y="${G.pwr.y+16}" text-anchor="middle" style="font-size:9px;font-weight:800;fill:${b.power?"#86efac":"#9aa5b3"}">${b.power?"ON":"OFF"}</text>`;
  if(stage===1){
    s+=`<rect x="${G.win.x}" y="${G.win.y}" width="${G.win.w}" height="${G.win.h}" rx="5" fill="#0b1a21"/>
     <text x="${G.win.x+G.win.w/2}" y="${G.win.y+16}" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:11px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">MARKER ${b.marker.toFixed(1)} cm</text>`;
    s+=pad(G.padL,"−0.5",b.sel==="padL")+pad(G.padR,"+0.5",b.sel==="padR");
  }else{
    s+=`<text x="82" y="${G.pwr.y+15}" style="fill:#9fd8bb;font-size:8px;font-weight:700">0.1 µm</text>`;
    s+=pad(G.padXL,"x −",b.sel==="padXL")+pad(G.padXR,"x +",b.sel==="padXR")+pad(G.padYD,"y −",b.sel==="padYD")+pad(G.padYU,"y +",b.sel==="padYU");
    s+=`<text x="330" y="${G.pwr.y+15}" text-anchor="middle" style="fill:#9fd8bb;font-size:8px;font-weight:700">µm</text>`;
  }
  return s;
}
function npScene1SVG(b){
  const G=NP_GEOM.s1,col="#4ade80",pxCm=G.pxCm,cxS=G.cx,xCm=npXcm(b);
  let ruler="";
  for(let v=-65;v<=65;v++){
    const x=cxS+v*pxCm,h=v%10===0?12:(v%5===0?8:4.5);
    ruler+=`<line x1="${x.toFixed(1)}" y1="272" x2="${x.toFixed(1)}" y2="${(272+h).toFixed(1)}" stroke="var(--muted)" stroke-width="${v%5===0?1.1:0.7}"/>`;
    if(v%10===0)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="300" text-anchor="middle">${v}</text>`;
  }
  const scrX=300;
  let mono="";
  for(let rI=0;rI<4;rI++)for(let cI=0;cI<5;cI++){
    mono+=`<circle cx="${(148.2+cI*3.0+(rI%2)*1.5).toFixed(1)}" cy="${(84+rI*3.6).toFixed(1)}" r="1.4" fill="#f59e0b" stroke="#b45309" stroke-width="0.4" opacity="${b.power?0.95:0.6}"/>`;
  }
  const spots=b.power?`
   <circle cx="${cxS}" cy="222" r="17" fill="url(#npSpotGlow)"/>
   <circle cx="${(cxS-xCm*pxCm).toFixed(1)}" cy="222" r="14" fill="url(#npSpotGlow)"/>
   <circle cx="${(cxS+xCm*pxCm).toFixed(1)}" cy="222" r="14" fill="url(#npSpotGlow)"/>
   <circle cx="${cxS}" cy="222" r="6" fill="${col}" opacity="0.95"/>
   <circle cx="${(cxS-xCm*pxCm).toFixed(1)}" cy="222" r="5" fill="${col}" opacity="0.9"/>
   <circle cx="${(cxS+xCm*pxCm).toFixed(1)}" cy="222" r="5" fill="${col}" opacity="0.9"/>
   <text x="${(cxS-xCm*pxCm).toFixed(1)}" y="203" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">−1</text>
   <text x="${cxS}" y="203" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">0</text>
   <text x="${(cxS+xCm*pxCm).toFixed(1)}" y="203" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">+1</text>`:"";
  const mx=npMarkerX(b.marker),selM=b.sel==="marker";
  return `
   <defs>
     <radialGradient id="npSpotGlow"><stop offset="0%" stop-color="#4ade80" stop-opacity="0.5"/><stop offset="100%" stop-color="#4ade80" stop-opacity="0"/></radialGradient>
     <linearGradient id="npScreenGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#14333f"/><stop offset="55%" stop-color="#0b1a21"/><stop offset="100%" stop-color="#071218"/></linearGradient>
   </defs>
   <rect class="b13-bench" x="0" y="158" width="360" height="8"/>
   <ellipse cx="42" cy="156" rx="30" ry="3" fill="#000" opacity="0.22"/>
   <ellipse cx="154" cy="156" rx="18" ry="2.6" fill="#000" opacity="0.22"/>
   <ellipse cx="306" cy="156" rx="20" ry="2.6" fill="#000" opacity="0.22"/>
   <text class="ins-num-sm" x="16" y="34">${T("السكة البصرية، منظر جانبي (المسافة إلى الشاشة 0.50 m)","Optical rail, side view (screen distance 0.50 m)")}</text>
   <g transform="translate(42 94)">
     <rect class="b13-body" x="-19" y="-17" width="38" height="36" rx="6"/>
     <rect class="b13-shade" x="-19" y="-17" width="38" height="10" rx="6"/>
     <line x1="-13" y1="2" x2="-13" y2="12" stroke="var(--muted)" stroke-width="1.4"/>
     <line x1="-8" y1="2" x2="-8" y2="12" stroke="var(--muted)" stroke-width="1.4"/>
     <line x1="-3" y1="2" x2="-3" y2="12" stroke="var(--muted)" stroke-width="1.4"/>
     ${filmScrew(-13,-11)}${filmScrew(13,-11)}
     <circle cx="8" cy="-11" r="2.4" fill="${b.power?"#4ade80":"#475569"}" stroke="var(--ink)" stroke-width="0.7"/>
     <rect class="ins-metal" x="-4" y="19" width="8" height="11"/>
     <rect class="ins-metal" x="17" y="-4" width="5" height="8" rx="1.5"/>
     <circle cx="19.5" cy="0" r="3.2" fill="${col}" stroke="var(--ink)" stroke-width="1" opacity="${b.power?1:0.25}"/>
   </g>
   <text class="ins-num-sm" x="42" y="68" text-anchor="middle">${T("ليزر 532 nm","laser 532 nm")}</text>
   <line x1="64" y1="94" x2="150" y2="94" stroke="${col}" stroke-width="2.4" opacity="${b.power?0.9:0.12}"/>
   <rect class="ins-metal" x="151" y="118" width="6" height="6"/>
   <rect class="ins-metal" x="147" y="104" width="14" height="14" rx="2"/>
   <rect x="144" y="60" width="20" height="46" rx="2" fill="rgba(186,230,253,0.13)" stroke="var(--muted)" stroke-width="1"/>
   ${mono}
   <line x1="144" y1="60" x2="164" y2="60" stroke="var(--ink)" stroke-width="2.4"/>
   <line x1="144" y1="106" x2="164" y2="106" stroke="var(--ink)" stroke-width="2.4"/>
   <text class="ins-num-sm" x="154" y="56" text-anchor="middle">${T("عينة الجسيمات","nanoparticle sample")}</text>
   <line x1="158" y1="94" x2="${scrX}" y2="64" stroke="${col}" stroke-width="1.3" opacity="${b.power?0.32:0.06}"/>
   <line x1="158" y1="94" x2="${scrX}" y2="94" stroke="${col}" stroke-width="1.3" opacity="${b.power?0.45:0.06}"/>
   <line x1="158" y1="94" x2="${scrX}" y2="124" stroke="${col}" stroke-width="1.3" opacity="${b.power?0.32:0.06}"/>
   <rect class="b13-body" x="${scrX+9}" y="50" width="5" height="88" rx="2"/>
   <rect class="ins-face" x="${scrX}" y="54" width="9" height="80"/>
   <text class="ins-num-sm" x="${scrX+5}" y="44" text-anchor="middle">${T("الشاشة","screen")}</text>
   <rect class="b13-body" x="16" y="124" width="328" height="8" rx="3"/>
   <line x1="20" y1="128" x2="340" y2="128" stroke="var(--muted)" stroke-width="0.8" opacity="0.6"/>
   <rect class="ins-metal" x="30" y="132" width="10" height="26"/>
   <rect class="ins-metal" x="320" y="132" width="10" height="26"/>
   <text class="ins-num-sm" x="336" y="176" text-anchor="end">${T("الشاشة من الأمام","screen, front view")}</text>
   <rect x="24" y="180" width="312" height="86" fill="url(#npScreenGrad)"/>
   ${spots}
   <rect x="24" y="180" width="312" height="86" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <rect x="20" y="176" width="320" height="94" fill="none" stroke="var(--muted)" stroke-width="1" opacity="0.55"/>
   <rect x="24" y="270" width="312" height="18" class="b13-body"/>
   ${ruler}
   ${filmScrew(31,279)}${filmScrew(329,279)}
   ${selM?`<rect x="${(mx-7).toFixed(1)}" y="166" width="14" height="128" fill="#fbbf24" opacity="0.10"/>`:""}
   <rect x="${(mx-4).toFixed(1)}" y="159" width="8" height="7" rx="2" fill="var(--amber)"/>
   <line x1="${mx.toFixed(1)}" y1="172" x2="${mx.toFixed(1)}" y2="290" stroke="var(--amber)" stroke-width="${selM?3:2}"/>
   <polygon points="${mx.toFixed(1)},166 ${(mx-5).toFixed(1)},176 ${(mx+5).toFixed(1)},176" fill="var(--amber)"/>
   <text class="ins-lc" x="180" y="313" text-anchor="middle" style="font-size:10px">${T("مسطرة الشاشة: تُقرأ المواضع لأقرب 0.5 cm","Screen ruler: read to the nearest 0.5 cm")}</text>
   ${npDeckSVG(b,1)}`;
}
function npScene2SVG(b,rows){
  const G=NP_GEOM.s2,cx0=G.cx,cy0=G.cy,sc=G.sc;
  let grid="";
  for(let v=-45;v<=45;v+=5){
    const x=cx0+v*sc,y=cy0-v*sc;
    grid+=`<line x1="${x}" y1="15" x2="${x}" y2="285" stroke="rgba(125,211,252,${v%15===0?0.28:0.12})" stroke-width="0.8"/><line x1="45" y1="${y}" x2="315" y2="${y}" stroke="rgba(125,211,252,${v%15===0?0.28:0.12})" stroke-width="0.8"/>`;
    if(v%15===0&&v!==0){grid+=`<text x="${x}" y="298" text-anchor="middle" style="fill:#7dd3fc;font-size:8.5px">${v}</text><text x="34" y="${(y+3).toFixed(1)}" text-anchor="end" style="fill:#7dd3fc;font-size:8.5px">${v}</text>`;}
  }
  let trail="",pathPts=`${cx0},${cy0}`;
  rows.forEach((r,i)=>{pathPts+=` ${(cx0+r.x*sc).toFixed(1)},${(cy0-r.y*sc).toFixed(1)}`;trail+=`<circle cx="${(cx0+r.x*sc).toFixed(1)}" cy="${(cy0-r.y*sc).toFixed(1)}" r="3" fill="#e2e8f0" opacity="0.4"/><text x="${(cx0+r.x*sc+6).toFixed(1)}" y="${(cy0-r.y*sc-5).toFixed(1)}" style="fill:#e2e8f0;font-size:8.5px">${i+1}</text>`;});
  if(rows.length)trail=`<polyline points="${pathPts}" fill="none" stroke="#e2e8f0" stroke-width="1" opacity="0.28" stroke-dasharray="3 3"/>`+trail;
  const px=cx0+(b.px+(b.jigx||0))*sc,py=cy0-(b.py+(b.jigy||0))*sc;
  const hx=cx0+b.cx*sc,hy=cy0-b.cy*sc,selC=b.sel==="cross";
  return `
   <defs>
     <radialGradient id="npPartGlow"><stop offset="0%" stop-color="#4ade80" stop-opacity="0.5"/><stop offset="100%" stop-color="#4ade80" stop-opacity="0"/></radialGradient>
   </defs>
   <rect class="b13-body" x="30" y="2" width="300" height="296" rx="16"/>
   ${filmScrew(39,11)}${filmScrew(321,11)}${filmScrew(39,289)}${filmScrew(321,289)}
   <rect x="45" y="15" width="270" height="270" fill="#0b1a21"/>
   ${grid}
   <line x1="${cx0}" y1="15" x2="${cx0}" y2="285" stroke="rgba(125,211,252,0.45)" stroke-width="1"/>
   <line x1="45" y1="${cy0}" x2="315" y2="${cy0}" stroke="rgba(125,211,252,0.45)" stroke-width="1"/>
   <polygon points="45,285 150,15 205,15 100,285" fill="#ffffff" opacity="0.05"/>
   ${trail}
   <circle cx="${cx0}" cy="${cy0}" r="3" fill="none" stroke="#e2e8f0" stroke-width="1" opacity="0.6"/>
   ${b.power?`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12" fill="url(#npPartGlow)"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="#4ade80" stroke="#dcfce7" stroke-width="1"/><circle cx="${(px-1.3).toFixed(1)}" cy="${(py-1.3).toFixed(1)}" r="1.3" fill="#f0fdf4" opacity="0.85"/>`:""}
   <g stroke="#7dd3fc" stroke-width="1.4"><line x1="55" y1="274" x2="85" y2="274"/><line x1="55" y1="270" x2="55" y2="278"/><line x1="85" y1="270" x2="85" y2="278"/></g>
   <text x="70" y="266" text-anchor="middle" style="fill:#7dd3fc;font-size:8.5px">10 µm</text>
   <line x1="${hx.toFixed(1)}" y1="15" x2="${hx.toFixed(1)}" y2="285" stroke="var(--amber)" stroke-width="${selC?2.4:1.4}"/>
   <line x1="45" y1="${hy.toFixed(1)}" x2="315" y2="${hy.toFixed(1)}" stroke="var(--amber)" stroke-width="${selC?2.4:1.4}"/>
   <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6" fill="none" stroke="var(--amber)" stroke-width="${selC?2.2:1.4}"/>
   <rect x="196" y="20" width="114" height="40" rx="5" fill="#0b1a21" stroke="rgba(125,211,252,.4)"/>
   <text x="253" y="36" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">CROSSHAIR</text>
   <text x="253" y="53" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:12.5px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">x ${b.cx.toFixed(1)} · y ${b.cy.toFixed(1)}</text>
   <text class="ins-lc" x="180" y="308" text-anchor="middle" style="font-size:9.5px">${T("شبكة المجهر: الشعيرة لأقرب 0.1 µm","Microscope grid: crosshair to 0.1 µm")}</text>
   ${npDeckSVG(b,2)}`;
}
function npDataSVG(b){
  if(b.stage===1){
    return `<svg viewBox="0 0 360 150" role="img" aria-label="${T("بطاقة بيانات المرحلة الأولى المعلنة: طول موجة الليزر وبعد الشاشة وطبيعة العينة","The stated stage one data card: the laser wavelength, the screen distance and the nature of the sample")}">
    <rect class="dig-body" x="14" y="10" width="332" height="104" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">STATED BENCH DATA · STAGE 1</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="52" rx="6"/>
    <text class="dig-num" x="180" y="72" text-anchor="middle" style="font-size:19px">λ = 532 nm · L = 0.50 m</text>
    <text class="dig-unit" x="180" y="93" text-anchor="middle" style="font-size:12px">close packed monolayer · d = λ / sin θ</text>
    <text class="ins-lc" x="180" y="140" text-anchor="middle">${T("تباعد الجسيمات في الطبقة المتراصة يساوي قطر الجسيم","The particle spacing in the close packed layer equals the particle diameter")}</text>
  </svg>`;
  }
  return `<svg viewBox="0 0 360 150" role="img" aria-label="${T("بطاقة بيانات المرحلة الثانية المعلنة: السائل ولزوجته عند حرارة الجلسة وفترات الخطوات","The stated stage two data card: the liquid, its viscosity at the session temperature and the step intervals")}">
    <rect class="dig-body" x="14" y="10" width="332" height="104" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">STATED BENCH DATA · STAGE 2</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="52" rx="6"/>
    <text class="dig-num" x="180" y="72" text-anchor="middle" style="font-size:19px">water · η = ${LAB_NP.ETA[b.Tc].toFixed(2)} mPa·s</text>
    <text class="dig-unit" x="180" y="93" text-anchor="middle" style="font-size:12px">steps at 10 · 20 · 30 · 40 · 50 s · ⟨Δr²⟩ = 4 D t</text>
    <text class="ins-lc" x="180" y="140" text-anchor="middle">${T("كرات لاتكس في ماء دافئ، والحرارة على الترمومتر","Latex spheres in warm water, the temperature on the thermometer")}</text>
  </svg>`;
}

/* npStageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the
   same bench state the old long state line read. It names
   procedure and the learner's own counts only: a suspension's
   particle size is never stated. */
function npStageText(session,b){
  const names=["A","B","C"];
  const spots=(b.recL!=null?1:0)+(b.recR!=null?1:0);
  const stage1Done=spots===2;
  const doneSamples=b.samples.filter(ss=>ss.done2).length;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد","the power is off, switch it on by tapping the power rocker on the control deck at the foot of the scene")
    :b.done2?T("اكتمل هذا المعلّق والاستخراج والإنهاء من لوحتهما","this suspension is complete, the extraction and finishing are in their panel")
    :b.stage===2&&b.settled?T("المرحلة الثانية: استقر الجسيم بعد الخطوة ","stage two: the particle has settled after step ")+AR(b.step)+T(" ومحاذاة الشعيرة على مركزه وتسجيل موضعه"," , align the crosshair on its centre and record its position")
    :b.stage===2?T("المرحلة الثانية: الخطوة ","stage two: step ")+AR(b.step)+T(" من 5، تشغيل ساعة الإيقاف حتى فترتها المعلنة ثم إيقافها"," of 5, run the stopwatch to its stated interval and stop it")
    :stage1Done?T("اكتملت المرحلة الأولى وفتح الاستخراج والمرحلة الثانية","stage one is complete, opening the extraction and stage two")
    :T("المرحلة الأولى: تسجيل موضعي بقعتي الحيود على مسطرة الشاشة","stage one: recording the two diffraction spot positions on the screen ruler");
  const rec=T("سجّلت: معلّق ","Recorded: suspension ")+names[b.ix||0]
    +T(" · بقع "," · spots ")+spots+T(" من 2"," of 2")
    +T(" · خطوات براونية "," · Brownian steps ")+session.rows.length+T(" من 5"," of 5")
    +T(" · معلّقات مكتملة "," · completed suspensions ")+doneSamples+T(" من 3"," of 3");
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيل المنصة","tap the power rocker on the control deck at the foot of the scene to switch the bench on")
    :b.done2?T("افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها، أو اختر معلّقًا آخر بشريحته","open the graph and extraction panel, read your result and press the finish button in it, or choose another suspension with its chip")
    :b.stage===2&&b.settled?T("اسحب الشعيرة حتى يطابق مركزها مركز الجسيم المستقر، واضبطها بوسادات الخطوة ±0.1 µm أو بالأسهم، ثم اضغط زر تسجيل موضع الجسيم","drag the crosshair until its centre matches the centre of the settled particle, refine it with the step pads or the arrows, then press Record the particle position")
    :b.stage===2?T("شغّل ساعة الإيقاف ودعها تعمل حتى الفترة المعلنة ","run the stopwatch for the stated interval of ")+AR(LAB_NP.TAUS[b.step-1])+T(" ثانية على الأقل ثم أوقفها، فيستقر الجسيم عند موضعه الجديد"," experiment seconds at least, then stop it and the particle settles at its new position")
    :stage1Done?T("افتح المرحلة الثانية من شريحتها وتتبع رقص جسيم واحد براونيًا","open stage two from its chip and follow the Brownian dance of one particle")
    :T("اختر الهدف، واسحب علامة القياس حتى يقف خطها على مركز بقعته، واضبطها بوسادتي الخطوة ±0.5 cm أو بالسهمين، ثم اضغط زر تسجيل موضع هذا الهدف","choose the target, drag the measuring marker until its line stands on the centre of its spot, refine it with the step pads or the arrows, then press Record this target position");
  return T("الخطوة: ","Step: ")+step
    +"\n"+rec+(b.stage===1
      ?T(" · العلامة الواقفة "," · standing marker ")+b.marker.toFixed(1)+" cm"
      :T(" · الشعيرة الواقفة "," · standing crosshair ")+"x "+b.cx.toFixed(1)+" · y "+b.cy.toFixed(1)+" µm"
        +T(" · حرارة الحمّام "," · bath ")+b.Tc+" °C")
    +"\n"+T("التالي: ","Next: ")+next;
}

function buildNpBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one suspension, slider controls, tabbed
     panes) into the samples shape: the saved suspension's
     own radius, bath temperature, spot records and step
     rows are preserved on the sample slot that carries its
     radius (a radius that is not one of the three standard
     suspensions replaces the middle one), and the other
     suspensions start fresh, so every session offers three
     suspensions. */
  if(!Array.isArray(b.samples)){
    const rows=session.rows||[];
    const saved={r:b.r,Tc:b.Tc,recL:b.recL!=null?b.recL:null,recR:b.recR!=null?b.recR:null,step:b.step||1,settled:!!b.settled,stepT:b.stepT||0,px:b.px||0,py:b.py||0,hintedShort:!!b.hintedShort,done2:!!b.done2};
    b.samples=npMakeSamples();
    let ix=b.samples.findIndex(s=>s.r===saved.r);
    if(ix<0){ix=1;b.samples[ix].r=saved.r;}
    Object.assign(b.samples[ix],saved);
    b.samples[ix].rows=rows;
    b.ix=ix;b.tblOpen=false;
    if(!b.sel)b.sel="marker";
    if(b.stage==null)b.stage=1;
    if(b.target==null)b.target="L";
    if(b.marker==null)b.marker=0;
    if(b.cx==null)b.cx=0;
    if(b.cy==null)b.cy=0;
    if(b.jigx==null)b.jigx=0;
    if(b.jigy==null)b.jigy=0;
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="marker";
  npMirror(session);
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_NP.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="npState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" data-sample="0"></button>
     <button type="button" class="lab-chip" data-sample="1"></button>
     <button type="button" class="lab-chip" data-sample="2"></button>
     <button type="button" class="lab-chip" id="npStage1"></button>
     <button type="button" class="lab-chip" id="npStage2"></button>
   </div>
   <div class="lab-scene" id="npScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل قياس الجسيمات النانوية: اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد للطاقة، واسحب علامة القياس بيدك على مسطرة الشاشة في المرحلة الأولى واضبطها بوسادتي الخطوة ±0.5 cm أو بسهمَي لوحة المفاتيح، وفي المرحلة الثانية اسحب شعيرة التصويب بيدك داخل منظر المجهر واضبطها بوسادات الخطوة ±0.1 µm أو بأسهم لوحة المفاتيح، واقرأ المواضع الواقفة في نوافذ المشهد","The nanoparticle sizing workspace: tap the power rocker on the control deck at the foot of the scene for power, drag the measuring marker by hand on the screen ruler in stage one and refine it with the ±0.5 cm step pads or the keyboard arrows, and in stage two drag the crosshair by hand inside the microscope view and refine it with the ±0.1 µm step pads or the keyboard arrows, reading the standing positions in the scene windows")}"><svg id="np2Svg" viewBox="0 0 360 352" role="img" aria-label="${T("منصة قياس جسيمات نانوية: سكة بصرية بليزر أخضر وعينة وشاشة بمسطرة سنتيمترية وعلامة قياس تُسحب باليد في المرحلة الأولى، ومنظر مجهر بشبكة ميكرومترية وشعيرة تصويب تُسحب باليد في المرحلة الثانية، ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ونافذة قيمة واقفة ووسادات خطوة","A nanoparticle sizing bench: an optical rail with a green laser, a sample and a screen with a centimetre ruler and a hand-dragged measuring marker in stage one, and a microscope view with a micrometre grid and a hand-dragged crosshair in stage two, with a control deck at the foot of the scene carrying a power rocker, a standing-value window and step pads")}"></svg></div>
   <div id="npData" style="margin-top:10px"></div>
   <div id="npCtl1">
     <div class="lab-matrow" style="margin-top:10px">
       <button type="button" class="lab-chip" id="npTgtL" style="width:auto"></button>
       <button type="button" class="lab-chip" id="npTgtR" style="width:auto"></button>
     </div>
     <button class="btn amber block" id="npRecSpot" style="margin-top:10px;min-height:52px">${T("تسجيل موضع هذا الهدف","Record this target position")}</button>
   </div>
   <div id="npCtl2" style="display:none">
     <div class="lab-matrow" style="margin-top:10px;align-items:center">
       <span class="small">${T("حرارة حمّام الماء (تضبط الترمومتر واللزوجة المعلنة وحجم الخطوات):","Water bath temperature (sets the thermometer, the stated viscosity and the step sizes):")}</span>
       <button type="button" class="lab-chip" id="npTc50" dir="ltr">50 °C</button>
       <button type="button" class="lab-chip" id="npTc55" dir="ltr">55 °C</button>
       <button type="button" class="lab-chip" id="npTc60" dir="ltr">60 °C</button>
     </div>
     <p class="small" id="npStepInfo" style="margin:10px 0 6px"></p>
     <div class="lab-duo">
       <div id="npTherm"></div>
       <div id="npSw"></div>
     </div>
     <button class="btn amber block" id="npRecPos" style="margin-top:10px;min-height:52px">${T("تسجيل موضع الجسيم لهذه الخطوة","Record the particle position for this step")}</button>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="npTblBtn" style="min-height:52px"></button>
     <span class="lab-chip" id="npStat"></span>
   </div>
   <p class="small lab-hint" id="npHint"></p>
   <div id="npTblPanel" style="display:none"></div>
   <div id="npDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#npHint");
  const svg=q("#np2Svg");
  if(session.sw)q("#npSw").appendChild(session.sw.el);
  const sampleNames=["A","B","C"];
  const paintScene=()=>{
    if(!svg)return;
    const G=b.stage===1?NP_GEOM.s1:NP_GEOM.s2;
    svg.setAttribute("viewBox","0 0 "+G.W+" "+G.H);
    svg.innerHTML=b.stage===1?npScene1SVG(b):npScene2SVG(b,session.rows);
  };
  const paint=()=>{
    paintScene();
    const dt=q("#npData");if(dt)dt.innerHTML=npDataSVG(b);
    const th=q("#npTherm");if(th)th.innerHTML=LAB_INSTRUMENTS.thermometer(b.Tc);
    stage.querySelectorAll("[data-sample]").forEach(ch=>{
      const ix=+ch.dataset.sample,ss=b.samples[ix];
      ch.textContent=T("المعلّق ","Suspension ")+sampleNames[ix]+(ss.done2?T("، مكتمل"," , complete"):"");
      ch.classList.toggle("on",(b.ix||0)===ix);
      ch.classList.toggle("done",!!ss.done2);
    });
    const s1=q("#npStage1"),s2=q("#npStage2");
    if(s1){s1.textContent=T("المرحلة 1: الحيود","Stage 1: diffraction");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",b.recL!=null&&b.recR!=null);}
    if(s2){const ready=b.recL!=null&&b.recR!=null;s2.textContent=T("المرحلة 2: الحركة البراونية","Stage 2: Brownian motion")+(ready?"":T(" (تفتح بعد المرحلة 1)"," (opens after stage 1)"));s2.classList.toggle("on",b.stage===2);s2.classList.toggle("done",b.done2);}
    const c1=q("#npCtl1"),c2=q("#npCtl2");
    if(c1)c1.style.display=b.stage===1?"":"none";
    if(c2)c2.style.display=b.stage===2?"":"none";
    const tl=q("#npTgtL"),tr=q("#npTgtR");
    if(tl){tl.textContent=T("الهدف الأيسر: الرتبة −1","Left target: order −1")+(b.recL!=null?T("، سُجّل "," , recorded ")+b.recL.toFixed(1)+" cm":"");tl.classList.toggle("on",b.target==="L");tl.classList.toggle("done",b.recL!=null);}
    if(tr){tr.textContent=T("الهدف الأيمن: الرتبة +1","Right target: order +1")+(b.recR!=null?T("، سُجّل "," , recorded ")+b.recR.toFixed(1)+" cm":"");tr.classList.toggle("on",b.target==="R");tr.classList.toggle("done",b.recR!=null);}
    [50,55,60].forEach(tc=>{const c=q("#npTc"+tc);if(c)c.classList.toggle("on",b.Tc===tc);});
    const si=q("#npStepInfo");
    if(si){
      if(b.done2)si.textContent=T("اكتملت الخطوات الخمس: انظر تحت مساحة العمل لقراءة ثابت انتشارك ونصف قطرك وفحص الاتساق في الاستخراج.","All five steps are recorded: look below the workspace to read your diffusion constant, your radius and the consistency check in the extraction.");
      else if(b.settled)si.textContent=T("استقر الجسيم بعد الخطوة ","The particle has settled after step ")+AR(b.step)+T(": حاذِ الشعيرة على مركزه وسجّل موضعه. زمن الخطوة المقاس "," : align the crosshair on its centre and record its position. Measured step time ")+b.stepT.toFixed(1)+T(" ثانية."," s.");
      else si.textContent=T("الخطوة ","Step ")+AR(b.step)+T(" من "," of ")+AR(5)+T(": شغّل ساعة الإيقاف ودَعها تعمل حتى الفترة المعلنة "," : run the stopwatch for the stated interval of ")+AR(LAB_NP.TAUS[b.step-1])+T(" ثانية من زمن التجربة على الأقل، ثم أوقفها فيستقر الجسيم عند موضعه الجديد."," experiment seconds at least, then stop it and the particle settles at its new position.");
    }
    const tb=q("#npTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+((b.recL!=null?1:0)+(b.recR!=null?1:0)+session.rows.length)+")";
    const st=q("#npStat");
    if(st)st.textContent=T("مواضع هذا المعلّق: بقع ","This suspension's readings: spots ")+((b.recL!=null?1:0)+(b.recR!=null?1:0))+T(" من 2 · خطوات "," of 2 · steps ")+session.rows.length+T(" من 5"," of 5");
    const stx=q("#npState");
    if(stx)stx.textContent=npStageText(session,b);
  };
  const paintAll=()=>{paint();paintNpData(session);};
  session._npPaint=paintAll;
  paint();paintNpData(session);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#npTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#npTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    npSaveSample(b);
    b.ix=ix;npMirror(session);
    b.jigx=0;b.jigy=0;
    if(session.sw)session.sw.reset();
    paintAll();
    const ss=npSample(b);
    hint.textContent=T("ركّبت المعلّق ","You fitted suspension ")+sampleNames[ix]+T(": مواضع بقع حيوده المسجلة "," : its recorded diffraction spot positions are ")+((ss.recL!=null?1:0)+(ss.recR!=null?1:0))+T(" من 2 وخطواته البراونية المسجلة "," of 2 and its recorded Brownian steps ")+ss.rows.length+T(" من 5، محفوظة كما تركتها. بيانات المعلّقات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," of 5, preserved exactly as you left them. The data of the other suspensions are preserved exactly as they are and never mix.");
  };
  stage.querySelectorAll("[data-sample]").forEach(ch=>{ch.onclick=()=>fitSample(+ch.dataset.sample);});
  q("#npStage1").onclick=()=>{b.stage=1;paint();};
  q("#npStage2").onclick=()=>{
    if(!(b.recL!=null&&b.recR!=null)){hint.textContent=T("المرحلة الثانية مقفلة حتى تكتمل الأولى لهذا المعلّق: سجّل موضعي بقعتي الرتبة الأولى على مسطرة الشاشة.","Stage two stays locked until stage one is complete for this suspension: record both first order spot positions on the screen ruler.");return;}
    b.stage=2;paint();
  };
  const setTc=(tc)=>{
    if(tc===b.Tc)return;
    if(session.rows.length||b.settled){
      hint.textContent=T("حرارة الحمّام مقفلة لهذا المعلّق في هذه الجولة: الخطوات المسجلة قِيست عند "+AR(b.Tc)+" °C واللزوجة المعلنة عندها "+AR(LAB_NP.ETA[b.Tc].toFixed(2))+" mPa·s، وخلط حرارة ثانية في خط المطابقة نفسه يخلط ثابتَي انتشار مختلفين. احذف الخطوات المسجلة من الجدول أولًا، ثم غيّر الحرارة.","The bath temperature is locked for this suspension in this run: the recorded steps were measured at "+b.Tc+" °C with the viscosity stated there, "+LAB_NP.ETA[b.Tc].toFixed(2)+" mPa·s, and mixing a second temperature into the same fit line would mix two different diffusion constants. Delete the recorded steps from the table first, then change the temperature.");
      return;
    }
    b.Tc=tc;npSaveSample(b);
    if(session.sw)session.sw.reset();
    paint();
    hint.textContent=T("ضُبط حمّام الماء على "+AR(tc)+" °C: الترمومتر وبطاقة اللزوجة المعلنة وحجم كل خطوة براونية قادمة والاستخراج كلها تتبع الحرارة الجديدة.","The water bath is set to "+tc+" °C: the thermometer, the stated viscosity card, the size of every coming Brownian step and the extraction all follow the new temperature.");
  };
  q("#npTc50").onclick=()=>setTc(50);
  q("#npTc55").onclick=()=>setTc(55);
  q("#npTc60").onclick=()=>setTc(60);
  q("#npTgtL").onclick=()=>{b.target="L";paint();};
  q("#npTgtR").onclick=()=>{b.target="R";paint();};
  q("#npRecSpot").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا من مفتاح الطاقة على لوحة التحكم أسفل المشهد، فمن غير طاقة لا بقع حيود ولا تسجيل.","The power is off: switch it on first from the power rocker on the control deck at the foot of the scene; with no power there are no diffraction spots and no recording.");return;}
    if(b.target==="L"){
      if(!(b.marker<0)){hint.textContent=T("الهدف الأيسر يقع يسار البقعة المركزية: اسحب العلامة إلى اليسار من الصفر.","The left target sits to the left of the central spot: drag the marker to the left of zero.");return;}
      b.recL=b.marker;
    }else{
      if(!(b.marker>0)){hint.textContent=T("الهدف الأيمن يقع يمين البقعة المركزية: اسحب العلامة إلى اليمين من الصفر.","The right target sits to the right of the central spot: drag the marker to the right of zero.");return;}
      b.recR=b.marker;
    }
    npSaveSample(b);
    paintAll();
    hint.textContent=T("سُجّل الموضع. اختر الهدف الآخر واسحب العلامة على مركزه وسجّله، ثم افتح المرحلة الثانية.","Position recorded. Choose the other target, drag the marker onto its centre and record it, then open stage two.");
  };
  q("#npRecPos").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا من مفتاح الطاقة على لوحة التحكم أسفل المشهد، فمن غير طاقة إضاءة المجهر مطفأة ولا تسجيل.","The power is off: switch it on first from the power rocker on the control deck at the foot of the scene; with no power the microscope lamp is dark and recording is disabled.");return;}
    if(b.done2){hint.textContent=T("اكتملت الخطوات الخمس لهذا المعلّق بالفعل: انظر الاستخراج تحت مساحة العمل.","All five steps are already recorded for this suspension: see the extraction below the workspace.");return;}
    if(!b.settled){hint.textContent=T("الجسيم لم يستقر بعد في هذه الخطوة: شغّل ساعة الإيقاف حتى الفترة المعلنة ثم أوقفها، فيستقر الجسيم، وبعدها سجّل موضعه.","The particle has not settled yet in this step: run the stopwatch to the stated interval and stop it, the particle settles, and only then record its position.");return;}
    const prev=session.rows.length?session.rows[session.rows.length-1]:{x:0,y:0};
    const row={k:b.step,t:b.stepT,x:b.cx,y:b.cy,msd:(b.cx-prev.x)*(b.cx-prev.x)+(b.cy-prev.y)*(b.cy-prev.y)};
    session.rows.push(row);
    b.step++;b.settled=false;b.stepT=0;b.hintedShort=false;
    if(session.sw)session.sw.reset();
    if(b.step>5)b.done2=true;
    npSaveSample(b);
    paintAll();
    hint.textContent=b.done2?T("سُجّلت الخطوة الخامسة: اكتملت المرحلة الثانية لهذا المعلّق. انظر الرسم والاستخراج تحت مساحة العمل.","Fifth step recorded: stage two is complete for this suspension. See the graph and extraction below the workspace."):T("سُجّل الموضع في الجدول مع مربع إزاحة الخطوة. ابدأ الخطوة التالية بساعة الإيقاف.","Position recorded in the table with the step squared displacement. Start the next step with the stopwatch.");
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown
     themselves: the power rocker toggles the power and each
     step pad tap steps the standing value by exactly one
     step (0.5 cm for the marker, 0.1 µm for the crosshair)
     at pointerdown. The marker and crosshair drags carry
     their pointer id, end at pointerup or pointercancel,
     and are never cancelled by a pointermove that reports
     no button held. Every conversion reads the one NP_GEOM
     definition the scenes themselves are drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const G=b.stage===1?NP_GEOM.s1:NP_GEOM.s2;
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const setMarker=v=>{b.marker=Math.max(-65,Math.min(65,Math.round(v*2)/2));};
  const setCross=(x,y)=>{b.cx=Math.max(-45,Math.min(45,Math.round(x*10)/10));b.cy=Math.max(-45,Math.min(45,Math.round(y*10)/10));};
  const focusScene=()=>{const sb=q("#npScene");if(sb)sb.focus();};
  const stepMarker=(d,sel)=>{
    b.sel=sel;setMarker(b.marker+d);focusScene();paint();
    hint.textContent=T("خطوة علامة: موضع العلامة الواقف الآن ","Marker step: the standing marker position is now ")+b.marker.toFixed(1)+T(" cm في نافذة لوحة التحكم. تابع بوسادتي الخطوة ±0.5 cm أو بسهمَي لوحة المفاتيح حتى يقف خط العلامة على مركز البقعة بالضبط."," cm in the control deck window. Continue with the ±0.5 cm step pads or the keyboard arrows until the marker line stands exactly on the centre of the spot.");
  };
  const stepCross=(axis,d,sel)=>{
    b.sel=sel;
    if(axis==="x")setCross(b.cx+d,b.cy);else setCross(b.cx,b.cy+d);
    focusScene();paint();
    hint.textContent=T("خطوة شعيرة: إحداثيات الشعيرة الواقفة الآن ","Crosshair step: the standing crosshair coordinates are now ")+"x "+b.cx.toFixed(1)+" · y "+b.cy.toFixed(1)+T(" µm في نافذة القراءة داخل المشهد. تابع بوسادات الخطوة ±0.1 µm أو بأسهم لوحة المفاتيح حتى يطابق مركز الشعيرة مركز الجسيم بالضبط."," µm in the readout window inside the scene. Continue with the ±0.1 µm step pads or the keyboard arrows until the crosshair centre matches the particle centre exactly.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),G=b.stage===1?NP_GEOM.s1:NP_GEOM.s2;
    if(inRect(p,G.pwr)){
      b.sel="pwr";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: الليزر والمجهر حيّان، ويمكنك السحب والتسجيل.","The bench is on: the laser and the microscope are live, and you can drag and record.")
        :T("أُطفئت المنصة: البقع والجسيم مظلمة والتسجيل مرفوض حتى تعيد تشغيلها بضغط مفتاح الطاقة. قراءاتك المسجلة محفوظة كما هي.","The bench is off: the spots and the particle are dark and recording is refused until you switch it back on by tapping the power rocker. Your recorded readings are kept as they are.");
      paint();
      return;
    }
    if(b.stage===1){
      if(inRect(p,G.padL)){stepMarker(-0.5,"padL");return;}
      if(inRect(p,G.padR)){stepMarker(0.5,"padR");return;}
      const mx=npMarkerX(b.marker);
      if(Math.abs(p.x-mx)<=10&&p.y>=156&&p.y<=300){
        /* Both drags keep their grab offset, so grabbing away from
           the standing position never snaps the value (Round 5
           drag audit). */
        drag={role:"marker",pid:e.pointerId,off:p.x-mx};
        b.sel="marker";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        focusScene();e.preventDefault();paintSoon();
        return;
      }
    }else{
      if(inRect(p,G.padXL)){stepCross("x",-0.1,"padXL");return;}
      if(inRect(p,G.padXR)){stepCross("x",0.1,"padXR");return;}
      if(inRect(p,G.padYD)){stepCross("y",-0.1,"padYD");return;}
      if(inRect(p,G.padYU)){stepCross("y",0.1,"padYU");return;}
      const hx=NP_GEOM.s2.cx+b.cx*NP_GEOM.s2.sc,hy=NP_GEOM.s2.cy-b.cy*NP_GEOM.s2.sc;
      if(p.x>=45&&p.x<=315&&p.y>=15&&p.y<=285&&(Math.abs(p.x-hx)<=9||Math.abs(p.y-hy)<=9||Math.hypot(p.x-hx,p.y-hy)<=18)){
        drag={role:"cross",pid:e.pointerId,offX:p.x-hx,offY:p.y-hy};
        b.sel="cross";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        focusScene();e.preventDefault();paintSoon();
        return;
      }
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyDrag(p);
    paintSoon();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    if(drag.role==="marker")setMarker(npMarkerVal(p.x-drag.off));
    else if(drag.role==="cross"){const v=npCrossVal(p.x-drag.offX,p.y-drag.offY);setCross(v.x,v.y);}
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paint();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  q("#npScene").addEventListener("keydown",e=>{
    if(session.finished)return;
    if(b.stage===1){
      if(e.key==="ArrowLeft"){stepMarker(-0.5,"padL");e.preventDefault();}
      else if(e.key==="ArrowRight"){stepMarker(0.5,"padR");e.preventDefault();}
    }else{
      if(e.key==="ArrowLeft"){stepCross("x",-0.1,"padXL");e.preventDefault();}
      else if(e.key==="ArrowRight"){stepCross("x",0.1,"padXR");e.preventDefault();}
      else if(e.key==="ArrowUp"){stepCross("y",0.1,"padYU");e.preventDefault();}
      else if(e.key==="ArrowDown"){stepCross("y",-0.1,"padYD");e.preventDefault();}
    }
  });
  let lastJig=0;
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    if(b.stage===2&&!b.done2){
      const running=session.sw&&session.sw.isRunning();
      if(running&&!b.settled){
        const now=performance.now();
        if(now-lastJig>130){
          lastJig=now;
          b.jigx=(Math.random()-0.5)*1.6;b.jigy=(Math.random()-0.5)*1.6;
          paintScene();
        }
      }else if(!running&&(b.jigx||b.jigy)){
        b.jigx=0;b.jigy=0;
        paintScene();
      }
      if(!running&&session.sw&&!b.settled&&session.sw.value()>0){
        const t=+session.sw.value().toFixed(1),tau=LAB_NP.TAUS[b.step-1];
        if(t>2.5*tau){
          session.sw.reset();
          hint.textContent=T("تركت الخطوة تعمل أطول بكثير من فترتها المعلنة، فأُلغيت: صفّرت المنصة الساعة، فأعد الخطوة ","You let the step run far beyond its stated interval, so it was cancelled: the bench reset the watch, so redo step ")+AR(b.step)+T(" من أولها."," from its start.");
        }else if(t>=0.9*tau){
          const mag=Math.sqrt(4*npD(b)*t);
          let nx=b.px,ny=b.py,tries=0;
          do{const a=Math.random()*2*Math.PI;nx=b.px+mag*Math.cos(a);ny=b.py+mag*Math.sin(a);tries++;}
          while((Math.abs(nx)>43||Math.abs(ny)>43)&&tries<80);
          b.px=nx;b.py=ny;b.jigx=0;b.jigy=0;
          b.stepT=t;b.settled=true;
          npSaveSample(b);
          paint();
          hint.textContent=T("استقر الجسيم عند موضعه الجديد بعد ","The particle settled at its new position after ")+AR(b.stepT.toFixed(1))+T(" ثانية: اسحب الشعيرة حتى يطابق مركزها مركزه وسجّل الموضع."," s: drag the crosshair until its centre matches its centre and record the position.");
        }else if(t>0.5&&!b.hintedShort){
          b.hintedShort=true;npSaveSample(b);
          hint.textContent=T("أوقفت الساعة قبل اكتمال الفترة المعلنة: أكمل تشغيلها حتى ","You stopped the watch before the stated interval completed: run it on to ")+AR(tau)+T(" ثانية على الأقل أو صفّرها وابدأ الخطوة من جديد."," s at least, or reset it and start the step again.");
        }
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}

function paintNpData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#npTblPanel"),pG=stage.querySelector("#npDataBelow");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  let html="";
  if(b.recL!=null||b.recR!=null){
    const fmt=v=>v==null?"":v.toFixed(1);
    html+=`<h3 style="margin-top:10px">${T("مواضع بقع الحيود لهذا المعلّق (المرحلة 1)","Diffraction spot positions for this suspension (stage 1)")}</h3>
   <table class="tt"><thead><tr><th>${T("الهدف","Target")}</th><th>${T("الموضع على مسطرة الشاشة (cm)","Position on the screen ruler (cm)")}</th></tr></thead><tbody>
   <tr><td>${T("البقعة اليسرى، الرتبة −1","Left spot, order −1")}</td><td dir="ltr">${fmt(b.recL)}</td></tr>
   <tr><td>${T("البقعة اليمنى، الرتبة +1","Right spot, order +1")}</td><td dir="ltr">${fmt(b.recR)}</td></tr>
   </tbody></table>`;
  }
  if(rows.length){
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.k}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.x.toFixed(1)}</td><td dir="ltr">${r.y.toFixed(1)}</td><td dir="ltr">${r.msd.toFixed(1)}</td><td>${i===rows.length-1?`<button class="btn ghost sm" data-last="1" aria-label="${T("حذف آخر خطوة","Delete the last step")}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    html+=`<h3 style="margin-top:12px">${T("خطوات الحركة البراونية لهذا المعلّق (المرحلة 2)","Brownian steps for this suspension (stage 2)")}</h3>
   <table class="tt"><thead><tr><th>${T("الخطوة","Step")}</th><th>${T("زمن الخطوة t (s)","Step time t (s)")}</th><th>${T("س (µm)","x (µm)")}</th><th>${T("ص (µm)","y (µm)")}</th><th>${T("مربع إزاحة الخطوة (µm²)","Step squared displacement (µm²)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(!html)html=`<p class="small" style="margin:8px 0 0">${T("لا قياسات بعد لهذا المعلّق: سجّل موضعي بقعتي الحيود في المرحلة الأولى أولًا.","No measurements yet for this suspension: record the two diffraction spot positions in stage one first.")}</p>`;
  pT.innerHTML=html;
  const del=pT.querySelector("button[data-last]");
  if(del)del.onclick=()=>{
    const last=session.rows.pop();
    if(last){b.step=last.k;b.settled=false;b.stepT=0;b.done2=false;
      const prev=session.rows.length?session.rows[session.rows.length-1]:{x:0,y:0};
      b.px=prev.x;b.py=prev.y;
      if(session.sw)session.sw.reset();
      npSaveSample(b);
    }
    if(session._npPaint)session._npPaint();
    const hint=stage.querySelector("#npHint");
    if(hint)hint.textContent=T("حُذفت آخر خطوة: أعد قياسها بساعة الإيقاف من موضع الجسيم الحالي.","Last step deleted: remeasure it with the stopwatch from the particle's current position.");
  };
  const stage1Done=b.recL!=null&&b.recR!=null;
  if(!stage1Done){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج هذا المعلّق حين تكتمل مرحلته الأولى: سجّل موضعي بقعتي الرتبة الأولى على مسطرة الشاشة.","The extraction of this suspension unlocks when its stage one is complete: record both first order spot positions on the screen ruler.")}</p>`;
    return;
  }
  const span=b.recR-b.recL,xBar=span/2,dHat=npDHat(span),dAcc=2*b.r;
  const errD=Math.abs(dHat-dAcc)/dAcc*100;
  let out=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("الامتداد المقاس بين البقعتين","Measured span between the two spots")}</span><b dir="ltr">${span.toFixed(1)} cm</b></div>
     <div class="lab-xrow"><span>${T("زاوية الحيود من نصف امتدادك وبعد الشاشة: θ = atan((الامتداد/2) ÷ L)","Your diffraction angle from half your span and the screen distance: θ = atan((span/2) / L)")}</span><b dir="ltr">θ = ${(Math.atan((xBar/100)/LAB_NP.L)*180/Math.PI).toFixed(2)}°</b></div>
     <div class="lab-xrow"><span>${T("تباعد جسيماتك من الحيود (d = λ / sin θ)","Your particle spacing from diffraction (d = λ / sin θ)")}</span><b dir="ltr">${dHat.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("التباعد المقبول في هذه الجلسة","Accepted spacing in this session")}</span><b dir="ltr">${dAcc} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ قياس الحيود","Percentage error of the diffraction measurement")}</span><b dir="ltr">${errD.toFixed(1)}%</b></div>
   </div>`;
  if(!b.done2){
    out+=`<p class="small" style="margin:10px 0 0">${T("أكمل المرحلة الثانية من شريحتها بالأعلى: خطوات براونية مسجلة ","Complete stage two from its chip above: Brownian steps recorded ")}${AR(rows.length)}${T(" من "," of ")}${AR(5)}${T("، وبعدها يظهر ثابت انتشارك ونصف قطرك وفحص الاتساق هنا."," , after which your diffusion constant, your radius and the consistency check appear here.")}</p>`;
    pG.innerHTML=out;return;
  }
  const pts=rows.map(r=>({x:r.t,y:r.msd}));
  const fit=labFit(pts,"x","y");
  if(!fit||!(fit.slope>0)){
    pG.innerHTML=out+`<p class="small" style="margin:10px 0 0">${T("الخطوات الحالية لا تعطي خط استخراج صالحًا. احذف آخر خطوة من الجدول وقِسها من جديد.","The current steps do not give a usable extraction line. Delete the last step from the table and measure it again.")}</p>`;
    return;
  }
  const DHat=fit.slope/4;
  const rHat=LAB_NP.KB*(b.Tc+273.15)/(6*Math.PI*npEta(b)*(DHat*1e-12))*1e9;
  const errR=Math.abs(rHat-b.r)/b.r*100;
  const consD=2*rHat,consDiff=Math.abs(dHat-consD)/consD*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errD+errR)/2)));
  out=labPlot12(pts,{prefix:"npG",aria:T("رسم مربع إزاحة الخطوة مقابل زمن الخطوة من قراءاتك مع خط أفضل مطابقة ميله أربعة أمثال ثابت الانتشار","Graph of the step squared displacement against the step time from your readings, with a best fit line whose slope is four times the diffusion constant"),xTitle:T("زمن الخطوة t (s)","Step time t (s)"),yTitle:T("مربع إزاحة الخطوة (µm²)","Step squared displacement (µm²)"),zeroX:true,zeroY:true,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)})+out;
  out+=`<p class="lab-eq" dir="ltr">⟨Δr²⟩ = ${(fit.slope).toFixed(2)} · t ${fit.inter<0?"−":"+"} ${Math.abs(fit.inter).toFixed(2)} µm²</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ثابت انتشارك من الميل (الميل ÷ 4)","Your diffusion constant from the slope (slope / 4)")}</span><b dir="ltr">D = ${fit.slope.toFixed(2)} / 4 = ${DHat.toFixed(3)} µm²/s</b></div>
     <div class="lab-xrow"><span>${T("نصف قطرك من علاقة ستوكس أينشتاين عند حرارة ولزوجة معلنتين","Your radius from the Stokes-Einstein relation at the stated temperature and viscosity")}</span><b dir="ltr">${rHat.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("نصف القطر المقبول في هذه الجلسة","Accepted radius in this session")}</span><b dir="ltr">${b.r} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نصف قطرك","Percentage error of your radius")}</span><b dir="ltr">${errR.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("فحص الاتساق: تباعد الحيود مقابل ضعف نصف قطرك البراوني","Consistency check: diffraction spacing against twice your Brownian radius")}</span><b dir="ltr">${dHat.toFixed(0)} nm vs ${(consD).toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق بين المسطرتين المستقلتين","Percentage difference between the two independent rulers")}</span><b dir="ltr">${consDiff.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="npFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#npFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست حجم الجسيمات النانوية بمسطرتين مستقلتين تمامًا: في الأولى قرأت موضعي بقعتي الحيود من الرتبة الأولى على مسطرة الشاشة فجاء الامتداد بينهما "+AR(span.toFixed(1))+" سنتيمتر، ومنه تباعد جسيماتك "+AR(dHat.toFixed(0))+" نانومتر مقابل المقبول "+AR(dAcc)+" نانومتر، بنسبة خطأ "+AR(errD.toFixed(1))+"٪. وفي الثانية تبعت رقص جسيم واحد براونيًا عبر خمس خطوات بأزمنة قستها بساعة الإيقاف ومواضع قرأتها بالشعيرة على شبكة الميكرومتر، فجاء ميل خط مربع الإزاحة مقابل الزمن يعطي ثابت انتشار "+AR(DHat.toFixed(3))+" ميكرومتر مربع لكل ثانية، ومنه نصف قطرك بعلاقة ستوكس أينشتاين "+AR(rHat.toFixed(0))+" نانومتر مقابل المقبول "+AR(b.r)+" نانومتر، بنسبة خطأ "+AR(errR.toFixed(1))+"٪، واتفقت المسطرتان بنسبة فرق "+AR(consDiff.toFixed(1))+"٪ فقط. الدرس: الجسيم الصغير يرقص لأن ضربات جزيئات السائل لا تتوازن على جسم بهذا الصغر، وكلما صغُر الجسيم رقص أعنف وانتشر أسرع، وهذا هو ما يجعل الحركة البراونية نفسها مسطرة لقياس الحجم.",
      "You sized the nanoparticles with two completely independent rulers: in the first you read the positions of the two first order diffraction spots on the screen ruler, giving a span of "+span.toFixed(1)+" cm, and from it your particle spacing of "+dHat.toFixed(0)+" nm against the accepted "+dAcc+" nm, a percentage error of "+errD.toFixed(1)+"%. In the second you followed the Brownian dance of a single particle over five steps whose times you measured with the stopwatch and whose positions you read with the crosshair on the micrometre grid, and the slope of your squared displacement against time line gave a diffusion constant of "+DHat.toFixed(3)+" square micrometres per second, and from it your radius by the Stokes-Einstein relation of "+rHat.toFixed(0)+" nm against the accepted "+b.r+" nm, a percentage error of "+errR.toFixed(1)+"%, and the two rulers agreed to a difference of only "+consDiff.toFixed(1)+"%. The lesson: a small particle dances because the kicks of the liquid molecules do not balance on a body this small, and the smaller the particle the more violent the dance and the faster the diffusion, which is exactly what makes Brownian motion itself a ruler for size.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Exp 58 extraction, calc and gate mirrors ----------
   Pure views over the bench state, mirroring paintNpData and
   the shipped record handlers exactly (same spot records, same
   span and spacing arithmetic, same least squares sums as the
   shell labFit, same diffusion constant, Stokes-Einstein
   radius, consistency, error and score arithmetic, same gate
   order in each record handler), for the workspace rail, the
   Orbi guidance strip, the sound block and tests. They name
   gates and state only: a suspension's accepted spacing and
   radius are exposed only inside extract once that suspension
   is complete, and the learner's own spacing, radius and
   their percentage errors exactly where the bench's own
   extraction already reveals them (the spacing and its error
   once stage one is complete, the radius and its error once
   stage two is complete); calc carries only the stated
   wavelength, screen distance, bath temperature and viscosity,
   the standing marker or crosshair the scene windows display,
   the learner's own records and counts, and booleans naming
   what is missing, mirroring the missing list the bench
   itself prints. */
function npFitOf(rows){
  const n=rows.length;let sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(r=>{sx+=r.t;sy+=r.msd;sxx+=r.t*r.t;sxy+=r.t*r.msd;});
  const den=n*sxx-sx*sx;
  if(!den)return null;
  const slope=(n*sxy-sx*sy)/den;
  return {slope:slope,inter:(sy-slope*sx)/n};
}
function npSampleComplete(ss){
  if(!(ss.recL!=null&&ss.recR!=null&&ss.done2))return false;
  const fit=npFitOf(ss.rows);
  return !!(fit&&fit.slope>0);
}
function npExtractBench(b){
  const names=["A","B","C"];
  const smp=npSample(b),rows=smp.rows;
  const spots=(smp.recL!=null?1:0)+(smp.recR!=null?1:0);
  const stage1=spots===2;
  const base={ok:false,ix:b.ix||0,suspensionName:names[b.ix||0],spots:spots,
    steps:rows.length,stage1:stage1,done2:!!smp.done2};
  if(!stage1)return base;
  const span=smp.recR-smp.recL,dHat=npDHat(span),dAcc=2*smp.r;
  const errD=Math.abs(dHat-dAcc)/dAcc*100;
  if(!npSampleComplete(smp)){
    return {ok:false,ix:b.ix||0,suspensionName:names[b.ix||0],spots:spots,
      steps:rows.length,stage1:true,done2:!!smp.done2,
      span:span,dHat:dHat,errD:errD};
  }
  const fit=npFitOf(rows);
  const DHat=fit.slope/4;
  const rHat=LAB_NP.KB*(smp.Tc+273.15)/(6*Math.PI*(LAB_NP.ETA[smp.Tc]*1e-3)*(DHat*1e-12))*1e9;
  const errR=Math.abs(rHat-smp.r)/smp.r*100;
  const consDiff=Math.abs(dHat-2*rHat)/(2*rHat)*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errD+errR)/2)));
  return {ok:true,ix:b.ix||0,suspensionName:names[b.ix||0],spots:spots,
    steps:rows.length,stage1:true,done2:true,
    span:span,dHat:dHat,acceptedSpacing:dAcc,errD:errD,
    slope:fit.slope,inter:fit.inter,DHat:DHat,rHat:rHat,
    acceptedRadius:smp.r,errR:errR,consDiff:consDiff,score:score};
}
function npCalcOf(b){
  const names=["A","B","C"];
  const smp=npSample(b),rows=smp.rows;
  const ex=npExtractBench(b);
  const spots=(smp.recL!=null?1:0)+(smp.recR!=null?1:0);
  const perSample=b.samples.map((ss,i2)=>({
    name:names[i2],
    spots:(ss.recL!=null?1:0)+(ss.recR!=null?1:0),
    steps:ss.rows.length,
    stage1:ss.recL!=null&&ss.recR!=null,
    complete:npSampleComplete(ss),
    current:i2===(b.ix||0)}));
  return {ix:b.ix||0,suspensionName:names[b.ix||0],
    power:!!b.power,stage:b.stage||1,target:b.target||"L",
    marker:b.marker,cx:b.cx,cy:b.cy,
    Tc:smp.Tc,eta:LAB_NP.ETA[smp.Tc],lam:LAB_NP.LAM,L:LAB_NP.L,
    recL:smp.recL,recR:smp.recR,spots:spots,
    steps:rows.length,step:smp.step,settled:!!smp.settled,stepT:smp.stepT,
    tau:smp.step>=1&&smp.step<=5?LAB_NP.TAUS[smp.step-1]:null,
    stage1:spots===2,done2:!!smp.done2,complete:npSampleComplete(smp),
    span:ex.span!=null?ex.span:null,
    dHat:ex.dHat!=null?ex.dHat:null,errD:ex.errD!=null?ex.errD:null,
    DHat:ex.ok?ex.DHat:null,rHat:ex.ok?ex.rHat:null,
    errR:ex.ok?ex.errR:null,consDiff:ex.ok?ex.consDiff:null,
    ok:ex.ok,score:ex.ok?ex.score:null,
    doneSamples:perSample.filter(x=>x.complete).length,
    perSample:perSample};
}
/* The shipped record gates, pure: they mirror what a press of
   the current stage's record button does at the bench's
   current state, in each handler's own order, and return the
   name of the gate that would refuse it (or null when the
   press lands). */
function npGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.stage===1){
    if(b.target==="L"&&!(b.marker<0))return "wrongSideL";
    if(b.target!=="L"&&!(b.marker>0))return "wrongSideR";
    return null;
  }
  if(b.done2)return "alreadyDone";
  if(!b.settled)return "notSettled";
  return null;
}

/* ---------- Exp 58 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[58]=buildNpBench;
window.ORB_LAB_58={meta:{id:58,engine:"1.0"},
  mount:function(session){return buildNpBench(session);},
  paintData:function(session){return paintNpData(session);},
  extract:npExtractBench,calc:npCalcOf,gateKey:npGateKey};
