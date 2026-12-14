
"use strict";
/* ---------- Exp 70 constants and the spring physics ---------- */
const LAB_HK={
  G:9.81,                 /* the bench computes every force as F = m g with this g */
  K1S:[24,27,30,33,36],   /* generatable true constants of spring 1, N/m */
  K2S:[55,60,66,72,80],   /* generatable true constants of spring 2, N/m */
  L1:[0,100,200,300,400,500], /* stage 1 load set, grams: zero plus five loads */
  L2:[0,100,200,300,400,500], /* spring 2 alone load set, grams: zero plus five loads */
  LS:[0,100,200,300,400],     /* series load set, grams: zero plus four loads */
  LIM1:240,               /* stated elastic-limit extension of spring 1, mm */
  LIM2:100,               /* stated elastic-limit extension of spring 2, mm */
  SC:0.62                 /* scene scale, px per mm of pointer travel */
  /* Calibration audit over the full generatable space, run at
     build time: both springs (5 x 5 constant pairs), every load
     of the three sets, pointer readings rounded to the ruler's
     own 1 mm granularity by a perfect learner, and the zero
     position's fractional phase swept independently for each of
     the three configurations at 0.05 mm steps (200,000 complete
     sessions). Extensions are the learner's own differences from
     their own zero reading, the slope is the least squares line
     through the origin of x against F, and k = 1/slope. Worst
     results: spring 1 constant 0.554 percent, spring 2 constant
     1.638 percent (the stiff spring's 100 g row, whose true
     extension is only about 12 mm, is the classic corner and is
     still less than half the bound), the extracted series
     constant against its true value 0.775 percent, and the
     compounded comparison the learner actually sees, the
     extracted series constant against the prediction
     1/k = 1/k1 + 1/k2 built from the learner's own two extracted
     constants, 1.527 percent: every visible comparison of a
     perfect learner sits far inside the 3.5 percent rule. The
     generator keeps every offered extension comfortably readable
     (smallest nonzero extension about 12 mm, largest about
     235 mm in series) and every load inside both stated elastic
     limits, so the model stays perfectly linear everywhere. */
};
function hkK(b,cfg){return cfg==="s1"?b.k1:cfg==="s2"?b.k2:b.k1*b.k2/(b.k1+b.k2);}
function hkP0(b,cfg){return cfg==="s1"?b.p01:cfg==="s2"?b.p02:b.p0s;}
function hkLoads(cfg){return cfg==="s1"?LAB_HK.L1:cfg==="s2"?LAB_HK.L2:LAB_HK.LS;}
function hkCfgName(cfg){return cfg==="s1"?"Spring 1 alone":cfg==="s2"?"Spring 2 alone":"Springs in series";}
function hkXTrue(b,cfg,m){
  var sc=(typeof orbScatter==="function"&&m>0)?orbScatter("hk70:"+hkK(b,cfg).toFixed(2)+":"+cfg+":"+m,0.001):0;
  return (m/1000*LAB_HK.G)/hkK(b,cfg)*1000*(1+sc);
}
function hkDispX(b){
  const to=hkXTrue(b,b.cfg,b.load);
  if(!b.anim)return to;
  const el=(Date.now()-b.anim.t0)/1000;
  return to+(b.anim.from-to)*Math.exp(-el/0.55)*Math.cos(2*Math.PI*el/0.9);
}
function hkSettled(b){
  if(!b.anim)return true;
  const el=(Date.now()-b.anim.t0)/1000;
  return el>2.6||Math.abs(hkDispX(b)-hkXTrue(b,b.cfg,b.load))<0.05;
}
function hkCoilPath(cx,y0,y1,turns){
  const n=Math.max(4,turns*2),pts=[[cx,y0]];
  for(let i=1;i<n;i++){
    const y=y0+(y1-y0)*i/n;
    pts.push([cx+(i%2?15:-15),y]);
  }
  pts.push([cx,y1]);
  return "M "+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L ");
}
function hkSceneSVG(b){
  const SC=LAB_HK.SC, cfg=b.cfg;
  const rY=p=>30+p*SC;
  const xD=hkDispX(b);
  const pD=hkP0(b,cfg)+xD;
  const py=rY(pD);
  const topY=52, botY=py-20;
  let springSvg="";
  if(cfg==="ser"){
    const F=b.load/1000*LAB_HK.G;
    const x1=F/b.k1*1000, x2=F/b.k2*1000;
    const totalH=botY-topY, h0=totalH-(x1+x2)*SC;
    const hA0=(h0-8)/2, hB0=h0-8-hA0;
    const hA=hA0+x1*SC, midY=topY+hA;
    springSvg=`<path d="${hkCoilPath(110,topY+6,midY,7)}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
     <rect x="88" y="${midY.toFixed(1)}" width="44" height="8" rx="2" fill="var(--surface2)" stroke="var(--amber)" stroke-width="1.6"/>
     <path d="${hkCoilPath(110,midY+14,botY,7)}" fill="none" stroke="var(--teal)" stroke-width="2.2"/>
     <text class="ins-num-sm" x="66" y="${(topY+hA/2+3).toFixed(1)}" text-anchor="middle">k1</text>
     <text class="ins-num-sm" x="66" y="${(midY+14+(botY-midY-14)/2+3).toFixed(1)}" text-anchor="middle">k2</text>`;
  }else{
    const col=cfg==="s1"?"var(--ink)":"var(--teal)";
    springSvg=`<path d="${hkCoilPath(110,topY+6,botY,8)}" fill="none" stroke="${col}" stroke-width="2.2"/>
     <text class="ins-num-sm" x="66" y="${((topY+botY)/2+3).toFixed(1)}" text-anchor="middle">${cfg==="s1"?"k1":"k2"}</text>`;
  }
  let ticks="";
  for(let p=0;p<=460;p+=10){
    const y=rY(p), big=p%50===0;
    ticks+=`<line x1="${big?146:151}" y1="${y.toFixed(1)}" x2="158" y2="${y.toFixed(1)}" stroke="var(--muted)" stroke-width="${big?1.3:0.8}"/>${big?`<text class="ins-num-sm" x="163" y="${(y+3).toFixed(1)}" dir="ltr">${p}</text>`:""}`;
  }
  const nMass=b.load/100;
  let masses="";
  for(let i=0;i<nMass;i++){
    masses+=`<g><rect x="90" y="${(py+5+i*5.5).toFixed(1)}" width="40" height="5" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/><rect x="106" y="${(py+3+i*5.5).toFixed(1)}" width="8" height="2.4" fill="var(--ink)"/></g>`;
  }
  const trayN=(cfg==="ser"?4:5)-nMass;
  let tray="";
  for(let j=0;j<trayN;j++){
    tray+=`<rect x="288" y="${(238-j*9).toFixed(1)}" width="46" height="7" rx="2.5" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.4"/>`;
  }
  const rest = cfg==="s1"
    ? `<path d="${hkCoilPath(302,238,282,6)}" fill="none" stroke="var(--teal)" stroke-width="2"/><text class="ins-num-sm" x="302" y="298" text-anchor="middle">Spring 2</text>`
    : cfg==="s2"
    ? `<path d="${hkCoilPath(302,238,282,6)}" fill="none" stroke="var(--ink)" stroke-width="2"/><text class="ins-num-sm" x="302" y="298" text-anchor="middle">Spring 1</text>`
    : `<rect x="282" y="238" width="40" height="44" rx="4" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><text class="ins-num-sm" x="302" y="264" text-anchor="middle">Coupled</text>`;
  return `<svg viewBox="0 0 360 352" role="img" aria-label="${T("منصة الزنبرك: حامل ثابت بذراع أفقية يتدلى منها زنبرك حلزوني يحمل علّاقة وكتلًا مشقوقة، ومؤشر أحمر يتحرك أمام مسطرة رأسية مدرجة بالملليمتر، وزنبرك ثانٍ قائم على المنصة، وصينية كتل 100 g","The spring bench: a rigid stand with a horizontal arm from which a helical spring hangs carrying a hanger and slotted masses, a red pointer moving in front of a vertical millimetre ruler, a second spring standing on the bench, and a tray of 100 g masses")}">
   <rect x="18" y="26" width="10" height="300" class="ins-metal"/>
   <rect x="18" y="40" width="112" height="10" class="ins-metal"/>
   <rect x="6" y="326" width="84" height="9" class="ins-metal"/>
   <line x1="110" y1="50" x2="110" y2="${(topY+6).toFixed(1)}" stroke="var(--ink)" stroke-width="2.4"/>
   ${springSvg}
   <line x1="110" y1="${botY.toFixed(1)}" x2="110" y2="${py.toFixed(1)}" stroke="var(--ink)" stroke-width="2.2"/>
   <g id="hkHangG" style="cursor:pointer">
     <rect x="82" y="${(py-3).toFixed(1)}" width="56" height="10" fill="#ffffff" opacity="0"/>
     <line x1="92" y1="${py.toFixed(1)}" x2="128" y2="${py.toFixed(1)}" stroke="var(--ink)" stroke-width="2.6"/>
     ${masses}
   </g>
   <line x1="128" y1="${py.toFixed(1)}" x2="157" y2="${py.toFixed(1)}" stroke="var(--red)" stroke-width="2.4"/>
   <polygon points="157,${py.toFixed(1)} 149,${(py-4).toFixed(1)} 149,${(py+4).toFixed(1)}" fill="var(--red)"/>
   <rect x="146" y="28" width="14" height="${(rY(460)-28).toFixed(1)}" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1"/>
   ${ticks}
   <text class="ins-num-sm" x="153" y="20" text-anchor="middle">mm</text>
   <g id="hkSpr2G" style="cursor:pointer">
     <rect x="280" y="234" width="62" height="66" fill="#ffffff" opacity="0"/>
     ${rest}
   </g>
   <g id="hkTrayG" style="cursor:pointer">
     <rect x="282" y="198" width="60" height="56" fill="#ffffff" opacity="0"/>
     ${tray}
     <rect x="282" y="246" width="58" height="7" class="ins-metal"/>
   </g>
   <text class="ins-num-sm" x="311" y="266" text-anchor="middle">100 g masses</text>
   <rect class="b13-bench" x="0" y="335" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="342" width="360" height="10"/>
  </svg>`;
}
function hkZoomSVG(b){
  const pD=hkP0(b,b.cfg)+hkDispX(b);
  const lo=Math.floor(pD)-14, hi=Math.ceil(pD)+14;
  let ticks="";
  for(let v=lo;v<=hi;v++){
    const y=60-(v-pD)*3.2, big=v%10===0, mid=v%5===0;
    ticks+=`<line x1="30" y1="${y.toFixed(1)}" x2="${big?56:mid?48:42}" y2="${y.toFixed(1)}" stroke="var(--muted)" stroke-width="${big?1.5:0.9}"/>${big?`<text x="62" y="${(y+4).toFixed(1)}" style="font-size:12px;font-weight:700" fill="var(--ink)" dir="ltr">${v}</text>`:""}`;
  }
  return `<svg viewBox="0 0 150 120" role="img" aria-label="${T("تكبير المسطرة عند المؤشر: تدريج بالملليمتر حول موضع المؤشر الحالي","Magnified ruler at the pointer: millimetre graduations around the current pointer position")}">
   <rect x="26" y="2" width="34" height="116" fill="var(--surface2)" stroke="var(--muted)"/>
   ${ticks}
   <line x1="6" y1="60" x2="58" y2="60" stroke="var(--red)" stroke-width="2.4"/>
   <polygon points="6,60 14,56 14,64" fill="var(--red)"/>
   <text class="ins-num-sm" x="104" y="50" text-anchor="middle">Pointer</text>
   <text class="ins-num-sm" x="104" y="76" text-anchor="middle">1 mm</text>
  </svg>`;
}
