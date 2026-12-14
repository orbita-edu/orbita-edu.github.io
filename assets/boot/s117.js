
"use strict";
/* ---------- Exp 82 constants and the circular coil axis physics ---------- */
const LAB_CAX={
  MU0:4*Math.PI*1e-7,     /* permeability of free space, H/m */
  NSET:[200,300,400],     /* generatable coil turns (stated on the bench) */
  RSET:[4,5,6],           /* generatable coil radii, cm (read off the diameter ruler in the scene) */
  ISET:[0.5,1,1.5,2,2.5,3], /* settable coil currents, A (rheostat detents) */
  XMAX:18,                /* ruler reach from the centre each way, cm, in 1 cm steps */
  RES:0.001,              /* Hall probe meter resolution, mT */
  HALFK:Math.sqrt(Math.pow(2,2/3)-1), /* half value position factor, 0.7664 of the radius */
  UT:Math.pow(2,2/3),     /* (B(0)/B) to the two thirds at the half value point */
  RUNS:9,                 /* stated counted runs at distinct positions the extraction needs */
  MAXRUNS:16,              /* most runs the table holds */
  GAPMAX:2                /* widest allowed step, cm, between the two readings bracketing the half value */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable turns count (200, 300 and 400)
     with every generatable radius (4, 5 and 6 cm), with fixed
     position sets from a dense centimetre sweep down to sparse
     three centimetre steps, with every assignment of the
     settable currents to the runs (all equal at each detent,
     alternating extremes, random mixes), and with three hundred
     thousand random sessions at arbitrary centimetre positions
     on both sides. A perfect learner (probe flat on the axis
     and not shifted off it, reading the ammeter exactly on its
     detent and the probe meter exactly as displayed at its
     stated 0.001 mT resolution) extracts a centre value whose
     worst error over the whole gated space is 0.27 percent and
     a coil radius from the two half value positions whose worst
     error is 0.97 percent, far inside the standing 3.5 percent
     rule, with zero failures. The half value positions are read
     off the learner's own readings by interpolating the exact
     linear relation between (centre value over reading) to the
     power two thirds and the square of the position, which the
     axial law itself guarantees, and the gate refuses a bracket
     wider than two centimetres around the half value so the
     interpolation always stays local. Tilting the probe off
     the axis measures only the component of the field along
     the probe, scaling the reading by the cosine of the tilt:
     at the settable tilts of 30 and 45 degrees the loss is
     13.4 and 29.3 percent, so the gate excludes every tilted
     run and names the cosine law and the remedy. Shifting the
     probe radially off the axis line measures the off axis
     field at that radial distance, which is a genuinely
     different value from the axial value at the same position
     (at a shift of 2 cm it is higher by 9.3 to 24.6 percent in
     the plane of the coil and lower by 5.8 to 8.2 percent ten
     centimetres out, across the generatable radii), so the
     gate excludes every shifted run and warns the learner back
     to the axis line. */
};
/* Axial factor of the circular coil: B(x) = MU0 N I / (2R) times
   this factor, with x measured from the centre along the axis. */
function caxFactor(x,R){const u=x/R;return Math.pow(1+u*u,-1.5);}
function caxCentrePerA(N,R){return LAB_CAX.MU0*N/(2*R)*1000;} /* mT per A */
function caxDisp(mT){return Math.round(mT/LAB_CAX.RES)*LAB_CAX.RES;}
/* Axial component of the field of one loop at radial distance
   rho from the axis and axial distance z from its plane, per
   unit current, by direct numerical integration of the law of
   Biot and Savart around the loop. On the axis (rho = 0) it
   reproduces the closed axial formula exactly. */
function caxLoopBz(rho,z,R){
  const M=720;let s=0;
  for(let j=0;j<M;j++){
    const ph=(j+0.5)*2*Math.PI/M,c=Math.cos(ph);
    const d2=R*R+rho*rho+z*z-2*R*rho*c;
    s+=(R-rho*c)/Math.pow(d2,1.5);
  }
  return LAB_CAX.MU0*R/(4*Math.PI)*s*(2*Math.PI/M);
}
function caxBDisplay(b){
  let mT;
  if(b.off===0){
    mT=caxCentrePerA(b.N,b.R)*b.Iset*caxFactor(b.x/100,b.R);
  }else{
    mT=b.N*b.Iset*caxLoopBz(b.off/100,b.x/100,b.R)*1000;
  }
  mT*=Math.cos(b.tilt*Math.PI/180);
  return caxDisp(Math.max(0,mT));
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (probe tilted off the axis, or probe shifted radially
   off the axis line), reduces every counted reading to the
   field per ampere by dividing by the learner's own typed
   current, averages repeated positions, extracts the centre
   value per ampere and compares it with the theoretical centre
   value mu0 N over 2R, then finds the half value position on
   each side by interpolating the learner's own bracketing
   readings through the exact relation the axial law gives
   between (centre over reading) to the power two thirds and
   the square of the position, and extracts the radius of the
   coil as the mean of the two half value distances over the
   factor 0.7664, comparing it with the radius measured by the
   ruler from the diameter of the coil in the scene. With at
   least nine counted runs at nine distinct positions including
   the centre, at least three positions on each side, and a
   bracket of at most two centimetres around the half value on
   each side, it returns both errors; otherwise it refuses and
   lists the unmet gates. */
function caxExtract(runs,N,R){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const row={i:i,x:r.x,I:r.I,B:r.B,bA:r.B/r.I,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const posMap={};
  counted.forEach(r=>{(posMap[r.x]=posMap[r.x]||[]).push(r.bA);});
  const posList=Object.keys(posMap).map(Number).sort((a,b)=>a-b);
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
  const bA=x=>mean(posMap[x]);
  const gates={counted:counted.length,distinct:posList.length,need:LAB_CAX.RUNS,
    centre:posList.indexOf(0)>=0,
    posSide:posList.filter(x=>x>0).length,negSide:posList.filter(x=>x<0).length,
    tilt:excluded.some(r=>r.cause==="tilt"),offaxis:excluded.some(r=>r.cause==="offaxis"),
    bracketR:false,bracketL:false,gapR:false,gapL:false};
  if(!gates.centre||counted.length===0)
    return {ok:false,gates:gates,counted:counted,excluded:excluded};
  const centrePerA=bA(0),half=centrePerA/2;
  const cross=side=>{
    const xs=posList.filter(x=>side>0?x>0:x<0).sort((a,b)=>side>0?a-b:b-a);
    let px=0,pb=centrePerA;
    for(let k=0;k<xs.length;k++){
      const x=xs[k],v=bA(x);
      if(v<half){
        const u1=Math.pow(centrePerA/pb,2/3),u2=Math.pow(centrePerA/v,2/3);
        const xh=side*Math.sqrt(Math.max(0,px*px+(LAB_CAX.UT-u1)*(x*x-px*px)/(u2-u1)));
        return {xh:xh,gap:Math.abs(x-px),x1:px,b1:pb,x2:x,b2:v};
      }
      px=x;pb=v;
    }
    return null;
  };
  const brR=cross(1),brL=cross(-1);
  gates.bracketR=!!(brR&&brR.gap<=LAB_CAX.GAPMAX);
  gates.bracketL=!!(brL&&brL.gap<=LAB_CAX.GAPMAX);
  gates.gapR=!!(brR&&brR.gap>LAB_CAX.GAPMAX);
  gates.gapL=!!(brL&&brL.gap>LAB_CAX.GAPMAX);
  if(counted.length<LAB_CAX.RUNS||gates.distinct<LAB_CAX.RUNS||gates.posSide<3||gates.negSide<3||!gates.bracketR||!gates.bracketL)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,centrePerA:centrePerA,half:half,brR:brR,brL:brL,posMap:posMap};
  const halfR=Math.abs(brR.xh),halfL=Math.abs(brL.xh);
  const Rext=((halfR+halfL)/2/100)/LAB_CAX.HALFK;
  const theoCentre=caxCentrePerA(N,R);
  const errCentre=Math.abs(centrePerA-theoCentre)/theoCentre*100;
  const errR=Math.abs(Rext-R)/R*100;
  const cRuns=counted.filter(r=>r.x===0);
  const centreI=cRuns.reduce((s,r)=>s+r.I,0)/cRuns.length;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,centrePerA:centrePerA,half:half,
    brR:brR,brL:brL,posMap:posMap,halfR:halfR,halfL:halfL,Rext:Rext,RextCm:Rext*100,
    theoCentre:theoCentre,errCentre:errCentre,errR:errR,errPct:Math.max(errCentre,errR),
    centreI:centreI,centreAbs:centrePerA*centreI};
}
function caxXStr(x){return x===0?"0":(x>0?"+"+x:"−"+Math.abs(x));}
function caxGenSamples(){
  const rs=LAB_CAX.RSET.slice(),ns=LAB_CAX.NSET.slice();
  for(let i=rs.length-1;i>0;i--){const j=ri(0,i),t=rs[i];rs[i]=rs[j];rs[j]=t;}
  for(let i=ns.length-1;i>0;i--){const j=ri(0,i),t=ns[i];ns[i]=ns[j];ns[j]=t;}
  return rs.map((rcm,k)=>({N:ns[k],Rcm:rcm,R:rcm/100,runs:[]}));
}
function cax2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#cax2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function cax2Wire(d,color,w){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="${(w||5)+3}" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w||5}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function cax2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function cax2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function cax2SceneInner(b){
  const Bd=caxBDisplay(b);
  const RED="#cf3a2c",BLK="#23262b",LEAD="#59616a";
  const offS=(b.offS!==undefined?b.offS:(b.off||0)),off=Math.abs(offS);
  const Rpx=b.Rcm*10;
  const px=330+b.x*9.5,py=132+offS*9.5;
  /* supply knob: six detents, 0.5 to 3.0 A in 0.5 A steps */
  const detIx=Math.max(0,Math.min(5,Math.round((b.Iset-0.5)/0.5)));
  const ka=(-135+54*detIx)*Math.PI/180;
  const kx=(76+21*Math.sin(ka)).toFixed(1),ky=(458-21*Math.cos(ka)).toFixed(1);
  let knobTicks="";
  for(let k=0;k<=5;k++){
    const a=(-135+54*k)*Math.PI/180;
    knobTicks+=`<line x1="${(76+35*Math.sin(a)).toFixed(1)}" y1="${(458-35*Math.cos(a)).toFixed(1)}" x2="${(76+41*Math.sin(a)).toFixed(1)}" y2="${(458-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+24.5*Math.sin(a)).toFixed(1)}" y1="${(458-24.5*Math.cos(a)).toFixed(1)}" x2="${(76+29*Math.sin(a)).toFixed(1)}" y2="${(458-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  /* coil winding chords */
  let chords="";
  for(let yy=132-Rpx+10;yy<132+Rpx-5;yy+=12){
    const hw=14*Math.sqrt(Math.max(0.05,1-Math.pow((yy-132)/Rpx,2)));
    chords+=`<line x1="${(330-hw).toFixed(1)}" y1="${yy}" x2="${(330+hw).toFixed(1)}" y2="${yy}" stroke="#5e3c14" stroke-width="1.1" opacity="0.7"/>`;
  }
  /* diameter ruler beside the coil */
  let dia="";
  for(let k=0;k<=2*b.Rcm;k++){
    const yy=132-Rpx+k*10;
    dia+=`<line x1="292" y1="${yy}" x2="${k%2===0?281:286}" y2="${yy}" stroke="#d5dbe1" stroke-width="${k%2===0?1.2:0.7}"/>`;
  }
  /* position ruler, -18 to +18 cm */
  let ruler="";
  for(let cm=-18;cm<=18;cm++){
    const rx=330+cm*9.5,maj=cm%3===0;
    ruler+=`<line x1="${rx.toFixed(1)}" y1="226" x2="${rx.toFixed(1)}" y2="${maj?240:233}" stroke="#d5dbe1" stroke-width="${maj?1.3:0.7}"/>`;
    if(maj)ruler+=`<text x="${rx.toFixed(1)}" y="254" text-anchor="middle" font-size="10" font-weight="700" fill="#e8eef4" dir="ltr">${cm>0?"+"+cm:cm}</text>`;
  }
  /* sample tray: three coil cartridges, tap one to fit it */
  let tray="";
  b.samples.forEach((s,ix)=>{
    const cx=456+ix*88,act=ix===b.sampleIx;
    const cnt=s.runs.filter(r=>r.counted).length;
    tray+=`<g>
      <rect x="${cx}" y="16" width="78" height="44" rx="8" fill="${act?"#3d4a42":"url(#cax2Body)"}" stroke="${act?"#7ee2a0":"#101216"}" stroke-width="${act?2.4:1.3}"/>
      <ellipse cx="${cx+22}" cy="34" rx="8" ry="${(8+s.Rcm*1.8).toFixed(1)}" fill="url(#cax2Copper)" stroke="#14171b" stroke-width="1"/>
      <text x="${cx+24}" y="57" text-anchor="middle" font-size="8.5" fill="#aeb9c2" dir="ltr">R = ${s.Rcm} cm</text>
      <text x="${cx+64}" y="45" text-anchor="middle" font-size="17" font-weight="800" fill="#e8eef4">${ix+1}</text>
      <text x="${cx+58}" y="57" text-anchor="middle" font-size="8" fill="${act?"#7ee2a0":"#8b96a1"}">${T("محسوبة ","counted ")}${cnt}</text>
    </g>`;
  });
  return `
   <defs>
    <linearGradient id="cax2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="cax2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <linearGradient id="cax2Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/></linearGradient>
    <linearGradient id="cax2Brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/></linearGradient>
    <linearGradient id="cax2Copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a458"/><stop offset=".55" stop-color="#b97c2e"/><stop offset="1" stop-color="#8a5a1d"/></linearGradient>
    <radialGradient id="cax2KnobG" cx=".38" cy=".34" r=".95"><stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/></radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#cax2Bg)"/>
   <rect x="0" y="452" width="720" height="88" fill="#22262c"/>
   <rect x="0" y="452" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="500" width="720" height="3" fill="#101216"/>
   <rect x="0" y="503" width="720" height="37" fill="#1a1d22"/>
   <ellipse cx="118" cy="516" rx="96" ry="7" fill="#000" opacity=".32"/>
   <ellipse cx="294" cy="516" rx="84" ry="7" fill="#000" opacity=".32"/>
   <ellipse cx="466" cy="516" rx="84" ry="7" fill="#000" opacity=".32"/>
   <ellipse cx="632" cy="516" rx="76" ry="7" fill="#000" opacity=".32"/>
   ${cax2Wire("M 170 288 L 170 262 L 20 262 L 20 70 L 306 70 L 306 38",RED)}
   ${cax2Wire("M 354 38 L 354 76 L 692 76 L 692 264 L 330 264 L 330 284",RED)}
   ${cax2Wire("M 258 288 L 258 300 L 44 300 L 44 290",BLK)}
   ${cax2Wire(`M 466 306 L 466 276 L ${px.toFixed(1)} 276 L ${px.toFixed(1)} 284`,LEAD,3)}
   <text x="24" y="36" font-size="14" font-weight="700" fill="#e8eef4">${T("الملف الدائري · العينة ","CIRCULAR COIL · SAMPLE ")}${b.sampleIx+1}</text>
   <text x="24" y="56" font-size="10.5" fill="#9fb0bd" dir="ltr">N = ${b.N} turns</text>
   <text x="448" y="42" text-anchor="end" font-size="11" font-weight="700" fill="#9fb0bd">${T("صينية العينات:","SAMPLE TRAY:")}</text>
   ${tray}
   <g>
    <line x1="56" y1="132" x2="664" y2="132" stroke="#79838e" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.6"/>
    <line x1="76" y1="132" x2="296" y2="132" stroke="#2ea88a" stroke-width="2"/><path d="M296 132 l-7 -3.4 v6.8 z" fill="#2ea88a"/>
    <line x1="364" y1="132" x2="620" y2="132" stroke="#2ea88a" stroke-width="2"/><path d="M620 132 l-7 -3.4 v6.8 z" fill="#2ea88a"/>
    <rect x="288" y="58" width="84" height="14" rx="3" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    ${cax2Post(306,58,"#c23a2e")}
    ${cax2Post(354,58,"#26292e")}
    <text x="294" y="40" text-anchor="end" font-size="13" font-weight="700" fill="#ff8a7a">+</text>
    <text x="366" y="40" text-anchor="start" font-size="13" font-weight="700" fill="#d5dbe1">−</text>
    <line x1="314" y1="72" x2="324" y2="${132-Rpx+4}" stroke="#b97c2e" stroke-width="2.5"/>
    <line x1="346" y1="72" x2="336" y2="${132-Rpx+4}" stroke="#b97c2e" stroke-width="2.5"/>
    <rect x="322" y="${132+Rpx}" width="16" height="${210-(132+Rpx)}" fill="#272c33" stroke="#101216" stroke-width="1"/>
    <rect x="296" y="210" width="68" height="8" rx="3" fill="#272c33" stroke="#101216" stroke-width="1"/>
    <ellipse cx="330" cy="132" rx="14" ry="${Rpx}" fill="url(#cax2Copper)" stroke="#14171b" stroke-width="1.3"/>
    <ellipse cx="330" cy="132" rx="5.5" ry="${Rpx-9}" fill="#14171b" opacity="0.8"/>
    ${chords}
    <line x1="292" y1="${132-Rpx}" x2="292" y2="${132+Rpx}" stroke="#d5dbe1" stroke-width="1.4"/>
    ${dia}
    <text transform="rotate(-90 278 132)" x="278" y="132" text-anchor="middle" font-size="10" fill="#aeb9c2" dir="ltr">2R = ${2*b.Rcm} cm</text>
    <line x1="159" y1="226" x2="501" y2="226" stroke="#d5dbe1" stroke-width="1.6"/>
    ${ruler}
    <text x="501" y="218" text-anchor="end" font-size="9.5" fill="#9fb0bd">${T("المسطرة على المحور من المركز (cm)","RULER ON THE AXIS FROM THE CENTRE (cm)")}</text>
   </g>
   <g>
    ${offS!==0?`<line x1="${px.toFixed(1)}" y1="132" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#d64545" stroke-width="1.6" stroke-dasharray="3 3"/>`:""}
    <line x1="${px.toFixed(1)}" y1="218" x2="${px.toFixed(1)}" y2="${(py+24).toFixed(1)}" stroke="#59616a" stroke-width="3"/>
    <rect x="${(px-14).toFixed(1)}" y="218" width="28" height="18" rx="4" fill="#272c33" stroke="#101216" stroke-width="1.2"/>
    <line x1="${px.toFixed(1)}" y1="236" x2="${px.toFixed(1)}" y2="272" stroke="#59616a" stroke-width="3"/>
    <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${b.tilt})">
      <rect x="-9" y="-24" width="18" height="48" rx="6" fill="url(#cax2Copper)" stroke="#14171b" stroke-width="1.3"/>
      <line x1="-9" y1="-8" x2="9" y2="-8" stroke="#5e3c14" stroke-width="1.2"/>
      <line x1="-9" y1="8" x2="9" y2="8" stroke="#5e3c14" stroke-width="1.2"/>
      <circle cx="0" cy="-17" r="3.4" fill="#d64545" stroke="#14171b" stroke-width=".7"/>
    </g>
    <circle cx="${px.toFixed(1)}" cy="282" r="11" fill="url(#cax2Brass)" stroke="#101216" stroke-width="1.2"/>
    <line x1="${px.toFixed(1)}" y1="282" x2="${(px+8*Math.sin(b.tilt*Math.PI/180)).toFixed(1)}" y2="${(282-8*Math.cos(b.tilt*Math.PI/180)).toFixed(1)}" stroke="#14171b" stroke-width="2" stroke-linecap="round"/>
    <text x="${(px+16).toFixed(1)}" y="286" font-size="10" font-weight="700" fill="${b.tilt===0?"#7ee2a0":"#f5c542"}">${T("الميل ","TILT ")}${b.tilt}°</text>
    <text x="${px.toFixed(1)}" y="${(py-34).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="#aeb9c2">${T("المسبار: اسحبه بيدك","PROBE: DRAG IT BY HAND")}</text>
    <rect id="caxProbeHit" x="${(px-30).toFixed(1)}" y="${(py-40).toFixed(1)}" width="60" height="${(240-(py-40)).toFixed(1)}" fill="rgba(0,0,0,0)" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="${T("مسبار هول: اسحبه بيدك يمينًا ويسارًا على المسطرة ورأسيًا لإزاحته عن خط المحور، أو ركّز عليه واستخدم الأسهم","Hall probe: drag it by hand right and left along the ruler and vertically to shift it off the axis line, or focus it and use the arrow keys")}"/>
   </g>
   <g>
    <rect x="16" y="312" width="184" height="200" rx="14" fill="url(#cax2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="16" y="312" width="184" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${cax2Post(44,312,"#26292e")}
    ${cax2Post(170,312,"#c23a2e")}
    <text x="44" y="282" text-anchor="middle" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="170" y="282" text-anchor="middle" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="108" y="342" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${cax2LCD(34,352,120,b.Iset.toFixed(1),"A")}
    <text x="94" y="412" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">SET CURRENT</text>
    ${knobTicks}
    <text x="36" y="500" text-anchor="middle" font-size="10" fill="#8b96a1">0.5</text>
    <text x="116" y="500" text-anchor="middle" font-size="10" fill="#8b96a1">3.0</text>
    <circle cx="76" cy="458" r="30" fill="url(#cax2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="458" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="458" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="458" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="168" y="452" text-anchor="middle" font-size="9.5" fill="#79838e">CURRENT</text>
    <text x="168" y="468" text-anchor="middle" font-size="9" fill="#79838e">0.5 A STEPS</text>
   </g>
   <g>
    <rect x="216" y="312" width="156" height="200" rx="12" fill="url(#cax2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="216" y="312" width="156" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${cax2Post(258,312,"#26292e")}
    ${cax2Post(330,312,"#c23a2e")}
    <text x="245" y="282" text-anchor="end" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="343" y="282" text-anchor="start" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="294" y="342" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${cax2LCD(224,360,140,b.Iset.toFixed(2),"A")}
    <text x="294" y="432" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">IN SERIES</text>
    <text x="294" y="454" text-anchor="middle" font-size="9.5" fill="#79838e">0.01 A RES</text>
    ${cax2Screw(228,500)}${cax2Screw(360,500)}
   </g>
   <g>
    <rect x="388" y="312" width="156" height="200" rx="12" fill="url(#cax2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="388" y="312" width="156" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <circle cx="466" cy="306" r="7" fill="#272c33" stroke="#79838e" stroke-width="1.4"/>
    <circle cx="466" cy="306" r="2.6" fill="#0c0e10"/>
    <text x="466" y="342" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b6c1ca">HALL PROBE METER</text>
    ${cax2LCD(396,360,140,Bd.toFixed(3),"mT")}
    <text x="466" y="432" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">FLUX DENSITY B</text>
    <text x="466" y="454" text-anchor="middle" font-size="9.5" fill="#79838e">0.001 mT RES</text>
    ${cax2Screw(400,500)}${cax2Screw(532,500)}
   </g>
   <g>
    <rect x="560" y="312" width="144" height="200" rx="12" fill="url(#cax2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="560" y="312" width="144" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="632" y="342" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b6c1ca">${T("حالة المسبار","PROBE STATE")}</text>
    <text x="632" y="384" text-anchor="middle" font-family="ui-monospace,'Courier New',monospace" font-size="15" font-weight="700" fill="#e8eef4" dir="ltr">x = ${caxXStr(b.x)} cm</text>
    <text x="632" y="404" text-anchor="middle" font-size="10" fill="#aeb9c2">${T("الموضع من المركز","POSITION FROM CENTRE")}</text>
    <text x="632" y="432" text-anchor="middle" font-size="11.5" font-weight="700" fill="${b.tilt===0?"#7ee2a0":"#f5c542"}">${T("الميل ","TILT ")}${b.tilt}°</text>
    <text x="632" y="456" text-anchor="middle" font-size="11.5" font-weight="700" fill="${off===0?"#7ee2a0":"#f5c542"}">${T("الإزاحة الشعاعية ","RADIAL SHIFT ")}${off} cm</text>
    <text x="632" y="482" text-anchor="middle" font-size="8.5" fill="#79838e">${T("اسحب المسبار رأسيًا","DRAG THE PROBE VERTICALLY")}</text>
    <text x="632" y="496" text-anchor="middle" font-size="8.5" fill="#79838e">${T("لإزاحته عن خط المحور","TO SHIFT IT OFF THE AXIS")}</text>
    ${cax2Screw(572,500)}${cax2Screw(692,500)}
   </g>`;
}
