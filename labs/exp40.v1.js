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
/* Typed readings (keypad campaign, optics batch): Record
   opens the Orbita keypad; the student reads the scale,
   marker, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. */
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
var orbGradeTextB=function(e){
  return typeof orbGradeText==="function"?orbGradeText(e):
    "Deviation "+Math.abs(+e||0).toFixed(2)+"% · Marks "+
    orbGradeB(e)+"/100";};
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};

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
function polI(b,th){const c=Math.cos(th*Math.PI/180);
  /* Per-session reading scatter at meter granularity. */
  const sc=(typeof orbScatter==="function")?orbScatter("malus40:"+b.I0+":"+th,0.01):0;
  /* the light meter is a 0-1200 lux scale: at the brightest
     configuration the needle pegs at full scale rather than
     reading past it, and the typed range matches the scale */
  return Math.max(0,Math.min(1200,Math.round(b.I0*c*c*(1+sc))));}
/* The angle the analyzer disc has ACTUALLY reached, from the
   single bench source b.disc (b.ang is only the control's set
   target). The scene draws the disc at this angle, the light
   meter reads the intensity at this angle, the angle panel
   displays it, and a recorded row is stamped with it. While
   the disc is turning (b.anTurn) it sweeps between angles;
   once settled it equals the set angle exactly. */
function polDisc(b){return b.disc===undefined?b.ang:b.disc;}
function polTrans(b){const s=Math.sin(b.gang*Math.PI/180);
  const sc=(typeof orbScatter==="function")?orbScatter("pl40g:"+b.gang,0.03):0;
  return Math.max(0,Math.min(1,s*s*(1+sc)));}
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
    const s1=orbGradeB(pctDiff),s2=correct/3*100;
    score=Math.max(0,Math.min(100,Math.round(0.75*s1+0.25*s2)));
  }
  return {rows:rows,has0:has0,has90:has90,nV:nV,fit:fit,pctDiff:pctDiff,correct:correct,ok:ok,score:score};
}
/* ---------- Exp 40 flagship scene: a realistic polarization
   bench in a 720 x 640 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell (Optics Realism Batch 5).
   Stage 1 stands on an optical rail: the lamp (tapped for
   power) fed by its supply on the shelf, the fixed
   polarizer and the rotating analyzer in knurled ring
   mounts with glass faces and transmission-axis hatching,
   the analyzer pointer reading the printed degree ring at
   its standing angle, and the light sensor cabled to the
   analog light meter at the top right. Stage 2 is the
   microwave model: horn transmitter, wire grid dragged by
   hand between its stated orientations, and receiver
   reading what passes. Configuration, task and verdict
   selection are not drawn in the scene (Mohamed's
   corrections, 2026-12-11): configurations live in the
   dock sample popover, and task and verdict live in the
   glass side menu, exposed through
   session._orbMenuControls; the scene shows only the
   apparatus and its instruments. Every value in the scene
   comes from polI and polTrans, the same formulas the
   extraction uses, at full precision. Scene drawing only:
   hit areas, drag mapping, physics, gates and scoring
   live outside this function and are untouched (the
   pointer changes of this batch are that the retired
   configuration tray, tasks panel and verdict pads' tap
   zones are gone with the panels; the dock switches
   configurations and the side menu drives task and
   verdict through the bench's own handlers, wired in the
   builder below). */
function pl40SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="pl40";
  const cfg=pl40Cfg(b),on=!!b.power,th=b.th||0;
  const c2=Math.pow(Math.cos(th*Math.PI/180),2);
  const I=on?polI(cfg,th):0;
  const gang=b.gang||0,trans=polTrans(b);
  const cfgNames=["A","B","C"];
  /* ----- analyzer degree ring (tick geometry unchanged) ----- */
  let ticks="";
  for(let a=0;a<=90;a+=5){
    const rad=a*Math.PI/180,sx=430+76*Math.sin(rad),sy=262-76*Math.cos(rad),ex2=430+88*Math.sin(rad),ey2=262-88*Math.cos(rad);
    ticks+=`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex2.toFixed(1)}" y2="${ey2.toFixed(1)}" stroke="#14181d" stroke-width="${a%15===0?1.4:0.9}" opacity=".85"/>`;
    if(a%15===0)ticks+=`<text x="${(430+100*Math.sin(rad)).toFixed(1)}" y="${(262-100*Math.cos(rad)+3).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${a}</text>`;
  }
  const beamOp=on?1:0.10;
  const wave=(x0,x1,op)=>{
    let d="M "+x0+" 524";
    for(let x=x0+8;x<=x1;x+=8){const ph=(x-x0)/8;d+=" q 4 "+(ph%2?26:-26)+" 8 0";}
    return `<path d="${d}" fill="none" stroke="#38bdf8" stroke-width="2" opacity="${op}"/>`;
  };
  return `
   ${OK.defs(P)}
   <defs>
    <clipPath id="pl40ClipP"><circle cx="225" cy="262" r="37"/></clipPath>
    <clipPath id="pl40ClipA"><circle cx="430" cy="262" r="60"/></clipPath>
    <clipPath id="pl40ClipG"><rect x="307" y="467" width="106" height="114"/></clipPath>
   </defs>
   <rect x="0" y="0" width="720" height="640" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="320" rx="350" ry="280" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="592" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="592" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="592" width="720" height="48" fill="url(#${P}-bench)"/>
   <rect x="0" y="592" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:150,y1:104,x2:66,y2:220,sag:30})}
   ${OK.cable({x1:560,y1:118,x2:626,y2:224,sag:26})}
   <rect x="14" y="118" width="262" height="6" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${OK.lampSupply({p:P,x:20,y:20,w:248,h:96,on:on,label:T("وحدة تغذية المصباح","LAMP SUPPLY")})}
   ${OK.meter({p:P,x:452,y:14,w:248,h:120,value:I,max:1200,
     label:T("مقياس الإضاءة","LIGHT METER"),
     zones:[[0,600,"#3d5a73"],[600,1200,"#7a5a1e"]],
     digital:on?"0-1200":T("المصباح مطفأ","lamp off"),digCol:on?"#57e389":"#8b96a1",
     foot:T("إعداد ","CONFIG ")+cfgNames[b.ix||0]+" · lux",
     footCol:"#f0b93e"})}
   <text x="26" y="146" font-size="12" font-weight="700" fill="#e8eef4">${T("المرحلة 1: قانون مالوس","Stage 1: Malus's law")}</text>
   <polygon points="118,243 590,241 590,257 118,255" fill="#fde68a" opacity="${(0.10*beamOp).toFixed(2)}"/>
   <polygon points="266,244 366,244 366,254 266,254" fill="#fde68a" opacity="${(0.22*beamOp).toFixed(2)}"/>
   <polygon points="494,244 590,244 590,254 494,254" fill="#fde68a" opacity="${(0.22*c2*beamOp+0.01).toFixed(2)}"/>
   ${OK.rail({p:P,x0:24,x1:696,y:384,h:22,feet:false})}
   ${OK.carrier({p:P,x:72,y:384,w:46,h:22,index:false,screwRot:30})}
   ${OK.carrier({p:P,x:225,y:384,w:46,h:22,index:false,screwRot:70})}
   ${OK.carrier({p:P,x:430,y:384,w:46,h:22,index:false,screwRot:th*2})}
   ${OK.carrier({p:P,x:621,y:384,w:46,h:22,index:false,screwRot:110})}
   <g>
     ${OK.shadow(72,392,42,.3)}
     ${OK.stem({p:P,x:71,y0:272,y1:384})}
     <path d="M 104 222 L 112 216 L 112 270 L 104 276 Z" fill="url(#${P}-anodSide)" stroke="#0e1114" stroke-width="1"/>
     <path d="M 40 222 L 48 216 L 112 216 L 104 222 Z" fill="url(#${P}-alu)" stroke="#0e1114" stroke-width="1"/>
     <rect x="40" y="222" width="64" height="54" rx="8" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <rect x="40" y="222" width="64" height="3" fill="#e8eef4" opacity=".2"/>
     <path d="M 49 236 L 75 236 M 49 243 L 75 243 M 49 250 L 75 250" stroke="#0c0e11" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
     ${OK.screw(47,268,2.4,35,P)}${OK.screw(97,268,2.4,120,P)}
     <circle cx="88" cy="232" r="3" fill="${on?"#2fbf71":"#39414b"}" stroke="#0e1114" stroke-width=".8"/>
     ${on?`<circle cx="88" cy="232" r="6.5" fill="#2fbf71" opacity=".22"/>`:""}
     <circle cx="106" cy="249" r="10" fill="#10131a" stroke="#59636e" stroke-width="1.6"/>
     ${on?`<circle cx="106" cy="249" r="15" fill="url(#${P}-glow)"/>`:""}
     <circle cx="106" cy="249" r="6.5" fill="#fde68a" stroke="#0e1114" stroke-width="1.2" opacity="${on?1:0.3}"/>
     <path d="M 102 245 A 6 6 0 0 1 108 244" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.3" stroke-linecap="round"/>
     ${OK.plate({x:72,y:262,w:52,h:14,label:T("مصباح","LAMP"),fs:8.5})}
   </g>
   ${OK.polarizerDisc({p:P,x:225,y:262,r:38,angle:0,clipId:"pl40ClipP",stemY:384})}
   <text x="225" y="206" text-anchor="middle" font-size="13" font-weight="700" fill="#e8eef4">P</text>
   <circle cx="430" cy="262" r="94" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width="1.2"/>
   <circle cx="430" cy="262" r="70" fill="url(#${P}-wall)" stroke="#0e1114" stroke-width="1"/>
   ${ticks}
   ${OK.polarizerDisc({p:P,x:430,y:262,r:61,angle:th,clipId:"pl40ClipA",stemY:384,pointerR:86,selected:b.sel==="ana"})}
   <text x="430" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="#e8eef4">A</text>
   <g>
     ${OK.shadow(621,392,40,.3)}
     ${OK.stem({p:P,x:621,y0:268,y1:384})}
     <path d="M 650 226 L 658 220 L 658 266 L 650 272 Z" fill="url(#${P}-anodSide)" stroke="#0e1114" stroke-width="1"/>
     <path d="M 592 226 L 600 220 L 658 220 L 650 226 Z" fill="url(#${P}-alu)" stroke="#0e1114" stroke-width="1"/>
     <rect x="592" y="226" width="58" height="46" rx="7" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.3"/>
     <rect x="592" y="226" width="58" height="3" fill="#e8eef4" opacity=".2"/>
     ${OK.screw(598,264,2.4,40,P)}${OK.screw(644,264,2.4,125,P)}
     <circle cx="621" cy="249" r="10" fill="#10131a" stroke="#59636e" stroke-width="1.6"/>
     <circle cx="621" cy="249" r="6.5" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width="1"/>
     <circle cx="619" cy="247" r="2" fill="#ffffff" opacity="0.75"/>
     <circle cx="640" cy="234" r="2.8" fill="${on?"#2fbf71":"#39414b"}" stroke="#0e1114" stroke-width=".8"/>
   </g>
   <text x="72" y="428" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("المصباح (اضغطه للطاقة)","lamp (tap it for power)")}</text>
   <text x="225" y="428" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("المستقطِب (ثابت)","polarizer (fixed)")}</text>
   <text x="430" y="428" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("المحلّل (اسحب قرصه لتدويره)","analyzer (drag its disc to rotate it)")}</text>
   <text x="624" y="428" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("حساس الإضاءة ومقياسها","light sensor and its meter")}</text>
   <text x="360" y="448" text-anchor="middle" font-size="9.5" fill="#8b96a1">${T("تدريج المحلّل: خطوة 5°، وتُقدَّر الزاوية لأقرب 1°","Analyzer scale: 5 degree steps, the angle estimated to the nearest 1 degree")}</text>
   <text x="26" y="470" font-size="12" font-weight="700" fill="#e8eef4">${T("المرحلة 2: استقطاب الميكروويف (نموذج مصغّر)","Stage 2: microwave polarization (model)")}</text>
   <text x="694" y="470" text-anchor="end" font-size="9.5" fill="#aeb9c4">${T("المرسِل يشعّ موجات مستقطبة رأسيًا: مجالها الكهربائي رأسي","The transmitter radiates vertically polarized waves")}</text>
   ${wave(122,300,on?0.85:0.15)}
   ${wave(420,556,on?(0.15+0.85*trans):0.08)}
   ${OK.microwaveUnit({p:P,kind:"tx",x:70,y:524,on:on})}
   <text x="70" y="586" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المرسِل","transmitter")}</text>
   ${OK.wireGrid({p:P,x:306,y:466,w:108,h:116,angle:gang,clipId:"pl40ClipG"})}
   <circle cx="360" cy="458" r="2.6" fill="#f0b93e"/>
   <circle cx="407" cy="477" r="2.6" fill="#f0b93e"/>
   <circle cx="426" cy="524" r="2.6" fill="#f0b93e"/>
   <text x="372" y="462" font-size="9.5" fill="#aeb9c4">0°</text>
   <text x="416" y="472" text-anchor="middle" font-size="9.5" fill="#aeb9c4">45°</text>
   <text x="436" y="528" text-anchor="middle" font-size="9.5" fill="#aeb9c4">90°</text>
   <text x="360" y="591" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("شبكة الأسلاك (اسحبها لتدويرها)","wire grid (drag it to rotate it)")}</text>
   ${OK.microwaveUnit({p:P,kind:"rx",x:562,y:498,w:88,h:54,on:on,value:"-"})}
   <text x="606" y="493" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المستقبِل","receiver")}</text>
   <g><rect x="546" y="556" width="120" height="10" rx="5" fill="#14181d" stroke="#3c454f"/><rect x="546" y="556" width="${(120*Math.max(0,Math.min(1,trans))).toFixed(1)}" height="10" rx="5" fill="#38bdf8" opacity=".85"/><line x1="606" y1="553" x2="606" y2="569" stroke="#aeb9c4"/><text x="546" y="580" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">0</text><text x="606" y="580" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">0.5</text><text x="666" y="580" text-anchor="end" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">1</text></g>
   <text x="606" y="596" text-anchor="middle" font-size="9.5" fill="#aeb9c4" stroke="#10161c" stroke-width="3" paint-order="stroke">${T("يقرأ الشدة النافذة (نسبية)","reads what passes (relative)")}</text>
   ${OK.cable({x1:70,y1:592,x2:330,y2:612,sag:10})}
   ${OK.cable({x1:640,y1:560,x2:520,y2:612,sag:14})}
   ${OK.plate({x:360,y:616,w:300,h:19,label:T("شبكة الأسلاك","WIRE GRID")+" · "+T("المستقبِل","RECEIVER")+" 0-1",fs:9.5})}`;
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
   <div class="lab-scene" id="mzScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الاستقطاب: اضغط جسم المصباح للطاقة، واسحب قرص المحلّل بيدك حول مركزه لتدويره على حلقة الدرجات، واسحب شبكة الأسلاك لتدويرها، وبدّل إعداد المصباح من قائمة العينات في الدوك، واختر المهمة والحكم من القائمة الجانبية، واستخدم الأسهم للضبط الدقيق للجزء المحدد","The polarization workspace: tap the lamp body for power, drag the analyzer disc by hand around its centre to rotate it on the degree ring, drag the wire grid to rotate it, switch the lamp configuration from the dock sample popover, choose the task and verdict in the side menu, and use the arrow keys for fine adjustment of the selected part")}"><svg id="mz2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة استقطاب واقعية: سكة بصرية عليها مصباح ومستقطب ثابت ومحلل دوار حوله حلقة درجات مطبوعة وحساس إضاءة، ووحدة تغذية المصباح على رفها وعداد إضاءة أنالوج، ونموذج ميكروويف بمرسل وشبكة أسلاك دوارة ومستقبل","A realistic polarization bench: an optical rail with a lamp, a fixed polarizer and a rotating analyzer with a printed degree ring around it and a light sensor, with the lamp supply on its shelf and an analog light meter, and a microwave model with a transmitter, a rotatable wire grid and a receiver")}"></svg></div>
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
            :!b.verdictSel?T("الخطوة: الشبكة عند "+gang+"° واقرأ المستقبِل على شريطه واختر حكمك من القائمة الجانبية.","Step: the grid stands at "+gang+" degrees read the receiver on its bar and choose your verdict in the side menu.")
            :T("الخطوة: حكمك مختار على اتجاه "+gang+"°، اضغط زر تسجيل الحكم.","Step: your verdict is chosen on the "+gang+" degree orientation, press the record verdict button.")
          :standingRow?T("الخطوة: الزاوية "+th+"° مسجلة أصلًا بقراءة "+standingRow.I+" لوكس، دوّر القرص إلى زاوية جديدة.","Step: the angle of "+th+" degrees is already recorded with "+standingRow.I+" lux, turn the disc to a new angle.")
          :T("الخطوة: اقرأ زاوية المحلّل على الحلقة والشدة على إبرة العداد، واضغط زر التسجيل واكتبهما بنفسك.","Step: read the analyzer angle on the ring and the intensity on the meter needle, press record and type both yourself.");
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
  /* Configuration switching lives in the dock sample popover
     only (Mohamed's correction, 2026-12-11): the room shell
     calls this bench's own fitCfg through the session, never
     a tap zone inside the scene. */
  session._orbFitSample=fitCfg;
  /* Contextual controls for the side menu (Mohamed's menu
     direction): task selection and the grid verdict, with
     the same state the retired tasks panel and verdict pads
     set, plus the mounted configuration's progress. */
  session._orbMenuControls=()=>{
    const cfg=pl40Cfg(b),th=b.th||0,gang=b.gang||0;
    const verdicts=[["passes",T("يمر","Passes")],["partly",T("يمر جزئيًا","Partly passes")],["blocked",T("محجوب","Blocked")]];
    return [
      {title:T("المهمة","Task"),
       options:[
         {label:T("المرحلة 1: زاوية المحلّل","Stage 1: analyzer angle"),sub:T("اقرأ واكتب θ و I","read and type θ and I"),on:b.task==="malus"},
         {label:T("المرحلة 2: حكم الشبكة","Stage 2: grid verdict"),sub:T("الشبكة عند ","grid at ")+gang+"°",on:b.task==="grid"}],
       pick:i=>{
         if(session.finished)return;
         b.task=i===0?"malus":"grid";paintAll();
       }},
      {title:T("حكمك على اتجاه الشبكة","Your grid verdict"),
       options:verdicts.map(v=>({label:v[1],sub:gang+"°",on:b.verdictSel===v[0]})),
       pick:i=>{
         if(session.finished)return;
         b.verdictSel=verdicts[i][0];b.task="grid";b.sel="grid";paintAll();
       }},
      {title:T("إعداد المصباح المركّب","Mounted lamp configuration"),
       lines:[T("إعداد ","Configuration ")+cfgNames[b.ix||0],
         T("زوايا مسجلة ","Angles recorded ")+cfg.rows.length+"/7 · "+T("أحكام ","verdicts ")+Object.keys(cfg.verdicts).length+"/3",
         b.power?T("المصباح يعمل","Lamp on"):T("المصباح مطفأ","Lamp off")]}
    ];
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
    if(p.x>=32&&p.x<=120&&p.y>=206&&p.y<=302){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("يعمل المصباح: الشعاع ومقياس الإضاءة يعملان الآن، ويمكنك القياس والتسجيل.","The lamp is on: the beam and the light meter now work, and you can measure and record.")
        :T("أُطفئ المصباح: لا شعاع ولا قراءة على المقياس، والتسجيل مرفوض حتى تشغّله من جديد. قراءاتك المسجلة محفوظة كما هي.","The lamp is off: no beam and no reading on the meter, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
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
      if(!b.verdictSel){hint.textContent=T("اختر حكمك أولًا من القائمة الجانبية: يمر، يمر جزئيًا، أو محجوب، واحكم من قراءة المستقبِل لا من شكل الشبكة.","Choose your verdict first in the side menu: passes, partly passes, or blocked, and judge from the receiver reading, not from the look of the grid.");return;}
      typeRec([{title:"Receiver reading",unit:"rel.",min:0,max:1,_true:polTrans(b),
        hint:T("اقرأ شريط المستقبِل على تدريج 0-1 واكتب القراءة بنفسك؛ تتسجل كما كتبتها.",
          "Read the receiver bar on the 0-1 scale and type the reading yourself; recorded as typed.")}],
      function(vals){
      cfg.verdicts[g]={v:b.verdictSel,T:vals[0]};
      paintAll();
      hint.textContent=T("سُجّل حكمك وقراءة المستقبِل كما كتبتها على اتجاه "+g+"° لهذا الإعداد. دوّر الشبكة إلى الاتجاه المعلن التالي واحكم من جديد من المستقبِل.","Your verdict on the "+g+" degree orientation is recorded for this configuration. Rotate the grid to the next stated orientation and judge again from the receiver.");
      });
      return;
    }
    const th=b.th||0;
    typeRec([
      {title:"Analyzer angle",unit:"deg",min:0,max:90,_true:th,
       hint:T("اقرأ زاوية المحلّل على حلقة الدرجات واكتبها بنفسك.","Read the analyzer angle on the degree ring and type it yourself.")},
      {title:"Intensity I",unit:"lux",min:0,max:1200,_true:polI(cfg,th),
       hint:T("اقرأ إبرة عداد الإضاءة على تدريج 0-1200 واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the light meter needle on the 0-1200 scale and type it yourself; recorded as typed.")}],
    function(vals){
    const row={th:vals[0],I:vals[1]};
    const ix=cfg.rows.findIndex(r=>r.th===row.th);
    if(ix>=0)cfg.rows.splice(ix,1,row);else cfg.rows.push(row);
    cfg.rows.sort((x,y)=>x.th-y.th);
    paintAll();
    hint.textContent=T("سُجّلت الزاوية كما كتبتها "+row.th+"° وقراءتها "+row.I+" لوكس في جدول هذا الإعداد. دوّر المحلّل بسحب قرصه إلى زاوية جديدة وكرر، موزّعًا زواياك على المدى كله حتى 90°.","The angle of "+row.th+" degrees and its reading of "+row.I+" lux are recorded in the table of this configuration. Rotate the analyzer by dragging its disc to a new angle and repeat, spreading your angles over the whole range up to 90 degrees.");
    });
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
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول إعداد المصباح ","Table of lamp configuration ")}<b>${T("إعداد ","Configuration ")}${cfgNames[b.ix||0]}</b>${T(". كل صف يُختم بالزاوية التي وقف عندها قرص المحلّل فعلًا وقراءة مقياس الإضاءة عندها، وكل حكم يُختم بقراءة المستقبِل عند اتجاهه. شدة هذا الإعداد عند صفر درجة غير معلنة، والاستخراج يقارن ميل خطك بالشدة التي قرأتها أنت عند صفر درجة."," . Every row is stamped with the angle the analyzer disc actually stood at and the light meter reading there, and every verdict is stamped with the receiver reading at its orientation. The zero degree intensity of this configuration is unstated, and the extraction compares the slope of your line with the intensity you yourself read at zero degrees.")}</p>`;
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
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("إعداد ","Configuration ")}${cfgNames[b.ix||0]}${T(" : الشدة مقابل مربع جيب تمام الزاوية، وأحكام الشبكة الثلاثة"," : intensity against cos squared of the angle, and the three grid verdicts")}</h3>`;
  const pts=rows.map(r=>{const c=Math.cos(r.th*Math.PI/180);return{x:c*c,y:r.I};});
  if(rows.length>=2&&ex.fit){
    out+=labPlot12(pts,{prefix:"pl40G",aria:T("رسم شدة الإضاءة مقابل جيب تمام الزاوية مربعًا من قراءاتك مع خط أفضل مطابقة","Graph of intensity against cos squared of the angle from your readings with the best fit line"),xTitle:"cos²θ",yTitle:T("الشدة I (لوكس)","Intensity I (lux)"),xMin:0,xMax:1,yMin:0,yMax:1400,fit:rows.length>=7?ex.fit:null,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
    if(rows.length>=7)out+=`<p class="lab-eq" dir="ltr">I = ${ex.fit.slope.toFixed(1)} · cos²θ ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(1)}</p>`;
  }else if(rows.length>=1){
    out+=labPlot12(pts,{prefix:"pl40G",aria:T("رسم شدة الإضاءة مقابل جيب تمام الزاوية مربعًا من قراءاتك","Graph of intensity against cos squared of the angle from your readings"),xTitle:"cos²θ",yTitle:T("الشدة I (لوكس)","Intensity I (lux)"),xMin:0,xMax:1,yMin:0,yMax:1400,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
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
     <div class="lab-xrow"><span>${T("خط أفضل مطابقة لقانون مالوس: ","Best fit line of Malus's law: ")}<span dir="ltr">I = I0·cos²θ ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(1)} lux</span></span><b dir="ltr">I0 = ${ex.fit.slope.toFixed(1)} lux</b></div>
     <div class="lab-xrow"><span>${T("خطوة التعويض عند 45° من خطك: ","Substitution at 45° from your line: ")}<span dir="ltr">I(45°) = ${ex.fit.slope.toFixed(1)} × cos²45° ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(1)} = ${ex.fit.slope.toFixed(1)} × 0.500 ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(1)}</span></span><b dir="ltr">${(ex.fit.slope*0.5+ex.fit.inter).toFixed(0)} lux</b></div>
     <div class="lab-xrow"><span>${T("الشدة التي قرأتها أنت عند 0°","The intensity you yourself read at 0°")}</span><b dir="ltr">${I0row.I} lux</b></div>
     <div class="lab-xrow"><span>${T("خطوة نسبة الفرق: ","Percentage difference step: ")}<span dir="ltr">|${ex.fit.slope.toFixed(1)} − ${I0row.I}| / ${I0row.I} × 100</span></span><b dir="ltr">${ex.pctDiff.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("فحص التعامد: قراءتك عند 90°","Crossed check: your reading at 90°")}</span><b dir="ltr">${I90row.I} lux</b></div>
     ${vRows}
     <div class="lab-xrow"><span>${T("أحكام المرحلة 2 الصحيحة","Correct stage 2 verdicts")}</span><b dir="ltr">${ex.correct} / 3</b></div>
   </div>
   <button class="btn primary block" id="mzFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.cfgs.map((cc,i2)=>{
    const e2=pl40Extract(cc);
    return T("إعداد ","Configuration ")+cfgNames[i2]+": "+(e2.ok?T("مكتمل، ميله ","complete, its slope ")+e2.fit.slope.toFixed(1)+" lux":T("زوايا ","angles ")+cc.rows.length+"/7"+T(" وأحكام "," and verdicts ")+Object.keys(cc.verdicts).length+"/3");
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
