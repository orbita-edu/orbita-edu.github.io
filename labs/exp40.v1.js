/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 40 (electromagnetic
   waves and polarization: Malus's law and the wire grid). This
   file is the bench code that used to live inline in index.html,
   MOVED here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand by
   the small loader in index.html the first time a learner enters
   Experiment 40; it is cached by the browser after that first
   load.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[40] = buildPl40Bench) and publishes
   window.ORB_LAB_40 = { meta: { id: 40, engine: "1.0" }, mount,
   paintData, extract, cfg, scene, intensity, disc, trans, PZ }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Experiment
   83 and 62 splits: the LAB_DEFS[40] descriptor (its init runs
   only through startBenchLab, which the loader wraps, so
   LAB_PZ exists by the time it runs), the theory, quiz and
   numeric content for experiment 40, and the fs40 workspace
   shell, the prep contract and prediction, free play, sound and
   the Orbi guidance blocks, which read this module's functions
   at run time behind their existing typeof guards, exactly as
   the fs62 and fs83 shells read their modules' functions.
   Shared-helper check for Experiment 87, which shares the
   Malus core pattern conceptually: Experiment 87's bench calls
   only its own polarimetry helpers (LAB_POL, polState,
   polExtract, polGenZero, polFmt1, polFmt2, polScaleSVG and the
   pl87-prefixed functions), all of which stay in index.html
   untouched; none of Experiment 40's helpers (LAB_PZ, polI,
   polDisc, polTrans, pl40Cfg, pl40Extract, pl40SceneInner,
   buildPl40Bench, paintPl40Data) is called directly by
   Experiment 87's bench or by any other experiment's bench, so
   no shared primitive had to stay behind for other benches.
   Everything else the bench needs from the platform (T, AR,
   LANG, ri, labFit, labPlot12, feedbackBox, typesetInlineTex,
   completeExp, LAB_REPORT, the session object) is likewise read
   at run time from the same globals as before.
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 40: ELECTROMAGNETIC WAVES AND POLARIZATION
   PERFECTION PASS (2026-12-01): the scene is rebuilt to the
   high-detail standard (lamp housing with vents and screws,
   a fixed polarizer disc and an analyzer disc with a knurled
   rotating rim inside a fixed printed degree ring, a hooded
   light sensor, all on one optical rail) with the shipped
   reading geometry untouched: analyzer centre (222, 98),
   scale ticks at radius 40 to 47, numbers at 57, pointer to
   radius 44, light meter 0 to 2000 lux at LC 1 lux.
   Re-audit on the shipped basis (I0 of 800, 1000, 1200 lux,
   readings at the meter's 1 lux granularity): over the full
   enumeration of every subset of seven or more angles of
   the 5 degree grid containing 0 and 90 degrees (383,574
   subset evaluations), every contiguous bunch and two
   cluster bunch on the 1 degree grid, and 600,000 random
   integer degree subsets, the worst difference between the
   fitted slope and the learner's own zero degree reading is
   0.0797 percent, and a geometry search over the least
   squares weights bounds the slope error of ANY recordable
   subset at 1.87 lux, 0.234 percent of the smallest I0, so
   no generator constraint and no new gate is needed: the
   shipped gate (seven or more rows including 0 and 90)
   anchors the fit at cos squared 1 and 0, which is why
   bunched subsets stay honest. The crossed corner is exact
   by construction: the 90 degree reading is 0 lux for every
   I0, and the crossed check is reported in absolute lux,
   never as a percentage of a near zero reading. The
   steepest step of the curve, at 45 degrees, is 21 lux per
   degree at I0 1200, resolved easily by the 1 lux meter and
   the 1 degree control step, which matches the scale's
   stated estimation to 1 degree. Stage 2 receiver values
   are exact at its 0.01 least count (0.00, 0.50, 1.00).
   The interactive touch: the analyzer disc is now a real
   rotating control. Its reached angle (b.disc) lives in the
   bench state and survives repaints; polDisc(b) is the
   single source the scene, the light meter and the angle
   panel all read. Setting a new angle turns the disc to it
   over a distance timed sweep; while it turns, recording is
   refused, and every recorded row is stamped with the angle
   the disc actually reached, so the displayed, stored and
   scored angle and intensity stay one number each.
   ============================================================ */
const LAB_PZ={I0set:[800,1000,1200],
  verdicts:{passes:{ar:"يمر",en:"Passes"},partly:{ar:"يمر جزئيًا",en:"Partly passes"},blocked:{ar:"محجوب",en:"Blocked"}},
  correct:{0:"blocked",45:"partly",90:"passes"}};
function polI(b,th){const c=Math.cos(th*Math.PI/180);return Math.round(b.I0*c*c);}
/* The angle the analyzer disc has ACTUALLY reached, from the
   single bench source b.disc (b.ang is only the control's set
   target). The scene draws the disc at this angle, the light
   meter reads the intensity at this angle, the angle panel
   displays it, and a recorded row is stamped with it. While
   the disc is turning (b.anTurn) it sweeps between angles;
   once settled it equals the set angle exactly. */
function polDisc(b){return b.disc===undefined?b.ang:b.disc;}
function polTrans(b){const s=Math.sin(b.gang*Math.PI/180);return s*s;}
/* ============================================================
   EXP 40 REBUILT to the flagship realistic bench paradigm
   (Optics Round O7): one unified workspace whose only
   contents are the apparatus scene and a slim toolbar (the
   readings table behind its button, with the row count on
   the button, and one record button whose meaning follows
   the task selected in the scene). The graph and the
   extraction sit below the workspace and update on their
   own. The shipped method, generator, gates, tolerances
   and scoring are kept exactly: stage 1 records at least
   seven analyzer angles from 0 to 90 degrees including 0
   and 90 themselves, the intensity at each angle is
   I0 cos squared theta read on the light meter, the
   extraction compares the fitted slope with the learner's
   own 0 degree reading, and stage 2 judges the three
   stated wire grid orientations on the receiver; the score
   is still 0.75 of the stage 1 agreement plus 0.25 of the
   verdicts. Direct manipulation only: the analyzer disc is
   rotated by dragging it by hand around its centre and its
   angle is read from the printed degree ring at its
   standing position, the wire grid is rotated by dragging
   it by hand, the lamp is switched by tapping its body,
   and there are no sliders and no typed readings anywhere;
   every record captures the standing position itself.
   SAMPLES RULE: the generator's own range is the three
   lamp configurations I0 of 800, 1000 and 1200 lux, so the
   tray holds the three configurations in an order that
   changes every session, each with its own preserved
   stage 1 table, stage 2 verdicts, graph and extraction,
   and completing any one configuration satisfies the goal.
   Helper names carry the pl40 prefix so nothing collides
   with Experiment 87's pol87 helpers or with the shipped
   LAB_PZ constants above, which this bench still uses.
   ============================================================ */
function pl40Cfg(b){return b.cfgs[b.ix||0];}
function pl40Extract(cfg){
  const rows=cfg.rows;
  const has0=rows.some(r=>r.th===0),has90=rows.some(r=>r.th===90);
  const nV=Object.keys(cfg.verdicts).length;
  let fit=null,pctDiff=null,correct=0,score=null;
  if(rows.length>=2){
    const pts=rows.map(r=>{const c=Math.cos(r.th*Math.PI/180);return{x:c*c,y:r.I};});
    fit=labFit(pts,"x","y");
    if(fit&&!(fit.slope>0))fit=null;
  }
  [0,45,90].forEach(g=>{const rec=cfg.verdicts[g];if(rec&&rec.v===LAB_PZ.correct[g])correct++;});
  if(fit&&has0){
    const I0row=rows.find(r=>r.th===0);
    pctDiff=Math.abs(fit.slope-I0row.I)/I0row.I*100;
  }
  const ok=rows.length>=7&&has0&&has90&&nV>=3&&!!fit&&pctDiff!=null;
  if(ok){
    const s1=Math.max(0,100-pctDiff),s2=correct/3*100;
    score=Math.max(0,Math.min(100,Math.round(0.75*s1+0.25*s2)));
  }
  return {rows:rows,has0:has0,has90:has90,nV:nV,fit:fit,pctDiff:pctDiff,correct:correct,ok:ok,score:score};
}
function pl40SceneInner(b){
  const cfg=pl40Cfg(b),on=!!b.power,th=b.th||0;
  const c2=Math.pow(Math.cos(th*Math.PI/180),2);
  const I=on?polI(cfg,th):0;
  const gang=b.gang||0,trans=polTrans(b);
  const cfgNames=["A","B","C"];
  /* ----- configurations tray and tasks panel ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("إعدادات المصباح (اضغط إعدادًا لتركيبه)","Lamp configurations (tap one to fit it)")}</text>`;
  b.cfgs.forEach((cc,i)=>{
    const ex=pl40Extract(cc),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${on?"#fde68a":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("إعداد","Config.")} ${cfgNames[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${cc.rows.length} ${T("زوايا","angles")} · ${Object.keys(cc.verdicts).length}/3 ${T("أحكام","verdicts")}${ex.ok?T(" · اكتمل"," · done"):""}</text>`;
  });
  let tg=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tg+=`<text class="ins-num-sm" x="326" y="33">${T("المهمة (ما يسجّله زر التسجيل)","Task (what the record button records)")}</text>`;
  const trow=(key,y,label,sub)=>{
    const sel=b.task===key;
    return `<rect x="322" y="${y}" width="376" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/><rect x="322" y="${y}" width="376" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/><text class="ins-num" x="334" y="${y+16}">${label}</text><text class="ins-num-sm" x="690" y="${y+16}" text-anchor="end">${sub}</text>`;
  };
  tg+=trow("malus",40,T("المرحلة 1: زاوية المحلّل","Stage 1: analyzer angle"),"θ = "+th+"° · I = "+I+" lux");
  tg+=trow("grid",66,T("المرحلة 2: حكم الشبكة","Stage 2: grid verdict"),T("الشبكة عند ","grid at ")+gang+"° · "+T("المستقبِل ","receiver ")+trans.toFixed(2));
  tg+=`<text class="ins-num-sm" x="334" y="108">${b.task==="grid"
    ?T("دوّر الشبكة بسحبها إلى اتجاه معلن (0° أو 45° أو 90°) واختر حكمك من أزرار الأحكام تحت المشهد، ثم سجّل.","Drag the grid to 0°, 45° or 90°, pick a verdict, then record.")
    :T("دوّر المحلّل بسحب قرصه بيدك حول مركزه، واقرأ زاويته على حلقة الدرجات المطبوعة حوله، ثم سجّل.","Drag the analyzer disc, read the degree ring, then record.")}</text>`;
  /* ----- stage 1: the optical bench ----- */
  let ticks="";
  for(let a=0;a<=90;a+=5){
    const rad=a*Math.PI/180,sx=430+76*Math.sin(rad),sy=262-76*Math.cos(rad),ex2=430+88*Math.sin(rad),ey2=262-88*Math.cos(rad);
    ticks+=`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex2.toFixed(1)}" y2="${ey2.toFixed(1)}" class="${a%15===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%15===0)ticks+=`<text class="ins-num-sm" x="${(430+100*Math.sin(rad)).toFixed(1)}" y="${(262-100*Math.cos(rad)+3).toFixed(1)}" text-anchor="middle">${a}</text>`;
  }
  let hatchP="",hatchA="",knurl="";
  for(let o=-30;o<=30;o+=7.5){
    hatchP+=`<line x1="${225+o}" y1="224" x2="${225+o}" y2="300" stroke="var(--ink)" stroke-width="1.1" opacity="0.65"/>`;
    hatchA+=`<line x1="${o}" y1="-30" x2="${o}" y2="30" stroke="var(--ink)" stroke-width="1.1" opacity="0.65"/>`;
  }
  for(let a=0;a<360;a+=15){
    const rad=a*Math.PI/180;
    knurl+=`<line x1="${(54*Math.sin(rad)).toFixed(1)}" y1="${(-54*Math.cos(rad)).toFixed(1)}" x2="${(59*Math.sin(rad)).toFixed(1)}" y2="${(-59*Math.cos(rad)).toFixed(1)}" stroke="var(--muted)" stroke-width="1.8"/>`;
  }
  let vents="";
  for(let v=0;v<3;v++)vents+=`<rect x="49" y="${233+v*7}" width="26" height="3.6" rx="1.8" class="ins-metal"/>`;
  const beamOp=on?1:0.10;
  let s1=`<text class="ins-num" x="26" y="140">${T("المرحلة 1: قانون مالوس","Stage 1: Malus's law")}</text>`;
  s1+=`<text class="ins-num-sm" x="694" y="140" text-anchor="end">${T("اضغط جسم المصباح للطاقة، واسحب قرص المحلّل لتدويره","Tap the lamp body for power, drag the analyzer disc to rotate it")}</text>`;
  s1+=`<polygon points="118,243 590,241 590,257 118,255" fill="#fde68a" opacity="${(0.10*beamOp).toFixed(2)}"/>
   <polygon points="266,244 366,244 366,254 266,254" fill="#fde68a" opacity="${(0.22*beamOp).toFixed(2)}"/>
   <polygon points="494,244 590,244 590,254 494,254" fill="#fde68a" opacity="${(0.22*c2*beamOp+0.01).toFixed(2)}"/>
   <rect x="32" y="206" width="88" height="100" fill="#fff" opacity="0"/>
   <rect class="b13-body" x="40" y="222" width="64" height="54" rx="8"/>
   <rect class="b13-shade" x="40" y="222" width="64" height="13" rx="8"/>
   ${vents}
   ${b14Screw(47,268)}${b14Screw(97,268)}
   <circle cx="106" cy="249" r="10" class="ins-metal"/>
   <circle cx="106" cy="249" r="6.5" fill="#fde68a" stroke="var(--ink)" stroke-width="1.2" opacity="${on?1:0.3}"/>
   ${on?`<circle cx="106" cy="249" r="14" fill="none" stroke="#fde68a" stroke-width="1.4" opacity="0.45"/>`:""}
   <rect class="ins-metal" x="66" y="276" width="10" height="106"/>
   <rect class="ins-metal" x="52" y="380" width="38" height="6" rx="2"/>
   <rect class="ins-metal" x="221" y="300" width="8" height="82"/>
   <rect class="ins-metal" x="208" y="380" width="34" height="6" rx="2"/>
   <circle cx="225" cy="262" r="42" fill="none" stroke="var(--muted)" stroke-width="2.5"/>
   <circle cx="225" cy="262" r="38" class="b13-body"/>
   <circle cx="225" cy="262" r="37" fill="#7dd3fc" opacity="0.13"/>
   <clipPath id="pl40ClipP"><circle cx="225" cy="262" r="37"/></clipPath>
   <g clip-path="url(#pl40ClipP)">${hatchP}</g>
   <circle cx="225" cy="262" r="38" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
   <circle cx="225" cy="262" r="3.4" class="ins-hub"/>
   <text class="ins-num" x="225" y="206" text-anchor="middle">P</text>
   <circle cx="430" cy="262" r="90" fill="none" stroke="var(--muted)" stroke-width="1.4"/>
   ${ticks}
   <rect class="ins-metal" x="426" y="322" width="8" height="60"/>
   <rect class="ins-metal" x="413" y="380" width="34" height="6" rx="2"/>
   <circle cx="430" cy="262" r="61" class="b13-body"/>
   <circle cx="430" cy="262" r="60" fill="#7dd3fc" opacity="0.13"/>
   <clipPath id="pl40ClipA"><circle cx="430" cy="262" r="60"/></clipPath>
   <g clip-path="url(#pl40ClipA)"><g transform="translate(430 262) rotate(${th})">${hatchA}</g></g>
   <circle cx="430" cy="262" r="61" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
   ${b.sel==="ana"?`<circle cx="430" cy="262" r="66" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <g transform="translate(430 262) rotate(${th})">
     ${knurl}
     <line x1="0" y1="0" x2="0" y2="-86" stroke="var(--amber)" stroke-width="2.6"/>
     <polygon points="-4.5,-68 4.5,-68 0,-60" fill="var(--amber)"/>
   </g>
   <circle cx="430" cy="262" r="4.4" class="ins-hub"/>
   <text class="ins-num" x="430" y="152" text-anchor="middle">A</text>
   <rect class="b13-body" x="592" y="226" width="58" height="46" rx="7"/>
   <rect class="b13-shade" x="592" y="226" width="58" height="11" rx="7"/>
   ${b14Screw(598,264)}${b14Screw(644,264)}
   <circle cx="621" cy="249" r="10" class="ins-metal"/>
   <circle cx="621" cy="249" r="6.5" fill="#a5f3fc" stroke="var(--ink)" stroke-width="1.2"/>
   <circle cx="619" cy="247" r="2" fill="#fff" opacity="0.75"/>
   <rect class="ins-metal" x="617" y="272" width="8" height="110"/>
   <rect class="ins-metal" x="604" y="380" width="34" height="6" rx="2"/>
   <rect x="536" y="298" width="176" height="76" rx="10" class="dig-body"/>
   <text class="ins-num-sm" x="624" y="316" text-anchor="middle">LIGHT METER</text>
   <rect x="550" y="322" width="148" height="34" rx="5" fill="${on?"var(--surface2)":"#14171b"}" stroke="var(--line)" stroke-width="1"/>
   ${on?`<text x="612" y="347" text-anchor="middle" style="font-size:21px;font-weight:700" fill="var(--ink)" dir="ltr">${I}</text><text class="ins-num-sm" x="678" y="347" text-anchor="middle">lux</text>`:`<text class="ins-num-sm" x="624" y="347" text-anchor="middle">${T("المصباح مطفأ","lamp off")}</text>`}
   <rect class="b13-bench" x="0" y="388" width="720" height="8"/>
   <rect class="b13-benchfront" x="0" y="396" width="720" height="12"/>
   <text class="ins-num-sm" x="72" y="422" text-anchor="middle">${T("المصباح (اضغطه للطاقة)","lamp (tap it for power)")}</text>
   <text class="ins-num-sm" x="225" y="422" text-anchor="middle">${T("المستقطِب (ثابت)","polarizer (fixed)")}</text>
   <text class="ins-num-sm" x="430" y="422" text-anchor="middle">${T("المحلّل (اسحب قرصه لتدويره)","analyzer (drag its disc to rotate it)")}</text>
   <text class="ins-num-sm" x="624" y="422" text-anchor="middle">${T("حساس الإضاءة ومقياسها","light sensor and its meter")}</text>
   <text class="ins-lc" x="360" y="442" text-anchor="middle">${T("تدريج المحلّل: خطوة 5°، وتُقدَّر الزاوية لأقرب 1°","Analyzer scale: 5 degree steps, the angle estimated to the nearest 1 degree")}</text>`;
  /* ----- stage 2: the microwave model ----- */
  let wires="";
  for(let o=-52;o<=52;o+=7.4)wires+=`<line x1="${o}" y1="-58" x2="${o}" y2="58" stroke="var(--ink)" stroke-width="1.7"/>`;
  const wave=(x0,x1,op)=>{
    let d="M "+x0+" 524";
    for(let x=x0+8;x<=x1;x+=8){const ph=(x-x0)/8;d+=" q 4 "+(ph%2?26:-26)+" 8 0";}
    return `<path d="${d}" fill="none" stroke="#38bdf8" stroke-width="2" opacity="${op}"/>`;
  };
  const vpad=(key,x,label)=>{
    const sel=b.verdictSel===key;
    return `<rect x="${x}" y="600" width="164" height="28" rx="8" fill="var(--amber)" opacity="${sel?0.30:0.05}"/><rect x="${x}" y="600" width="164" height="28" rx="8" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/><text class="ins-num" x="${x+82}" y="619" text-anchor="middle">${label}</text>`;
  };
  let s2=`<text class="ins-num" x="26" y="470">${T("المرحلة 2: استقطاب الميكروويف (نموذج مصغّر)","Stage 2: microwave polarization (a scaled model)")}</text>`;
  s2+=`<text class="ins-num-sm" x="694" y="470" text-anchor="end">${T("المرسِل يشعّ موجات مستقطبة رأسيًا: مجالها الكهربائي رأسي","The transmitter radiates vertically polarized waves")}</text>`;
  s2+=`${wave(122,300,on?0.85:0.15)}
   ${wave(420,556,on?(0.15+0.85*trans):0.08)}
   <line x1="70" y1="486" x2="70" y2="592" stroke="var(--ink)" stroke-width="3"/>
   <line x1="52" y1="592" x2="88" y2="592" stroke="var(--ink)" stroke-width="3"/>
   <polygon points="60,494 76,494 92,510 92,538 76,554 60,554" class="b13-body"/>
   <rect class="b13-shade" x="63" y="499" width="11" height="50" rx="3"/>
   <circle cx="70" cy="480" r="4.5" fill="var(--amber)" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="76" y="470" text-anchor="middle">${T("المرسِل","transmitter")}</text>
   <rect x="306" y="466" width="108" height="116" class="ins-glass"/>
   <clipPath id="pl40ClipG"><rect x="307" y="467" width="106" height="114"/></clipPath>
   <g clip-path="url(#pl40ClipG)"><g transform="translate(360 524) rotate(${gang})">${wires}</g></g>
   <rect x="306" y="466" width="108" height="116" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
   ${b14Screw(312,472)}${b14Screw(408,472)}${b14Screw(312,576)}${b14Screw(408,576)}
   <g transform="translate(360 524) rotate(${gang})"><line x1="0" y1="0" x2="0" y2="-66" stroke="var(--amber)" stroke-width="2.4"/></g>
   <circle cx="360" cy="524" r="4" class="ins-hub"/>
   <circle cx="360" cy="458" r="2.6" fill="var(--amber)"/>
   <circle cx="407" cy="477" r="2.6" fill="var(--amber)"/>
   <circle cx="426" cy="524" r="2.6" fill="var(--amber)"/>
   <text class="ins-num-sm" x="360" y="450" text-anchor="middle">0°</text>
   <text class="ins-num-sm" x="416" y="472" text-anchor="middle">45°</text>
   <text class="ins-num-sm" x="436" y="528" text-anchor="middle">90°</text>
   <text class="ins-num-sm" x="298" y="528" text-anchor="end">${T("شبكة الأسلاك (اسحبها لتدويرها)","wire grid (drag it to rotate it)")}</text>
   <path d="M 566 500 a 34 34 0 0 0 0 48" fill="none" stroke="var(--ink)" stroke-width="3"/>
   <rect class="b13-body" x="562" y="498" width="88" height="54" rx="6"/>
   <rect class="b13-shade" x="562" y="498" width="88" height="10" rx="6"/>
   <rect x="574" y="514" width="64" height="26" rx="4" fill="${on?"var(--surface2)":"#14171b"}" stroke="var(--line)" stroke-width="1"/>
   ${on?`<text x="606" y="533" text-anchor="middle" style="font-size:15px;font-weight:700" fill="var(--ink)" dir="ltr">${trans.toFixed(2)}</text>`:""}
   <text class="ins-num-sm" x="606" y="486" text-anchor="middle">${T("المستقبِل","receiver")}</text>
   <text class="ins-num-sm" x="606" y="576" text-anchor="middle">${T("يقرأ الشدة النافذة (نسبية)","reads what passes (relative)")}</text>
   <text class="ins-num-sm" x="26" y="619">${T("حكمك على الاتجاه الواقف:","Your verdict on the standing orientation:")}</text>
   ${vpad("passes",196,T("يمر","Passes"))}
   ${vpad("partly",366,T("يمر جزئيًا","Partly passes"))}
   ${vpad("blocked",536,T("محجوب","Blocked"))}`;
  return tray+tg+s1+s2;
}
function buildPl40Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one lamp setting, one shared row list and
     one verdict set) into the configurations shape: the
     configuration whose I0 matches the saved setting keeps
     the saved rows and verdicts, the analyzer stands where
     its disc had reached, and the other two configurations
     start empty, each with its own preserved data. */
  if(!Array.isArray(b.cfgs)){
    const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
    const oldI0=b.I0!=null?b.I0:LAB_PZ.I0set[0];
    b.cfgs=perm().map(k=>{
      const cc={I0:LAB_PZ.I0set[k],rows:[],verdicts:{}};
      if(cc.I0===oldI0){cc.rows=session.rows||[];cc.verdicts=b.verdicts||{};}
      return cc;
    });
    b.ix=Math.max(0,b.cfgs.findIndex(c=>c.I0===oldI0));
    b.th=Math.round(b.disc!=null?b.disc:(b.ang||0));
    b.gang=b.gang||0;
    b.task="malus";b.verdictSel=null;b.tblOpen=false;b.sel="ana";
    delete b.I0;delete b.ang;delete b.disc;delete b.anTo;delete b.anTurn;delete b.verdicts;delete b.tab;
    session.rows=[];
  }
  if(b.power===undefined)b.power=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.task)b.task="malus";
  if(!b.sel)b.sel="ana";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="mzState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="mzScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الاستقطاب: اضغط إعداد مصباح على الصينية لتركيبه، واضغط مهمة في لوحة المهام، واضغط جسم المصباح للطاقة، واسحب قرص المحلّل بيدك حول مركزه لتدويره على حلقة الدرجات، واسحب شبكة الأسلاك لتدويرها، واضغط زر حكم لاختياره، واستخدم الأسهم للضبط الدقيق للجزء المحدد","The polarization workspace: tap a lamp configuration on the tray to fit it, tap a task in the tasks panel, tap the lamp body for power, drag the analyzer disc by hand around its centre to rotate it on the degree ring, drag the wire grid to rotate it, tap a verdict pad to choose it, and use the arrow keys for fine adjustment of the selected part")}"><svg id="mz2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة استقطاب واقعية: صينية عليها ثلاثة إعدادات مصباح، ولوحة مهام، ومصباح ومستقطب ثابت ومحلل دوار حوله حلقة درجات مطبوعة وحساس إضاءة بعداد رقمي، ونموذج ميكروويف بمرسل وشبكة أسلاك دوارة ومستقبل وأزرار أحكام","A realistic polarization bench: a tray with three lamp configurations, a tasks panel, a lamp, a fixed polarizer and a rotating analyzer with a printed degree ring around it and a light sensor with a digital meter, and a microwave model with a transmitter, a rotatable wire grid, a receiver and verdict pads")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="mzTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="mzRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="mzHint"></p>
   <div id="mzTblPanel" style="display:none"></div>
   <div id="mzData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#mzHint");
  const svg=q("#mz2Svg");
  const cfgNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=pl40SceneInner(b);};
  const paintState=()=>{
    const cfg=pl40Cfg(b),ex=pl40Extract(cfg);
    const done=b.cfgs.filter(c=>pl40Extract(c).ok).length;
    const cnt=cfg.rows.length+Object.keys(cfg.verdicts).length;
    const tb=q("#mzTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+cnt+")";
    const rb=q("#mzRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.task==="grid"?T("تسجيل الحكم على اتجاه الشبكة الواقف","Record the verdict for the standing grid orientation")
      :T("تسجيل هذه الزاوية وقراءتها","Record this angle and its reading");
    /* Stage card text (Optics perfection pass, batch 2): three
       short lines only, the same composition the Exp 83 and 62
       stage cards ship: the current step, what is recorded so
       far, and what comes next. Every value still comes from
       the same live bench state; only the text composition
       changed, no gate, reading or extraction is touched. */
    const stx=q("#mzState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const th=b.th||0,gang=b.gang||0;
        const standingRow=cfg.rows.find(r=>r.th===th);
        const step40=!b.power?T("الخطوة: شغّل المصباح بضغط جسمه في المشهد.","Step: switch the lamp on by tapping its body in the scene.")
          :b.task==="grid"?(gang!==0&&gang!==45&&gang!==90)?T("الخطوة: الشبكة عند "+gang+"°، دوّرها بسحبها حتى تقف عند 0° أو 45° أو 90° بالضبط.","Step: the grid stands at "+gang+" degrees, drag it until it stands at exactly 0, 45 or 90 degrees.")
            :!b.verdictSel?T("الخطوة: الشبكة عند "+gang+"° والمستقبِل يقرأ "+polTrans(b).toFixed(2)+"، اختر حكمك من أزرار الأحكام تحت المشهد.","Step: the grid stands at "+gang+" degrees and the receiver reads "+polTrans(b).toFixed(2)+", choose your verdict on the pads below the scene.")
            :T("الخطوة: حكمك مختار على اتجاه "+gang+"°، اضغط زر تسجيل الحكم.","Step: your verdict is chosen on the "+gang+" degree orientation, press the record verdict button.")
          :standingRow?T("الخطوة: الزاوية "+th+"° مسجلة أصلًا بقراءة "+standingRow.I+" لوكس، دوّر القرص إلى زاوية جديدة.","Step: the angle of "+th+" degrees is already recorded with "+standingRow.I+" lux, turn the disc to a new angle.")
          :T("الخطوة: المحلّل عند "+th+"° ومقياس الإضاءة يقرأ "+polI(cfg,th)+" لوكس، اضغط زر التسجيل.","Step: the analyzer stands at "+th+" degrees and the light meter reads "+polI(cfg,th)+" lux, press the record button.");
        const rec40=T("اتسجل: ","Recorded: ")+T("إعداد المصباح ","lamp configuration ")+cfgNames[b.ix||0]
          +T(" · زوايا "," · angles ")+cfg.rows.length+"/7"
          +T(" (0°: "," (0 deg: ")+(ex.has0?T("مسجل","recorded"):T("ناقص","missing"))+T("، 90°: ",", 90 deg: ")+(ex.has90?T("مسجل","recorded"):T("ناقص","missing"))+")"
          +T(" · أحكام "," · verdicts ")+ex.nV+"/3"
          +T(" · إعدادات مكتملة "," · completed configurations ")+done+"/3.";
        const nxt40=ex.ok?T("افتح لوحة الرسم واضغط زر الإنهاء.","Open the graph panel and press the finish button.")
          :(cfg.rows.length<7||!ex.has0||!ex.has90)?T("أكمل الزوايا السبع وبينها صفا 0° و90°.","Complete the seven angles, including the 0 and 90 degree rows.")
          :T("أكمل أحكام الشبكة الثلاثة من مهمة المرحلة 2.","Complete the three grid verdicts from the stage 2 task.");
        stx.textContent=step40+"\n"+rec40+"\n"+T("اللي جاي: ","Next: ")+nxt40;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintPl40Data(session);};
  session._pl40Paint=paintAll;
  const fitCfg=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    paintAll();
    const cc=pl40Cfg(b),ex=pl40Extract(cc);
    hint.textContent=T("ركّبت إعداد المصباح ","You fitted lamp configuration ")+cfgNames[ix]+T(": زواياه المسجلة "," : its recorded angles are ")+cc.rows.length+T(" وأحكامه "," and its verdicts ")+ex.nV+T(" من 3 محفوظة كما تركتها، وشدته عند صفر درجة تختلف عن غيره. بيانات الإعدادات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," of 3, preserved exactly as you left them, and its zero degree intensity differs from the others. The data of the other configurations are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#mzTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#mzTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state carries its pointer
     id, ends at pointerup or pointercancel, is never
     cancelled by a pointermove that reports no button held,
     and a stale drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*s)/2,oy=(r.height-640*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const angFrom=(p,cx,cy)=>{
    let raw=Math.atan2(p.x-cx,-(p.y-cy))*180/Math.PI;
    if(raw<-90)raw+=360;
    return Math.max(0,Math.min(90,Math.round(raw)));
  };
  /* The unclamped pointer angle, for the relative drags below
     (Round 5 drag audit): the discs turn by the pointer's travel
     from the grab point, never by its absolute angle. */
  const angRaw=(p,cx,cy)=>{
    let raw=Math.atan2(p.x-cx,-(p.y-cy))*180/Math.PI;
    if(raw<-90)raw+=360;
    return raw;
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitCfg(row);
      return;
    }
    if(p.x>=314&&p.x<=706&&p.y>=40&&p.y<=90){
      const k=p.y<65?"malus":"grid";
      if(k!==b.task){b.task=k;paintAll();}
      return;
    }
    if(p.x>=32&&p.x<=120&&p.y>=206&&p.y<=302){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("يعمل المصباح: الشعاع ومقياس الإضاءة يعملان الآن، ويمكنك القياس والتسجيل.","The lamp is on: the beam and the light meter now work, and you can measure and record.")
        :T("أُطفئ المصباح: لا شعاع ولا قراءة على المقياس، والتسجيل مرفوض حتى تشغّله من جديد. قراءاتك المسجلة محفوظة كما هي.","The lamp is off: no beam and no reading on the meter, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    if(p.y>=600&&p.y<=628){
      const vk=p.x>=196&&p.x<=360?"passes":p.x>=366&&p.x<=530?"partly":p.x>=536&&p.x<=700?"blocked":null;
      if(vk){b.verdictSel=vk;b.task="grid";b.sel="grid";paintAll();}
      return;
    }
    const dA=Math.hypot(p.x-430,p.y-262);
    if(dA<=95){
      drag={role:"ana",pid:e.pointerId,raw0:angRaw(p,430,262),startV:b.th};
      b.sel="ana";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=298&&p.x<=422&&p.y>=458&&p.y<=590){
      drag={role:"grid",pid:e.pointerId,raw0:angRaw(p,360,524),startV:b.gang};
      b.sel="grid";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyDrag(p);
    paintSoon();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    const cx=drag.role==="ana"?430:360,cy=drag.role==="ana"?262:524;
    let d=angRaw(p,cx,cy)-drag.raw0;
    if(d>180)d-=360;else if(d<-180)d+=360;
    const v=Math.max(0,Math.min(90,Math.round(drag.startV+d)));
    if(drag.role==="ana")b.th=v;else b.gang=v;
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#mzScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const d=up?1:-1;
    if(b.sel==="grid")b.gang=Math.max(0,Math.min(90,(b.gang||0)+d));
    else b.th=Math.max(0,Math.min(90,(b.th||0)+d));
    paintAll();
  });
  q("#mzRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const cfg=pl40Cfg(b);
    if(!b.power){hint.textContent=T("المصباح مطفأ: شغّله بضغط جسمه في المشهد أولًا، فمن غير ضوء لا قراءة ولا تسجيل.","The lamp is off: switch it on by tapping its body in the scene first; with no light there is no reading and no recording.");return;}
    if(b.task==="grid"){
      const g=b.gang||0;
      if(g!==0&&g!==45&&g!==90){hint.textContent=T("اتجاه الشبكة الواقف الآن "+g+"° ليس من الاتجاهات المعلنة: دوّر الشبكة بسحبها حتى تقف عند 0° أو 45° أو 90° بالضبط، فالأحكام تُسجَّل على الاتجاهات المعلنة وحدها.","The standing grid orientation of "+g+" degrees is not one of the stated orientations: rotate the grid by dragging it until it stands at exactly 0, 45 or 90 degrees, because verdicts are recorded on the stated orientations only.");return;}
      if(!b.verdictSel){hint.textContent=T("اختر حكمك أولًا من أزرار الأحكام تحت المشهد: يمر، يمر جزئيًا، أو محجوب، واحكم من قراءة المستقبِل لا من شكل الشبكة.","Choose your verdict first on the verdict pads below the scene: passes, partly passes, or blocked, and judge from the receiver reading, not from the look of the grid.");return;}
      cfg.verdicts[g]={v:b.verdictSel,T:polTrans(b)};
      paintAll();
      hint.textContent=T("سُجّل حكمك على اتجاه "+g+"° لهذا الإعداد. دوّر الشبكة إلى الاتجاه المعلن التالي واحكم من جديد من المستقبِل.","Your verdict on the "+g+" degree orientation is recorded for this configuration. Rotate the grid to the next stated orientation and judge again from the receiver.");
      return;
    }
    const th=b.th||0;
    const row={th:th,I:polI(cfg,th)};
    const ix=cfg.rows.findIndex(r=>r.th===row.th);
    if(ix>=0)cfg.rows.splice(ix,1,row);else cfg.rows.push(row);
    cfg.rows.sort((x,y)=>x.th-y.th);
    paintAll();
    hint.textContent=T("سُجّلت الزاوية "+th+"° وقراءتها "+row.I+" لوكس في جدول هذا الإعداد. دوّر المحلّل بسحب قرصه إلى زاوية جديدة وكرر، موزّعًا زواياك على المدى كله حتى 90°.","The angle of "+th+" degrees and its reading of "+row.I+" lux are recorded in the table of this configuration. Rotate the analyzer by dragging its disc to a new angle and repeat, spreading your angles over the whole range up to 90 degrees.");
  };
  paintAll();
}
function paintPl40Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#mzTblPanel"),pD=stage.querySelector("#mzData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.cfgs))return;
  const cfg=pl40Cfg(b),ex=pl40Extract(cfg),rows=cfg.rows;
  const cfgNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول إعداد المصباح ","Table of lamp configuration ")}<b>Configuration ${cfgNames[b.ix||0]}</b>${T(". كل صف يُختم بالزاوية التي وقف عندها قرص المحلّل فعلًا وقراءة مقياس الإضاءة عندها، وكل حكم يُختم بقراءة المستقبِل عند اتجاهه. شدة هذا الإعداد عند صفر درجة غير معلنة، والاستخراج يقارن ميل خطك بالشدة التي قرأتها أنت عند صفر درجة."," . Every row is stamped with the angle the analyzer disc actually stood at and the light meter reading there, and every verdict is stamped with the receiver reading at its orientation. The zero degree intensity of this configuration is unstated, and the extraction compares the slope of your line with the intensity you yourself read at zero degrees.")}</p>`;
  if(rows.length){
    const body=rows.map((r,i)=>{const c=Math.cos(r.th*Math.PI/180);return `<tr><td dir="ltr">${r.th}</td><td dir="ltr">${(c*c).toFixed(3)}</td><td dir="ltr">${r.I}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-mzdel="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("");
    th+=`<h3 style="margin-top:14px">${T("المرحلة 1: زوايا المحلّل وشداتها","Stage 1: analyzer angles and their intensities")}</h3>
    <table class="tt"><thead><tr><th>${T("زاوية المحلّل θ (درجة)","Analyzer angle θ (deg)")}</th><th>${T("cos²θ","cos²θ")}</th><th>${T("الشدة I (لوكس)","Intensity I (lux)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا زوايا مسجلة بعد لهذا الإعداد: شغّل المصباح، ودوّر المحلّل بسحب قرصه إلى زاوية، واضغط زر التسجيل.","No angles recorded yet for this configuration: switch the lamp on, rotate the analyzer by dragging its disc to an angle, and press the record button.")}</p>`;
  }
  const vKeys=Object.keys(cfg.verdicts);
  if(vKeys.length){
    const vbody=vKeys.map(k=>{
      const g=+k,rec=cfg.verdicts[g];
      return `<tr><td>${g===0?T("الأسلاك رأسية 0°","Wires vertical 0°"):g===45?T("الأسلاك عند 45°","Wires at 45°"):T("الأسلاك أفقية 90°","Wires horizontal 90°")}</td><td dir="ltr">${rec.T.toFixed(2)}</td><td>${LANG==="en"?LAB_PZ.verdicts[rec.v].en:LAB_PZ.verdicts[rec.v].ar}</td></tr>`;
    }).join("");
    th+=`<h3 style="margin-top:14px">${T("المرحلة 2: أحكام شبكة الميكروويف","Stage 2: microwave grid verdicts")}</h3>
    <table class="tt"><thead><tr><th>${T("اتجاه الشبكة","Grid orientation")}</th><th>${T("قراءة المستقبِل (نسبية)","Receiver reading (relative)")}</th><th>${T("حكمك","Your verdict")}</th></tr></thead><tbody>${vbody}</tbody></table>`;
  }
  if((rows.length||vKeys.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="mzClearCfg" style="margin-top:8px;min-height:44px">${T("مسح زوايا هذا الإعداد وأحكامه والبدء من جديد","Clear the angles and verdicts of this configuration and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-mzdel]").forEach(x=>{x.onclick=()=>{cfg.rows.splice(+x.dataset.mzdel,1);if(session._pl40Paint)session._pl40Paint();};});
  const clrC=pT.querySelector("#mzClearCfg");
  if(clrC)clrC.onclick=()=>{cfg.rows=[];cfg.verdicts={};if(session._pl40Paint)session._pl40Paint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Configuration ${cfgNames[b.ix||0]}${T(" : الشدة مقابل مربع جيب تمام الزاوية، وأحكام الشبكة الثلاثة"," : intensity against cos squared of the angle, and the three grid verdicts")}</h3>`;
  const pts=rows.map(r=>{const c=Math.cos(r.th*Math.PI/180);return{x:c*c,y:r.I};});
  if(rows.length>=2&&ex.fit){
    out+=labPlot12(pts,{prefix:"pl40G",aria:T("رسم شدة الإضاءة مقابل جيب تمام الزاوية مربعًا من قراءاتك مع خط أفضل مطابقة","Graph of intensity against cos squared of the angle from your readings with the best fit line"),xTitle:"cos²θ",yTitle:T("الشدة I (لوكس)","Intensity I (lux)"),zeroX:true,zeroY:true,fit:ex.fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
    out+=`<p class="lab-eq" dir="ltr">I = ${ex.fit.slope.toFixed(1)} · cos²θ ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(1)}</p>`;
  }else if(rows.length>=2){
    out+=labPlot12(pts,{prefix:"pl40G",aria:T("رسم شدة الإضاءة مقابل جيب تمام الزاوية مربعًا من قراءاتك","Graph of intensity against cos squared of the angle from your readings"),xTitle:"cos²θ",yTitle:T("الشدة I (لوكس)","Intensity I (lux)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا بعد: أكمل الزوايا المطلوبة وراجع الجدول.","The current readings do not give a usable extraction line yet: complete the required angles and review the table.")}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(rows.length<7)miss.push(T("زوايا مسجلة في المرحلة 1: "+rows.length+" من 7","recorded stage 1 angles: "+rows.length+" of 7"));
    if(!ex.has0)miss.push(T("صف الزاوية 0° نفسه","the 0 degree row itself"));
    if(!ex.has90)miss.push(T("صف الزاوية 90° نفسه (فحص التعامد)","the 90 degree row itself (the crossed check)"));
    if(ex.nV<3)miss.push(T("أحكام المرحلة 2: "+ex.nV+" من 3","stage 2 verdicts: "+ex.nV+" of 3"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل بيانات هذا الإعداد. الناقص الآن: ","The extraction unlocks when the data of this configuration is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  const I0row=rows.find(r=>r.th===0),I90row=rows.find(r=>r.th===90);
  const vRows=[0,45,90].map(g=>{
    const rec=cfg.verdicts[g],ok=rec&&rec.v===LAB_PZ.correct[g];
    return `<div class="lab-xrow"><span>${g===0?T("الأسلاك رأسية 0°: حكمت ","Wires vertical 0°: you judged "):g===45?T("الأسلاك عند 45°: حكمت ","Wires at 45°: you judged "):T("الأسلاك أفقية 90°: حكمت ","Wires horizontal 90°: you judged ")}${rec?(LANG==="en"?LAB_PZ.verdicts[rec.v].en:LAB_PZ.verdicts[rec.v].ar):""}</span><b>${ok?T("صحيح","Correct"):T("غير صحيح","Not correct")}</b></div>`;
  }).join("");
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خطك، وهو I0 المستخرج من الرسم","Slope of your line, your extracted I0")}</span><b dir="ltr">${ex.fit.slope.toFixed(1)} lux</b></div>
     <div class="lab-xrow"><span>${T("الشدة التي قرأتها أنت عند 0°","The intensity you yourself read at 0°")}</span><b dir="ltr">${I0row.I} lux</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق بين الميل وقراءتك عند الصفر","Percentage difference between the slope and your zero reading")}</span><b dir="ltr">${ex.pctDiff.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("فحص التعامد: قراءتك عند 90°","Crossed check: your reading at 90°")}</span><b dir="ltr">${I90row.I} lux</b></div>
     ${vRows}
     <div class="lab-xrow"><span>${T("أحكام المرحلة 2 الصحيحة","Correct stage 2 verdicts")}</span><b dir="ltr">${ex.correct} / 3</b></div>
   </div>
   <button class="btn primary block" id="mzFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.cfgs.map((cc,i2)=>{
    const e2=pl40Extract(cc);
    return "Configuration "+cfgNames[i2]+": "+(e2.ok?T("مكتمل، ميله ","complete, its slope ")+e2.fit.slope.toFixed(1)+" lux":T("زوايا ","angles ")+cc.rows.length+"/7"+T(" وأحكام "," and verdicts ")+Object.keys(cc.verdicts).length+"/3");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الإعدادات: ","Configurations progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#mzFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const fit=ex.fit;
    const explain=T(
      "تحققت من قانون مالوس بنفسك على إعداد المصباح "+cfgNames[b.ix||0]+": دوّرت المحلّل بسحب قرصه بيدك من 0 إلى 90 درجة وسجّلت الشدة على مقياس الإضاءة عند "+AR(rows.length)+" زاوية، فرسم شدتك مقابل مربع جيب تمام الزاوية استقام على خط ميله "+AR(fit.slope.toFixed(1))+" لوكس، وهو I0 المستخرج من الرسم، مقابل الشدة التي قرأتها أنت بنفسك عند صفر درجة "+AR(I0row.I)+" لوكس، بنسبة فرق "+AR(ex.pctDiff.toFixed(1))+"٪ فقط. وجاءت قراءتك عند 90 درجة "+AR(I90row.I)+" لوكس، وهو فحص التعامد: حين يتعامد محورا المستقطِب والمحلّل لا يمر ضوء يذكر. وفي المرحلة الثانية حكمت على اتجاهات الشبكة الثلاثة فأصبت "+AR(ex.correct)+" من 3: الأسلاك الموازية للمجال الكهربائي تحجب الموجة، والعمودية عليه تمرّرها، وعند 45 درجة يمر نصف القدرة. الدرس: الاستقطاب خاصية الموجة المستعرضة نفسها، والشدة تتبع مربع سعة المركبة النافذة لا السعة نفسها.",
      "You verified Malus's law yourself on lamp configuration "+cfgNames[b.ix||0]+": you turned the analyzer by dragging its disc by hand from 0 to 90 degrees and recorded the intensity on the light meter at "+rows.length+" angles, and your graph of intensity against cos squared of the angle straightened onto a line of slope "+fit.slope.toFixed(1)+" lux, your extracted I0, against the intensity you yourself read at zero degrees, "+I0row.I+" lux, a difference of only "+ex.pctDiff.toFixed(1)+"%. Your reading at 90 degrees came out as "+I90row.I+" lux, the crossed check: when the axes of polarizer and analyzer are crossed, practically no light passes. In stage 2 you judged the three grid orientations and got "+ex.correct+" of 3 right: wires parallel to the electric field block the wave, wires across it pass it, and at 45 degrees half the power passes. The lesson: polarization is a property of the transverse wave itself, and the intensity follows the square of the transmitted amplitude component, not the amplitude itself.");
    completeExp(session.exp,ex.score,explain);
    if(session._pl40Paint)session._pl40Paint();
  };
}

/* ---------- Exp 40 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[40]=buildPl40Bench;
window.ORB_LAB_40={meta:{id:40,engine:"1.0"},
  mount:function(session){return buildPl40Bench(session);},
  paintData:function(session){return paintPl40Data(session);},
  extract:pl40Extract,cfg:pl40Cfg,scene:pl40SceneInner,
  intensity:polI,disc:polDisc,trans:polTrans,PZ:LAB_PZ};
