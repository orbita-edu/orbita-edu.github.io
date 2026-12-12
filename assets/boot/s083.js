
"use strict";
/* ---------- Exp 68 constants and the cantilever physics ---------- */
const LAB_CT={
  G:9.81,                 /* accepted acceleration of gravity, m/s^2 */
  LC:0.01,                /* dial gauge least count, mm */
  DISCS:5,                /* slotted masses of 0.5 kg, hung one by one */
  DMASS:0.5,              /* kg per disc */
  K2:2,                   /* discs of the fixed stage 2 load: 1.0 kg */
  /* Session materials with their accepted Young's modulus, their
     nominal breadth and depth, and the three free lengths the beam
     can be set to on the bench scale. Stage 1 is worked at the
     middle length; stage 2 visits the other two at the fixed load
     of K2 discs. The true breadth varies by session at vernier
     granularity (0.05 mm) and the true depth at half the micrometer
     least count (0.005 mm), so a perfect micrometer reading of d can
     sit half a count from the truth and its cubed effect is audited:
     over the full generatable space (4 materials x 21 breadths x
     121 depths x 51 zero readings = 518364 sessions) the worst
     extracted E error of a perfect learner is under 0.4 percent and
     the worst stage 2 length ratio deviation is under 1 percent,
     both far inside the 3.5 percent rule, the d cubed corner (the
     thinnest depth of the softest section at the shortest stage 2
     length) included. */
  MATS:[
    {key:"steel",E:200e9,gpa:200,bNom:25.0,dNom:7.80,Ls:[0.40,0.50,0.60],ar:"الفولاذ",en:"Steel"},
    {key:"brass",E:100e9,gpa:100,bNom:30.0,dNom:9.30,Ls:[0.40,0.50,0.60],ar:"النحاس الأصفر",en:"Brass"},
    {key:"aluminium",E:70e9,gpa:70,bNom:40.0,dNom:9.50,Ls:[0.40,0.50,0.60],ar:"الألومنيوم",en:"Aluminium"},
    {key:"wood",E:11e9,gpa:11,bNom:40.0,dNom:9.50,Ls:[0.25,0.30,0.35],ar:"الخشب (على امتداد الألياف)",en:"Wood (along the grain)"}
  ]
};
function ctCurL(b){return b.mat.Ls[b.Lidx];}
/* The true depression of the load point in mm with k discs hung at
   free length L, from the one live model of the bench:
   delta = W L^3 / (3 E I) with I = b d^3 / 12 from the beam's true
   breadth and depth. */
function ctDep(b,k,L){
  const M=b.mat,W=k*LAB_CT.DMASS*LAB_CT.G;
  const I=(b.bT/1000)*Math.pow(b.dT/1000,3)/12;
  return W*Math.pow(L,3)/(3*M.E*I)*1000;
}
/* The total the dial gauge displays now, at its 0.01 mm granularity:
   the zero reading plus the true depression at the current length,
   once the plunger is in contact; while the gauge is raised the
   plunger is in the air and the gauge rests at zero. */
function ctDisp(b){
  if(!b.gaugeDown)return 0;
  return Math.round((b.z0+ctDep(b,b.discs,ctCurL(b)))*100)/100;
}
/* Least squares slope through the origin of depression against load,
   with the two sums kept for the explicit extraction steps. */
function ctFit(rows){
  let swd=0,sww=0;
  rows.forEach(r=>{swd+=r.W*r.dep;sww+=r.W*r.W;});
  return {swd:swd,sww:sww,slope:sww>0?swd/sww:0};
}
function ctSceneSVG(b){
  const L=ctCurL(b),xf=64,Lpx=L*380,tipX=xf+Lpx;
  const sag=Math.min(34,ctDep(b,b.discs,L)*4);   /* scene sag, magnified x4 of the true mm, capped for the longest wood settings */
  let beamPts=`M 26 150 L ${xf} 150`;
  for(let i=1;i<=10;i++){
    const t=i/10;
    beamPts+=` L ${(xf+t*Lpx).toFixed(1)} ${(150+sag*(3*t*t-t*t*t)/2).toFixed(1)}`;
  }
  const tipY=150+sag;
  const gy=b.gaugeDown?96:72+24*b.gaugeDrop;
  let tipGaugeY;
  if(b.gaugeDown)tipGaugeY=tipY-5.5;
  else tipGaugeY=Math.min(gy+26+30,tipY-5.5);
  const disp=ctDisp(b);
  const na=(disp%1)*2*Math.PI;
  const nx=tipX+19*Math.sin(na),ny=gy-19*Math.cos(na);
  let gticks="";
  for(let j=0;j<10;j++){
    const a=j*36*Math.PI/180;
    gticks+=`<line x1="${(tipX+21*Math.sin(a)).toFixed(1)}" y1="${(gy-21*Math.cos(a)).toFixed(1)}" x2="${(tipX+25*Math.sin(a)).toFixed(1)}" y2="${(gy-25*Math.cos(a)).toFixed(1)}" stroke="var(--muted)" stroke-width="1.1"/>`;
  }
  let discsH="";
  for(let i=0;i<b.discs;i++){
    const y=tipY+16+i*9.5;
    discsH+=`<rect x="${(tipX-23).toFixed(1)}" y="${y.toFixed(1)}" width="46" height="8.5" rx="3" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>`;
  }
  let tray="";
  for(let j=0;j<LAB_CT.DISCS-b.discs;j++){
    const y=263.5-j*9.5;
    tray+=`<rect x="10" y="${y.toFixed(1)}" width="40" height="8.5" rx="3" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>`;
  }
  let scale="";
  const nSteps=Math.round(L/0.05);
  for(let i=0;i<=nSteps;i++){
    const x=xf+i*19,maj=i%2===0;
    scale+=`<line x1="${x}" y1="238" x2="${x}" y2="${maj?250:245}" stroke="var(--muted)" stroke-width="1.1"/>`;
    if(maj)scale+=`<text class="ins-num-sm" x="${x}" y="232" text-anchor="middle" dir="ltr">${(i*0.05).toFixed(2)}</text>`;
  }
  const screwCol=b.locked?"var(--teal)":"var(--red)";
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("منصة كابولي: عارضة مستطيلة المقطع مثبتة من طرفها الأيسر في كتلة تثبيت ثقيلة بمسمار تثبيت، تزحلقها بيدك داخل المثبت لضبط الطول الحر على مسطرة المنصة ثم تربط المسمار، وعلّاقة عند طرفها الحر تحمل كتلًا مشقوقة تعلّقها واحدة فواحدة، ومقياس قرصي فوق نقطة التحميل تنزله بيدك حتى يلامس مكبسه العارضة، والعارضة تنحني أكثر مع كل كتلة","The cantilever bench: a beam of rectangular section clamped at its left end in a heavy clamp block with a clamp screw, which you slide by hand through the clamp to set the free length on the bench scale and then tighten the screw, a hanger at its free end carrying slotted masses you hang one by one, and a dial gauge above the load point that you lower by hand until its plunger touches the beam, and the beam bends further with every mass")}">
   <rect x="${(tipX+38).toFixed(1)}" y="40" width="8" height="212" class="ins-metal"/>
   <rect x="30" y="40" width="${(tipX+16).toFixed(1)}" height="9" class="ins-metal"/>
   <g id="ctBeamG" style="cursor:${b.locked?"default":"grab"}">
     <rect x="20" y="138" width="${(tipX-14).toFixed(1)}" height="26" fill="#ffffff" opacity="0"/>
     <path d="${beamPts}" fill="none" stroke="var(--muted)" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
     <line x1="${tipX.toFixed(1)}" y1="${(tipY-8).toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${(tipY+8).toFixed(1)}" stroke="var(--red)" stroke-width="2"/>
     <rect x="${(tipX-10).toFixed(1)}" y="246" width="20" height="22" fill="#ffffff" opacity="0"/>
   </g>
   <rect x="8" y="96" width="56" height="100" class="ins-metal"/>
   <rect x="8" y="96" width="56" height="14" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>
   <g id="ctScrewG" style="cursor:pointer">
     <circle cx="36" cy="128" r="17" fill="#ffffff" opacity="0"/>
     <circle cx="36" cy="128" r="11" fill="var(--surface)" stroke="${screwCol}" stroke-width="2.4"/>
     <line x1="${b.locked?29:36}" y1="${b.locked?121:119}" x2="${b.locked?43:36}" y2="${b.locked?135:137}" stroke="${screwCol}" stroke-width="2.6"/>
   </g>
   <text class="ins-num-sm" x="36" y="88" text-anchor="middle">${b.locked?T("المسمار مربوط","screw tight"):T("المسمار مفكوك","screw loose")}</text>
   <g id="ctHangG" style="cursor:pointer">
     <rect x="${(tipX-30).toFixed(1)}" y="${(tipY+15).toFixed(1)}" width="60" height="${(37+b.discs*9.5).toFixed(1)}" fill="#ffffff" opacity="0"/>
     <line x1="${tipX.toFixed(1)}" y1="${(tipY+5).toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${(tipY+15).toFixed(1)}" stroke="var(--ink)" stroke-width="2.4"/>
     ${discsH}
   </g>
   <g id="ctTrayG" style="cursor:pointer">
     <rect x="4" y="212" width="52" height="60" fill="#ffffff" opacity="0"/>
     ${tray}
   </g>
   <text class="ins-num-sm" x="30" y="206" text-anchor="middle">${T("صينية الكتل","mass tray")}</text>
   <line x1="${xf}" y1="238" x2="${tipX.toFixed(1)}" y2="238" stroke="var(--amber)" stroke-width="1.6"/>
   ${scale}
   <polygon points="${tipX.toFixed(1)},252 ${(tipX-6).toFixed(1)},262 ${(tipX+6).toFixed(1)},262" fill="var(--amber)" style="pointer-events:none"/>
   <text class="ins-num-sm" x="${((xf+tipX)/2).toFixed(1)}" y="222" text-anchor="middle" dir="ltr">L = ${L.toFixed(2)} m</text>
   <g id="ctGaugeG" style="cursor:${b.zero!=null&&ctCurL(b)===b.zeroL?"default":"grab"}">
     <rect x="${(tipX-30).toFixed(1)}" y="40" width="60" height="${(tipGaugeY-36).toFixed(1)}" fill="#ffffff" opacity="0"/>
     <rect x="${(tipX-4).toFixed(1)}" y="49" width="8" height="${Math.max(0,gy-26-49).toFixed(1)}" class="ins-metal"/>
     <circle cx="${tipX.toFixed(1)}" cy="${gy}" r="29" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
     <circle cx="${tipX.toFixed(1)}" cy="${gy}" r="26" fill="var(--surface2)"/>
     ${gticks}
     <line x1="${tipX.toFixed(1)}" y1="${gy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--red)" stroke-width="2"/>
     <circle cx="${tipX.toFixed(1)}" cy="${gy}" r="3.4" fill="var(--ink)"/>
     <rect x="${(tipX-2).toFixed(1)}" y="${gy+29}" width="4" height="${Math.max(0,tipGaugeY-(gy+29)).toFixed(1)}" fill="var(--ink)"/>
     <circle cx="${tipX.toFixed(1)}" cy="${tipGaugeY.toFixed(1)}" r="2.6" fill="var(--ink)"/>
   </g>
   <rect class="b13-bench" x="0" y="272" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="279" width="360" height="9"/>
   <text class="ins-lc" x="180" y="296" text-anchor="middle">${!b.locked?T("المسمار مفكوك: اسحب العارضة لضبط الطول الحر ثم اربط المسمار من دائرته","The screw is loose: drag the beam to set the free length, then tighten the screw from its circle"):b.gaugeDown?T("المقياس جالس على العارضة عند نقطة التحميل: اقرأ وجهه المكبّر أسفل المشهد","The gauge is seated on the beam at the load point: read its enlarged face below the scene"):T("اسحب المقياس القرصي إلى أسفل حتى يلامس مكبسه العارضة عند نقطة التحميل","Drag the dial gauge down until its plunger touches the beam at the load point")}</text>
  </svg>`;
}
