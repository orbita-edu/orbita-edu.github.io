
"use strict";
/* ---------- Exp 69 constants and the torsion physics ---------- */
const LAB_TW={
  N:10,                   /* complete oscillations timed at every row */
  TAU:40,                 /* amplitude decay time of the twist, s: visible damping, period untouched */
  RINGM:1.000,            /* stated mass of each ring, kg */
  RINGA:0.085,            /* stated inner radius of each ring, m */
  RINGB:0.100,            /* stated outer radius of each ring, m */
  LS:[0.40,0.50,0.60],    /* the three free lengths of the wire on the bench scale, m; stage 1 at the middle one */
  /* Session materials with their accepted rigidity modulus. The
     true wire diameter varies by session at the micrometer's own
     granularity (0.01 mm) between 2.20 and 2.40 mm, so a perfect
     micrometer reading is exact; the hidden moment of inertia of
     the bare disc varies over nine values and cancels out of the
     extraction entirely. Calibration audit over the full
     generatable space (3 materials x 21 diameters x 9 disc
     inertias = 567 sessions, both stage 2 lengths, stopwatch
     totals within one count, 0.01 s, of the true completion of
     the stated ten oscillations): the worst extracted eta error
     of a perfect learner is 0.36 percent (steel, thickest wire,
     largest disc inertia, the two stopwatch offsets opposed),
     and the worst stage 2 square root of L deviation is
     0.15 percent, both far inside the 3.5 percent rule. The
     r to the fourth corner, isolated as required: the radius
     enters eta to the fourth power through the learner's own
     micrometer reading, so the audit also swept a full one-count
     misread of the diameter (0.01 mm, the smallest misread the
     instrument allows) at every session: the worst eta error
     then is 1.84 percent (copper, thinnest wire at 2.20 mm),
     still inside the rule, which is why the bench text warns
     that the micrometer reading is the most delicate step. */
  MATS:[
    {key:"steel",eta:80e9,gpa:80,ar:"الفولاذ",en:"Steel"},
    {key:"brass",eta:37e9,gpa:37,ar:"النحاس الأصفر",en:"Brass"},
    {key:"copper",eta:48e9,gpa:48,ar:"النحاس",en:"Copper"}
  ]
};
LAB_TW.IRING=0.5*LAB_TW.RINGM*(LAB_TW.RINGA*LAB_TW.RINGA+LAB_TW.RINGB*LAB_TW.RINGB);
function twCurL(b){return LAB_TW.LS[b.Lidx];}
/* The torsion constant of the session wire at free length L,
   from the one live model of the bench: c = pi eta r^4 / (2 L)
   with r half the true diameter. */
function twC(b,L){
  const r=b.DT/2000;
  return Math.PI*b.mat.eta*Math.pow(r,4)/(2*L);
}
/* The exact period at a configuration: T = 2 pi sqrt(I/c) with
   I the hidden disc inertia plus the rings actually placed. */
function twT(b,rings,L){
  return 2*Math.PI*Math.sqrt((b.I0+rings*LAB_TW.IRING)/twC(b,L));
}
function twWatchDisp(b){
  const w=b.watch;
  if(w.state==="idle")return 0;
  if(w.state==="done")return w.total;
  return Math.floor((Date.now()-w.t0)/10)/100;
}
function twSceneSVG(b){
  const L=twCurL(b),Lpx=L*190,wBot=62+Lpx,cy=wBot+33;
  const th=b.twist*Math.PI/180;
  const mx=(180+80*Math.cos(th)).toFixed(1),my=(cy-13*Math.sin(th)).toFixed(1);
  const nx=(180-80*Math.cos(th)).toFixed(1),ny=(cy+13*Math.sin(th)).toFixed(1);
  let ringsSvg="";
  for(let i=0;i<b.rings;i++){
    ringsSvg+=`<ellipse cx="180" cy="${(cy-4-i*5).toFixed(1)}" rx="81" ry="14" fill="var(--surface2)" opacity="0.65" stroke="var(--amber)" stroke-width="3.2"/>`;
  }
  let tray="";
  for(let j=0;j<2-b.rings;j++){
    tray+=`<ellipse cx="312" cy="${(226-j*11).toFixed(1)}" rx="30" ry="8" fill="var(--surface2)" stroke="var(--muted)" stroke-width="2.2"/>`;
  }
  const lockCol=b.locked?"var(--teal)":"var(--red)";
  const cnt=b.phase==="swinging"?b.count:(b.stopCount!=null?b.stopCount:0);
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("منصة الالتواء: سلك معدني منتظم مثبت من أعلاه في ذراع حامل، وظرف سفلي ينزلق على مسطرة المنصة لضبط طول السلك الحر ويربط في مكانه، وقرص ثقيل معلّق في طرف السلك فيه علامة قطر حمراء تدور مع الالتواء، وحلقتان معدنيتان في صينية بجانبه تضعها بيدك على القرص، وعدّاد ذبذبات، والقرص يذبذب التوائيًا بسعة تخمد تدريجيًا","The torsion bench: a uniform metal wire clamped at the top in a stand arm, a lower chuck sliding on the bench scale to set the free length of the wire and locking in place, a heavy disc hanging from the end of the wire with a red diameter marker that turns with the twist, two metal rings in a tray beside it that you place on the disc by hand, an oscillation counter, and the disc oscillating torsionally with a gradually decaying amplitude")}">
   <rect x="24" y="34" width="196" height="12" class="ins-metal"/>
   <rect x="24" y="34" width="12" height="238" class="ins-metal"/>
   <rect x="166" y="46" width="28" height="16" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>
   <g>
     <rect x="238" y="14" width="110" height="46" rx="7" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>
     <rect x="246" y="22" width="62" height="22" rx="4" fill="#0f1b24"/>
     <text x="277" y="38" text-anchor="middle" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;font-weight:700" fill="#7dd3fc">${cnt} / ${LAB_TW.N}</text>
     <text class="ins-num-sm" x="328" y="38" text-anchor="middle">${T("ذبذبة","osc.")}</text>
     <text class="ins-num-sm" x="293" y="54" text-anchor="middle">${T("عدّاد الذبذبات","oscillation counter")}</text>
   </g>
   <line x1="148" y1="62" x2="148" y2="${wBot}" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="142" y1="62" x2="154" y2="62" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="142" y1="${wBot}" x2="154" y2="${wBot}" stroke="var(--amber)" stroke-width="1.6"/>
   <text class="ins-num-sm" x="140" y="${(62+Lpx/2+3).toFixed(1)}" text-anchor="end" dir="ltr">L = ${L.toFixed(2)} m</text>
   <line x1="180" y1="62" x2="180" y2="${wBot}" stroke="var(--ink)" stroke-width="2.6"/>
   <g id="twChuckG" style="cursor:${b.locked?"pointer":"grab"}">
     <rect x="150" y="${wBot-6}" width="60" height="26" fill="#ffffff" opacity="0"/>
     <rect x="163" y="${wBot}" width="34" height="13" fill="var(--surface2)" stroke="${lockCol}" stroke-width="2.2"/>
     <circle cx="180" cy="${(wBot+6.5).toFixed(1)}" r="3" fill="${lockCol}"/>
   </g>
   <text class="ins-num-sm" x="206" y="${(wBot+10).toFixed(1)}">${b.locked?T("الظرف مربوط","chuck locked"):T("الظرف مفكوك","chuck loose")}</text>
   <g id="twDiscG" style="cursor:grab">
     <rect x="88" y="${(cy-26).toFixed(1)}" width="184" height="60" fill="#ffffff" opacity="0"/>
     <path d="M 96 ${cy} A 84 15 0 0 0 264 ${cy} L 264 ${cy+10} A 84 15 0 0 1 96 ${cy+10} Z" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.4"/>
     <ellipse cx="180" cy="${cy}" rx="84" ry="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>
     ${ringsSvg}
     <line x1="${nx}" y1="${ny}" x2="${mx}" y2="${my}" stroke="var(--red)" stroke-width="2.4"/>
     <circle cx="${mx}" cy="${my}" r="4.2" fill="var(--red)"/>
     <circle cx="180" cy="${cy}" r="4" fill="var(--ink)"/>
   </g>
   <polygon points="180,${cy+19} 174,${cy+28} 186,${cy+28}" fill="var(--muted)"/>
   ${(b.phase==="twisted"||b.phase==="swinging"||b.phase==="stopped")?`<text class="ins-num-sm" x="180" y="${(cy+44).toFixed(1)}" text-anchor="middle" dir="ltr">θ = ${Math.abs(b.twist).toFixed(0)}°</text>`:""}
   <g id="twTrayG" style="cursor:pointer">
     <rect x="270" y="196" width="84" height="46" fill="#ffffff" opacity="0"/>
     ${tray}
     <rect x="274" y="232" width="76" height="8" class="ins-metal"/>
   </g>
   <text class="ins-num-sm" x="312" y="256" text-anchor="middle">${T("صينية الحلقات","ring tray")}</text>
   <rect class="b13-bench" x="0" y="272" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="279" width="360" height="9"/>
   <text class="ins-lc" x="180" y="296" text-anchor="middle">${!b.dims?T("الخطوة التمهيدية أولًا: اقرأ قطر السلك على الميكرومتر وسجّله","The preliminary step first: read the diameter of the wire on the micrometer and record it"):!b.locked?T("الظرف مفكوك: اسحبه لأعلى أو لأسفل لضبط طول السلك ثم المسه لربطه","The chuck is loose: drag it up or down to set the length of the wire, then touch it to lock it"):b.phase==="swinging"?T("القرص يذبذب التوائيًا وسعته تخمد: أوقف الساعة لحظة إتمام العدّاد عشر ذبذبات","The disc is oscillating torsionally and its amplitude is decaying: stop the watch at the instant the counter completes ten oscillations"):T("اسحب القرص جانبًا إلى زاوية بداية وأفلته ليبدأ الالتواء والتوقيت معًا","Drag the disc sideways to a starting angle and release it to start the twist and the timing together")}</text>
  </svg>`;
}
