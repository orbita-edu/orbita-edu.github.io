"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 18 (electric field
   lines as an equipotential mapping bench: a conductive sheet
   with a printed centimetre grid carries one of three tray
   field configurations, two point electrodes or two parallel
   plates fed by a stated supply; the learner moves a probe
   with a contact state from grid point to grid point, reads
   each point's potential on the digital voltmeter, and records
   the points whose displayed potential equals each assigned
   target, building equipotential traces point by point; with
   two completed traces they stand the two cursors of the
   centimetre scale at the traces' central axis points and
   the bench computes E = dV/dx from their own values against
   the model's accepted central field of the configuration).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 18; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line is composed as the batch
   standard three short lines (Step / Recorded / Next), every
   value still read from the same bench state.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[18] = buildEqBench) and publishes
   window.ORB_LAB_18 = { meta: { id: 18, engine: "1.0" },
   mount, paintData, extract, calc, gateKey }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12, Exp 16 and Exp 17 splits: the LAB_DEFS[18]
   descriptor, with its init and instructions (platform
   registry data; its init draws the session's three tray
   configurations itself from LAB_EQP and runs only through
   startBenchLab, which the loader wraps, so this module's
   functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 18, and
   the fs18 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind
   their existing typeof guards, exactly as the fs17 shell
   reads its module's functions. Shared pieces that stay in
   the monolith: LAB_EQP (the bench's generator sets, read by
   the shell-resident LAB_DEFS[18] init as well as by this
   module's eq2Cfg fallback, so it remains a monolith global
   and this module reads it at run time); and the shared
   bench plumbing the builder calls at run time (feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, T,
   AR, ri and the LAB_BENCH_BUILDERS registry). No eq or eq2
   helper (eqPotential, eqRound1, eqTargets, eqAcceptedE,
   eqTracedCount, eq2Wire, eq2Lead, eq2Post, eq2LCD,
   eq2Screw, eq2Cfg, eq2ProbeGeom, eq2SceneInner,
   eq2ScaleSVG, buildEqBench, paintEqData) is called by any
   other experiment's bench (grep-proven across index.html
   and labs/*.js before the move: the only outside reference
   was the registration line itself, replaced by a stub);
   the only cross references are the fs18 shell blocks in
   index.html reading window.ORB_LAB_18 at run time, exactly
   as designed.
   ===================================================================== */

/* ---------- Exp 18 model helpers (moved from index.html) ----------
   The bench's own potential model, its display rounding, its
   assignable targets, its accepted central field and its
   trace counter: the single source of truth the shipped
   bench computed with, byte-identical to the inline
   original. LAB_EQP itself stays in index.html (see the
   header note). */
function eqPotential(b,gx,gy){
  if(b.geom==="plates")return b.Vs/2+b.Vs*gx/10;
  const rp=Math.hypot(gx+4,gy),rm=Math.hypot(gx-4,gy);
  return 5+b.K*Math.log(rm/rp);
}
function eqRound1(v){return Math.round(v*10)/10;}
/* The assignable targets of a geometry: potentials read at
   the central axis whose rounded value at least three grid
   points share exactly, crossing the axis exactly once. */
function eqTargets(b){
  const candX=b.geom==="plates"?[-3,-1,1,3]:[-3,-2,-1,0,1,2,3];
  const out=[];
  candX.forEach(gx=>{
    const t=eqRound1(eqPotential(b,gx,0));
    if(out.some(o=>o.t===t))return;
    let cnt=0,ax=0,axX=0;
    for(let x=-4;x<=4;x++)for(let y=-3;y<=3;y++){
      if(b.geom==="points"&&y===0&&(x===4||x===-4))continue;
      if(eqRound1(eqPotential(b,x,y))===t){cnt++;if(y===0){ax++;axX=x;}}
    }
    if(cnt>=3&&ax===1)out.push({t:t,ax:axX});
  });
  return out.sort((a,c)=>a.t-c.t);
}
function eqAcceptedE(b){
  return b.geom==="plates"?b.Vs/0.10:50*b.K;
}
function eqTracedCount(b,t){
  const arr=b.traces[t.toFixed(1)];
  return arr?arr.length:0;
}

/* ============================================================
   Exp 18: EQUIPOTENTIAL MAPPING BENCH — FLAGSHIP REBUILD
   (the Exp 11/12/16 template). The old light map scene, the
   analogue needle voltmeter and the two typed inputs (the
   point reading and the axis separation) are gone. In their
   place: one composed apparatus scene on the dark lab table —
   the conductive sheet on its dark board, a fixed DC SUPPLY
   device with its stated voltage on its LCD and two
   orthogonally routed feed wires to the electrodes, a
   DIGITAL VOLTMETER device on the table wired to the probe
   by its two test leads, and a tray of THREE field
   configurations across the top of the scene. The probe is
   the same real stylus with a CONTACT STATE: it starts
   LIFTED, the voltmeter LCD rests at zero, the probe only
   moves while lifted, and tapping its handle presses its
   tip onto the sheet, when the LCD shows that point's
   potential. «Record point» captures the displayed value —
   nothing is typed anywhere — and a point joins the selected
   target's trace only when the displayed value equals the
   target exactly, the shipped gate with the typing removed.
   The field extraction keeps its measurement act: the
   learner drags two cursors on the centimetre scale until
   each stands at its trace's central axis point (marked
   above the scale), and the separation is read from the
   cursors' own positions, snapped to the scale's 0.5 cm
   least count.
   SINGLE SOURCE OF TRUTH: eqPotential / eqTargets /
   eqAcceptedE above are untouched; the display rounds only
   at the LCD, at the standing 0.1 V granularity (eqRound1),
   so a captured value is bit-identical to what the old
   bench's perfect learner typed against the needle. The
   voltmeter is single-range BY DESIGN, like Exp 12: its
   0.1 V granularity is part of this bench's audited
   calibration — the bench is exact by construction at
   exactly that granularity (the unrounded true potential
   of any recordable point deviates from its trace target
   by at most 0.05 V, and over all 216 ordered pairs of
   completable traces E = dV/dx reproduces the accepted
   central field with 0.000 percent error in every one of
   the 24 generatable configurations).
   SAMPLES RULE: the three tray configurations are this
   bench's samples: each is drawn from the standing
   generator (geometry by coin flip, K from LAB_EQP.Kset,
   Vs from LAB_EQP.Vsset), the second always takes the
   opposite geometry so every attempt offers both, and each
   keeps its own traces, extraction choice, cursor positions
   and result when the learner switches; completing any one
   configuration achieves the experiment's goal.
   WIRING: the supply feeds run in right-angle channels —
   left, bottom and right channels around the board, in the
   same polarity as shipped (red from the + post to the left
   point electrode or the right plate, black from the −
   post to the other electrode) — and every run ends inside
   its own terminal cap. The voltmeter's two flexible leads
   drape from its posts to the probe handle without crossing
   a device, a display or a label.
   Interaction is direct manipulation only: pointer events
   on the persistent SVG root, hit tested by coordinates
   with the letterboxed conversion of Exp 12. */
function eq2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/><path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function eq2Lead(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="5.5" stroke-linecap="round" opacity=".45"/><path d="${d}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>`;
}
function eq2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#eq2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function eq2LCD(x,y,w,val,unit,on){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
}
function eq2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function eq2Cfg(b){
  if(!b.cfgs||!b.cfgs.length){
    const draw=(geom)=>({geom:geom||(Math.random()<0.5?"points":"plates"),
      K:LAB_EQP.Kset[ri(0,LAB_EQP.Kset.length-1)],Vs:LAB_EQP.Vsset[ri(0,LAB_EQP.Vsset.length-1)],
      sel:{x:0,y:0},contact:false,target:null,traces:{},eA:null,eB:null,eRes:null,curA:-5,curB:5});
    const c0={geom:b.geom||"points",K:b.K||2,Vs:b.Vs||10,sel:b.sel||{x:0,y:0},contact:!!b.contact,
      target:b.target!=null?b.target:null,traces:b.traces||{},eA:b.eA,eB:b.eB,eRes:b.eRes,curA:-5,curB:5};
    b.cfgs=[c0,draw(c0.geom==="points"?"plates":"points"),draw()];
    b.cfgIx=0;
  }
  const C=b.cfgs[b.cfgIx||0];
  b.geom=C.geom;b.K=C.K;b.Vs=C.Vs;b.sel=C.sel;b.contact=C.contact;b.target=C.target;
  b.traces=C.traces;b.eA=C.eA;b.eB=C.eB;b.eRes=C.eRes;
  return C;
}
function eq2ProbeGeom(C){
  const sx=360+C.sel.x*40,sy=235-C.sel.y*40,pressed=!!C.contact;
  const tipX=sx,tipY=pressed?sy:sy-19;
  const u=pressed?[0,-1]:[0.8,-0.6],v=pressed?[1,0]:[0.6,0.8];
  return {sx:sx,sy:sy,tipX:tipX,tipY:tipY,u:u,v:v,pressed:pressed,knobX:tipX+u[0]*45,knobY:tipY+u[1]*45};
}
function eq2SceneInner(b){
  const C=eq2Cfg(b);
  const RED="#cf3a2c",BLK="#23262b";
  const X=gx=>360+gx*40,Y=gy=>235-gy*40;
  const f1=v=>Math.round(v*10)/10;
  /* the tray of three field configurations */
  let tray="";
  for(let i=0;i<3;i++){
    const cf=b.cfgs[i],x=12+i*232,fitted=i===(b.cfgIx||0);
    const glyph=cf.geom==="points"
      ?`<circle cx="${x+58}" cy="39" r="4.5" fill="#cfd6dd"/><circle cx="${x+80}" cy="39" r="4.5" fill="#cfd6dd"/><line x1="${x+58}" y1="39" x2="${x+80}" y2="39" stroke="#79838e" stroke-width="1.6"/>`
      :`<rect x="${x+54}" y="27" width="5" height="24" fill="#cfd6dd"/><rect x="${x+75}" y="27" width="5" height="24" fill="#cfd6dd"/>`;
    tray+=`<g opacity="${fitted?1:0.72}">
     <rect x="${x}" y="12" width="224" height="54" rx="9" fill="#242a31" stroke="${fitted?"#3ddc74":"#14171b"}" stroke-width="${fitted?2:1.3}"/>
     <circle cx="${x+26}" cy="39" r="10" fill="#39424c" stroke="#14171b" stroke-width="1"/>
     <text x="${x+26}" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${i+1}</text>
     ${glyph}
     <text x="${x+92}" y="35" font-size="11" font-weight="700" fill="#e8eef4">${cf.geom==="points"?T("قطبان نقطيان","Point electrodes"):T("لوحان متوازيان","Parallel plates")}</text>
     <text x="${x+92}" y="51" font-size="9.5" fill="#9fb0bd">${cf.geom==="plates"?("Vs = "+cf.Vs+" V"):("10 V · K = "+cf.K.toFixed(1))}</text>
     ${fitted?`<text x="${x+214}" y="51" text-anchor="end" font-size="8.5" font-weight="700" fill="#7ee2a0">${T("مركّب","FITTED")}</text>`:`<text x="${x+214}" y="51" text-anchor="end" font-size="8.5" fill="#8b96a1">${T("اضغط للتركيب","TAP TO FIT")}</text>`}
    </g>`;
  }
  let grid="",dots="";
  for(let gx=-4;gx<=4;gx++)grid+=`<line x1="${X(gx)}" y1="110" x2="${X(gx)}" y2="360" stroke="#3a3f45" stroke-width="${gx===0?1.6:0.8}" opacity="${gx===0?0.4:0.2}"/>`;
  for(let gy=-3;gy<=3;gy++)grid+=`<line x1="176" y1="${Y(gy)}" x2="544" y2="${Y(gy)}" stroke="#3a3f45" stroke-width="${gy===0?1.6:0.8}" opacity="${gy===0?0.4:0.2}"/>`;
  for(let gx=-4;gx<=4;gx++){
    grid+=`<text x="${X(gx)}" y="363" text-anchor="middle" font-size="8.5" fill="#3a3f45">${gx}</text>`;
    for(let gy=-3;gy<=3;gy++){
      if(C.geom==="points"&&gy===0&&(gx===4||gx===-4))continue;
      dots+=`<circle cx="${X(gx)}" cy="${Y(gy)}" r="2.6" fill="#3a3f45" opacity=".55"/>`;
    }
  }
  let elec="";
  if(C.geom==="points"){
    elec=[-4,4].map(gx=>`
     <rect x="${X(gx)-2.5}" y="210" width="5" height="13" fill="url(#eq2Brass)" stroke="#14171b" stroke-width=".8"/>
     <circle cx="${X(gx)}" cy="207" r="5" fill="url(#eq2Brass)" stroke="#14171b" stroke-width="1"/>
     <circle cx="${X(gx)}" cy="235" r="12" fill="url(#eq2Metal)" stroke="#14171b" stroke-width="1.4"/>
     <circle cx="${X(gx)-4}" cy="231" r="3.6" fill="#ffffff" opacity=".4"/>
     <text x="${X(gx)}" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="#23272b">${gx<0?"+":"−"}</text>`).join("");
  }else{
    elec=`
     <rect x="176" y="110" width="10" height="250" fill="url(#eq2Plate)" stroke="#3a3f45" stroke-width="1"/>
     <rect x="534" y="110" width="10" height="250" fill="url(#eq2Plate)" stroke="#3a3f45" stroke-width="1"/>
     <rect x="181" y="100" width="4" height="10" fill="url(#eq2Brass)" stroke="#14171b" stroke-width=".8"/>
     <circle cx="183" cy="98" r="4.5" fill="url(#eq2Brass)" stroke="#14171b" stroke-width="1"/>
     <rect x="535" y="100" width="4" height="10" fill="url(#eq2Brass)" stroke="#14171b" stroke-width=".8"/>
     <circle cx="537" cy="98" r="4.5" fill="url(#eq2Brass)" stroke="#14171b" stroke-width="1"/>
     <text x="196" y="126" font-size="10.5" font-weight="700" fill="#3a3f45">0 V</text>
     <text x="524" y="126" text-anchor="end" font-size="10.5" font-weight="700" fill="#3a3f45">${C.Vs} V</text>`;
  }
  const wires=C.geom==="points"
    ?eq2Wire("M 180 380 L 180 394 L 92 394 L 92 92 L 200 92 L 200 207",RED)
     +eq2Wire("M 48 380 L 48 398 L 640 398 L 640 92 L 520 92 L 520 207",BLK)
    :eq2Wire("M 180 380 L 180 394 L 640 394 L 640 92 L 537 92 L 537 98",RED)
     +eq2Wire("M 48 380 L 48 398 L 104 398 L 104 92 L 183 92 L 183 98",BLK);
  /* the learner's own traces, as shipped: a line through the
     recorded points of each target, the points themselves,
     and short field stubs perpendicular to a completed trace */
  let traced="";
  Object.keys(C.traces).forEach(k=>{
    const pts=C.traces[k].map(p=>{const c=p.split(",");return {x:+c[0],y:+c[1]};}).sort((a,c)=>a.y-c.y||a.x-c.x);
    if(pts.length>=2)traced+=`<path d="${pts.map((p,i)=>(i?"L":"M")+X(p.x)+" "+Y(p.y)).join(" ")}" fill="none" stroke="#d99a16" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>`;
    if(pts.length>=3)pts.forEach((p,i)=>{
      const p0=pts[Math.max(0,i-1)],p1=pts[Math.min(pts.length-1,i+1)];
      let tx=X(p1.x)-X(p0.x),ty=Y(p1.y)-Y(p0.y);
      const L=Math.hypot(tx,ty)||1;tx/=L;ty/=L;
      const nx=-ty*9,ny=tx*9,cx=X(p.x),cy=Y(p.y);
      traced+=`<line x1="${f1(cx-nx)}" y1="${f1(cy-ny)}" x2="${f1(cx+nx)}" y2="${f1(cy+ny)}" stroke="#1f8a70" stroke-width="1.8" opacity=".75"/>`;
    });
    pts.forEach(p=>{traced+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5.6" fill="#d99a16" stroke="#14171b" stroke-width="1.2"/>`;});
  });
  const pg=eq2ProbeGeom(C);
  const P=(t,w)=>[f1(pg.tipX+pg.u[0]*t+pg.v[0]*w),f1(pg.tipY+pg.u[1]*t+pg.v[1]*w)];
  const pTip=P(0,0),pC1=P(13,-5.4),pC2=P(13,5.4),pK1=P(10,-7.7),pK2=P(10,7.7),pK3=P(18,7.7),pK4=P(18,-7.7),
        pH1=P(17,-8.3),pH2=P(17,8.3),pH3=P(45,7),pH4=P(45,-7),pG1a=P(27,-7.9),pG1b=P(27,7.9),pG2a=P(35,-7.5),pG2b=P(35,7.5);
  const probe=`
   <ellipse cx="${pg.pressed?pg.sx:pg.sx+11}" cy="${pg.sy+5}" rx="${pg.pressed?14:17}" ry="${pg.pressed?4.5:5.5}" fill="#000000" opacity="${pg.pressed?0.32:0.15}"/>
   ${pg.pressed?"":`<line x1="${pg.tipX}" y1="${pg.tipY+2}" x2="${pg.sx}" y2="${pg.sy-3}" stroke="#3a3f45" stroke-width="1.4" stroke-dasharray="4 3" opacity=".55"/>`}
   <path d="M ${pC1[0]} ${pC1[1]} L ${pC2[0]} ${pC2[1]} L ${pTip[0]} ${pTip[1]} Z" fill="url(#eq2Steel)" stroke="#14171b" stroke-width=".9"/>
   <path d="M ${pK1[0]} ${pK1[1]} L ${pK2[0]} ${pK2[1]} L ${pK3[0]} ${pK3[1]} L ${pK4[0]} ${pK4[1]} Z" fill="url(#eq2Brass)" stroke="#14171b" stroke-width=".9"/>
   <path d="M ${pH1[0]} ${pH1[1]} L ${pH2[0]} ${pH2[1]} L ${pH3[0]} ${pH3[1]} L ${pH4[0]} ${pH4[1]} Z" fill="#2e3438" stroke="#14171b" stroke-width="1.1"/>
   <line x1="${pG1a[0]}" y1="${pG1a[1]}" x2="${pG1b[0]}" y2="${pG1b[1]}" stroke="#000000" stroke-width="1.6" opacity=".35"/>
   <line x1="${pG2a[0]}" y1="${pG2a[1]}" x2="${pG2b[0]}" y2="${pG2b[1]}" stroke="#000000" stroke-width="1.6" opacity=".35"/>
   <circle cx="${pg.knobX.toFixed(1)}" cy="${pg.knobY.toFixed(1)}" r="8.5" fill="#454d52" stroke="#14171b" stroke-width="1.2"/>
   ${pg.pressed?`<circle cx="${pg.knobX.toFixed(1)}" cy="${pg.knobY.toFixed(1)}" r="3.2" fill="#3ddc74"/>`:`<circle cx="${pg.knobX.toFixed(1)}" cy="${pg.knobY.toFixed(1)}" r="15" fill="none" stroke="#3ddc74" stroke-width="1.6" stroke-dasharray="4 3.5" opacity=".9"/>`}
   <circle cx="${pg.knobX.toFixed(1)}" cy="${pg.knobY.toFixed(1)}" r="17" fill="#ffffff" opacity="0" style="cursor:pointer"/>`;
  const dispV=C.contact?eqRound1(eqPotential(C,C.sel.x,C.sel.y)):0;
  const statedV=C.geom==="plates"?C.Vs:10;
  return `
   <defs>
    <linearGradient id="eq2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="eq2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="eq2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="eq2Board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5342"/><stop offset="1" stop-color="#3e382c"/>
    </linearGradient>
    <linearGradient id="eq2Sheet" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#edeade"/><stop offset="1" stop-color="#d6d2c2"/>
    </linearGradient>
    <radialGradient id="eq2Metal" cx="0.38" cy="0.35" r="0.9">
      <stop offset="0" stop-color="#dfe6ec"/><stop offset=".55" stop-color="#9fb0bc"/><stop offset="1" stop-color="#67757f"/>
    </radialGradient>
    <linearGradient id="eq2Plate" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#67757f"/><stop offset=".5" stop-color="#c8d2da"/><stop offset="1" stop-color="#67757f"/>
    </linearGradient>
    <linearGradient id="eq2Brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/>
    </linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#eq2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="114" cy="452" rx="100" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="589" cy="452" rx="112" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="360" cy="394" rx="200" ry="6" fill="#000" opacity=".28"/>
   ${tray}
   <g>
    <rect x="150" y="84" width="420" height="302" rx="10" fill="url(#eq2Board)" stroke="#17130c" stroke-width="1.4"/>
    ${eq2Screw(162,96)}${eq2Screw(558,96)}${eq2Screw(162,374)}${eq2Screw(558,374)}
    <rect x="170" y="104" width="380" height="262" rx="4" fill="url(#eq2Sheet)" stroke="#3a3f45" stroke-width="1.2"/>
    <text x="360" y="99" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#b9b09a">${T("ورقة موصلة","CONDUCTIVE SHEET")}</text>
    ${grid}
    ${elec}
    ${dots}
    ${traced}
    <circle cx="${pg.sx}" cy="${pg.sy}" r="10.5" fill="none" stroke="#1f8a70" stroke-width="2.6"/>
    <circle cx="${pg.sx}" cy="${pg.sy}" r="2.4" fill="#1f8a70"/>
   </g>
   ${wires}
   ${eq2Lead(`M 510 380 C 570 348, ${(pg.knobX+56).toFixed(1)} ${(pg.knobY+26).toFixed(1)}, ${pg.knobX.toFixed(1)} ${pg.knobY.toFixed(1)}`,RED)}
   ${eq2Lead(`M 668 380 C 676 322, ${(pg.knobX+84).toFixed(1)} ${(pg.knobY+8).toFixed(1)}, ${pg.knobX.toFixed(1)} ${pg.knobY.toFixed(1)}`,BLK)}
   ${probe}
   <g>
    <rect x="12" y="404" width="204" height="128" rx="12" fill="url(#eq2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="12" y="404" width="204" height="12" rx="6" fill="#ffffff" opacity=".07"/>
    ${eq2Post(48,404,"#26292e")}
    ${eq2Post(180,404,"#c23a2e")}
    <text x="35" y="402" text-anchor="end" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="193" y="402" text-anchor="start" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="114" y="432" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">DC SUPPLY</text>
    ${eq2LCD(30,442,120,statedV.toFixed(1),"V",true)}
    <text x="90" y="504" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    ${eq2Screw(24,520)}${eq2Screw(204,520)}
   </g>
   <g>
    <rect x="470" y="404" width="238" height="128" rx="12" fill="url(#eq2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="470" y="404" width="238" height="12" rx="6" fill="#ffffff" opacity=".07"/>
    ${eq2Post(510,404,"#c23a2e")}
    ${eq2Post(668,404,"#26292e")}
    <text x="497" y="402" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="681" y="402" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="589" y="432" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${eq2LCD(490,442,168,dispV.toFixed(1),"V",!!C.contact)}
    <text x="589" y="504" text-anchor="middle" font-size="8.5" letter-spacing="1.5" fill="#7d8791">VOLTAGE · 0 – 15 V</text>
    ${eq2Screw(482,520)}${eq2Screw(696,520)}
   </g>`;
}
function eq2ScaleSVG(C,tA,tB){
  const targets=eqTargets(C);
  const A=targets.find(o=>o.t===tA),B=targets.find(o=>o.t===tB);
  const X=cm=>180+cm*36;
  let ticks="";
  for(let cm=-5;cm<=5;cm+=0.5){
    const x=X(cm),maj=Math.abs(cm-Math.round(cm))<1e-9;
    ticks+=`<line x1="${x}" y1="34" x2="${x}" y2="${maj?50:42}" stroke="var(--ink)" stroke-width="${maj?1.6:1}"/>`;
    if(maj)ticks+=`<text class="ins-num-sm" x="${x}" y="64" text-anchor="middle">${cm}</text>`;
  }
  let marks="";
  if(A)marks+=`<polygon points="${X(A.ax)-5},6 ${X(A.ax)+5},6 ${X(A.ax)},15" fill="#1f8a70"/>`;
  if(B)marks+=`<polygon points="${X(B.ax)-5},6 ${X(B.ax)+5},6 ${X(B.ax)},15" fill="#d99a16"/>`;
  const cursor=(cm,col,id)=>`<g id="${id}" style="cursor:ew-resize">
    <line x1="${X(cm)}" y1="18" x2="${X(cm)}" y2="52" stroke="${col}" stroke-width="2"/>
    <polygon points="${X(cm)-8},16 ${X(cm)+8},16 ${X(cm)},27" fill="${col}" stroke="#ffffff" stroke-width="1.2"/>
    <rect x="${X(cm)-13}" y="12" width="26" height="22" fill="#ffffff" opacity="0"/>
  </g>`;
  return `<svg id="eq2ScaleSvg" viewBox="0 0 360 70" role="img" aria-label="${T("مقياس سنتيمتري تعلوه علامتا نقطتي المحور ومؤشران قابلان للسحب","A centimetre scale with the two axis point markers above it and two draggable cursors")}">
   <rect x="8" y="32" width="344" height="20" class="ins-plate"/>
   ${ticks}
   ${marks}
   ${cursor(C.curA!=null?C.curA:-5,"#1f8a70","eq2CurA")}
   ${cursor(C.curB!=null?C.curB:5,"#d99a16","eq2CurB")}
  </svg>`;
}
function buildEqBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  const C0=eq2Cfg(b);
  if(C0.target==null){const ts=eqTargets(C0);if(ts.length)C0.target=ts[0].t;}
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="eq2State" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="eqScene" dir="ltr"><svg id="eq2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة خطوط تساوي الجهد: صينية عليها ثلاثة إعدادات مجال، وورقة موصلة على لوحتها عليها شبكة سنتيمترية وقطبان، ومصدر تيار مستمر بشاشة رقمية، وفولتميتر رقمي على الطاولة موصول بمجس متحرك","Equipotential lines bench: a tray of three field configurations, a conductive sheet on its board with a centimetre grid and two electrodes, a DC supply with a digital display, and a digital voltmeter on the table wired to a movable probe")}"></svg></div>
   <p class="small" style="margin:10px 0 6px">${T("الجهد المستهدف الذي تتعقبه:","Target potential you are tracing:")}</p>
   <div class="lab-matrow" id="eq2Targets"></div>
   <button class="btn amber block" id="eq2Record" style="margin-top:12px;min-height:52px">${T("تسجيل النقطة","Record point")}</button>
   <p class="small lab-hint" id="eq2Hint"></p>
   <div id="eqData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#eq2Hint");
  const svg=q("#eq2Svg");
  const paintState=()=>{
    const st=q("#eq2State");if(!st)return;
    const C=eq2Cfg(b);
    const targets=eqTargets(C);
    const doneN=targets.filter(o=>eqTracedCount(C,o.t)>=3).length;
    const ptsN=targets.reduce((s,o)=>s+eqTracedCount(C,o.t),0);
    const geomTxt=C.geom==="plates"
      ?T("لوحان متوازيان، مصدره المعلن ","Two parallel plates, its stated supply ")+"<b dir=\"ltr\">"+C.Vs+" V</b>"
      :T("قطبان نقطيان، مصدره المعلن ","Two point electrodes, its stated supply ")+"<b dir=\"ltr\">10 V</b>";
    let nextL;
    if(session.finished)nextL=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
    else if(C.eRes)nextL=T("افتح لوحة الاستخراج من شريط الأدوات، واقرأ شدة مجالك ونسبة خطئك، ثم اضغط زر الإنهاء من لوحة الاستخراج.","Open the extraction panel from the tools rail, read your field strength and your percentage error, then press the finish button in the extraction panel.");
    else if(doneN>=2)nextL=T("اختر أثرين مكتملين متجاورين في قسم الاستخراج، واسحب مؤشرَي مقياس السنتيمتر حتى يقف كل منهما عند موضع نقطة أثره على المحور المركزي، ثم اضغط «حساب شدة المجال».","Choose two neighbouring completed traces in the extraction section, drag the two cursors of the centimetre scale until each stands at the position of its trace's central axis point, then press «Compute the field strength».");
    else if(C.target==null)nextL=T("اختر جهدًا مستهدفًا من الشرائح أسفل المشهد لبدء تعقّب أثره.","Choose a target potential from the chips below the scene to start tracing it.");
    else if(eqTracedCount(C,C.target)>=3)nextL=T("اكتمل أثر الهدف الحالي: اختر جهدًا مستهدفًا آخر من الشرائح وتعقّبه حتى يكتمل أثران على الأقل.","The current target's trace is complete: choose another target potential from the chips and trace it until at least two traces are complete.");
    else if(!C.contact)nextL=T("المجس مرفوع: اضغط نقطة شبكة لتحريكه إليها، ثم اضغط مقبضه لينزل طرفه على الورقة واقرأ شاشة الفولتميتر.","The probe is lifted: tap a grid point to move it there, then tap its handle to press its tip onto the sheet and read the voltmeter display.");
    else nextL=T("اقرأ شاشة الفولتميتر: إن طابق المعروض هدفك اضغط «تسجيل النقطة»، وإلا ارفع المجس وواصل الجسّ نقطة بعد نقطة.","Read the voltmeter display: if the displayed value matches your target, press «Record point»; otherwise lift the probe and keep probing point by point.");
    /* Lab System V2: the bench state line is composed as the
       batch standard three short lines (Step / Recorded /
       Next), every value still read from this same bench
       state; the shell styles the element with
       white-space:pre-line. */
    st.innerHTML=T("الخطوة: ","Step: ")+T("الإعداد المركب ","Fitted configuration ")+"<b>"+((b.cfgIx||0)+1)+"</b>"+T(" من 3 على الصينية · "," of 3 on the tray · ")+geomTxt+T("، والهدف الذي تتعقبه "," and the target you are tracing ")+"<b dir=\"ltr\">"+(C.target!=null?C.target.toFixed(1)+" V":"\u2014")+"</b>"+T("، والمجس "," and the probe ")+(C.contact?T("ملامس للورقة عند النقطة (","is in contact with the sheet at point (")+C.sel.x+", "+C.sel.y+")":T("مرفوع عن الورقة","is lifted off the sheet"))+"."
      +"\n"+T("المسجل: ","Recorded: ")+T("سجلت ","You have recorded ")+"<b>"+ptsN+"</b>"+T(" نقطة في آثار الإعداد المركب، منها "," points in the traces of the fitted configuration, of which ")+"<b>"+doneN+"</b>"+T(" آثار مكتملة (3 نقاط فأكثر لكل أثر)، والمطلوب أثران مكتملان قبل استخراج المجال."," traces are complete (3 or more points each), and two completed traces are needed before the field extraction.")
      +"\n"+T("التالي: ","Next: ")+nextL;
  };
  const paintScene=()=>{if(svg)svg.innerHTML=eq2SceneInner(b);paintState();};
  const paintTargets=()=>{
    const w=q("#eq2Targets");if(!w)return;
    const C=eq2Cfg(b),ts=eqTargets(C);
    w.innerHTML=ts.map(o=>`<button type="button" class="lab-chip${C.target===o.t?" on":""}" data-t="${o.t}"><span dir="ltr">${o.t.toFixed(1)}</span> V (${eqTracedCount(C,o.t)})</button>`).join("");
    w.querySelectorAll("button[data-t]").forEach(x=>{x.onclick=()=>{C.target=+x.dataset.t;paintTargets();};});
  };
  const paintAll=()=>{paintScene();paintTargets();paintEqData(session);};
  const fitCfg=ix=>{
    if(ix===(b.cfgIx||0))return;
    b.cfgIx=ix;
    const C=eq2Cfg(b);
    if(C.target==null){const ts=eqTargets(C);if(ts.length)C.target=ts[0].t;}
    paintAll();
    hint.textContent=T("رُكّب إعداد المجال "+AR(ix+1)+" على اللوحة مكان المركب: آثاره واستخراجه كما تركتهما ("+AR(eqTargets(C).reduce((s,o)=>s+eqTracedCount(C,o.t),0))+" نقطة مسجلة له). آثار الإعدادات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Field configuration "+(ix+1)+" is now fitted on the board in place of the previous one: its traces and extraction are as you left them ("+eqTargets(C).reduce((s,o)=>s+eqTracedCount(C,o.t),0)+" points recorded for it). The other configurations' traces are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates with the letterboxed
     conversion, so repaints never drop a tap. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e),C=eq2Cfg(b);
    if(p.y>=12&&p.y<=66){
      for(let i=0;i<3;i++){
        if(p.x>=12+i*232&&p.x<=236+i*232){fitCfg(i);return;}
      }
    }
    const pg=eq2ProbeGeom(C);
    if(Math.hypot(p.x-pg.knobX,p.y-pg.knobY)<=26){
      C.contact=!C.contact;b.contact=C.contact;
      paintScene();
      hint.textContent=C.contact
        ?T("نزل طرف المجس على الورقة عند النقطة (","The probe tip is pressed onto the sheet at point (")+C.sel.x+", "+C.sel.y+")"+T(": اقرأ شاشة الفولتميتر لأقرب 0.1 فولت ثم اضغط «تسجيل النقطة» فيلتقطها الزر من الشاشة.",": read the voltmeter display to the nearest 0.1 V, then press «Record point» and the button captures it from the display.")
        :T("ارتفع المجس عن الورقة وانقطعت القراءة: اضغط نقطة شبكة لتحريكه إليها.","The probe is lifted off the sheet and the reading is gone: tap a grid point to move it there.");
      return;
    }
    /* nearest grid point within half a cell */
    let best=null,bd=1e9;
    for(let gx=-4;gx<=4;gx++)for(let gy=-3;gy<=3;gy++){
      if(C.geom==="points"&&gy===0&&(gx===4||gx===-4))continue;
      const d=Math.hypot(p.x-(360+gx*40),p.y-(235-gy*40));
      if(d<bd){bd=d;best={x:gx,y:gy};}
    }
    if(!best||bd>21)return;
    if(C.contact){
      if(best.x===C.sel.x&&best.y===C.sel.y){
        C.contact=false;b.contact=false;paintScene();
        hint.textContent=T("ارتفع المجس عن الورقة وانقطعت القراءة: اضغط أي نقطة شبكة لتحريكه إليها، ثم اضغط مقبضه لينزل عليها.","The probe is lifted off the sheet and the reading is gone: tap any grid point to move it there, then tap its handle to press it down.");
      }else{
        hint.textContent=T("المجس ملامس للورقة فلا يتحرك وهو مضغوط: اضغط مقبضه أو نقطته الحالية ليرتفع عن الورقة أولًا.","The probe is in contact with the sheet, so it cannot move while pressed: tap its handle or its current point to lift it off the sheet first.");
      }
      return;
    }
    C.sel={x:best.x,y:best.y};b.sel=C.sel;
    paintScene();
  });
  q("#eq2Record").onclick=()=>{
    const C=eq2Cfg(b);
    if(!C.contact){hint.textContent=T("لا توجد قراءة والمجس مرفوع عن الورقة: اضغط مقبض المجس في المشهد لينزل طرفه على الورقة عند النقطة المختارة أولًا، ثم اقرأ شاشة الفولتميتر وسجّل النقطة.","There is no reading while the probe is lifted off the sheet: tap the probe handle in the scene to press its tip onto the sheet at the selected point first, then read the voltmeter display and record the point.");return;}
    if(C.target==null){hint.textContent=T("اختر جهدًا مستهدفًا من الشرائح أولًا.","Choose a target potential from the chips first.");return;}
    const actual=eqRound1(eqPotential(C,C.sel.x,C.sel.y));
    if(Math.abs(actual-C.target)>0.001){hint.textContent=T("هذه النقطة جهدها المعروض على الشاشة ","The displayed potential of this point is ")+actual.toFixed(1)+T(" فولت، فهي ليست على خط تساوي الجهد المستهدف "," V, so it is not on the target equipotential of ")+C.target.toFixed(1)+T(" فولت: واصل الجسّ."," V: keep probing.");return;}
    const key=C.target.toFixed(1),pk=C.sel.x+","+C.sel.y;
    if(!C.traces[key])C.traces[key]=[];
    if(C.traces[key].indexOf(pk)>=0){hint.textContent=T("هذه النقطة مسجلة في هذا الأثر من قبل.","This point is already recorded in this trace.");return;}
    C.traces[key].push(pk);
    paintAll();
    hint.textContent=T("سُجّلت النقطة في أثر ","Point recorded in the ")+C.target.toFixed(1)+T(" فولت. نقاط هذا الأثر الآن: "," V trace. Points in this trace now: ")+eqTracedCount(C,C.target)+".";
  };
  paintAll();
}
function paintEqData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#eqData");if(!wrap)return;
  const b=session.bench,C=eq2Cfg(b),targets=eqTargets(C);
  const anyTraced=targets.some(o=>eqTracedCount(C,o.t)>0);
  if(!anyTraced){wrap.innerHTML="";return;}
  const done=targets.filter(o=>eqTracedCount(C,o.t)>=3);
  const rowsHtml=targets.filter(o=>eqTracedCount(C,o.t)>0).map(o=>{
    const pts=C.traces[o.t.toFixed(1)].slice().sort().join(" · ");
    return `<tr><td dir="ltr">${o.t.toFixed(1)} V</td><td dir="ltr">${pts}</td><td>${eqTracedCount(C,o.t)>=3?T("مكتمل","Complete"):T("يحتاج 3 نقاط","Needs 3 points")}</td></tr>`;
  }).join("");
  let html=`<p class="small" style="margin:10px 0 0">${T("البيانات المعروضة هي بيانات الإعداد المركب الآن (إعداد "+AR((b.cfgIx||0)+1)+" من ٣): بدّل الإعداد من الصينية أعلى المشهد لعرض بيانات إعداد آخر.","The data shown belongs to the configuration now fitted (configuration "+((b.cfgIx||0)+1)+" of 3): fit another configuration from the tray at the top of the scene to see its data.")}</p>
   <h3 style="margin-top:14px">${T("آثار تساوي الجهد المسجلة","Recorded equipotential traces")}</h3>
   <table class="tt"><thead><tr><th>${T("الجهد المستهدف","Target potential")}</th><th>${T("النقاط (س، ص) بالسنتيمتر","Points (x, y) in cm")}</th><th>${T("الحالة","Status")}</th></tr></thead><tbody>${rowsHtml}</tbody></table>
   <h3 style="margin-top:14px">${T("استخراج شدة المجال","Field strength extraction")}</h3>`;
  if(done.length<2){
    html+=`<p class="small" style="margin:0">${T("أكمل أثرين على الأقل (3 نقاط لكل أثر) لفتح استخراج المجال. الآثار المكتملة الآن: ","Complete at least two traces (3 points each) to unlock the field extraction. Completed traces now: ")}${AR(done.length)}.</p>`;
    wrap.innerHTML=html;return;
  }
  if(C.eA==null||!done.some(o=>o.t===C.eA))C.eA=done[0].t;
  if(C.eB==null||!done.some(o=>o.t===C.eB)||C.eB===C.eA)C.eB=done.find(o=>o.t!==C.eA).t;
  const chips=(cur,attr)=>done.map(o=>`<button type="button" class="lab-chip${cur===o.t?" on":""}" data-${attr}="${o.t}"><span dir="ltr">${o.t.toFixed(1)}</span> V</button>`).join("");
  html+=`<p class="small" style="margin:0 0 4px">${T("الأثر الأول:","First trace:")}</p><div class="lab-matrow">${chips(C.eA,"ea")}</div>
   <p class="small" style="margin:8px 0 4px">${T("الأثر الثاني:","Second trace:")}</p><div class="lab-matrow">${chips(C.eB,"eb")}</div>
   <div class="lab-scene" dir="ltr" style="margin-top:10px">${eq2ScaleSVG(C,C.eA,C.eB)}</div>
   <p class="small" style="margin:6px 0 0">${T("العلامة الخضراء الصغيرة موضع نقطة الأثر الأول على المحور المركزي، والكهرمانية موضع نقطة الأثر الثاني، وكلاهما فوق مقياس السنتيمتر نفسه المطبوع على الخريطة (أصغر تدريج 0.5 سم). اسحب المؤشر الأخضر حتى يقف عند موضع نقطة الأثر الأول، والمؤشر الكهرماني حتى يقف عند موضع نقطة الأثر الثاني: ","The small teal marker is the position of the first trace's central axis point and the amber marker is the second trace's, both above the same centimetre scale printed on the map (least count 0.5 cm). Drag the teal cursor until it stands at the position of the first trace's axis point, and the amber cursor until it stands at the second trace's: ")}<b dir="ltr">Δx = <span id="eq2DxVal">${Math.abs((C.curB!=null?C.curB:5)-(C.curA!=null?C.curA:-5)).toFixed(1)}</span> cm</b></p>
   <button class="btn amber block" id="eqCalc" style="margin-top:10px;min-height:52px">${T("حساب شدة المجال E","Compute the field strength E")}</button>
   <p class="small lab-hint" id="eqEHint"></p><div id="eqERes"></div>`;
  wrap.innerHTML=html;
  wrap.querySelectorAll("button[data-ea]").forEach(x=>{x.onclick=()=>{C.eA=+x.dataset.ea;if(C.eB===C.eA)C.eB=done.find(o=>o.t!==C.eA).t;C.eRes=null;C.curA=-5;C.curB=5;b.eA=C.eA;b.eB=C.eB;b.eRes=null;paintEqData(session);};});
  wrap.querySelectorAll("button[data-eb]").forEach(x=>{x.onclick=()=>{C.eB=+x.dataset.eb;if(C.eB===C.eA)C.eA=done.find(o=>o.t!==C.eB).t;C.eRes=null;C.curA=-5;C.curB=5;b.eA=C.eA;b.eB=C.eB;b.eRes=null;paintEqData(session);};});
  /* the two scale cursors: drag by pointer, snapped to the
     scale's 0.5 cm least count; the bench reads the
     separation from the cursors' own positions */
  const scaleSvg=wrap.querySelector("#eq2ScaleSvg");
  if(scaleSvg){
    const X=cm=>180+cm*36;
    let dragCur=null;
    const setCur=(which,cm)=>{
      cm=Math.max(-5,Math.min(5,Math.round(cm*2)/2));
      if(which==="A")C.curA=cm;else C.curB=cm;
      const g=scaleSvg.querySelector(which==="A"?"#eq2CurA":"#eq2CurB");
      if(g){
        const nx=X(cm);
        g.querySelectorAll("line,polygon,rect").forEach(el=>{
          if(el.tagName==="line"){el.setAttribute("x1",nx);el.setAttribute("x2",nx);}
          else if(el.tagName==="polygon"){el.setAttribute("points",(nx-8)+",16 "+(nx+8)+",16 "+nx+",27");}
          else{el.setAttribute("x",nx-13);}
        });
      }
      const dv=wrap.querySelector("#eq2DxVal");
      if(dv)dv.textContent=Math.abs(C.curB-C.curA).toFixed(1);
    };
    const svgCm=e=>{
      const r=scaleSvg.getBoundingClientRect();
      return (e.clientX-r.left)/r.width*360;
    };
    scaleSvg.addEventListener("pointerdown",e=>{
      const px=svgCm(e);
      const dA=Math.abs(px-X(C.curA)),dB=Math.abs(px-X(C.curB));
      const w=dA<=dB?"A":"B";
      if(Math.min(dA,dB)>26)return;
      /* The cursor keeps its grab offset (Round 5 drag audit): the
         grab tolerance is 26 units, and the absolute mapping used
         to snap the cursor by up to 26/36 cm at the press itself.
         The release point is applied at pointerup as well. */
      dragCur={w:w,off:px-X(w==="A"?C.curA:C.curB)};
      try{scaleSvg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
    });
    scaleSvg.addEventListener("pointermove",e=>{
      if(!dragCur)return;
      setCur(dragCur.w,(svgCm(e)-dragCur.off-180)/36);
    });
    scaleSvg.addEventListener("pointerup",e=>{
      if(!dragCur)return;
      setCur(dragCur.w,(svgCm(e)-dragCur.off-180)/36);
      dragCur=null;
    });
    scaleSvg.addEventListener("pointercancel",()=>{dragCur=null;});
  }
  const eHint=wrap.querySelector("#eqEHint"),eRes=wrap.querySelector("#eqERes");
  const paintRes=()=>{
    if(!C.eRes){eRes.innerHTML="";return;}
    const r=C.eRes,acc=eqAcceptedE(C);
    eRes.innerHTML=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("فرق الجهد بين الأثرين ΔV","Potential difference between the traces ΔV")}</span><b dir="ltr">${r.dV.toFixed(1)} V</b></div>
     <div class="lab-xrow"><span>${T("المسافة بين موضعي المؤشرين Δx","Separation of the two cursor positions Δx")}</span><b dir="ltr">${r.dx.toFixed(1)} cm</b></div>
     <div class="lab-xrow"><span>${T("شدة مجالك E = ΔV / Δx","Your field strength E = ΔV / Δx")}</span><b dir="ltr">${r.E.toFixed(1)} V/m</b></div>
     <div class="lab-xrow"><span>${T("المجال المركزي المقبول لهذا الإعداد","Accepted central field for this configuration")}</span><b dir="ltr">${acc.toFixed(1)} V/m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${r.pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="eqFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    const fb=eRes.querySelector("#eqFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const geomName=C.geom==="plates"?T("اللوحين المتوازيين","the two parallel plates"):T("القطبين النقطيين","the two point electrodes");
      const explain=T(
        "بنيت خريطة خطوط تساوي الجهد بنفسك: جسست نقاط الشبكة نقطة بعد نقطة وقرأت جهد كل منها على شاشة الفولتميتر الرقمي حتى جمعت آثارًا مكتملة، ثم وقفت بمؤشرَي مقياس السنتيمتر عند نقطتي أثرين متجاورين على المحور المركزي فكانت المسافة بينهما "+r.dx.toFixed(1)+" سم لفرق جهد "+r.dV.toFixed(1)+" فولت، فجاءت شدة مجالك E تساوي "+r.E.toFixed(1)+" فولت/م، مقابل المجال المركزي المقبول لهندسة "+geomName+" وهو "+acc.toFixed(1)+" فولت/م، أي بنسبة خطأ "+r.pctErr.toFixed(1)+"٪. ولأن خطوط تساوي الجهد تعامد خطوط المجال دائمًا، فإن هذه الخريطة نفسها هي خريطة اتجاه المجال في كل نقطة من الورقة.",
        "You built the equipotential map yourself: you probed the grid points one by one and read the potential of each on the digital voltmeter's display until you had completed traces, then you stood the two cursors of the centimetre scale at the axis points of two neighbouring traces and the separation between them was "+r.dx.toFixed(1)+" cm for a potential difference of "+r.dV.toFixed(1)+" V, so your field strength came out as E = "+r.E.toFixed(1)+" V/m, against the accepted central field for the "+geomName+" geometry of "+acc.toFixed(1)+" V/m, a percentage error of "+r.pctErr.toFixed(1)+"%. And because equipotential lines always meet field lines at right angles, this same map is also a map of the direction of the field at every point of the sheet.");
      completeExp(session.exp,r.score,explain);
    };
  };
  const calcBtn=wrap.querySelector("#eqCalc");
  if(calcBtn)calcBtn.onclick=()=>{
    const dx=Math.abs(C.curB-C.curA);
    if(!(dx>0)){if(eHint)eHint.textContent=T("حرّك المؤشرين حتى يقف كل منهما عند موضع نقطة أثره: المسافة بينهما الآن صفر.","Move the two cursors until each stands at its trace's axis point position: their separation is zero now.");return;}
    const dV=Math.abs(C.eB-C.eA),E=dV/(dx/100),acc=eqAcceptedE(C);
    const pctErr=Math.abs(E-acc)/acc*100;
    const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
    C.eRes={dV:dV,dx:dx,E:E,pctErr:pctErr,score:score};b.eRes=C.eRes;
    if(eHint)eHint.textContent="";
    paintRes();
  };
  paintRes();
}

/* The shipped extraction state, pure: for every tray
   configuration it reports the completed trace count, the
   recorded point count and the configuration's own computed
   extraction result (eRes) when the learner has computed it,
   exactly as paintEqData's extraction panel holds it; the
   finish flow and the result text stay in paintEqData
   itself. This mirror exists so the shell and tests can
   read the same numbers without painting. Completing any
   one configuration achieves the experiment's goal, so ok
   is true when any configuration carries an eRes. */
function eqExtract(b){
  if(!b||!b.cfgs)return {ok:false,cfgs:[],fitted:null,doneCfg:null};
  const per=b.cfgs.map(function(C,ix){
    const targets=eqTargets(C);
    const done=targets.filter(o=>eqTracedCount(C,o.t)>=3).length;
    const pts=targets.reduce((s,o)=>s+eqTracedCount(C,o.t),0);
    return {ix:ix,geom:C.geom,done:done,targets:targets.length,points:pts,eRes:C.eRes||null};
  });
  const fitted=per[b.cfgIx||0]||null;
  const doneCfg=per.find(p=>p.eRes)||null;
  return {ok:!!doneCfg,cfgs:per,fitted:fitted,doneCfg:doneCfg};
}

/* The bench's standing display values, pure: everything the
   scene itself states openly for the fitted configuration
   (its geometry and stated supply, the probe position and
   contact state, the voltmeter display value at its 0.1 V
   granularity, the selected target and every target's own
   recorded point count, the extraction choice and the two
   scale cursor positions with their separation), read
   exactly as the scene and the extraction panel show them.
   It never computes the accepted field. */
function eqCalcOf(b){
  const C=eq2Cfg(b);
  const targets=eqTargets(C);
  const curA=C.curA!=null?C.curA:-5,curB=C.curB!=null?C.curB:5;
  return {ix:b.cfgIx||0,geom:C.geom,Vs:C.geom==="plates"?C.Vs:10,K:C.K,
    sel:{x:C.sel.x,y:C.sel.y},contact:!!C.contact,
    dispV:C.contact?eqRound1(eqPotential(C,C.sel.x,C.sel.y)):0,
    target:C.target,
    targets:targets.map(o=>({t:o.t,ax:o.ax,count:eqTracedCount(C,o.t),done:eqTracedCount(C,o.t)>=3})),
    eA:C.eA,eB:C.eB,curA:curA,curB:curB,dx:Math.abs(curB-curA),
    eRes:C.eRes||null};
}

/* The shipped record gates, pure: mirrors, condition for
   condition and in the shipped order, the refusal logic of
   the Record point button inside buildEqBench for the
   fitted configuration's current state, and returns the
   name of the gate that would refuse the press (or null
   when the press would record). It computes with the bench
   state only and names gates only; it never exposes a
   hidden value. */
function eqGateKey(session){
  const b=session.bench;if(!b||!b.cfgs)return null;
  const C=b.cfgs[b.cfgIx||0];if(!C)return null;
  if(!C.contact)return "lifted";
  if(C.target==null)return "notarget";
  const actual=eqRound1(eqPotential(C,C.sel.x,C.sel.y));
  if(Math.abs(actual-C.target)>0.001)return "mismatch";
  const key=C.target.toFixed(1),pk=C.sel.x+","+C.sel.y;
  if(C.traces[key]&&C.traces[key].indexOf(pk)>=0)return "duplicate";
  return null;
}

/* ---------- Exp 18 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[18]=buildEqBench;
window.ORB_LAB_18={meta:{id:18,engine:"1.0"},
  mount:function(session){return buildEqBench(session);},
  paintData:function(session){return paintEqData(session);},
  extract:eqExtract,calc:eqCalcOf,gateKey:eqGateKey};
