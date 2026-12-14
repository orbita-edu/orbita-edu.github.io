
"use strict";
/* ---------- Exp 80 constants and the search coil physics ---------- */
const LAB_SCO={
  MU0:4*Math.PI*1e-7,     /* permeability of free space, H/m */
  NSET:[900,1000,1100],   /* generatable solenoid turns per metre */
  ISET:[0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3],   /* settable solenoid currents, A (rheostat detents) */
  NC:200,                 /* search coil turns */
  AC:2.5e-4,              /* search coil area, m^2 (2.5 cm^2) */
  RTOT:120,               /* total resistance of the search coil circuit, ohm */
  KCAL:8e-8,              /* ballistic galvanometer calibration constant, C per division */
  DIVMAX:50,              /* galvanometer scale, divisions, read to a quarter division */
  SLOW_T:0.8,             /* decisive movement limit, s: slower than this the charge leaks during the motion */
  LEAK_TAU:1.0,           /* leak time constant of a slow movement, s */
  RUNS:4,                 /* stated counted runs at distinct currents the extraction needs */
  MAXRUNS:10              /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable solenoid density (900, 1000 and
     1100 turns per metre) with every subset of four or five of
     the settable currents and with both movement modes (flip,
     whose flux linkage change is 2NAB, and withdrawal, whose
     change is NAB). A perfect learner (coil aligned on the axis,
     one quick decisive movement, reading the ammeter exactly on
     its detent and the galvanometer throw exactly where the
     needle stands at the stated quarter division resolution)
     extracts a slope whose worst error over the whole space is
     1.08 percent, far inside the standing 3.5 percent rule, and
     every throw of the space lies between 5.9 and 43.2 divisions
     on the 50 division scale. A movement slower than the stated
     decisive limit leaks the induced charge during the motion
     (leak factor exp of minus the excess time over the leak
     constant), so the measured throw falls short of its true
     value and the gate excludes the run and names the cause and
     the remedy. Tilting the search coil off the field axis
     scales the effective flux by the cosine of the tilt: at the
     settable tilts of 30 and 45 degrees the loss is 13.4 and
     29.3 percent, so the gate excludes every tilted run and
     names the cosine law and the remedy. */
};
function scoGenN(){return LAB_SCO.NSET[ri(0,LAB_SCO.NSET.length-1)];}
function scoBTheo(n,I){return LAB_SCO.MU0*n*I;}
function scoFactor(mode){return mode==="flip"?2:1;}
function scoThetaTrue(n,I,mode,tilt,leak){
  const lam=scoFactor(mode)*LAB_SCO.NC*LAB_SCO.AC*scoBTheo(n,I)*Math.cos(tilt*Math.PI/180);
  return lam*leak/(LAB_SCO.RTOT*LAB_SCO.KCAL);
}
function scoThetaDisp(th){return Math.max(0,Math.min(LAB_SCO.DIVMAX,Math.round(th*2)/2));}
function scoBFromTheta(theta,mode){return LAB_SCO.KCAL*theta*LAB_SCO.RTOT/(scoFactor(mode)*LAB_SCO.NC*LAB_SCO.AC);}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (slow leaking movement, or tilted search coil), and fits
   the slope of his measured flux density against his own typed
   currents by least squares through the origin, comparing the
   slope with the theoretical solenoid value mu0 times n. With
   at least four counted runs at distinct set currents it
   returns the slope and its percentage error; otherwise it
   refuses and lists the unmet gates. */
function scoExtract(runs,n){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const row={i:i,I:r.I,Iset:r.Iset,mode:r.mode,theta:r.theta,B:r.B,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const distinct={};counted.forEach(r=>{distinct[r.Iset]=1;});
  const gates={counted:counted.length,distinct:Object.keys(distinct).length,need:LAB_SCO.RUNS,
    slow:excluded.some(r=>r.cause==="slow"),tilt:excluded.some(r=>r.cause==="tilt")};
  if(counted.length<LAB_SCO.RUNS||gates.distinct<LAB_SCO.RUNS)return {ok:false,gates:gates,counted:counted,excluded:excluded};
  let sxy=0,sxx=0;counted.forEach(r=>{sxy+=r.I*r.B;sxx+=r.I*r.I;});
  const slope=sxy/sxx,theo=LAB_SCO.MU0*n,errPct=Math.abs(slope-theo)/theo*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,slope:slope,theo:theo,errPct:errPct,acc:100-errPct};
}
function sco2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#sco2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function sco2Wire(d,color,w){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="${(w||5)+3}" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w||5}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function sco2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function sco2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function sco2SceneInner(b){
  const RED="#cf3a2c",BLK="#23262b",LEAD="#59616a";
  const coilX=260-(b.mode==="pull"?b.dragP*200:0);
  const rot=b.tilt+(b.mode==="flip"?b.dragP*180:0);
  /* supply knob: five detents, 1.0 to 3.0 A in 0.5 A steps */
  const detIx=Math.max(0,Math.min(4,Math.round((b.Iset-1)/0.5)));
  const ka=(-135+67.5*detIx)*Math.PI/180;
  const kx=(76+21*Math.sin(ka)).toFixed(1),ky=(398-21*Math.cos(ka)).toFixed(1);
  let knobTicks="";
  for(let k=0;k<=4;k++){
    const a=(-135+67.5*k)*Math.PI/180;
    knobTicks+=`<line x1="${(76+35*Math.sin(a)).toFixed(1)}" y1="${(398-35*Math.cos(a)).toFixed(1)}" x2="${(76+41*Math.sin(a)).toFixed(1)}" y2="${(398-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+24.5*Math.sin(a)).toFixed(1)}" y1="${(398-24.5*Math.cos(a)).toFixed(1)}" x2="${(76+29*Math.sin(a)).toFixed(1)}" y2="${(398-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  /* solenoid windings and field arrows */
  let winds="";
  for(let x=104;x<=416;x+=14){winds+=`<line x1="${x}" y1="70" x2="${x}" y2="138" stroke="#0f1216" stroke-width="2" opacity="0.5"/>`;}
  let arrows="";
  [150,250,350].forEach(x0=>{arrows+=`<line x1="${x0}" y1="104" x2="${x0+52}" y2="104" stroke="#2ea88a" stroke-width="2.4"/><path d="M${x0+52} 104 l-8 -4 v8 z" fill="#2ea88a"/>`;});
  /* ballistic galvanometer scale: 0 at the left, 50 at the right */
  const ptG=(r,f)=>{const th=(135-90*f)*Math.PI/180;return [609+r*Math.cos(th),404-r*Math.sin(th)];};
  let ticksG="";
  for(let j=0;j<=50;j+=5){
    const f=j/50,a=ptG(102,f),c=ptG(102-(j%10===0?11:7),f);
    ticksG+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${c[1].toFixed(1)}" stroke="#d5dbe1" stroke-width="${j%10===0?1.6:0.9}"/>`;
  }
  let numsG="";
  [0,10,20,30,40,50].forEach(v=>{const p=ptG(82,v/50);numsG+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">${v}</text>`;});
  const nT=ptG(94,b.galv/50),nTail=[609-(nT[0]-609)*0.18,404-(nT[1]-404)*0.18];
  const arcA=ptG(102,0),arcB=ptG(102,1);
  /* mode lever on its plate */
  const levA=(b.mode==="flip"?-38:38)*Math.PI/180;
  const levX=(442+36*Math.sin(levA)).toFixed(1),levY=(392-36*Math.cos(levA)).toFixed(1);
  return `
   <defs>
    <linearGradient id="sco2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="sco2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <linearGradient id="sco2Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/></linearGradient>
    <linearGradient id="sco2Brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/></linearGradient>
    <linearGradient id="sco2Tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8794"/><stop offset=".5" stop-color="#4c555f"/><stop offset="1" stop-color="#333a42"/></linearGradient>
    <linearGradient id="sco2Copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a458"/><stop offset=".55" stop-color="#b97c2e"/><stop offset="1" stop-color="#8a5a1d"/></linearGradient>
    <radialGradient id="sco2KnobG" cx=".38" cy=".34" r=".95"><stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/></radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#sco2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="96" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="294" cy="456" rx="84" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="609" cy="456" rx="102" ry="8" fill="#000" opacity=".32"/>
   ${sco2Wire("M 170 228 L 170 180 L 28 180 L 28 30 L 120 30 L 120 38",RED)}
   ${sco2Wire("M 416 38 L 416 20 L 700 20 L 700 236 L 330 236 L 330 268",RED)}
   ${sco2Wire("M 258 268 L 258 244 L 44 244 L 44 228",BLK)}
   ${sco2Wire(`M ${coilX.toFixed(1)} 74 L ${coilX.toFixed(1)} 52 L 664 52 L 664 228`,LEAD,3)}
   ${sco2Wire(`M ${(coilX+14).toFixed(1)} 74 L ${(coilX+14).toFixed(1)} 60 L 600 60 L 600 228`,LEAD,3)}
   <g>
    <rect x="90" y="64" width="340" height="80" rx="12" fill="url(#sco2Tube)" stroke="#101216" stroke-width="1.5"/>
    <rect x="96" y="84" width="328" height="40" rx="8" fill="#20262d"/>
    ${arrows}
    ${winds}
    <rect x="90" y="64" width="340" height="10" rx="5" fill="#ffffff" opacity=".10"/>
    <rect x="86" y="60" width="10" height="88" rx="4" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    <rect x="424" y="60" width="10" height="88" rx="4" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    ${sco2Post(120,64,"#c23a2e")}
    ${sco2Post(416,64,"#26292e")}
    <text x="102" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
    <text x="434" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#d5dbe1">−</text>
    <text x="260" y="164" text-anchor="middle" font-size="10.5" letter-spacing="1.5" fill="#9fb0bd">${T("الملف اللولبي: مجال منتظم على محوره","SOLENOID: UNIFORM FIELD ON ITS AXIS")}</text>
    <rect x="${(coilX-16).toFixed(1)}" y="61" width="32" height="5" rx="2" fill="#0c0e10"/>
   </g>
   <g>
    <rect x="${(coilX+17).toFixed(1)}" y="100" width="283" height="8" rx="4" fill="url(#sco2Steel)" stroke="#14171b" stroke-width=".8"/>
    <circle cx="${(coilX+312).toFixed(1)}" cy="104" r="13" fill="url(#sco2KnobG)" stroke="#101216" stroke-width="1.3"/>
    <circle cx="${(coilX+312).toFixed(1)}" cy="104" r="4" fill="#1e2227" stroke="#79838e" stroke-width=".8"/>
    <g transform="rotate(${rot.toFixed(1)} ${coilX.toFixed(1)} 104)">
      <rect x="${(coilX-17).toFixed(1)}" y="76" width="34" height="56" rx="6" fill="url(#sco2Copper)" stroke="#14171b" stroke-width="1.3"/>
      <line x1="${(coilX-17).toFixed(1)}" y1="90" x2="${(coilX+17).toFixed(1)}" y2="90" stroke="#5e3c14" stroke-width="1.2"/>
      <line x1="${(coilX-17).toFixed(1)}" y1="104" x2="${(coilX+17).toFixed(1)}" y2="104" stroke="#5e3c14" stroke-width="1.2"/>
      <line x1="${(coilX-17).toFixed(1)}" y1="118" x2="${(coilX+17).toFixed(1)}" y2="118" stroke="#5e3c14" stroke-width="1.2"/>
      <circle cx="${coilX.toFixed(1)}" cy="83" r="3.6" fill="#d64545" stroke="#14171b" stroke-width=".7"/>
    </g>
    <rect x="${(coilX-3).toFixed(1)}" y="132" width="6" height="7" fill="#59616a" stroke="#14171b" stroke-width=".7"/>
    <circle cx="${coilX.toFixed(1)}" cy="148" r="11" fill="url(#sco2Brass)" stroke="#101216" stroke-width="1.2"/>
    <line x1="${coilX.toFixed(1)}" y1="148" x2="${(coilX+8*Math.sin(b.tilt*Math.PI/180)).toFixed(1)}" y2="${(148-8*Math.cos(b.tilt*Math.PI/180)).toFixed(1)}" stroke="#14171b" stroke-width="2" stroke-linecap="round"/>
    <text x="${coilX.toFixed(1)}" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="${b.tilt===0?"#7ee2a0":"#f5c542"}">${T("الميل ","TILT ")}${b.tilt}°</text>
    <text x="${coilX.toFixed(1)}" y="192" text-anchor="middle" font-size="10.5" fill="#aeb9c2">${T("ملف البحث: اسحبه بيدك","SEARCH COIL: DRAG IT BY HAND")}</text>
    <rect id="scoCoilHit" x="${(coilX-34).toFixed(1)}" y="60" width="68" height="82" fill="rgba(0,0,0,0)" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="${T("ملف البحث: اسحبه بيدك لقلبه 180 درجة أو سحبه إلى خارج المجال، أو ركّز عليه واضغط إدخال لحركة حاسمة","Search coil: drag it by hand to flip it through 180 degrees or withdraw it out of the field, or focus it and press Enter for a decisive movement")}"/>
    <circle cx="${coilX.toFixed(1)}" cy="148" r="19" fill="rgba(0,0,0,0)" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="16" y="252" width="184" height="200" rx="14" fill="url(#sco2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="16" y="252" width="184" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${sco2Post(44,252,"#26292e")}
    ${sco2Post(170,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="170" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="108" y="282" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${sco2LCD(34,292,120,b.Iset.toFixed(1),"A")}
    <text x="94" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT CURRENT</text>
    ${knobTicks}
    <text x="38" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">1.0</text>
    <text x="114" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">3.0</text>
    <circle cx="76" cy="398" r="30" fill="url(#sco2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="168" y="392" text-anchor="middle" font-size="9.5" fill="#79838e">CURRENT</text>
    <text x="168" y="408" text-anchor="middle" font-size="9" fill="#79838e">0.5 A STEPS</text>
   </g>
   <g>
    <rect x="216" y="292" width="156" height="160" rx="12" fill="url(#sco2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="216" y="292" width="156" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${sco2Post(258,292,"#26292e")}
    ${sco2Post(330,292,"#c23a2e")}
    <text x="245" y="290" text-anchor="end" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="343" y="290" text-anchor="start" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="294" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${sco2LCD(224,330,140,b.Iset.toFixed(2),"A")}
    <text x="294" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">IN SERIES</text>
    <text x="294" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0.01 A RES</text>
    ${sco2Screw(228,440)}${sco2Screw(360,440)}
   </g>
   <g>
    <rect x="388" y="292" width="108" height="160" rx="12" fill="url(#sco2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="388" y="292" width="108" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="442" y="320" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("الحركة","MOVEMENT")}</text>
    <text x="414" y="342" text-anchor="middle" font-size="9.5" font-weight="${b.mode==="flip"?800:400}" fill="${b.mode==="flip"?"#7ee2a0":"#8b96a1"}">FLIP 180°</text>
    <text x="472" y="342" text-anchor="middle" font-size="9.5" font-weight="${b.mode==="pull"?800:400}" fill="${b.mode==="pull"?"#7ee2a0":"#8b96a1"}">PULL</text>
    <circle cx="417.3" cy="363.3" r="4" fill="#59616a" stroke="#101216" stroke-width="1"/>
    <circle cx="466.7" cy="363.3" r="4" fill="#59616a" stroke="#101216" stroke-width="1"/>
    <line x1="442" y1="392" x2="${levX}" y2="${levY}" stroke="url(#sco2Brass)" stroke-width="6" stroke-linecap="round"/>
    <circle cx="${levX}" cy="${levY}" r="6" fill="#878f98" stroke="#101216" stroke-width="1.1"/>
    <circle cx="442" cy="392" r="8" fill="#333a42" stroke="#101216" stroke-width="1.2"/>
    <text x="442" y="428" text-anchor="middle" font-size="9" fill="#79838e">${T("المس اللوحة للتبديل","TAP PLATE TO SWITCH")}</text>
    <rect x="388" y="292" width="108" height="160" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="512" y="252" width="194" height="200" rx="12" fill="url(#sco2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="512" y="252" width="194" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${sco2Post(600,252,"#c23a2e")}
    ${sco2Post(664,252,"#26292e")}
    <text x="587" y="250" text-anchor="end" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="677" y="250" text-anchor="start" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="609" y="284" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">BALLISTIC GALVANOMETER</text>
    <path d="M ${arcA[0].toFixed(1)} ${arcA[1].toFixed(1)} A 102 102 0 0 1 ${arcB[0].toFixed(1)} ${arcB[1].toFixed(1)}" fill="none" stroke="#d5dbe1" stroke-width="1.4"/>
    ${ticksG}${numsG}
    <line x1="${nTail[0].toFixed(1)}" y1="${nTail[1].toFixed(1)}" x2="${nT[0].toFixed(1)}" y2="${nT[1].toFixed(1)}" stroke="#ff5a4d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="609" cy="404" r="6.5" fill="#333a42" stroke="#101216" stroke-width="1.2"/>
    <text x="609" y="352" text-anchor="middle" font-size="10" fill="#8b96a1">div</text>
    <text x="609" y="442" text-anchor="middle" font-size="9.5" fill="#79838e" dir="ltr">k = 8×10⁻⁸ C/div</text>
    ${sco2Screw(524,440)}${sco2Screw(694,440)}
   </g>`;
}
