"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 61 (the Wheatstone
   bridge: a complete hands-on null bench. The learner sets the
   two ratio arms R1 and R2 in ohms from 200, 500 and 1000, closes
   the tap key in the detector branch, and balances the bridge by
   hand on a four-dial decade resistance box, finest step 1 ohm,
   until the centre-zero galvanometer needle rests at its
   smallest deflection; the deflection is the real off-balance
   detector current from the actual arm values and the 6 V supply.
   Recording is accepted only with the power on, the tap key
   closed, and the dial position a true local minimum of the
   detector current at the 1 ohm granularity. The learner
   balances the same unknown at at least three different ratios,
   plots R3 against R1/R2, and the slope of the line through the
   origin is Rx, compared with the true value, revealed only at
   extraction, with a percentage error).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 61; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line (#wsState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new wsStateText, every value still read from the same bench
   state.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[61] = buildWsBench) and publishes
   window.ORB_LAB_61 = { meta: { id: 61, engine: "1.0" },
   mount, paintData, extract, calc, gateKey } for the loader
   and for tests.

   What stays in index.html on purpose, mirroring the Exp 11,
   Exp 12, Exp 16, Exp 17, Exp 18, Exp 19, Exp 26, Exp 27 and
   Exp 50 splits: the LAB_DEFS[61] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's bench state and runs only through startBenchLab,
   which the loader wraps, so this module's functions exist by
   the time the bench is built), the theory, quiz and numeric
   content for experiment 61, and the fs61 workspace shell, the
   accordion prep contract and prediction, free play, sound and
   the Orbi guidance blocks, which read this module's functions
   at run time behind their existing typeof guards, exactly as
   the fs50 shell reads its module's functions.
   Shared pieces that stay in the monolith: the tab builder and
   wiring b15TabsHTML and b15WireTabs and the scatter graph
   builder labPlot12 (read by many benches), and the shared
   bench plumbing the builder calls at run time (feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, T, AR,
   ri and the LAB_BENCH_BUILDERS registry). No ws helper
   (LAB_WS, wsR3, wsIg, wsDivRaw, wsAtNull, wsZig, ws2SceneInner,
   wsGenSamples, wsStateText, buildWsBench, paintWsData) is
   called by any other experiment's bench (grep-proven across
   index.html and labs/*.js before the move: the only outside
   reference was the registration line itself, replaced by a
   stub); the only cross references are the fs61 shell blocks in
   index.html reading window.ORB_LAB_61 at run time.
   ===================================================================== */

/* ---------- Exp 61 constants and the detector physics ---------- */
const LAB_WS={Vs:6,Rg:25,FS:50,ARMS:[200,500,1000],RXS:[173,236,318,447,562,694,815]};
function wsR3(b){return b.d[0]*1000+b.d[1]*100+b.d[2]*10+b.d[3];}
/* Signed detector current in microamperes for a given standard
   resistance: Thevenin voltage between the two bridge midpoints
   divided by the Thevenin resistance plus the galvanometer
   resistance. Zero exactly when R2 x R3 = R1 x Rx. */
function wsIg(b,r3){
  const R1=b.R1,R2=b.R2,Rx=b.Rx;
  const Vth=LAB_WS.Vs*(R2/(R1+R2)-Rx/(r3+Rx));
  const Rth=(R1*R2)/(R1+R2)+(r3*Rx)/(r3+Rx);
  return Vth/(Rth+LAB_WS.Rg)*1e6;
}
/* Needle deflection in divisions on the selected range
   (shunt x1 or x10), clamped to the printed +-30 scale. */
function wsDivRaw(b){
  if(!b.power||!b.key)return 0;
  const d=30*wsIg(b,wsR3(b))/(b.range*LAB_WS.FS);
  return Math.max(-30,Math.min(30,d));
}
/* The recordable null: the present dial position is a local
   minimum of the detector current at the finest dial step,
   which at this granularity is exactly the perfect balance. */
function wsAtNull(b){
  const r3=wsR3(b);if(r3<=0||r3>=9999)return false;
  const c=Math.abs(wsIg(b,r3));
  return c<=Math.abs(wsIg(b,r3-1))&&c<=Math.abs(wsIg(b,r3+1));
}
function wsZig(x1,y1,x2,y2){
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
  const t0=0.30,t1=0.70,n=6,amp=7;
  let pts=[x1+","+y1,(x1+dx*t0)+","+(y1+dy*t0)];
  for(let i=1;i<=n;i++){
    const t=t0+(t1-t0)*i/n,off=(i===n?0:(i%2===1?amp:-amp));
    pts.push((x1+dx*t+nx*off).toFixed(1)+","+(y1+dy*t+ny*off).toFixed(1));
  }
  pts.push(x2+","+y2);
  return `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
}
function ws2SceneInner(b){
  const sampIx=b.sampleIx||0;
  /* ONE computation for the needle and the gate: the needle is
     drawn from wsDivRaw itself — the same deflection the record
     gate judges (through wsIg) and the same number the readout
     line prints. The former eased copy (b.needle) lagged behind
     the dials, froze whenever the animation loop stopped, and
     did not move at all when the range switched at a pinned
     deflection, so the drawn needle could disagree with the
     judged deflection and a true balance looked unrecordable. */
  const na=wsDivRaw(b)*1.1*Math.PI/180;
  const G={x:560,y:372};
  const nx=G.x+34*Math.sin(na),ny=G.y-34*Math.cos(na);
  let gticks="";
  [-30,-15,0,15,30].forEach(dv=>{
    const a=dv*1.1*Math.PI/180;
    gticks+=`<line x1="${(G.x+40*Math.sin(a)).toFixed(1)}" y1="${(G.y-40*Math.cos(a)).toFixed(1)}" x2="${(G.x+46*Math.sin(a)).toFixed(1)}" y2="${(G.y-46*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/><text x="${(G.x+58*Math.sin(a)).toFixed(1)}" y="${(G.y-58*Math.cos(a)+4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#aeb9c2">${dv>0?"+"+dv:""+dv}</text>`;
  });
  const sampTints=["url(#ws2Samp1)","url(#ws2Samp2)","url(#ws2Samp3)"];
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=76+s*28,fitted=s===sampIx;
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <line x1="73" y1="${cy}" x2="80" y2="${cy}" stroke="#cfd4da" stroke-width="2.5"/>
      <rect x="80" y="${cy-8}" width="44" height="16" rx="4" fill="${sampTints[s]}" stroke="#14171b" stroke-width=".9"/>
      <rect x="90" y="${cy-8}" width="5" height="16" fill="#8a7f63" opacity=".8"/>
      <rect x="109" y="${cy-8}" width="5" height="16" fill="#8a7f63" opacity=".8"/>
      <line x1="124" y1="${cy}" x2="131" y2="${cy}" stroke="#cfd4da" stroke-width="2.5"/>
    </g>
    <text x="142" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="44" y="${cy-13}" width="176" height="26" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  const dials=b.d.map((dg,i)=>{
    const cx=512+i*52,a=dg*36*Math.PI/180;
    const px=(cx+14*Math.sin(a)).toFixed(1),py=(118-14*Math.cos(a)).toFixed(1);
    return `<rect x="${cx-13}" y="52" width="26" height="30" rx="4" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
     <text x="${cx}" y="74" text-anchor="middle" font-size="19" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${dg}</text>
     <circle cx="${cx}" cy="118" r="24" fill="url(#ws2KnobG)" stroke="#101216" stroke-width="1.4"/>
     <line x1="${cx}" y1="118" x2="${px}" y2="${py}" stroke="#f2f5f7" stroke-width="3.4" stroke-linecap="round"/>
     <circle cx="${cx}" cy="118" r="4" fill="#1e2227" stroke="#79838e" stroke-width=".9"/>
     <text x="${cx}" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9fb0bd">×${[1000,100,10,1][i]}</text>
     <rect x="${cx-26}" y="46" width="52" height="104" fill="#ffffff" opacity="0" style="cursor:grab"/>`;
  }).join("");
  const ratioKnob=(arm,cx)=>{
    const idx=LAB_WS.ARMS.indexOf(b[arm]);
    const a=(-50+50*idx)*Math.PI/180;
    const px=(cx+19*Math.sin(a)).toFixed(1),py=(372-19*Math.cos(a)).toFixed(1);
    let det="";
    LAB_WS.ARMS.forEach((v,k)=>{
      const da=(-50+50*k)*Math.PI/180;
      det+=`<text x="${(cx+42*Math.sin(da)).toFixed(1)}" y="${(372-42*Math.cos(da)+4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="${k===idx?800:400}" fill="${k===idx?"#e8eef4":"#79838e"}">${v}</text>`;
    });
    return `${det}
     <circle cx="${cx}" cy="372" r="30" fill="url(#ws2KnobG)" stroke="#101216" stroke-width="1.5"/>
     <line x1="${cx}" y1="372" x2="${px}" y2="${py}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
     <circle cx="${cx}" cy="372" r="5.5" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
     <circle cx="${cx}" cy="372" r="46" fill="#ffffff" opacity="0" style="cursor:pointer"/>
     <text x="${cx}" y="440" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b6c1ca">${arm} = ${b[arm]} Ω</text>`;
  };
  const ra=(b.range===1?-40:40)*Math.PI/180;
  const rkx=(492+9*Math.sin(ra)).toFixed(1),rky=(424-9*Math.cos(ra)).toFixed(1);
  const RED="#cf3a2c",BLK="#454b53";
  const wire=(d,col)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  return `
   <defs>
    <linearGradient id="ws2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="ws2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <radialGradient id="ws2KnobG" cx=".38" cy=".34" r=".95"><stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/></radialGradient>
    <radialGradient id="ws2Glass" cx=".38" cy=".32" r=".9"><stop offset="0" stop-color="#e8f4f8"/><stop offset=".6" stop-color="#c3d5dd"/><stop offset="1" stop-color="#93a9b5"/></radialGradient>
    <linearGradient id="ws2Samp1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eae4d4"/><stop offset="1" stop-color="#c6bb9f"/></linearGradient>
    <linearGradient id="ws2Samp2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9e2ea"/><stop offset="1" stop-color="#a7b6c4"/></linearGradient>
    <linearGradient id="ws2Samp3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eeddc0"/><stop offset="1" stop-color="#cda87e"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#ws2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="330" cy="456" rx="100" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="456" rx="112" ry="8" fill="#000" opacity=".32"/>
   <g>
    <rect x="40" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="132" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات مجهولة","UNKNOWN SAMPLES")}</text>
    ${trayRows}
   </g>
   ${wire("M 178 292 L 178 262 L 466 262 L 466 16 L 354 16 L 354 30",RED)}
   ${wire("M 44 292 L 44 276 L 452 276 L 452 220 L 354 220",BLK)}
   ${wire("M 320 220 L 320 246 L 492 246 L 492 292",RED)}
   ${wire("M 388 220 L 388 232 L 628 232 L 628 292",BLK)}
   ${wire("M 460 80 L 476 80",RED)}
   ${wire("M 460 170 L 476 170",BLK)}
   <g>
    <rect x="248" y="30" width="212" height="190" rx="10" fill="#2e3339" stroke="#14171b" stroke-width="1.4"/>
    <text x="354" y="48" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#8b96a1">${T("لوحة القنطرة","BRIDGE BOARD")}</text>
    ${wsZig(354,58,278,128)}
    ${wsZig(278,128,354,192)}
    ${wsZig(430,128,354,192)}
    <line x1="354" y1="58" x2="398" y2="86" stroke="#aeb9c2" stroke-width="2.4"/>
    <line x1="420" y1="112" x2="430" y2="128" stroke="#aeb9c2" stroke-width="2.4"/>
    <rect x="394" y="82" width="34" height="30" rx="4" fill="#3a4149" stroke="#14171b" stroke-width="1.2"/>
    <text x="411" y="101" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4">R3</text>
    <line x1="278" y1="128" x2="306" y2="128" stroke="#aeb9c2" stroke-width="2.4"/>
    <circle cx="306" cy="128" r="4" fill="#c99b3a" stroke="#14171b" stroke-width="1"/>
    <circle cx="332" cy="128" r="4" fill="#c99b3a" stroke="#14171b" stroke-width="1"/>
    ${b.key?`<line x1="306" y1="128" x2="332" y2="128" stroke="#e8b13c" stroke-width="4" stroke-linecap="round"/>`:`<line x1="306" y1="128" x2="330" y2="110" stroke="#e8b13c" stroke-width="4" stroke-linecap="round"/>`}
    <line x1="332" y1="128" x2="430" y2="128" stroke="#aeb9c2" stroke-width="2.4"/>
    <circle cx="354" cy="128" r="4.5" fill="#e8eef4" stroke="#14171b" stroke-width="1"/>
    <text x="354" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4">G</text>
    <rect x="292" y="100" width="76" height="52" fill="#ffffff" opacity="0" style="cursor:pointer"/>
    <circle cx="354" cy="34" r="5" fill="#353a41" stroke="#c99b3a" stroke-width="2"/>
    <circle cx="354" cy="216" r="5" fill="#353a41" stroke="#0c0e10" stroke-width="2"/>
    <circle cx="320" cy="212" r="5" fill="#353a41" stroke="#c23a2e" stroke-width="2"/>
    <circle cx="388" cy="212" r="5" fill="#353a41" stroke="#0c0e10" stroke-width="2"/>
    <circle cx="452" cy="80" r="5" fill="#353a41" stroke="#c23a2e" stroke-width="2"/>
    <circle cx="452" cy="170" r="5" fill="#353a41" stroke="#0c0e10" stroke-width="2"/>
    <text x="368" y="54" font-size="12" font-weight="700" fill="#ff8a7a">+</text>
    <text x="368" y="212" font-size="12" font-weight="700" fill="#d5dbe1">−</text>
    <text x="306" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4">R1 = ${b.R1} Ω</text>
    <text x="300" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4">R2 = ${b.R2} Ω</text>
    <text x="404" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4">Rx = ?</text>
    <text x="411" y="72" text-anchor="middle" font-size="10" fill="#9fb0bd">R3 = ${wsR3(b)} Ω</text>
   </g>
   <g>
    <rect x="476" y="30" width="224" height="160" rx="12" fill="url(#ws2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="476" y="30" width="224" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="476" cy="80" r="8.5" fill="none" stroke="#cf3a2c" stroke-width="2"/>
    <circle cx="476" cy="170" r="8.5" fill="none" stroke="#0c0e10" stroke-width="2"/>
    <text x="588" y="24" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("صندوق المقاومات العشري R3","DECADE BOX · R3")}</text>
    ${dials}
   </g>
   <g>
    <rect x="20" y="292" width="196" height="160" rx="14" fill="url(#ws2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="292" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    <circle cx="44" cy="292" r="8.5" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <circle cx="178" cy="292" r="8.5" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <text x="31" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="191" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">DC SUPPLY</text>
    <rect x="38" y="330" width="120" height="44" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="92" y="361" text-anchor="middle" font-size="24" font-weight="700" fill="${b.power?"#57e389":"#33503f"}" font-family="ui-monospace,Menlo,Consolas,monospace">${b.power?"6.0":"––"}</text>
    <text x="146" y="361" text-anchor="middle" font-size="12" font-weight="700" fill="${b.power?"#57e389":"#33503f"}">V</text>
    <text x="98" y="388" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    ${b.power?'<circle cx="181" cy="344" r="9" fill="#3ddc74" opacity=".30"/>':""}
    <circle cx="181" cy="344" r="5" fill="${b.power?"#3ddc74":"#3a4046"}" stroke="#101216" stroke-width="1"/>
    <rect x="162" y="356" width="38" height="58" rx="9" fill="#1b1f24" stroke="#101216" stroke-width="1.4"/>
    <rect x="166" y="360" width="30" height="25" rx="6" fill="${b.power?"#39414a":"#59626c"}"/>
    <rect x="166" y="387" width="30" height="24" rx="6" fill="${b.power?"#59626c":"#39414a"}"/>
    <text x="181" y="378" text-anchor="middle" font-size="11" font-weight="700" fill="#cfd6dd">I</text>
    <text x="181" y="405" text-anchor="middle" font-size="11" font-weight="700" fill="#cfd6dd">O</text>
    <text x="181" y="430" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">POWER</text>
    <rect x="152" y="348" width="58" height="74" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="236" y="292" width="188" height="160" rx="12" fill="url(#ws2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="236" y="292" width="188" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="330" y="320" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("ذراعا النسبة","RATIO ARMS")}</text>
    ${ratioKnob("R1",285)}
    ${ratioKnob("R2",375)}
   </g>
   <g>
    <rect x="456" y="292" width="208" height="160" rx="12" fill="url(#ws2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="456" y="292" width="208" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="492" cy="292" r="8.5" fill="#c23a2e" stroke="#7e1f16" stroke-width="2"/>
    <circle cx="628" cy="292" r="8.5" fill="#26292e" stroke="#0c0e10" stroke-width="2"/>
    <text x="479" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="641" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <circle cx="${G.x}" cy="${G.y}" r="52" fill="#1b1f24" stroke="#101216" stroke-width="1.5"/>
    <circle cx="${G.x}" cy="${G.y}" r="47" fill="url(#ws2Glass)"/>
    ${gticks}
    <line x1="${G.x}" y1="${G.y}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#c0271a" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="${G.x}" cy="${G.y}" r="4.5" fill="#1e2227" stroke="#5b6670" stroke-width="1"/>
    <text x="${G.x}" y="${G.y+38}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3d4852">G · ±30 div</text>
    <text x="560" y="309" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="#b6c1ca">${T("جلفانومتر","GALVANOMETER")}</text>
    <text x="466" y="428" text-anchor="middle" font-size="10.5" font-weight="${b.range===1?800:400}" fill="${b.range===1?"#e8eef4":"#79838e"}">×1</text>
    <text x="518" y="428" text-anchor="middle" font-size="10.5" font-weight="${b.range===10?800:400}" fill="${b.range===10?"#e8eef4":"#79838e"}">×10</text>
    <circle cx="492" cy="424" r="15" fill="url(#ws2KnobG)" stroke="#101216" stroke-width="1.2"/>
    <line x1="492" y1="424" x2="${rkx}" y2="${rky}" stroke="#f2f5f7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="492" cy="424" r="24" fill="#ffffff" opacity="0" style="cursor:pointer"/>
    <text x="492" y="450" text-anchor="middle" font-size="8" letter-spacing="1.5" fill="#7d8791">RANGE</text>
    <text x="620" y="450" text-anchor="middle" font-size="9" fill="#79838e">${T("صفر مركزي","CENTRE ZERO")}</text>
   </g>`;
}
function wsGenSamples(){
  /* Three unknown samples per session, drawn from the generator's
     standing set LAB_WS.RXS and kept clearly apart (at least 120
     ohms between any two, far above the audited worst slope error
     of 0.32 percent), so each sample's extraction is unmistakably
     its own. Completing any one sample satisfies the goal. */
  const vals=[];let guard=0;
  while(vals.length<3&&guard++<600){
    const v=LAB_WS.RXS[ri(0,LAB_WS.RXS.length-1)];
    if(vals.every(u=>Math.abs(u-v)>=120))vals.push(v);
  }
  return vals.length===3?vals:[173,447,815];
}

/* The bench state line (#wsState), composed as the batch
   standard three short lines (Step / Recorded / Next) from the
   live bench state alone: the power and tap key states, the
   needle deflection and detector current and box reading the
   scene itself states openly, how many balances and distinct
   ratios the fitted sample holds, and the single next action
   the bench's own record gate implies. It states procedure
   and the learner's own progress only; it never reads a
   sample's hidden resistance. */
function wsStateText(session){
  const b=session.bench,rows=session.rows||[];
  const distinct=new Set(rows.map(r=>(r.R1/r.R2).toFixed(4))).size;
  let step;
  if(!b.power)step=T("الخطوة: الطاقة مطفأة · الإبرة عند الصفر لأن الدائرة مقطوعة، والتسجيل متوقف","Step: power off · the needle rests at zero because the circuit is cut, and recording is paused");
  else if(!b.key)step=T("الخطوة: الطاقة تعمل · مفتاح التلامس مفتوح ففرع الكاشف مقطوع والإبرة عند الصفر مهما كان الاختلال","Step: power on · the tap key is open, so the detector branch is cut and the needle rests at zero whatever the imbalance");
  else step=T("الخطوة: الطاقة تعمل والمفتاح مغلق · انحراف الإبرة ","Step: power on and the key closed · needle deflection ")+wsDivRaw(b).toFixed(1)+" div"+T(" · تيار الكاشف "," · detector current ")+wsIg(b,wsR3(b)).toFixed(1)+" µA"+T(" · قراءة الصندوق R3 تساوي "," · box reading R3 is ")+wsR3(b)+" Ω"+T(" · مدى الجلفانومتر ×"," · galvanometer range ×")+b.range;
  let next;
  if(session.finished)next=T("التالي: انتهت التجربة وحُفظت نتيجتها. راجع استخراجك في لوحة الرسم والاستخراج.","Next: the experiment is finished and its result is saved. Review your extraction in the graph and extraction panel.");
  else if(distinct>=3)next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ ميل خطك ثم اضغط زر الإنهاء فيها.","Next: open the graph and extraction panel, read the slope of your line, then press the finish button in it.");
  else if(!b.power)next=T("التالي: شغّل الطاقة من مفتاح التشغيل على واجهة المصدر.","Next: switch the power on at the power rocker on the supply's front panel.");
  else if(!b.key)next=T("التالي: اضغط مفتاح التلامس على لوحة القنطرة لإغلاق فرع الكاشف وخذ قراءة حقيقية.","Next: press the tap key on the bridge board to close the detector branch and take a real reading.");
  else if(!wsAtNull(b))next=T("التالي: وازِن بالعجلات من الأكبر إلى الأصغر حتى أصغر انحراف للإبرة، فعندها تُقبل ضغطة التسجيل.","Next: balance with the dials from the largest to the smallest down to the needle's smallest deflection; the record press is accepted there.");
  else next=T("التالي: اضغط «تسجيل الاتزان» لحفظ هذه الموازنة، ثم بدّل النسبة بالبكرتين ووازِن من جديد.","Next: press «Record the balance» to save this balance, then change the ratio with the two knobs and balance again.");
  return step+"\n"+T("المسجل: ","Recorded: ")+rows.length+T(" صف · "," rows · ")+distinct+T(" نسبة مختلفة من 3 على الأقل · العينة "," distinct ratios of at least 3 · sample ")+(b.sampleIx+1)+T(" من 3 مركبة الآن"," of 3 now fitted")+"\n"+next;
}
/* ---------- Exp 61 bench builder ---------- */
function buildWsBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.samples||b.samples.length!==3)b.samples=wsGenSamples();
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.sampleIx];
  b.Rx=b.samples[b.sampleIx];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="wsState" style="margin:0 0 10px;white-space:pre-line"></p>
   <div class="lab-scene" id="wsScene" dir="ltr"><svg id="ws2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("قنطرة ويتستون على طاولة المعمل: مصدر تيار مستمر 6 فولت بمفتاح تشغيل، ووحدة ذراعي نسبة ببكرتين دوّارتين، وصندوق مقاومات عشري R3 بأربع عجلات دوّارة ونوافذ أرقام، وجلفانومتر ذو صفر مركزي بمفتاح مدى، ولوحة قنطرة فيها مفتاح التلامس، وصينية عليها ثلاث عينات مقاومة مجهولة تُركَّب إحداها بالضغط عليها","A Wheatstone bridge on the lab table: a 6 V DC supply with a power rocker, a ratio-arm unit with two rotary knobs, a decade resistance box R3 with four rotary dials and digit windows, a centre-zero galvanometer with a range switch, a bridge board carrying the tap key, and a tray of three unknown resistor samples, one fitted by tapping it")}"></svg></div>
   <button class="btn amber block" id="wsRec" style="margin-top:12px;min-height:52px">${T("تسجيل الاتزان (R1 وR2 وR3 من البكرات والعجلات)","Record the balance (R1, R2 and R3 from the knobs and dials)")}</button>
   <p class="small lab-hint" id="wsHint"></p>
   ${b15TabsHTML("ws")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#wsHint");
  const svg=q("#ws2Svg");
  let sceneKey="";
  const paintScene=()=>{
    if(!svg)return;
    const key=[b.power?1:0,b.key?1:0,b.range,b.R1,b.R2,wsR3(b),b.sampleIx,Math.round(wsDivRaw(b)*10)/10].join("|");
    if(key===sceneKey)return;sceneKey=key;
    svg.innerHTML=ws2SceneInner(b);
    const st=q("#wsState");
    if(st)st.textContent=wsStateText(session);
  };
  const paintAll=()=>{paintScene();paintWsData(session);};
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.Rx=b.samples[ix];session.rows=b.rowsSet[ix];
    paintAll();
    hint.textContent=T("رُكّبت العينة "+AR(ix+1)+" في ذراع المجهولة مكان العينة السابقة: وازِنها هي الآن عند ثلاث نسب مختلفة على الأقل. صفوف العينات الأخرى وروسوماتها محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Sample "+(ix+1)+" is now fitted in the unknown arm in place of the previous sample: balance it now at at least three different ratios. The other samples' rows and graphs are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  const toggleRange=()=>{
    b.range=b.range===1?10:1;
    paintScene();
    hint.textContent=b.range===10
      ?T("مدى الجلفانومتر ×10: انحراف الإبرة الآن عُشر ما كان، فيناسب الاختلالات الكبيرة بعيدًا عن الاتزان.","Galvanometer range ×10: the needle deflection is now a tenth of what it was, suiting large imbalances far from balance.")
      :T("مدى الجلفانومتر ×1: أقصى حساسية للإبرة، فيناسب الاقتراب الدقيق من الاتزان.","Galvanometer range ×1: maximum needle sensitivity, suiting the precise approach to balance.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: circular drags (or taps) on the four
     decade dials and the two ratio knobs, taps on the power rocker,
     the tap key and the galvanometer range switch, and taps on the
     sample tray. Handlers live on the persistent SVG root and
     hit-test by scene coordinates mapped through the element's own
     box, so they match the drawn positions in every fit mode and
     the rAF repaints (which replace only the SVG's inner content)
     never drop a drag or its pointer capture. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const angOf=(p,cx,cy)=>Math.atan2(p.y-cy,p.x-cx)*180/Math.PI;
  const dialCx=i=>512+i*52;
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    const trayHit=(p.x>=44&&p.x<=220&&p.y>=63&&p.y<=145)?Math.floor((p.y-63)/28):-1;
    if(trayHit>=0&&trayHit<3&&trayHit!==b.sampleIx){mountSample(trayHit);return;}
    if(p.x>=152&&p.x<=210&&p.y>=348&&p.y<=422){drag={m:"p"};}
    else if(p.x>=292&&p.x<=368&&p.y>=100&&p.y<=152){drag={m:"k"};}
    else if(Math.hypot(p.x-492,p.y-424)<=30){drag={m:"g",last:angOf(p,492,424),acc:0,tog:false};}
    else if(Math.hypot(p.x-285,p.y-372)<=48){drag={m:"r",arm:"R1",last:angOf(p,285,372),acc:0,moved:false};}
    else if(Math.hypot(p.x-375,p.y-372)<=48){drag={m:"r",arm:"R2",last:angOf(p,375,372),acc:0,moved:false};}
    else{
      let hit=-1;
      for(let i=0;i<4;i++){if(p.x>=dialCx(i)-27&&p.x<=dialCx(i)+27&&p.y>=44&&p.y<=152)hit=i;}
      if(hit<0)return;
      drag={m:"d",i:hit,last:angOf(p,dialCx(hit),118),acc:0,moved:false};
    }
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup before the tap checks (Round 5 drag
     audit): a genuine rotation whose travel arrives with the
     pointerup itself earns its detents instead of being read as a
     tap and stepped. */
  const applyDrag=p=>{
    if(drag.m==="d"){
      const a=angOf(p,dialCx(drag.i),118);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      while(drag.acc>=36){b.d[drag.i]=(b.d[drag.i]+1)%10;drag.acc-=36;drag.moved=true;}
      while(drag.acc<=-36){b.d[drag.i]=(b.d[drag.i]+9)%10;drag.acc+=36;drag.moved=true;}
      if(drag.moved)paintSoon();
    }else if(drag.m==="r"){
      const cx=drag.arm==="R1"?285:375;
      const a=angOf(p,cx,372);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      while(drag.acc>=40){const ix=LAB_WS.ARMS.indexOf(b[drag.arm]);if(ix<2){b[drag.arm]=LAB_WS.ARMS[ix+1];drag.moved=true;}drag.acc-=40;}
      while(drag.acc<=-40){const ix=LAB_WS.ARMS.indexOf(b[drag.arm]);if(ix>0){b[drag.arm]=LAB_WS.ARMS[ix-1];drag.moved=true;}drag.acc+=40;}
      if(drag.moved)paintSoon();
    }else if(drag.m==="g"){
      const a=angOf(p,492,424);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      if(Math.abs(drag.acc)>45&&!drag.tog){drag.tog=true;toggleRange();}
    }
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    applyDrag(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag)return;
    const p=svgPt(e);
    if(drag.m==="d"||drag.m==="r"||drag.m==="g")applyDrag(p);
    if(drag.m==="p"&&p.x>=152&&p.x<=210&&p.y>=348&&p.y<=422){
      b.power=!b.power;paintScene();
      hint.textContent=b.power
        ?T("شُغّل المصدر: اكتملت دائرة القنطرة الآن، والإبرة تستجيب لعجلات الصندوق ما دام مفتاح التلامس مغلقًا.","The supply is on: the bridge circuit is now complete, and the needle responds to the box dials as long as the tap key is closed.")
        :T("أُطفئ المصدر: انقطعت الدائرة وعادت الإبرة إلى الصفر، والتسجيل متوقف حتى تشغّله. صفوفك المسجلة محفوظة كما هي.","The supply is off: the circuit is broken, the needle has returned to zero, and recording is paused until you switch it on. Your recorded rows are kept as they are.");
    }
    else if(drag.m==="k"&&p.x>=292&&p.x<=368&&p.y>=100&&p.y<=152){
      b.key=!b.key;paintScene();
      hint.textContent=b.key
        ?T("أُغلق مفتاح التلامس: فرع الكاشف متصل الآن، فانحراف الإبرة يدلّك على جهة الاختلال وحجمه أثناء الموازنة.","The tap key is closed: the detector branch is now connected, so the needle deflection shows you the direction and size of the imbalance while you balance.")
        :T("فُتح مفتاح التلامس: انقطع فرع الكاشف وعادت الإبرة إلى الصفر مهما كان الاختلال، ولا تسجيل والمفتاح مفتوح.","The tap key is open: the detector branch is cut and the needle sits at zero whatever the imbalance, and there is no recording with the key open.");
    }
    else if(drag.m==="g"&&!drag.tog)toggleRange();
    else if(drag.m==="d"&&!drag.moved){b.d[drag.i]=(b.d[drag.i]+1)%10;paintScene();}
    else if(drag.m==="r"&&!drag.moved){
      const ix=LAB_WS.ARMS.indexOf(b[drag.arm]);
      b[drag.arm]=LAB_WS.ARMS[(ix+1)%3];paintScene();
      hint.textContent=T("ذراع النسبة "+drag.arm+" الآن "+AR(b[drag.arm])+" Ω: أعد الموازنة بالعجلات عند النسبة الجديدة.","Ratio arm "+drag.arm+" is now "+b[drag.arm]+" Ω: balance again with the dials at the new ratio.");
    }
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#wsRec").onclick=()=>{
    if(session.finished)return;
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا من مفتاح التشغيل على واجهة المصدر. الإبرة على الصفر الآن لأن الدائرة مقطوعة، لا لأن القنطرة متزنة، ولا تسجيل والطاقة مطفأة.","The power is off: switch it on first from the power rocker on the supply's front panel. The needle is at zero now because the circuit is cut, not because the bridge is balanced, and there is no recording while the power is off.");return;}
    if(!b.key){hint.textContent=T("مفتاح التلامس مفتوح: فرع الكاشف مقطوع فالإبرة على الصفر مهما كان الاختلال. اضغط مفتاح التلامس على لوحة القنطرة وخذ قراءة حقيقية أولًا، فالتسجيل يكون من قراءة بالمفتاح مغلقًا.","The tap key is open: the detector branch is cut, so the needle sits at zero whatever the imbalance. Press the tap key on the bridge board and take a real reading first; recording is made from a reading with the key closed.");return;}
    if(!wsAtNull(b)){hint.textContent=T("الإبرة ليست عند أصغر انحراف لها عند هذه القيم: اسحب عجلة الآحاد دائريًا خطوة في كل اتجاه، فالاتزان هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا. قرّب بالعجلات الأكبر أولًا ثم دقّق بعجلة الآحاد حتى تبلغ ذلك الموضع.","The needle is not at its smallest deflection at these values: drag the units dial in a circle one step in each direction, for balance is the position where the deflection grows in both directions. Approach with the larger dials first, then fine-tune with the units dial until you reach that position.");return;}
    const r3=wsR3(b);
    const ex=session.rows.find(r=>r.R1===b.R1&&r.R2===b.R2);
    if(ex){ex.R3=r3;hint.textContent=T("حُدّث صف هذه النسبة بقيمة الاتزان الجديدة من العجلات. أدر بكرتي ذراعَي النسبة إلى نسبة مختلفة ووازِن من جديد.","The row for this ratio pair has been updated with the new balance value from the dials. Turn the two ratio-arm knobs to a different ratio and balance again.");}
    else{session.rows.push({R1:b.R1,R2:b.R2,R3:r3});hint.textContent=T("سُجّل الاتزان في جدول العينة "+AR(b.sampleIx+1)+": قيم R1 وR2 وR3 كما ضبطتها بالبكرات والعجلات. أدر بكرتي النسبة إلى نسبة مختلفة ووازِن المجهولة نفسها من جديد.","Balance recorded in sample "+(b.sampleIx+1)+"'s table: R1, R2 and R3 as you set them with the knobs and dials. Turn the ratio knobs to a different ratio and balance the same unknown again.");}
    paintWsData(session);
  };
  paintAll();b15WireTabs(stage,"ws",b);
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const target=(!b.power||!b.key)?0:wsDivRaw(b);
    b.needle+=(target-b.needle)*0.3;
    if(Math.abs(target-b.needle)<0.02)b.needle=target;
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintWsData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#wsPaneT"),pG=stage.querySelector("#wsPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد للعينة "+AR(b.sampleIx+1)+": وازِن القنطرة عند أول نسبة تختارها وسجّل الاتزان من قراءة العجلات.","No rows yet for sample "+(b.sampleIx+1)+": balance the bridge at the first ratio you choose and record the balance from the dial reading.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.R1}</td><td dir="ltr">${r.R2}</td><td dir="ltr">${r.R3}</td><td dir="ltr">${(r.R1/r.R2).toFixed(2)}</td><td dir="ltr">${(r.R2*r.R3/r.R1).toFixed(1)}</td><td><button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("جدول العينة ","Table of sample ")}<b>${b.sampleIx+1}</b>${T(" المركبة الآن في ذراع المجهولة. صفوف العينات الأخرى محفوظة عند التبديل من الصينية."," now fitted in the unknown arm. The other samples' rows are preserved when you switch from the tray.")}</p><table class="tt"><thead><tr><th dir="ltr">R1 (Ω)</th><th dir="ltr">R2 (Ω)</th><th dir="ltr">R3 (Ω)</th><th>${T("النسبة R1/R2","Ratio R1/R2")}</th><th>${T("Rx من الصف (Ω)","Rx from the row (Ω)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
    pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);paintWsData(session);});
  }
  const distinct=new Set(rows.map(r=>(r.R1/r.R2).toFixed(4)));
  if(distinct.size<3){
    const need=3-distinct.size;
    const list=rows.length?[...distinct].map(x=>(Math.round(x*100)/100)).join(" · "):"";
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج العينة "+AR(b.sampleIx+1)+" حين توازنها عند ثلاث نسب مختلفة على الأقل، لأن خط الميل يحتاج نقاطًا عند نسب متباعدة. سجّلت حتى الآن "+AR(rows.length)+" صف عند "+AR(distinct.size)+" نسبة مختلفة"+(list?(" ("+list+")"):"")+". الناقص: "+AR(need)+(need===1?" موازنة عند نسبة مختلفة جديدة عن كل ما سجّلت.":" موازنات عند نسب مختلفة جديدة عن كل ما سجّلت.")+" إكمال أي عينة واحدة من الثلاث يكفي لتحقيق هدف التجربة.","The extraction of sample "+(b.sampleIx+1)+" unlocks when you balance it at at least three different ratios, because the slope line needs points at spread ratios. So far you have recorded "+rows.length+" rows at "+distinct.size+" different ratios"+(list?(" ("+list+")"):"")+". Still missing: "+need+(need===1?" balance at one new ratio, different from all you have recorded.":" balances at new ratios, different from all you have recorded.")+" Completing any one of the three samples is enough to satisfy the experiment's goal.")}</p>`;
    return;
  }
  let sxy=0,sxx=0;
  const pts=rows.map(r=>{const x=r.R1/r.R2;sxy+=x*r.R3;sxx+=x*x;return{x:x,y:r.R3};});
  const slope=sxy/sxx,err=Math.abs(slope-b.Rx)/b.Rx*100;
  const score=Math.max(0,Math.min(100,Math.round(100-10*err)));
  let out=labPlot12(pts,{prefix:"wsG",aria:T("رسم المقاومة المعيارية R3 مقابل النسبة R1/R2 من صفوفك، مع خط الميل المار بالأصل","Graph of the standard resistance R3 against the ratio R1/R2 from your rows, with the slope line through the origin"),xTitle:T("النسبة R1/R2","Ratio R1/R2"),yTitle:T("المقاومة المعيارية R3 (Ω)","Standard resistance R3 (Ω)"),xMin:0,yMin:0,xMax:5.5,fit:{slope:slope,inter:0},xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع (النسبة × R3) على صفوفك","Slope step from your numbers: the sum of (ratio × R3) over your rows")}</span><b dir="ltr">${sxy.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("ومجموع (النسبة × النسبة) على صفوفك","And the sum of (ratio × ratio) over your rows")}</span><b dir="ltr">${sxx.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("الميل = المجموع الأول ÷ المجموع الثاني","Slope = the first sum divided by the second sum")}</span><b dir="ltr">${sxy.toFixed(1)} / ${sxx.toFixed(3)} = ${slope.toFixed(1)} Ω</b></div>
     <div class="lab-xrow"><span>${T("المقاومة المستخرجة Rx للعينة "+AR(b.sampleIx+1)+" (ميل خطك)","Extracted resistance Rx of sample "+(b.sampleIx+1)+" (the slope of your line)")}</span><b dir="ltr">${slope.toFixed(1)} Ω</b></div>
     <div class="lab-xrow"><span>${T("قيمة العينة الحقيقية في هذه الجلسة (تُكشف الآن)","The true value of the sample in this session (revealed now)")}</span><b dir="ltr">${b.Rx} Ω</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك","Your percentage error")}</span><b dir="ltr">${err.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${err<=3.5?T("حكم الاستخراج: ميلك يطابق قيمة العينة ضمن حد الدقة المطلوب (3.5٪)، وموازناتك عند النسب المختلفة متسقة على خط واحد يمر بالأصل.","Extraction verdict: your slope matches the sample value within the required accuracy bound (3.5%), and your balances at the different ratios are consistent on one line through the origin."):T("حكم الاستخراج: ميلك أبعد من حد الدقة المطلوب (3.5٪) عن قيمة العينة: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا موازنة سُجّلت قبل بلوغ أصغر انحراف للإبرة.","Extraction verdict: your slope is farther than the required accuracy bound (3.5%) from the sample value: review your rows, for the row off the line is most likely a balance recorded before the needle reached its smallest deflection.")}</p>
   <button class="btn primary block" id="wsFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#wsFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "وازنت قنطرة ويتستون بيدك عند "+AR(distinct.size)+" نسب مختلفة لعينة المقاومة المجهولة "+AR(b.sampleIx+1)+" من ثلاث عينات على الصينية: أدرت بكرتي ذراعَي النسبة، وأغلقت مفتاح التلامس على لوحة القنطرة، وسحبت عجلات صندوق المقاومات العشري دائريًا حتى أصغر انحراف لإبرة الجلفانومتر عند كل نسبة، وسجلت R1 وR2 وR3 من البكرات والعجلات. ومن رسمك R3 مقابل النسبة R1/R2 جاء ميل خطك المار بالأصل بخطوته الصريحة من أرقامك: Rx تساوي "+AR(slope.toFixed(1))+" Ω، مقابل القيمة الحقيقية "+AR(b.Rx)+" Ω بنسبة خطأ "+AR(err.toFixed(2))+"٪. الدرس: الاتزان الصفري يقارن المجهولة بمعيارية ونسبة معلومتين، فلا تعتمد النتيجة على تدريج أي عداد، وتحويل الموازنات المتكررة عند نسب مختلفة إلى ميل خط واحد يوزّع أثر خطوة الصندوق الأخيرة الصغيرة فلا تحكم النتيجة وحدها.",
      "You balanced the Wheatstone bridge by hand at "+distinct.size+" different ratios for unknown resistor sample "+(b.sampleIx+1)+" of three samples on the tray: you turned the two ratio-arm knobs, closed the tap key on the bridge board, and dragged the decade box dials in a circle to the smallest galvanometer deflection at each ratio, recording R1, R2 and R3 from the knobs and dials. From your plot of R3 against the ratio R1/R2, the slope of your line through the origin came out, by its explicit step from your own numbers, as Rx = "+slope.toFixed(1)+" Ω, against the true value of "+b.Rx+" Ω, a percentage error of "+err.toFixed(2)+"%. The lesson: null balance compares the unknown with a known standard and ratio, so the result depends on no meter scale, and turning repeated balances at different ratios into one line slope spreads the effect of the small last box step so that it does not rule the result alone.");
    completeExp(session.exp,score,explain);
  };
}
/* ---------- Exp 61 pure mirrors for the fs61 shell ---------- */
/* The bench's extraction, pure: for each of the three tray
   samples, its recorded row count, its distinct ratio count
   (ratios compared exactly as paintWsData compares them), and,
   once a sample holds at least three distinct ratios, the
   through-origin slope of R3 against R1/R2 over its own rows,
   computed by the very sums paintWsData computes, with the
   percentage error and score the extraction pane itself states
   for that sample. A sample is done exactly when paintWsData
   shows its extraction and finish button. The slope is the
   learner's own number from their own rows; a sample's hidden
   resistance enters only inside the error and score the bench
   itself reveals at that sample's extraction. */
function wsExtract(b){
  if(!b||!b.samples||!b.rowsSet)return {ok:false,samples:[],fitted:null,doneSample:null};
  const per=b.samples.map(function(rx,ix){
    const rows=(b.rowsSet[ix]||[]).slice();
    const distinct=new Set(rows.map(function(r){return (r.R1/r.R2).toFixed(4);})).size;
    let slope=null,res=null,done=false;
    if(distinct>=3){
      let sxy=0,sxx=0;
      rows.forEach(function(r){const x=r.R1/r.R2;sxy+=x*r.R3;sxx+=x*x;});
      slope=sxy/sxx;
      const err=Math.abs(slope-rx)/rx*100;
      const score=Math.max(0,Math.min(100,Math.round(100-10*err)));
      res={slope:slope,err:err,score:score};
      done=true;
    }
    return {ix:ix,rows:rows.length,distinct:distinct,slope:slope,done:done,res:res};
  });
  const fitted=per[b.sampleIx||0]||null;
  const doneSample=per.find(function(p){return p.done;})||null;
  return {ok:!!doneSample,samples:per,fitted:fitted,doneSample:doneSample};
}

/* The bench's standing display values, pure: everything the
   scene itself states openly for the fitted sample (the power
   and tap key states, the two ratio arms, the decade box
   reading from its dials, the galvanometer range, the needle
   deflection and the detector current, all from the single
   model sources wsR3, wsDivRaw and wsIg), read exactly as the
   bench computes them. It never exposes a sample's hidden
   resistance. */
function wsCalcOf(b){
  const r3=wsR3(b);
  return {ix:b.sampleIx||0,power:!!b.power,key:!!b.key,range:b.range,R1:b.R1,R2:b.R2,r3:r3,
    div:wsDivRaw(b),ig:(b.power&&b.key)?wsIg(b,r3):0,atNull:wsAtNull(b)};
}

/* The shipped record gate, pure: mirrors, condition for
   condition and in the shipped order, the refusal logic of the
   Record the balance button inside buildWsBench for the
   bench's current state, and returns the name of the gate that
   would refuse the press (or null when the press would record,
   including the press that updates the row of a ratio pair
   already recorded). It computes with the bench state only and
   names gates only; it never exposes a hidden value. */
function wsGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(!b.power)return "off";
  if(!b.key)return "key";
  if(!wsAtNull(b))return "null";
  return null;
}

/* ---------- Exp 61 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[61]=buildWsBench;
window.ORB_LAB_61={meta:{id:61,engine:"1.0"},
  mount:function(session){return buildWsBench(session);},
  paintData:function(session){return paintWsData(session);},
  extract:wsExtract,calc:wsCalcOf,gateKey:wsGateKey};
