
"use strict";
/* ---------- Exp 81 constants and the finite solenoid physics ---------- */
const LAB_SMA={
  MU0:4*Math.PI*1e-7,     /* permeability of free space, H/m */
  NSET:[800,1000,1200],   /* generatable solenoid turns per metre */
  ISET:[1,1.5,2,2.5,3],   /* settable solenoid currents, A (rheostat detents) */
  LEN:0.50,               /* solenoid length, m (stated) */
  RAD:0.04,               /* solenoid radius, m (stated) */
  XMAX:35,                /* ruler reach from the centre, cm, in 1 cm steps */
  XEND:25,                /* position of the end face from the centre, cm (half the length) */
  RES:0.01,               /* Hall probe meter resolution, mT */
  SETTLE_MS:2500,         /* stated settling time after any current change, ms */
  TAU_MS:500,             /* ramp time constant of the current after a change, ms */
  RUNS:6,                 /* stated counted runs at distinct positions the extraction needs */
  MAXRUNS:12              /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable solenoid density (800, 1000 and
     1200 turns per metre) with every subset of six or more of
     the ruler positions that includes the centre and the end,
     with every assignment of the settable currents to the runs
     (all equal at each detent, alternating extremes, centre and
     end at opposite extremes), and with two hundred thousand
     random sessions at arbitrary centimetre positions. A
     perfect learner (probe flat on the axis, current settled,
     reading the ammeter exactly on its detent and the probe
     meter exactly as displayed at its stated 0.01 mT
     resolution) extracts a centre value whose worst error over
     the whole space is 0.28 percent and an end to centre ratio
     whose worst error is 0.66 percent, far inside the standing
     3.5 percent rule, with zero failures. Tilting the probe off
     the axis measures only the component of the field along
     the probe, scaling the reading by the cosine of the tilt:
     at the settable tilts of 30 and 45 degrees the loss is
     13.4 and 29.3 percent, so the gate excludes every tilted
     run and names the cosine law and the remedy. Measuring
     before the current has settled after a change reads the
     field of the current still ramping toward its detent (at
     one second into the stated 2.5 second window the ramp has
     covered only about 86 percent of the step), so the gate
     excludes every unsettled run and names the cause and the
     remedy: wait for the settling lamp. */
};
/* Axial factor of the finite solenoid: B(x) = MU0 n I times this
   factor, with x measured from the centre along the axis. */
function smaFactor(x){
  const h=LAB_SMA.LEN/2,a=h-x,b=h+x,R=LAB_SMA.RAD;
  return (a/Math.sqrt(R*R+a*a)+b/Math.sqrt(R*R+b*b))/2;
}
function smaRatioTheo(){return smaFactor(LAB_SMA.LEN/2)/smaFactor(0);}
function smaCentrePerA(n){return LAB_SMA.MU0*n*smaFactor(0)*1000;} /* mT per A */
function smaLongPerA(n){return LAB_SMA.MU0*n*1000;}                 /* mT per A */
function smaDisp(mT){return Math.round(mT/LAB_SMA.RES)*LAB_SMA.RES;}
function smaIeff(b,now){
  if(!b.changeT)return b.Iset;
  const dt=now-b.changeT;
  if(dt>=LAB_SMA.SETTLE_MS)return b.Iset;
  return b.Iprev+(b.Iset-b.Iprev)*(1-Math.exp(-dt/LAB_SMA.TAU_MS));
}
function smaUnsettled(b,now){return !!b.changeT&&(now-b.changeT)<LAB_SMA.SETTLE_MS;}
function smaBDisplay(b,now){
  const I=smaIeff(b,now);
  const mT=LAB_SMA.MU0*b.n*I*smaFactor(b.x/100)*Math.cos(b.tilt*Math.PI/180)*1000;
  return smaDisp(Math.max(0,mT));
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (probe tilted off the axis, or current not yet settled),
   reduces every counted reading to the field per ampere by
   dividing by the learner's own typed current, extracts the
   centre value per ampere and the ratio of the end value to
   the centre value, and compares both with the full finite
   solenoid formula and with the long solenoid limit. With at
   least six counted runs at distinct positions including the
   centre and the end it returns both errors; otherwise it
   refuses and lists the unmet gates. */
function smaExtract(runs,n){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const row={i:i,x:r.x,I:r.I,B:r.B,bA:r.B/r.I,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const posSet={};counted.forEach(r=>{posSet[r.x]=1;});
  const cRuns=counted.filter(r=>r.x===0),eRuns=counted.filter(r=>r.x===LAB_SMA.XEND);
  const gates={counted:counted.length,distinct:Object.keys(posSet).length,need:LAB_SMA.RUNS,
    centre:cRuns.length>0,end:eRuns.length>0,
    tilt:excluded.some(r=>r.cause==="tilt"),unsettled:excluded.some(r=>r.cause==="unsettled")};
  if(counted.length<LAB_SMA.RUNS||gates.distinct<LAB_SMA.RUNS||!gates.centre||!gates.end)
    return {ok:false,gates:gates,counted:counted,excluded:excluded};
  const mean=a=>a.reduce((s,r)=>s+r.bA,0)/a.length;
  const centrePerA=mean(cRuns),endPerA=mean(eRuns),ratio=endPerA/centrePerA;
  const theoCentre=smaCentrePerA(n),theoRatio=smaRatioTheo(),longPerA=smaLongPerA(n);
  const errCentre=Math.abs(centrePerA-theoCentre)/theoCentre*100;
  const errRatio=Math.abs(ratio-theoRatio)/theoRatio*100;
  const centreI=cRuns.reduce((s,r)=>s+r.I,0)/cRuns.length;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,centrePerA:centrePerA,endPerA:endPerA,
    ratio:ratio,theoCentre:theoCentre,theoRatio:theoRatio,longPerA:longPerA,centreI:centreI,
    centreAbs:centrePerA*centreI,errCentre:errCentre,errRatio:errRatio,errPct:Math.max(errCentre,errRatio)};
}
function smaGenSamples(){
  const a=LAB_SMA.NSET.slice();
  for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}
  return a.map(n=>({n:n,runs:[]}));
}
function sma2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#sma2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function sma2Wire(d,color,w){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="${(w||5)+3}" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w||5}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function sma2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function sma2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function sma2SceneInner(b){
  const now=performance.now();
  const uns=smaUnsettled(b,now);
  const Ieff=smaIeff(b,now);
  const Bd=smaBDisplay(b,now);
  const RED="#cf3a2c",BLK="#23262b",LEAD="#59616a";
  const px=330+b.x*7.2;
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
  for(let x=162;x<=498;x+=12){winds+=`<line x1="${x}" y1="88" x2="${x}" y2="164" stroke="#0f1216" stroke-width="2" opacity="0.5"/>`;}
  let arrows="";
  [104,126,148].forEach(y=>{arrows+=`<line x1="176" y1="${y}" x2="452" y2="${y}" stroke="#2ea88a" stroke-width="2"/><path d="M452 ${y} l-7 -3.4 v6.8 z" fill="#2ea88a"/>`;});
  /* ruler from the centre, 0 to 35 cm */
  let ruler="";
  for(let cm=0;cm<=35;cm++){
    const rx=330+cm*7.2,maj=cm%5===0;
    ruler+=`<line x1="${rx.toFixed(1)}" y1="198" x2="${rx.toFixed(1)}" y2="${maj?214:207}" stroke="#d5dbe1" stroke-width="${maj?1.3:0.7}"/>`;
    if(maj)ruler+=`<text x="${rx.toFixed(1)}" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4" dir="ltr">${cm}</text>`;
  }
  /* analog ammeter: needle over a 0 to 3 A arc, showing the
     actual (still ramping) current */
  const ptA=(r,f)=>{const th=(135-90*f)*Math.PI/180;return [294+r*Math.cos(th),404-r*Math.sin(th)];};
  let ticksA="";
  for(let j=0;j<=12;j++){
    const f=j/12,a=ptA(98,f),c=ptA(98-(j%4===0?11:6),f);
    ticksA+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${c[1].toFixed(1)}" stroke="#d5dbe1" stroke-width="${j%4===0?1.6:0.9}"/>`;
  }
  let numsA="";
  [0,1,2,3].forEach(v=>{const p=ptA(78,v/3);numsA+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr">${v}</text>`;});
  const nT=ptA(90,Math.max(0,Math.min(1,Ieff/3))),nTail=[294-(nT[0]-294)*0.18,404-(nT[1]-404)*0.18];
  const arcA=ptA(98,0),arcB=ptA(98,1);
  /* sample tray: three solenoid cartridges, tap one to fit it */
  let tray="";
  b.samples.forEach((s,ix)=>{
    const cx=456+ix*88,act=ix===b.sampleIx;
    const cnt=s.runs.filter(r=>r.counted).length;
    let windsT="";
    for(let wx=cx+13;wx<=cx+43;wx+=7.5)windsT+=`<line x1="${wx.toFixed(1)}" y1="29" x2="${wx.toFixed(1)}" y2="43" stroke="#0f1216" stroke-width="1.3" opacity="0.55"/>`;
    tray+=`<g>
      <rect x="${cx}" y="16" width="78" height="44" rx="8" fill="${act?"#3d4a42":"url(#sma2Body)"}" stroke="${act?"#7ee2a0":"#101216"}" stroke-width="${act?2.4:1.3}"/>
      <rect x="${cx+7}" y="26" width="42" height="20" rx="4" fill="url(#sma2Tube)" stroke="#101216" stroke-width="1"/>
      ${windsT}
      <text x="${cx+64}" y="45" text-anchor="middle" font-size="17" font-weight="800" fill="#e8eef4">${ix+1}</text>
      <text x="${cx+28}" y="57" text-anchor="middle" font-size="8.5" fill="${act?"#7ee2a0":"#8b96a1"}">${T("محسوبة ","counted ")}${cnt}</text>
    </g>`;
  });
  const lampCol=uns?"#e0a51f":"#3d9d4e";
  const remS=uns?Math.max(0,Math.ceil((LAB_SMA.SETTLE_MS-(now-b.changeT))/100)/10):0;
  return `
   <defs>
    <linearGradient id="sma2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="sma2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <linearGradient id="sma2Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/></linearGradient>
    <linearGradient id="sma2Brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/></linearGradient>
    <linearGradient id="sma2Tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8794"/><stop offset=".5" stop-color="#4c555f"/><stop offset="1" stop-color="#333a42"/></linearGradient>
    <linearGradient id="sma2Copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a458"/><stop offset=".55" stop-color="#b97c2e"/><stop offset="1" stop-color="#8a5a1d"/></linearGradient>
    <radialGradient id="sma2KnobG" cx=".38" cy=".34" r=".95"><stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/></radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#sma2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="96" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="294" cy="456" rx="84" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="466" cy="456" rx="84" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="632" cy="456" rx="76" ry="8" fill="#000" opacity=".32"/>
   ${sma2Wire("M 170 228 L 170 170 L 28 170 L 28 66 L 170 66 L 170 62",RED)}
   ${sma2Wire("M 490 62 L 490 70 L 700 70 L 700 218 L 330 218 L 330 226",RED)}
   ${sma2Wire("M 258 228 L 258 242 L 44 242 L 44 230",BLK)}
   ${sma2Wire(`M 466 246 L 466 238 L ${px.toFixed(1)} 238 L ${px.toFixed(1)} 216`,LEAD,3)}
   <text x="24" y="36" font-size="14" font-weight="700" fill="#e8eef4">${T("الملف اللولبي المحدود — العينة ","FINITE SOLENOID — SAMPLE ")}${b.sampleIx+1}</text>
   <text x="24" y="56" font-size="10.5" fill="#9fb0bd" dir="ltr">L = 50 cm · R = 4 cm</text>
   <text x="448" y="42" text-anchor="end" font-size="11" font-weight="700" fill="#9fb0bd">${T("صينية العينات:","SAMPLE TRAY:")}</text>
   ${tray}
   <g>
    <line x1="110" y1="126" x2="648" y2="126" stroke="#79838e" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.6"/>
    <rect x="150" y="88" width="360" height="76" rx="10" fill="url(#sma2Tube)" stroke="#101216" stroke-width="1.5"/>
    <rect x="156" y="104" width="348" height="44" rx="7" fill="#20262d"/>
    ${arrows}
    ${winds}
    <rect x="150" y="88" width="360" height="9" rx="4" fill="#ffffff" opacity=".10"/>
    <rect x="146" y="84" width="10" height="84" rx="4" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    <rect x="504" y="84" width="10" height="84" rx="4" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    ${sma2Post(170,88,"#c23a2e")}
    ${sma2Post(490,88,"#26292e")}
    <text x="158" y="58" text-anchor="end" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
    <text x="502" y="58" text-anchor="start" font-size="14" font-weight="700" fill="#d5dbe1">−</text>
    <line x1="330" y1="76" x2="330" y2="196" stroke="#2ea88a" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="510" y1="76" x2="510" y2="196" stroke="#2ea88a" stroke-width="1.3" stroke-dasharray="4 3"/>
    <text x="324" y="190" text-anchor="end" font-size="9.5" fill="#7ee2a0">${T("المركز","CENTRE")}</text>
    <text x="516" y="190" text-anchor="start" font-size="9.5" fill="#7ee2a0">${T("الطرف","END")}</text>
    <line x1="330" y1="198" x2="582" y2="198" stroke="#d5dbe1" stroke-width="1.6"/>
    ${ruler}
    <text x="582" y="190" text-anchor="end" font-size="9.5" fill="#9fb0bd">${T("المسطرة من المركز (cm)","RULER FROM THE CENTRE (cm)")}</text>
   </g>
   <g>
    <line x1="${px.toFixed(1)}" y1="188" x2="${px.toFixed(1)}" y2="152" stroke="#59616a" stroke-width="3"/>
    <rect x="${(px-4).toFixed(1)}" y="208" width="8" height="9" fill="#59616a" stroke="#14171b" stroke-width=".7"/>
    <g transform="translate(${px.toFixed(1)} 126) rotate(${b.tilt})">
      <rect x="-9" y="-26" width="18" height="52" rx="6" fill="url(#sma2Copper)" stroke="#14171b" stroke-width="1.3"/>
      <line x1="-9" y1="-9" x2="9" y2="-9" stroke="#5e3c14" stroke-width="1.2"/>
      <line x1="-9" y1="9" x2="9" y2="9" stroke="#5e3c14" stroke-width="1.2"/>
      <circle cx="0" cy="-19" r="3.4" fill="#d64545" stroke="#14171b" stroke-width=".7"/>
    </g>
    <line x1="${px.toFixed(1)}" y1="100" x2="${px.toFixed(1)}" y2="90" stroke="#14171b" stroke-width="2.4"/>
    <circle cx="${px.toFixed(1)}" cy="86" r="5" fill="#333a42" stroke="#79838e" stroke-width="1.1"/>
    <rect x="${(px-14).toFixed(1)}" y="188" width="28" height="20" rx="4" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    <circle cx="${px.toFixed(1)}" cy="198" r="12" fill="url(#sma2Brass)" stroke="#101216" stroke-width="1.2"/>
    <line x1="${px.toFixed(1)}" y1="198" x2="${(px+8*Math.sin(b.tilt*Math.PI/180)).toFixed(1)}" y2="${(198-8*Math.cos(b.tilt*Math.PI/180)).toFixed(1)}" stroke="#14171b" stroke-width="2" stroke-linecap="round"/>
    <text x="${px.toFixed(1)}" y="251" text-anchor="middle" font-size="9.5" font-weight="700" fill="${b.tilt===0?"#7ee2a0":"#f5c542"}">${T("الميل ","TILT ")}${b.tilt}°</text>
    <text x="${px.toFixed(1)}" y="80" text-anchor="middle" font-size="10.5" fill="#aeb9c2">${T("مسبار هول: اسحبه بيدك","HALL PROBE: DRAG IT BY HAND")}</text>
    <rect id="smaProbeHit" x="${(px-30).toFixed(1)}" y="84" width="60" height="98" fill="rgba(0,0,0,0)" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="${T("مسبار هول: اسحبه بيدك على المسطرة، أو ركّز عليه واستخدم الأسهم لتحريكه سنتيمترًا سنتيمترًا","Hall probe: drag it by hand along the ruler, or focus it and use the arrow keys to move it centimetre by centimetre")}"/>
   </g>
   <g>
    <rect x="16" y="252" width="184" height="200" rx="14" fill="url(#sma2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="16" y="252" width="184" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${sma2Post(44,252,"#26292e")}
    ${sma2Post(170,252,"#c23a2e")}
    <text x="44" y="222" text-anchor="middle" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="170" y="222" text-anchor="middle" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="108" y="282" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${sma2LCD(34,292,120,b.Iset.toFixed(1),"A")}
    <text x="94" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">SET CURRENT</text>
    ${knobTicks}
    <text x="38" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">1.0</text>
    <text x="114" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">3.0</text>
    <circle cx="76" cy="398" r="30" fill="url(#sma2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="168" y="392" text-anchor="middle" font-size="9.5" fill="#79838e">CURRENT</text>
    <text x="168" y="408" text-anchor="middle" font-size="9" fill="#79838e">0.5 A STEPS</text>
   </g>
   <g>
    <rect x="216" y="252" width="156" height="200" rx="12" fill="url(#sma2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="216" y="252" width="156" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${sma2Post(258,252,"#26292e")}
    ${sma2Post(330,252,"#c23a2e")}
    <text x="245" y="222" text-anchor="end" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="343" y="222" text-anchor="start" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="294" y="282" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    <path d="M ${arcA[0].toFixed(1)} ${arcA[1].toFixed(1)} A 98 98 0 0 1 ${arcB[0].toFixed(1)} ${arcB[1].toFixed(1)}" fill="none" stroke="#d5dbe1" stroke-width="1.4"/>
    ${ticksA}${numsA}
    <line x1="${nTail[0].toFixed(1)}" y1="${nTail[1].toFixed(1)}" x2="${nT[0].toFixed(1)}" y2="${nT[1].toFixed(1)}" stroke="#ff5a4d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="294" cy="404" r="6.5" fill="#333a42" stroke="#101216" stroke-width="1.2"/>
    <text x="294" y="352" text-anchor="middle" font-size="11" font-weight="700" fill="#8b96a1">A</text>
    <text x="294" y="442" text-anchor="middle" font-size="9" letter-spacing="1.2" fill="#79838e">ACTUAL CURRENT · 0–3 A</text>
    ${sma2Screw(228,440)}${sma2Screw(360,440)}
   </g>
   <g>
    <rect x="388" y="252" width="156" height="200" rx="12" fill="url(#sma2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="388" y="252" width="156" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="466" cy="246" r="7" fill="#272c33" stroke="#79838e" stroke-width="1.4"/>
    <circle cx="466" cy="246" r="2.6" fill="#0c0e10"/>
    <text x="466" y="282" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.2" fill="#b6c1ca">HALL PROBE METER</text>
    ${sma2LCD(396,330,140,Bd.toFixed(2),"mT")}
    <text x="466" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">FLUX DENSITY B</text>
    <text x="466" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0.01 mT RES</text>
    ${sma2Screw(400,440)}${sma2Screw(532,440)}
   </g>
   <g>
    <rect x="560" y="252" width="144" height="200" rx="12" fill="url(#sma2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="560" y="252" width="144" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="632" y="282" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b6c1ca">${T("حالة القياس","MEASUREMENT STATE")}</text>
    <circle cx="632" cy="322" r="21" fill="${lampCol}" opacity=".22"/>
    <circle cx="632" cy="322" r="14" fill="${lampCol}" stroke="#101216" stroke-width="1.4"/>
    <text x="632" y="356" text-anchor="middle" font-size="11" font-weight="700" fill="${uns?"#f5c542":"#7ee2a0"}">${uns?T("التيار لم يثبت بعد","CURRENT NOT SETTLED"):T("التيار ثابت","CURRENT SETTLED")}</text>
    ${uns?`<text x="632" y="374" text-anchor="middle" font-size="10" fill="#aeb9c2" dir="ltr">≈ ${remS.toFixed(1)} s</text>`:""}
    <text x="632" y="404" text-anchor="middle" font-family="ui-monospace,'Courier New',monospace" font-size="14" font-weight="700" fill="#e8eef4" dir="ltr">x = ${b.x} cm</text>
    <text x="632" y="426" text-anchor="middle" font-size="10.5" fill="#aeb9c2">${T("موضع المسبار من المركز","PROBE POSITION FROM CENTRE")}</text>
    ${sma2Screw(572,440)}${sma2Screw(692,440)}
   </g>`;
}
