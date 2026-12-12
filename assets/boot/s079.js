
"use strict";
/* ---------- Exp 67 constants and the flexure physics ---------- */
const LAB_FLX={
  G:9.81,                 /* accepted acceleration of gravity, m/s^2 */
  LC:0.01,                /* dial gauge least count, mm */
  DISCS:5,                /* slotted masses of 0.5 kg, hung one by one */
  DMASS:0.5,              /* kg per disc */
  /* Session materials with their accepted Young's modulus. The span
     is fixed per material; the true breadth varies by session at
     vernier granularity (0.05 mm) and the true depth at half the
     micrometer least count (0.005 mm), so a perfect micrometer
     reading of d can sit half a count from the truth and its cubed
     effect is audited: over the full generatable space (4 materials
     x 21 breadths x 121 depths x 51 zero readings = 518364 sessions)
     the worst extracted E error of a perfect learner is 0.35%. */
  MATS:[
    {key:"steel",E:200e9,gpa:200,L:1.00,bNom:25.0,dNom:6.50,ar:"الفولاذ",en:"Steel"},
    {key:"brass",E:100e9,gpa:100,L:1.00,bNom:25.0,dNom:8.00,ar:"النحاس الأصفر",en:"Brass"},
    {key:"aluminium",E:70e9,gpa:70,L:0.85,bNom:25.0,dNom:8.00,ar:"الألومنيوم",en:"Aluminium"},
    {key:"wood",E:11e9,gpa:11,L:0.55,bNom:30.0,dNom:9.00,ar:"الخشب (على امتداد الألياف)",en:"Wood (along the grain)"}
  ]
};
/* The true central depression in mm with k discs hung, from the one
   live model of the bench: delta = W L^3 / (48 E I) with
   I = b d^3 / 12 from the rod's true breadth and depth. */
function fxDep(b,k){
  const M=b.mat,W=k*LAB_FLX.DMASS*LAB_FLX.G;
  const I=(b.bT/1000)*Math.pow(b.dT/1000,3)/12;
  return W*Math.pow(M.L,3)/(48*M.E*I)*1000;
}
/* The total the dial gauge displays now, at its 0.01 mm granularity:
   the zero reading plus the true depression, once the plunger is in
   contact; while the gauge is raised the plunger is in the air and
   the gauge rests at zero. */
function fxDisp(b){
  if(!b.gaugeDown)return 0;
  return Math.round((b.z0+fxDep(b,b.discs))*100)/100;
}
/* Least squares slope through the origin of depression against load,
   with the two sums kept for the explicit extraction steps. */
function fxFit(rows,zero){
  let swd=0,sww=0;
  rows.forEach(r=>{const dep=r.R-zero;swd+=r.W*dep;sww+=r.W*r.W;});
  return {swd:swd,sww:sww,slope:sww>0?swd/sww:0};
}
function fxSceneSVG(b){
  const sag=fxDep(b,b.discs)*4;                 /* scene sag, magnified x4 of the true mm so the eye can follow it */
  const rodMidY=162+sag,rodTopC=156.5+sag;
  const gy=b.gaugeDown?112:88+24*b.gaugeDrop;
  let tipY;
  if(b.gaugeDown)tipY=rodTopC;
  else tipY=Math.min(gy+26+30,rodTopC);
  const disp=fxDisp(b);
  const na=(disp%1)*2*Math.PI;
  const nx=180+19*Math.sin(na),ny=gy-19*Math.cos(na);
  let ticks="";
  for(let j=0;j<10;j++){
    const a=j*36*Math.PI/180;
    ticks+=`<line x1="${(180+21*Math.sin(a)).toFixed(1)}" y1="${(gy-21*Math.cos(a)).toFixed(1)}" x2="${(180+25*Math.sin(a)).toFixed(1)}" y2="${(gy-25*Math.cos(a)).toFixed(1)}" stroke="var(--muted)" stroke-width="1.1"/>`;
  }
  let discsH="";
  for(let i=0;i<b.discs;i++){
    const y=176+sag+i*9.5;
    discsH+=`<rect x="157" y="${y.toFixed(1)}" width="46" height="8.5" rx="3" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>`;
  }
  let tray="";
  for(let j=0;j<LAB_FLX.DISCS-b.discs;j++){
    const y=263.5-j*9.5;
    tray+=`<rect x="10" y="${y.toFixed(1)}" width="40" height="8.5" rx="3" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>`;
  }
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("منصة انحناء قضيب: قضيب مستطيل المقطع مستند إلى حافتي سكين، وعلّاقة في منتصفه تحمل كتلًا مشقوقة تعلّقها واحدة فواحدة، ومقياس قرصي على جسر فوق المنتصف ينزل بيدك حتى يلامس مكبسه القضيب، والقضيب ينحني أكثر مع كل كتلة","The rod flexure bench: a rod of rectangular section resting on two knife edges, a hanger at its centre carrying slotted masses you hang one by one, and a dial gauge on a bridge above the centre that you lower by hand until its plunger touches the rod, and the rod bends further with every mass")}">
   <rect x="112" y="44" width="136" height="10" class="ins-metal"/>
   <rect x="120" y="54" width="8" height="218" class="ins-metal"/>
   <rect x="232" y="54" width="8" height="218" class="ins-metal"/>
   <rect x="58" y="180" width="24" height="92" class="ins-metal"/>
   <polygon points="58,180 82,180 70,167" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
   <rect x="278" y="180" width="24" height="92" class="ins-metal"/>
   <polygon points="278,180 302,180 290,167" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
   <line x1="70" y1="262" x2="290" y2="262" stroke="var(--amber)" stroke-width="1.4"/>
   <line x1="70" y1="256" x2="70" y2="268" stroke="var(--amber)" stroke-width="1.4"/>
   <line x1="290" y1="256" x2="290" y2="268" stroke="var(--amber)" stroke-width="1.4"/>
   <text class="ins-num-sm" x="180" y="258" text-anchor="middle" dir="ltr">L = ${b.mat.L.toFixed(2)} m</text>
   <path d="M 44 162 L 70 162 L 180 ${rodMidY.toFixed(1)} L 290 162 L 316 162" fill="none" stroke="var(--muted)" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
   <line x1="180" y1="${(rodMidY-8).toFixed(1)}" x2="180" y2="${(rodMidY+8).toFixed(1)}" stroke="var(--red)" stroke-width="2"/>
   <g id="fxHangG" style="cursor:pointer">
     <rect x="150" y="${(rodMidY-14).toFixed(1)}" width="60" height="${(112+sag).toFixed(1)}" fill="#ffffff" opacity="0"/>
     <line x1="180" y1="${(rodMidY+5).toFixed(1)}" x2="180" y2="${(174+sag).toFixed(1)}" stroke="var(--ink)" stroke-width="2.4"/>
     ${discsH}
   </g>
   <g id="fxTrayG" style="cursor:pointer">
     <rect x="4" y="212" width="52" height="60" fill="#ffffff" opacity="0"/>
     ${tray}
   </g>
   <text class="ins-num-sm" x="30" y="206" text-anchor="middle">${T("صينية الكتل","mass tray")}</text>
   <g id="fxGaugeG" style="cursor:${b.zero!=null?"default":"grab"}">
     <rect x="150" y="40" width="60" height="${(gy+30).toFixed(1)}" fill="#ffffff" opacity="0"/>
     <rect x="176" y="54" width="8" height="${(gy-26-54).toFixed(1)}" class="ins-metal"/>
     <circle cx="180" cy="${gy}" r="29" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
     <circle cx="180" cy="${gy}" r="26" fill="var(--surface2)"/>
     ${ticks}
     <line x1="180" y1="${gy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--red)" stroke-width="2"/>
     <circle cx="180" cy="${gy}" r="3.4" fill="var(--ink)"/>
     <rect x="178" y="${gy+29}" width="4" height="${Math.max(0,tipY-(gy+29)).toFixed(1)}" fill="var(--ink)"/>
     <circle cx="180" cy="${tipY.toFixed(1)}" r="2.6" fill="var(--ink)"/>
   </g>
   <rect class="b13-bench" x="0" y="272" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="279" width="360" height="9"/>
   <text class="ins-lc" x="180" y="296" text-anchor="middle">${b.gaugeDown?T("المقياس جالس على القضيب: اقرأ وجهه المكبّر أسفل المشهد","The gauge is seated on the rod: read its enlarged face below the scene"):T("اسحب المقياس القرصي إلى أسفل حتى يلامس مكبسه القضيب","Drag the dial gauge down until its plunger touches the rod")}</text>
  </svg>`;
}
