"use strict";
/* Experiment 7 bench, split from s175.js for per-experiment lazy loading. */
/* ================================================================
   FLUIDS ROUND F1 REBUILD (Experiments 7 and 8 only): the two
   benches rebuilt to the platform's realistic-bench paradigm (one
   unified workspace, direct manipulation only, readings stamped
   from the standing displayed values, table behind the table
   button inside the workspace, graph and extraction below it).

   REGISTRATION PROOF (checked against the built page before this
   rebuild): LAB_DEFS[7] and LAB_DEFS[8] both exist, are
   method-form entries (init(session){...}, not return-style
   inits) carrying full Arabic and English instructions, and
   LAB_BENCH_BUILDERS[7] and LAB_BENCH_BUILDERS[8] were already
   registered (to buildCapBench and buildViscBench), so neither
   experiment fell back to the legacy estimation game. The
   overrides below replace those two descriptors and builders
   only; no other experiment is touched (6 keeps
   buildDensityBench, 9 keeps buildPressBench).

   MODEL CHANGE (one, declared): the shipped physics, constants,
   gates, tolerances and scoring of both experiments are
   unchanged (LAB_CAP_LIQUIDS, LAB_CAP_RADII, capRiseMm,
   LAB_VISC, viscVel, viscEta and viscSlope are read, never
   edited). The single extension is on Experiment 7's sample
   axis: the shipped liquid set has only two members (water and
   ethanol), and the samples rule of this rebuild requires at
   least three samples on an axis the experiment itself offers,
   so a third standard liquid is added on that axis only:
   glycerol, rho = 1260 kg/m3, gamma = 0.063 N/m (standard
   textbook values at 20 C), whose rises at the five shipped
   radii are 34.0, 22.7, 17.0, 12.7 and 9.3 mm, clearly separated
   from water (49.5, 33.0, 24.7, 18.6, 13.5 mm) and ethanol
   (19.2, 12.8, 9.6, 7.2, 5.2 mm). Water and ethanol keep their
   shipped constants exactly, and the gates (clamp lowered, five
   distinct radii per liquid), the free least squares fit and
   the score (100 minus the percentage error) are untouched.
   What changed elsewhere is only the interaction: the typed
   reading boxes of both benches are gone; Experiment 7's rise
   is read on the drawn ruler and its magnified strip and the
   record pad stamps the standing reading at the ruler's 1 mm
   least count, and Experiment 8's diameter is read on the drawn
   micrometer in the workspace and its time on the drawn
   stopwatch the learner starts and stops with the watch pad
   while the ball falls on the same time base, the record pad
   stamping the standing micrometer diameter and the standing
   watch time truncated to centiseconds exactly as displayed.

   SAMPLES: Experiment 7's samples are its liquids, three after
   the declared extension, each with its own preserved rows,
   graph and extraction, and completing ONE liquid (five radii)
   satisfies the goal. Experiment 8 has NO measured sample, by
   nature, and none is invented: its unknown is the viscosity
   of the one castor oil charge in the cylinder, whose density
   is stated on the bench and whose viscosity is the hidden
   target, exactly as the unknown of Experiment 71 is the
   Stefan Boltzmann constant and of Experiment 73 the
   mechanical equivalent of heat. The learner's variation axis
   is the ball radius itself (four stated ball sizes), and
   completing the four balls satisfies the goal.

   GENERATOR-SPACE AUDIT (Node, run at build time over the
   shipped formulas under the realistic learner procedure of
   these benches): Experiment 7 is deterministic (3 liquids x
   the 5 fixed radii); with the record stamping the rise at the
   ruler's 1 mm least count, the extracted gamma error is 1.01
   percent for water, 0.19 percent for ethanol and 0.67 percent
   for glycerol; estimating to the nearest half millimetre the
   worst is 0.69 percent (ethanol), and a systematic one least
   count bias on every column changes nothing beyond the same
   figures, so the worst careful learner error is 1.01 percent.
   Experiment 8 is deterministic (the one oil x the 4 fixed
   balls, true falls 11.68, 8.11, 4.56 and 2.92 s): with exact
   micrometer diameters (every stated diameter sits exactly on
   a graduation) and perfect taps at the two marks, the watch
   truncated to centiseconds, the extracted eta is 0.6786 Pa s,
   an error of 0.21 percent; an adversarial residual timing
   error (stop minus start) of plus or minus 0.05 s on every
   ball, worst of all 16 sign combinations, gives 1.63 percent,
   and plus or minus 0.10 s gives 3.05 percent, inside the 3.5
   percent bound; a uniform residual shared by both taps
   largely cancels (plus 0.06 s gives 1.49 percent). No NaN
   anywhere in either space.
   ================================================================ */

/* ---------------- Experiment 7: capillary rise ---------------- */
/* CAP2_LIQUIDS is this bench's liquid table: water and ethanol
   are the shipped LAB_CAP_LIQUIDS entries themselves (read, not
   copied), and glycerol is the one declared extension above.
   CAP2.GEO is the single source of truth for every measurement
   geometry value of this bench: the scene drawing, the pointer
   hit tests, the ruler map and the magnified strip map all read
   it, and every physical value is read from CAP2_LIQUIDS,
   LAB_CAP_RADII and the shipped Jurin model, so a reading the
   learner takes by eye from the drawing is the value the record
   pad stamps (the standing displayed value: the meniscus level
   read at the ruler's 1 mm least count). Physics stays at full
   internal precision; only the display quantises, per the
   ruler's resolution. */
const CAP2_LIQUIDS={
  water:LAB_CAP_LIQUIDS.water,
  ethanol:LAB_CAP_LIQUIDS.ethanol,
  glycerol:{ar:"جلسرين",en:"Glycerol",rho:1260,gamma:0.063}
};
const CAP2_KEYS=["water","ethanol","glycerol"];
function cap2RiseMm(liqKey,rMm){
  const L=CAP2_LIQUIDS[liqKey];
  return 2*L.gamma/(L.rho*9.81*(rMm/1000))*1000;
}
function cap2DispH(liqKey,rMm){return Math.round(cap2RiseMm(liqKey,rMm));}
const CAP2={
  GEO:{W:800,H:540,
    Y0:340,PPM:4.2,
    TUBE_TOP:104,TUBE_BOT:424,TUBE_DY:-96,TUBE_CX:i=>118+i*76,
    BAR_Y:118,BAR_DY:-56,ROD_X:496,
    BENCH_Y:460,
    STRIP:{x:20,w:470,y:502,win:14},
    CONSOLE:{x:536,y:40,w:248,h:290},
    CELL:{x0:544,y:88,w:76,h:40,gap:6},
    RPAD:{x:544,y:196,w:232,h:54}
  },
  LIQ_FILL:{water:["rgb(150,195,225)","rgb(84,150,205)"],ethanol:["rgb(240,219,150)","rgb(216,175,84)"],glycerol:["rgb(176,219,176)","rgb(110,178,110)"]}
};
function cap2MenY(b,r){const G=CAP2.GEO;return G.Y0-cap2RiseMm(b.liq,r)*G.PPM;}
function cap2StripWin(b){
  const S=CAP2.GEO.STRIP,c=cap2DispH(b.liq,LAB_CAP_RADII[b.tube]);
  return Math.max(0,Math.min(60-S.win,c-S.win/2));
}
function cap2StripInner(session){
  const b=session.bench,G=CAP2.GEO,S=G.STRIP,w0=cap2StripWin(b);
  const X=v=>S.x+(v-w0)/S.win*S.w;
  const trueH=cap2RiseMm(b.liq,LAB_CAP_RADII[b.tube]);
  let s=`<text class="ins-num-sm" x="${S.x}" y="${S.y-24}">${T("شريط المسطرة المكبّر (mm) للأنبوب المختار: اقرأ أسفل المنحنى الهلالي عند الخط الأحمر لأقرب 1","The magnified ruler strip (mm) for the selected tube: read the bottom of the meniscus at the red line to the nearest 1")}</text>`;
  s+=`<line x1="${S.x}" y1="${S.y}" x2="${S.x+S.w}" y2="${S.y}" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let k=0;k<=S.win*2;k++){
    const v=w0+k*0.5,x=X(v),whole=Math.abs(v-Math.round(v))<1e-9;
    s+=`<line x1="${x.toFixed(1)}" y1="${S.y}" x2="${x.toFixed(1)}" y2="${S.y+(whole?13:7)}" stroke="var(--ink)" stroke-width="${whole?1.1:0.7}"/>`;
    if(whole&&Math.round(v)%2===0)s+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="${S.y+28}" text-anchor="middle" style="font-size:9.5px" dir="ltr">${Math.round(v)}</text>`;
  }
  session.rows.filter(r=>r.liq===b.liq).map(r=>r.h).forEach(hv=>{
    if(hv>=w0&&hv<=w0+S.win){
      const px=X(hv);
      s+=`<line x1="${px.toFixed(1)}" y1="${S.y-12}" x2="${px.toFixed(1)}" y2="${S.y+3}" stroke="var(--teal)" stroke-width="1.7" stroke-dasharray="3.5 2.5"/>`;
    }
  });
  if(b.clampDown){
    const mx=X(trueH);
    s+=`<line x1="${mx.toFixed(1)}" y1="${S.y-13}" x2="${mx.toFixed(1)}" y2="${S.y+15}" stroke="var(--red)" stroke-width="2.2"/><polygon points="${(mx-5).toFixed(1)},${S.y-13} ${(mx+5).toFixed(1)},${S.y-13} ${mx.toFixed(1)},${S.y-6}" fill="var(--red)"/>`;
  }else{
    s+=`<text class="ins-num-sm" x="${S.x+S.w/2}" y="${S.y-8}" text-anchor="middle">${T("المشبك مرفوع: لا صعود بعد","The clamp is raised: no rise yet")}</text>`;
  }
  return s;
}
function cap2SelRect(session){
  const b=session.bench;if(session.finished)return "";
  const G=CAP2.GEO,dash=`fill="none" stroke="var(--teal-d)" stroke-width="2.2" stroke-dasharray="7 5" rx="8"`;
  if(b.sel==="liq"){const i=CAP2_KEYS.indexOf(b.liq),C=G.CELL;return `<rect x="${C.x0+i*(C.w+C.gap)-3}" y="${C.y-3}" width="${C.w+6}" height="${C.h+6}" ${dash}/>`;}
  if(b.sel==="tube"){const cx=G.TUBE_CX(b.tube),dy=b.clampDown?0:G.TUBE_DY;return `<rect x="${cx-17}" y="${G.TUBE_TOP+dy-6}" width="34" height="${G.TUBE_BOT-G.TUBE_TOP+12}" ${dash}/>`;}
  if(b.sel==="clamp"){const ky=G.BAR_Y+(b.clampDown?0:G.BAR_DY);return `<rect x="${G.ROD_X-34}" y="${ky-32}" width="68" height="64" ${dash}/>`;}
  if(b.sel==="rec"){const P=G.RPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  return "";
}
function cap2SceneInner(session){
  const b=session.bench,G=CAP2.GEO;
  const down=!!b.clampDown,dy=down?0:G.TUBE_DY,hy=down?0:G.BAR_DY;
  const lf=CAP2.LIQ_FILL[b.liq];
  let inner=`<defs>
    <linearGradient id="cap2GlassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".34"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".07"/><stop offset="1" stop-color="#ffffff" stop-opacity=".24"/></linearGradient>
    <linearGradient id="cap2LiqG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lf[0]}"/><stop offset="1" stop-color="${lf[1]}"/></linearGradient>
    <linearGradient id="cap2MetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/></linearGradient>
   </defs>`;
  inner+=`<text class="ins-num-sm" x="20" y="24">${T("التوتر السطحي بالصعود الشعري: خمسة أنابيب في حوض السائل، ومسطرة صفرها عند سطح السائل نفسه","Surface tension by capillary rise: five tubes in the liquid reservoir, and a ruler whose zero is at the liquid surface itself")}</text>`;
  /* bench slab */
  inner+=`<ellipse cx="240" cy="${G.BENCH_Y+4}" rx="215" ry="4.5" fill="#000" opacity=".10"/>`;
  inner+=`<rect class="pp-bench" x="8" y="${G.BENCH_Y}" width="500" height="8"/><rect class="pp-benchfront" x="8" y="${G.BENCH_Y+8}" width="500" height="10"/>`;
  /* ruler plate */
  let ticks="";
  for(let mm=0;mm<=60;mm++){
    const y=G.Y0-mm*G.PPM,len=mm%10===0?15:(mm%5===0?10:5.5);
    ticks+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="52" y1="${y.toFixed(1)}" x2="${(52-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(mm%10===0)ticks+=`<text class="ins-num-sm" x="24" y="${(y+3).toFixed(1)}" text-anchor="middle">${mm}</text>`;
  }
  inner+=`<rect class="ins-plate" x="8" y="80" width="48" height="268" rx="3"/><rect class="pp-shade" x="10" y="82" width="7" height="264" rx="3"/>${ticks}<text class="ins-lc" x="30" y="70" text-anchor="middle">mm</text>`;
  /* reservoir */
  inner+=`<path d="M68 ${G.Y0} Q 240 ${(G.Y0+5).toFixed(1)} 412 ${G.Y0} L412 438 Q412 452 398 452 L82 452 Q68 452 68 438 Z" fill="url(#cap2LiqG)" opacity=".55"/>`;
  inner+=`<path class="ins-glass" d="M64 300 L64 440 Q64 456 80 456 L400 456 Q416 456 416 440 L416 300"/>`;
  inner+=`<path d="M64 300 Q240 307 416 300" fill="none" stroke="var(--muted)" stroke-width="2"/>`;
  inner+=`<path d="M68 ${G.Y0} Q 240 ${(G.Y0+5).toFixed(1)} 412 ${G.Y0} L412 438 Q412 452 398 452 L82 452 Q68 452 68 438 Z" fill="url(#cap2LiqG)" opacity=".30"/>`;
  inner+=`<path class="ins-meniscus" d="M68 ${G.Y0} Q 240 ${(G.Y0+5).toFixed(1)} 412 ${G.Y0}"/>`;
  inner+=`<line class="ins-datum" x1="56" y1="${G.Y0}" x2="416" y2="${G.Y0}" opacity=".5"/>`;
  inner+=`<circle cx="120" cy="${G.Y0+26}" r="2.1" fill="#ffffff" opacity=".5"/><circle cx="330" cy="${G.Y0+38}" r="1.6" fill="#ffffff" opacity=".45"/>`;
  inner+=`<rect class="pp-glass" x="74" y="346" width="8" height="86" rx="4"/>`;
  /* tubes, collars and radius chips */
  let tubes="",collars="",chips="";
  LAB_CAP_RADII.forEach((r,i)=>{
    const cx=G.TUBE_CX(i),sel=i===b.tube;
    const iw=2.2+r*2.6,ow=iw+2.4;
    const wall=sel?`stroke="var(--amber)" stroke-width="2.6"`:`stroke="var(--muted)" stroke-width="1.7"`;
    const menY=cap2MenY(b,r),edge=menY-2.2;
    tubes+=`${sel?`<rect x="${(cx-ow-3.5).toFixed(1)}" y="${(G.TUBE_TOP+dy-4).toFixed(1)}" width="${(2*ow+7).toFixed(1)}" height="${G.TUBE_BOT-G.TUBE_TOP+8}" rx="5" fill="var(--amber)" opacity=".08"/>`:""}
    <rect x="${(cx-ow).toFixed(1)}" y="${(G.TUBE_TOP+dy).toFixed(1)}" width="${(2*ow).toFixed(1)}" height="${G.TUBE_BOT-G.TUBE_TOP}" fill="url(#cap2GlassG)"/>
    ${down?`<rect x="${(cx-iw).toFixed(1)}" y="${edge.toFixed(1)}" width="${(2*iw).toFixed(1)}" height="${(G.TUBE_BOT-edge).toFixed(1)}" fill="url(#cap2LiqG)" opacity=".92"/>
    <path class="ins-meniscus" d="M ${(cx-iw).toFixed(1)} ${edge.toFixed(1)} Q ${cx} ${(menY+2.2).toFixed(1)} ${(cx+iw).toFixed(1)} ${edge.toFixed(1)}"/>`:""}
    <line x1="${(cx-ow).toFixed(1)}" y1="${(G.TUBE_TOP+dy).toFixed(1)}" x2="${(cx-ow).toFixed(1)}" y2="${(G.TUBE_BOT+dy).toFixed(1)}" ${wall}/>
    <line x1="${(cx+ow).toFixed(1)}" y1="${(G.TUBE_TOP+dy).toFixed(1)}" x2="${(cx+ow).toFixed(1)}" y2="${(G.TUBE_BOT+dy).toFixed(1)}" ${wall}/>
    <ellipse cx="${cx}" cy="${(G.TUBE_TOP+dy).toFixed(1)}" rx="${ow.toFixed(1)}" ry="2.6" fill="none" ${wall}/>
    ${down?"":`<ellipse cx="${cx}" cy="${(G.TUBE_BOT+dy).toFixed(1)}" rx="${ow.toFixed(1)}" ry="2.6" fill="none" ${wall}/>`}
    <rect x="${(cx-ow+1.3).toFixed(1)}" y="${(G.TUBE_TOP+dy+12).toFixed(1)}" width="1.8" height="270" rx=".9" fill="#ffffff" opacity=".20"/>`;
    collars+=`<rect x="${(cx-ow-1.6).toFixed(1)}" y="${(G.BAR_Y+hy-4).toFixed(1)}" width="${(2*ow+3.2).toFixed(1)}" height="9.2" rx="2" fill="none" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`;
    chips+=`<rect x="${cx-19}" y="30" width="38" height="19" rx="9.5" fill="var(--surface)" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1.2}"/>
    <text class="ins-num-sm" x="${cx}" y="43.5" text-anchor="middle" ${sel?`style="fill:var(--amber);font-weight:700"`:""}>${r.toFixed(2)}</text>`;
  });
  inner+=tubes;
  /* stand rod, clamp bar and screw knob */
  inner+=`<rect x="${G.ROD_X-3}" y="10" width="6" height="442" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width=".8"/>`;
  inner+=`<rect x="466" y="446" width="60" height="7" rx="2" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<rect x="100" y="${(G.BAR_Y+hy-3).toFixed(1)}" width="${G.ROD_X-100}" height="6" rx="3" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<rect x="${G.ROD_X-9}" y="${(G.BAR_Y+hy-9).toFixed(1)}" width="18" height="18" rx="3" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<circle cx="${G.ROD_X}" cy="${(G.BAR_Y+hy).toFixed(1)}" r="15" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1.1"/>
   <g transform="rotate(${down?90:0} ${G.ROD_X} ${(G.BAR_Y+hy).toFixed(1)})"><line x1="${G.ROD_X-10}" y1="${(G.BAR_Y+hy).toFixed(1)}" x2="${G.ROD_X+10}" y2="${(G.BAR_Y+hy).toFixed(1)}" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/></g>
   <circle cx="${G.ROD_X}" cy="${(G.BAR_Y+hy).toFixed(1)}" r="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width=".8"/>`;
  inner+=collars+chips;
  inner+=`<text class="ins-num-sm" transform="rotate(-90 516 250)" x="516" y="250" text-anchor="middle" style="font-size:9px">${T("برغي المشبك: المسه للإنزال أو الرفع","clamp screw: tap to lower or raise")}</text>`;
  /* console: liquid cells and the record pad */
  const C=G.CONSOLE,CELL=G.CELL,RP=G.RPAD,L=CAP2_LIQUIDS[b.liq];
  inner+=`<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" rx="12" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.4"/>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${C.y+24}" text-anchor="middle">${T("وحدة القياس والتحكم","Measurement and control unit")}</text>`;
  inner+=`<text class="ins-lc" x="${C.x+C.w/2}" y="${CELL.y-8}" text-anchor="middle">${T("السائل: المس خليته","Liquid: tap its cell")}</text>`;
  CAP2_KEYS.forEach((k,i)=>{
    const cx0=CELL.x0+i*(CELL.w+CELL.gap),on=k===b.liq,f=CAP2.LIQ_FILL[k];
    inner+=`<g><rect x="${cx0}" y="${CELL.y}" width="${CELL.w}" height="${CELL.h}" rx="9" fill="${f[1]}" fill-opacity="${on?0.85:0.4}" stroke="${on?"var(--amber)":"var(--ink)"}" stroke-width="${on?2.4:1.2}"/>
     <rect x="${cx0+5}" y="${CELL.y+5}" width="${CELL.w-10}" height="12" rx="6" fill="${f[0]}" opacity=".8"/>
     <text x="${cx0+CELL.w/2}" y="${CELL.y+31}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">${LANG==="en"?CAP2_LIQUIDS[k].en:CAP2_LIQUIDS[k].ar}</text></g>`;
  });
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${CELL.y+CELL.h+24}" text-anchor="middle">ρ = ${L.rho} kg/m³</text>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${CELL.y+CELL.h+44}" text-anchor="middle">${T("الأنبوب المختار ","Selected tube ")}r = ${LAB_CAP_RADII[b.tube].toFixed(2)} mm</text>`;
  inner+=`<g opacity="${down?1:0.5}"><rect x="${RP.x}" y="${RP.y}" width="${RP.w}" height="${RP.h}" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
   <text x="${RP.x+RP.w/2}" y="${RP.y+22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${T("تسجيل الصف","Record row")}</text>
   <text class="ins-lc" x="${RP.x+RP.w/2}" y="${RP.y+39}" text-anchor="middle">${T("يُختم ارتفاع الأنبوب المختار كما يقف على المسطرة","the selected tube's rise is stamped as it stands on the ruler")}</text></g>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+24}" text-anchor="middle">${T("المشبك: ","Clamp: ")}${down?T("منخفض، والأنابيب في السائل","lowered, the tubes are in the liquid"):T("مرفوع، والأنابيب خارج السائل","raised, the tubes are out of the liquid")}</text>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+44}" text-anchor="middle">${T("صفوف هذا السائل: ","Rows for this liquid: ")}${session.rows.filter(r=>r.liq===b.liq).length} / 5</text>`;
  inner+=`<g id="cap2StripG">${cap2StripInner(session)}</g>`;
  inner+=cap2SelRect(session);
  return inner;
}
/* ---------- F1 descriptor: Experiment 7, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  7:{
    n:7,kind:"bench",
    formula:"h = \\frac{2\\gamma}{\\rho\\,g}\\cdot\\frac{1}{r}",
    init(session){
      session.bench={liq:"water",tube:2,gLiq:null,clampDown:false,sel:"liq",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"قياس التوتر السطحي γ لسائل بالصعود الشعري: خمسة أنابيب شعرية بأنصاف أقطار معلنة r تساوي 0.30 و0.45 و0.60 و0.80 و1.10 mm تقف في حوض السائل الذي تختاره من خلايا السوائل الثلاث على وحدة القياس (ماء وكثافته المعلنة ρ تساوي 1000 kg/m³، أو إيثانول ρ تساوي 789 kg/m³، أو جلسرين ρ تساوي 1260 kg/m³)، وتقرأ ارتفاع الصعود h في كل أنبوب بعينك على المسطرة المرسومة التي صفرها عند سطح السائل نفسه وعلى شريطها المكبّر أسفل المشهد، ثم ترسم h مقابل مقلوب نصف القطر 1/r فيخرج خط مستقيم ميله يساوي 2γ على (ρg)، فتستخرج γ من الميل في ρ في g على 2 وتقارنها بالقيمة المقبولة لسائلك التي تبقى مخفية حتى الاستخراج. أكمل سائلًا واحدًا بأنابيبه الخمسة لتسجيل نتيجتك، ولكل سائل صفوفه ورسمه واستخراجه المحفوظة على حدة.",
        idea:"الفكرة أن سطح السائل يتصرف كغشاء مشدود، والتوتر السطحي γ قوة على وحدة الطول تعمل على تقليص مساحة السطح ما أمكن. حين يغمس أنبوب شعري رفيع في سائل يبلل جدرانه يلتصق السائل بالجدار ويصعد داخل الأنبوب حتى يتعادل وزن عمود السائل المرتفع مع قوة التوتر السطحي على محيط الأنبوب، فيعطي قانون جورين ارتفاع الصعود h يساوي ضعف γ مقسومًا على ρ في g في r. ولأن h يتناسب عكسيًا مع r، فالأنبوب الأضيق يصعد فيه السائل أعلى، ورسم h مقابل 1/r يحوّل هذا التناسب العكسي إلى خط مستقيم واحد ميله يحمل γ نفسها، فيقسم ميل الخط خطأ قراءة واحدة على مدى الأنابيب الخمسة كلها.",
        steps:[
          "اختر السائل بلمس خليته على وحدة القياس المرسومة يمين المشهد (ماء أو إيثانول أو جلسرين): لاحظ كثافته المعلنة ρ تحت الخلايا، فهي الرقم الذي ستدخل به في الاستخراج، وتغيير السائل يبدّل ارتفاعات الأنابيب كلها دفعة واحدة بينما تبقى صفوف كل سائل محفوظة على حدة.",
          "أنزل المشبك بلمس برغي المشبك الدائري على عمود الحامل: المشبك يبدأ مرفوعًا وأطراف الأنابيب فوق سطح السائل فلا يوجد أي صعود والتسجيل مرفوض، ولمسك البرغي مرة أخرى يرفع المشبك ويوقف التسجيل حتى تنزله من جديد. راقب يد البرغي وهي تدور تسعين درجة مع كل حالة.",
          "اختر الأنبوب بلمس رسمه نفسه في المشهد، أو بلمس شريحة نصف قطره فوقه: الأنبوب المختار يُحاط بإطار كهرماني ويظهر نصف قطره المعلن r على وحدة القياس، وشريط المسطرة المكبّر أسفل المشهد يتمركز حول ارتفاعه هو.",
          "اقرأ ارتفاع الصعود h بعينك: على المسطرة الرأسية يسار الحوض صفرها عند مستوى سطح السائل في الحوض نفسه وتدريجها بالملليمتر، وسطح العمود داخل الأنبوب هلالي مقعر فالقراءة عند أسفل المنحنى الهلالي. وأكّد قراءتك على شريط المسطرة المكبّر أسفل المشهد حيث يقف الخط الأحمر عند أسفل هلال الأنبوب المختار، والقراءة الصادقة لأقرب ملليمتر واحد فهو أصغر تدريج المسطرة.",
          "سجّل الصف بلمس وسادة «تسجيل الصف» على وحدة القياس (أو زر التسجيل أسفل مساحة العمل): تختم المنصة نصف قطر الأنبوب وقراءة ارتفاعه الواقفة على تدريج المسطرة كما قرأتها عينك، بلا كتابة في أي خانة، وتبقى للصفوف المسجلة علامات خضراء متقطعة على الشريط المكبّر. تسجيل الأنبوب نفسه مرة أخرى يستبدل صفّه القديم.",
          "كرر مع الأنابيب الخمسة كلها حتى تكتمل صفوف سائلك الخمسة بأنصاف أقطار مختلفة، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة، وانزل إلى قسم الرسم والاستخراج أسفل مساحة العمل: اختر سائلك من شرائح السوائل هناك إن سجلت أكثر من سائل، واقرأ خطوات الاستخراج بأرقامك (مدى مقلوبات أنصاف الأقطار وتغيّر ارتفاع الخط والميل ثم γ من الميل في ρ في g على 2) وقارن توترك المستخرج بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: ترسم المنصة نقاط h مقابل 1/r لصفوف سائلك الخمسة وتلائمها بخط أفضل مطابقة بالمربعات الصغرى، والميل يساوي تغيّر ارتفاع الخط Δh عبر مدى مقلوبات أنصاف أقطارك Δ(1/r) مقسومًا عليه، ولأن الميل يساوي 2γ على (ρg) فالتوتر المستخرج هو γ يساوي الميل مضروبًا في ρ في g مقسومًا على 2، مع تحويل الميل من mm² إلى m² بضربه في 10 أس سالب 6، وكثافة سائلك المعلنة وg تساوي 9.81 مطبوعتان بأرقامهما في اللوحة. تُقارن γ المستخرجة بالقيمة المقبولة لسائلك وتُحسب نتيجتك 100 ناقص نسبة الخطأ. والبوابات معلنة وصادقة: لا تسجيل والمشبك مرفوع لأن أطراف الأنابيب فوق السطح فلا صعود أصلًا يمكن قراءته؛ ولا استخراج قبل خمسة صفوف بأنصاف أقطار مختلفة لسائل واحد لأن الميل يحتاج مدى مقلوبات الأنابيب الخمسة كلها؛ وصفّ سجّلته ثم بدّلت قراءته يُستبدل لا يتضاعف.",
        watch:"أخطاء شائعة: القراءة عند أعلى المنحنى الهلالي أو عند حافته بدل أسفله، فالقراءة الصادقة عند أسفل الهلال المقعر على مستوى عينك. وقراءة الارتفاع من سطح سائل آخر غير سطح الحوض الذي عنده صفر المسطرة. والتسجيل قبل إنزال المشبك أو بعد رفعه من جديد، فبلا غمر لا صعود. والخلط بين السوائل عند تبديل الخلية في منتصف العمل، فكل سائل له صفوفه المحفوظة ورسمه واستخراجه. والظن أن خط الرسم يجب أن يمر بنقطة الأصل حتمًا: خط أفضل المطابقة هنا حرّ لأن أخطاء القراءة الصغيرة عند الأنابيب الواسعة ذات الصعود القصير تزيحه قليلًا، والميل وحده هو ما يحمل γ. وحذف صفوف من الجدول حتى تسقط بوابة الخمسة صفوف بعد اكتمالها."
      },
      en:{
        aim:"To measure the surface tension gamma of a liquid by capillary rise: five capillary tubes of stated radii r equal to 0.30, 0.45, 0.60, 0.80 and 1.10 mm stand in a reservoir of the liquid you choose from the three liquid cells on the measurement unit (water, of stated density rho equal to 1000 kg/m3, or ethanol, rho equal to 789 kg/m3, or glycerol, rho equal to 1260 kg/m3), and you read the rise height h in every tube with your eye on the drawn ruler, whose zero is at the liquid surface itself, and on its magnified strip below the scene, then plot h against the reciprocal of the radius, 1/r, obtaining a straight line whose slope equals 2 gamma over (rho g), extract gamma as the slope times rho times g over 2, and compare it with the accepted value for your liquid, which stays hidden until the extraction. Complete one liquid with its five tubes to record your result, and every liquid keeps its own rows, graph and extraction separately.",
        idea:"The idea is that the surface of a liquid behaves like a stretched membrane, and surface tension gamma is a force per unit length that works to shrink the surface area as much as possible. When a thin capillary tube dips into a liquid that wets its walls, the liquid clings to the wall and climbs inside the tube until the weight of the risen column balances the surface tension force around the tube's rim, and Jurin's law gives the rise h as twice gamma divided by rho times g times r. Because h is inversely proportional to r, the narrower the tube the higher the liquid climbs, and plotting h against 1/r turns that inverse proportion into a single straight line whose slope carries gamma itself, so the slope of the line divides the error of one reading over the span of all five tubes.",
        steps:[
          "Choose the liquid by touching its cell on the drawn measurement unit at the right of the scene (water, ethanol or glycerol): note its stated density rho under the cells, for that is the number that will enter your extraction, and changing the liquid changes the heights in all the tubes at once, while the rows of every liquid are kept separately.",
          "Lower the clamp by touching the round clamp screw knob on the stand rod: the clamp starts raised, with the tube ends above the liquid surface, so there is no rise at all and recording is refused, and touching the knob again raises the clamp and pauses recording until you lower it again. Watch the handle of the screw turn by ninety degrees with each state.",
          "Choose a tube by touching its own drawing in the scene, or by touching its radius chip above it: the selected tube is framed in amber, its stated radius r appears on the measurement unit, and the magnified ruler strip below the scene centres on its height.",
          "Read the rise height h with your eye: on the vertical ruler at the left of the reservoir, its zero is at the level of the liquid surface in the reservoir itself and its graduations are in millimetres, and the surface of the column inside a tube is a concave meniscus, so the reading is at the bottom of the meniscus. Confirm your reading on the magnified ruler strip below the scene, where the red line stands at the bottom of the meniscus of the selected tube, and the honest reading is to the nearest one millimetre, the least count of the ruler.",
          "Record the row by touching the record row pad on the measurement unit (or the record button below the workspace): the bench stamps the radius of the tube and its standing rise reading on the ruler's graduations, exactly as your eye read it, with no typing in any box, and recorded rows leave dashed teal ticks on the magnified strip. Recording the same tube again replaces its old row.",
          "Repeat with all five tubes until the five rows of your liquid at different radii are complete, then open the readings table from its button inside the workspace to review, and go down to the graph and extraction section below the workspace: choose your liquid from the liquid chips there if you recorded more than one, read the extraction steps with your own numbers (the span of your reciprocal radii, the change of the line's rise, the slope, then gamma from the slope times rho times g over 2), compare your extracted tension with the accepted value revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: the bench plots your points of h against 1/r for the five rows of your liquid and fits them with a least squares best fit line, and the slope is the change of the line's rise, delta h, across the span of your reciprocal radii, delta (1/r), divided by that span, and because the slope equals 2 gamma over (rho g), the extracted tension is gamma equal to the slope times rho times g divided by 2, with the slope converted from mm2 to m2 by multiplying by ten to the minus six, and the stated density of your liquid and g equal to 9.81 printed with their numbers in the panel. Your extracted gamma is compared with the accepted value for your liquid, and your score is 100 minus the percentage error. The gates are stated and honest: no recording while the clamp is raised, because the tube ends sit above the surface and there is no rise at all to read; no extraction before five rows at different radii for one liquid, because the slope needs the span of all five reciprocal radii; and a row you recorded and then re-measured is replaced, not duplicated.",
        watch:"Common mistakes: reading at the top of the meniscus or at its edge instead of its bottom, for the honest reading is at the bottom of the concave meniscus at eye level. Reading the height from a liquid surface other than the reservoir surface at which the ruler's zero stands. Recording before lowering the clamp, or after raising it again, for without immersion there is no rise. Mixing liquids up when switching the cell in the middle of the work, for every liquid keeps its own preserved rows, graph and extraction. Thinking the graph line must pass exactly through the origin: the best fit line here is free, because small reading errors at the wide tubes with their short rises shift it slightly, and the slope alone is what carries gamma. And deleting rows from the table until the five row gate falls after it was complete."
      }
    }
  }
});

/* ---------- Exp 7 F1 bench builder ---------- */
function buildCap2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.clampDown===undefined)b.clampDown=false;
  if(b.sel===undefined)b.sel="liq";
  if(b.tblOpen===undefined)b.tblOpen=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cap2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="cap2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة الصعود الشعري: المس خلية السائل على وحدة القياس لتبديل السائل، والمس برغي المشبك على الحامل لإنزال الأنابيب أو رفعها، والمس أي أنبوب لاختياره، والمس وسادة التسجيل لختم صفّه، والأسهم تنقّل الاختيار بين التحكمات واليمين واليسار يبدّلان السائل أو الأنبوب المختار","The capillary rise workspace: touch a liquid cell on the measurement unit to change the liquid, touch the clamp screw on the stand to lower or raise the tubes, touch any tube to select it, touch the record pad to stamp its row, and the arrow keys move the selection between the controls, with right and left changing the selected liquid or tube")}"><svg id="cap2Svg" viewBox="0 0 ${CAP2.GEO.W} ${CAP2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("منصة صعود شعري واقعية: حوض سائل فيه خمسة أنابيب شعرية في مشبك على حامل ببرغي، ومسطرة ملليمترية صفرها عند سطح السائل وشريط مقياس مكبّر، ووحدة قياس مرسومة فيها خلايا السوائل الثلاث ووسادة تسجيل","A realistic capillary rise bench: a liquid reservoir with five capillary tubes in a clamp on a stand with a screw, a millimetre ruler with its zero at the liquid surface and a magnified scale strip, and a drawn measurement unit with the three liquid cells and a record pad")}"></svg></div>
   <div id="cap2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="cap2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cap2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
   </div>
   <p class="small lab-hint" id="cap2Hint"></p>
   <div id="cap2TblPanel" style="display:none"></div>
   <div id="cap2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cap2Hint");
  const svg=q("#cap2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=cap2SceneInner(session);
    const L=CAP2_LIQUIDS[b.liq];
    const doneN=new Set(session.rows.filter(r=>r.liq===b.liq).map(r=>r.r)).size;
    const st=q("#cap2State");
    if(st)st.textContent=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("السائل: ","Liquid: ")+(LANG==="en"?L.en:L.ar)+T(" · كثافته المعلنة "," · its stated density ")+"ρ = "+L.rho+" kg/m³"+T(" · الأنبوب المختار نصف قطره "," · the selected tube has radius ")+"r = "+LAB_CAP_RADII[b.tube].toFixed(2)+" mm"+T(" · المشبك: "," · clamp: ")+(b.clampDown?T("منخفض، والأنابيب في السائل","lowered, the tubes are in the liquid"):T("مرفوع، والأنابيب خارج السائل","raised, the tubes are out of the liquid"))+T(" · سجلت "," · recorded ")+doneN+T(" من "," of ")+"5"+T(" أنابيب لهذا السائل"," tubes for this liquid");
    const rd=q("#cap2Read");
    if(rd){
      rd.innerHTML=session.finished?`<p class="small" style="text-align:center;margin:0">${T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")}</p>`
      :!b.clampDown?`<p class="small" style="text-align:center;margin:0">${T("المشبك مرفوع والأنابيب خارج السائل: المس برغي المشبك الدائري على عمود الحامل لإنزال الأنابيب في السائل، فمن دون الغمر لا يوجد صعود يمكن قراءته.","The clamp is raised and the tubes are out of the liquid: touch the round clamp screw knob on the stand rod to lower the tubes into the liquid, for without immersion there is no rise to read.")}</p>`
      :`<p class="small" style="text-align:center;margin:0">${T("اختر أنبوبًا بلمسه، واقرأ ارتفاع صعوده عند أسفل المنحنى الهلالي على المسطرة أو على شريطها المكبّر، ثم المس وسادة التسجيل فتُختم قراءتك الواقفة لأقرب ملليمتر.","Choose a tube by touching it, read its rise at the bottom of the meniscus on the ruler or on its magnified strip, then touch the record pad and your standing reading is stamped to the nearest millimetre.")}</p>`;
    }
    const tb=q("#cap2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
  };
  const paint=()=>{paintScene();paintCap2Data(session);};
  session._cap2Paint=paint;
  const setLiq=k=>{
    if(session.finished||b.liq===k)return;
    b.liq=k;
    hint.textContent=T("بدّلت السائل إلى ","You changed the liquid to ")+(LANG==="en"?CAP2_LIQUIDS[k].en:CAP2_LIQUIDS[k].ar)+T(": تغيّرت ارتفاعات الأنابيب كلها، وصفوف كل سائل محفوظة على حدة كما تركتها.",": the heights in all the tubes have changed, and the rows of every liquid are preserved separately, exactly as you left them.");
    paint();
  };
  const toggleClamp=()=>{
    if(session.finished)return;
    b.clampDown=!b.clampDown;
    hint.textContent=b.clampDown?T("أُنزل المشبك: دخلت أطراف الأنابيب في السائل وظهر الصعود الشعري في كل أنبوب، ويمكنك القراءة والتسجيل كالمعتاد.","The clamp is lowered: the tube ends are in the liquid and the capillary rise has appeared in every tube, and you can read and record as usual."):T("رُفع المشبك: خرجت أطراف الأنابيب من السائل واختفى الصعود، والتسجيل متوقف حتى تنزل المشبك من جديد.","The clamp is raised: the tube ends are out of the liquid and the rises have vanished, and recording is paused until you lower the clamp again.");
    paintScene();
  };
  const record=()=>{
    if(session.finished)return;
    if(!b.clampDown){hint.textContent=T("المشبك مرفوع والأنابيب خارج السائل: أنزلها أولًا بلمس برغي المشبك على الحامل، فما دامت الأطراف فوق السطح فلا يوجد صعود شعري يمكن قراءته ولا يمكن تسجيل أي صف.","The clamp is raised and the tubes are out of the liquid: lower them first by touching the clamp screw on the stand, because while the ends sit above the surface there is no capillary rise to read and no row can be recorded.");return;}
    const r=LAB_CAP_RADII[b.tube],h=cap2DispH(b.liq,r);
    const row={liq:b.liq,r:r,h:h,inv:1/r};
    const ix=session.rows.findIndex(rw=>rw.liq===row.liq&&rw.r===row.r);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    hint.textContent=T("سُجل الصف في الجدول: ","The row is recorded in the table: ")+(LANG==="en"?CAP2_LIQUIDS[b.liq].en:CAP2_LIQUIDS[b.liq].ar)+", r = "+r.toFixed(2)+" mm, h = "+h+" mm"+T(" كما وقف أسفل الهلال على المسطرة. اختر الأنبوب التالي واقرأ ارتفاعه.",", exactly as the bottom of the meniscus stood on the ruler. Choose the next tube and read its height.");
    paint();
  };
  session._cap2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cap2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cap2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#cap2RecBtn").onclick=()=>{b.sel="rec";record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through the
     letterbox aware transform. Every tap acts at pointerdown
     itself: a liquid cell switches the liquid, the clamp screw
     toggles the clamp, a tube selects itself, the record pad
     stamps the standing reading. Hit areas cover the whole
     drawing of each control. */
  const G=CAP2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,x0,y0,x1,y1)=>p.x>=x0&&p.x<=x1&&p.y>=y0&&p.y<=y1;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);
      const RP=G.RPAD;
      if(inRect(p,RP.x,RP.y,RP.x+RP.w,RP.y+RP.h)){b.sel="rec";record();e.preventDefault();return;}
      const CELL=G.CELL;
      for(let i=0;i<CAP2_KEYS.length;i++){
        const cx0=CELL.x0+i*(CELL.w+CELL.gap);
        if(inRect(p,cx0,CELL.y,cx0+CELL.w,CELL.y+CELL.h)){b.sel="liq";setLiq(CAP2_KEYS[i]);e.preventDefault();return;}
      }
      const ky=G.BAR_Y+(b.clampDown?0:G.BAR_DY);
      if(inRect(p,G.ROD_X-34,ky-32,G.ROD_X+34,ky+32)){b.sel="clamp";toggleClamp();e.preventDefault();paintScene();return;}
      const dy=b.clampDown?0:G.TUBE_DY;
      for(let i=0;i<LAB_CAP_RADII.length;i++){
        const cx=G.TUBE_CX(i);
        if(inRect(p,cx-19,28,cx+19,52)){b.sel="tube";b.tube=i;e.preventDefault();paintScene();return;}
        if(inRect(p,cx-16,G.TUBE_TOP+dy-6,cx+16,G.TUBE_BOT+dy+6)){b.sel="tube";b.tube=i;e.preventDefault();paintScene();return;}
      }
    });
  }
  const sceneBox=q("#cap2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["liq","tube","clamp","rec"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="liq"){const li=(CAP2_KEYS.indexOf(b.liq)+d+CAP2_KEYS.length)%CAP2_KEYS.length;setLiq(CAP2_KEYS[li]);}
      else if(b.sel==="tube"){b.tube=(b.tube+d+LAB_CAP_RADII.length)%LAB_CAP_RADII.length;paintScene();}
      else{b.sel=order[(ix+d+order.length)%order.length];paintScene();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="clamp")toggleClamp();
      else if(b.sel==="rec")record();
      paintScene();
    }
  });
  paint();
}

/* ---------- Exp 7 F1 readings table, graph and extraction ---------- */
function paintCap2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cap2TblPanel"),pG=stage.querySelector("#cap2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: أنصاف أقطار الأنابيب الخمسة ","The stated bench constants: the radii of the five tubes are ")}<b dir="ltr">0.30, 0.45, 0.60, 0.80, 1.10 mm</b>${T("، وكثافات السوائل المعلنة: الماء "," , and the stated liquid densities: water ")}<b dir="ltr">1000</b>${T(" والإيثانول "," , ethanol ")}<b dir="ltr">789</b>${T(" والجلسرين "," and glycerol ")}<b dir="ltr">1260 kg/m³</b>${T("، ومسطرة أصغر تدريج فيها "," , a ruler of least count ")}<b dir="ltr">1 mm</b>${T(" صفرها عند سطح السائل في الحوض، وg تساوي "," with its zero at the liquid surface in the reservoir, and g equal to ")}<b dir="ltr">9.81 m/s²</b>${T(". كل ارتفاع في الجدول مختوم من أسفل المنحنى الهلالي كما وقف على المسطرة، ولكل سائل صفوفه المحفوظة على حدة."," . Every height in the table is stamped from the bottom of the meniscus exactly as it stood on the ruler, and every liquid keeps its own preserved rows.")}</p>`;
  if(rows.length){
    th+=`<table class="tt"><thead><tr><th>${T("السائل","Liquid")}</th><th>${T("نصف القطر r (مم)","Radius r (mm)")}</th><th>${T("الارتفاع h (مم)","Height h (mm)")}</th><th dir="ltr">1/r (mm⁻¹)</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?CAP2_LIQUIDS[r.liq].en:CAP2_LIQUIDS[r.liq].ar}</td><td dir="ltr">${(+r.r).toFixed(2)}</td><td dir="ltr">${(+r.h).toFixed(0)}</td><td dir="ltr">${(+r.inv).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dcap2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: اختر سائلك، وأنزل المشبك بلمس برغيه، واختر أنبوبًا بلمسه واقرأ ارتفاعه على المسطرة وشريطها المكبّر، ثم سجّل صفّه من وسادة التسجيل، وكرر مع الأنابيب الخمسة.","No rows yet: choose your liquid, lower the clamp by touching its screw, choose a tube by touching it and read its height on the ruler and its magnified strip, then record its row from the record pad, and repeat with the five tubes.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dcap2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dcap2,1);if(session._cap2Paint)session._cap2Paint();else paintCap2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("التوتر السطحي هو ميل خط الارتفاع ضد مقلوب نصف القطر في الكثافة في g على 2","The surface tension is the slope of the line of height against reciprocal radius, times the density times g over 2")}</h3>`;
  const liqs=CAP2_KEYS.filter(lk=>rows.some(r=>r.liq===lk));
  if(!liqs.length){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفك الأولى من مساحة العمل: اختر سائلًا وأنزل المشبك واقرأ ارتفاع كل أنبوب على المسطرة وسجّله، فلكل سائل رسمه واستخراجه الخاص بعد اكتمال أنابيبه الخمسة.","Record your first rows from the workspace: choose a liquid, lower the clamp, read the height of every tube on the ruler and record it, for every liquid has its own graph and extraction once its five tubes are complete.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  if(!b.gLiq||liqs.indexOf(b.gLiq)<0){
    let best=liqs[0],bn=0;
    liqs.forEach(lk=>{const c=new Set(rows.filter(r=>r.liq===lk).map(r=>r.r)).size;if(c>bn){bn=c;best=lk;}});
    b.gLiq=best;
  }
  out+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">${liqs.map(lk=>`<button type="button" class="btn sm ${lk===b.gLiq?"amber":"ghost"}" data-gliq2="${lk}">${LANG==="en"?CAP2_LIQUIDS[lk].en:CAP2_LIQUIDS[lk].ar} (${new Set(rows.filter(r=>r.liq===lk).map(r=>r.r)).size})</button>`).join("")}</div>`;
  const L=CAP2_LIQUIDS[b.gLiq];
  const rs=rows.filter(r=>r.liq===b.gLiq);
  const distinct=new Set(rs.map(r=>r.r)).size;
  if(distinct<5){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفًا عند ","Record rows at ")}${AR(5)}${T(" أنصاف أقطار مختلفة لسائل واحد لفتح الرسم والاستخراج. سائلك المختار له الآن "," different radii for one liquid to unlock the graph and extraction. Your selected liquid currently has ")}${AR(distinct)}${T(" من "," of ")}${AR(5)}${T(".",".")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintCap2Data(session);};});
    return;
  }
  const frs=rs.map(r=>({x:r.inv,y:r.h}));
  const fit=labFit(frs,"x","y");
  if(!fit||!(fit.slope>0)){
    out+=`<p class="small" style="margin:6px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintCap2Data(session);};});
    return;
  }
  const slope=fit.slope,inter=fit.inter;
  const gamma=slope*1e-6*L.rho*9.81/2,acc=L.gamma;
  const xs=frs.map(p=>p.x),xLo=Math.min.apply(null,xs),xHi=Math.max.apply(null,xs);
  const dInv=xHi-xLo,dH=slope*dInv;
  const pctErr=Math.abs(gamma-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: ارتفاع الصعود h مقابل مقلوب نصف القطر 1/r لصفوف ","Your graph, from your own readings: the rise height h against the reciprocal radius 1/r for your ")}${LANG==="en"?L.en:L.ar}${T("، مع خط أفضل مطابقة بالمربعات الصغرى."," rows, with a least squares best fit line.")}</p>`;
  out+=labPlot12(frs,{prefix:"cap2G",aria:T("رسم ارتفاع الصعود مقابل مقلوب نصف القطر مع خط أفضل مطابقة","Scatter graph of rise height against the reciprocal of the radius with the best fit line"),xTitle:"1/r (mm⁻¹)",yTitle:T("ارتفاع الصعود h (مم)","Rise height h (mm)"),fit:{slope:slope,inter:inter},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">h = ${slope.toFixed(2)} · (1/r) ${inter<0?"-":"+"} ${Math.abs(inter).toFixed(2)}</p>`;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر ارتفاع خطك على مدى مقلوبات أنصاف أقطارك Δh","Change of your line's rise across your reciprocal radii, Δh")}</span><b dir="ltr">${dH.toFixed(2)} mm</b></div>
   <div class="lab-xrow"><span>${T("مدى مقلوبات أنصاف أقطارك Δ(1/r)","Span of your reciprocal radii, Δ(1/r)")}</span><b dir="ltr">${dInv.toFixed(3)} mm⁻¹</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δh ÷ Δ(1/r)","Slope of the best fit line = Δh ÷ Δ(1/r)")}</span><b dir="ltr">${dH.toFixed(2)} ÷ ${dInv.toFixed(3)} = ${slope.toFixed(2)} mm²</b></div>
   <div class="lab-xrow"><span>${T("التوتر السطحي γ الذي استخرجته","Your extracted surface tension γ")}</span><b dir="ltr">${gamma.toFixed(4)} N/m</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">γ = slope × ρ × g / 2 = ${slope.toFixed(2)}×10⁻⁶ m² × ${L.rho} kg/m³ × 9.81 m/s² / 2</p>
   <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc.toFixed(4)} N/m</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="cap2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintCap2Data(session);};});
  const fb=pG.querySelector("#cap2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const ln=LANG==="en"?L.en:L.ar;
    try{window.LAB_REPORT={n:7,rows:rs.map(r=>[r.liq,+r.r,+r.h,+r.inv.toFixed(3)]),cols:{a:["السائل","Liquid"],b:["نصف القطر r (mm)","Radius r (mm)"],c:["الارتفاع h (mm)","Height h (mm)"],d:["مقلوب نصف القطر (mm⁻¹)","Reciprocal radius (mm⁻¹)"]},meta:{liq:b.gLiq,rho:L.rho,slope:+slope.toFixed(2)},graph:{pts:frs.map(p=>[+p.x.toFixed(3),p.y])},result:{sym:"γ",value:+gamma.toFixed(4),unit:"N/m",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "قست التوتر السطحي بالصعود الشعري بنفسك: اخترت سائل "+ln+" من خلايا وحدة القياس، وأنزلت الأنابيب في السائل بلمس برغي المشبك، وقرأت ارتفاع الصعود في كل أنبوب عند أسفل المنحنى الهلالي على المسطرة المرسومة وشريطها المكبّر، فسُجلت قراءاتك كما وقفت. رسمت h مقابل مقلوب نصف القطر 1/r من صفوفك أنت، فجاء ميل خط أفضل مطابقة "+slope.toFixed(2)+" مم². ولأن الميل يساوي 2γ مقسومة على (ρg) وكثافة "+ln+" المعلنة تساوي "+L.rho+" كجم/م³، استخرجت التوتر السطحي مساويًا "+gamma.toFixed(4)+" نيوتن/م، مقابل القيمة المقبولة "+acc.toFixed(4)+" نيوتن/م، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. دقة قراءة أسفل المنحنى الهلالي لكل عمود، واستخدام الأنابيب الخمسة كلها بأنصاف أقطارها المختلفة، هما ما يجعلان الميل المستخرج دقيقًا.",
      "You measured surface tension by capillary rise yourself: you chose the liquid "+ln+" from the cells of the measurement unit, lowered the tubes into the liquid by touching the clamp screw, and read the rise height in every tube at the bottom of the meniscus on the drawn ruler and its magnified strip, and your readings were recorded exactly as they stood. You plotted h against the reciprocal of the radius, 1/r, from your own rows, and the slope of the best fit line came out as "+slope.toFixed(2)+" mm². Because the slope equals 2 gamma divided by (rho g), and the stated density of "+ln+" is "+L.rho+" kg/m3, you extracted the surface tension as "+gamma.toFixed(4)+" N/m, against the accepted value of "+acc.toFixed(4)+" N/m, a percentage error of "+pctErr.toFixed(1)+"%. Reading the bottom of the meniscus of every column precisely, and using all five tubes at their different radii, are what make the extracted slope accurate.");
    completeExp(session.exp,score,explain);
    if(session._cap2Paint)session._cap2Paint();
  };
}
LAB_BENCH_BUILDERS[7]=buildCap2Bench;
