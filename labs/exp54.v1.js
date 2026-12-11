/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 54 (electron
   diffraction. The learner picks one of three polycrystalline
   target foils from the chips above the scene, switches the
   power with the rocker on the high-voltage supply base and
   the gun heater by tapping the gun body, rotates the voltage
   knob by dragging it and reads the voltage on the ranged
   voltmeter below, then measures the two diffraction ring
   diameters by dragging the measuring marker by hand on the
   screen ruler, refining with the 0.25 mm step pads or the
   keyboard arrows, records each diameter and then the row.
   At least four voltages spanning at least 170 V unlock the
   extraction: the slope of the log-log line of the learner
   wavelength from the main ring against the voltage, compared
   with minus one half, and the mean main-ring spacing against
   the stated spacing of the fitted target. Completing one
   target achieves the goal, and each target keeps its own
   preserved rows, table, graph and extraction).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 54; it is cached by the
   browser after that first load. The deliberate differences
   from the inline original are text composition only: the
   bench state line (#edState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new edStageText, every value still read from the same bench
   state, and three scene labels that overflowed or ran under
   a drawn element (the electron gun label above the tube, the
   high-voltage supply label with its hint line on the supply
   base, which ran under the voltage knob and the cabinet
   vents, and the fluorescent screen label, which ran over
   the tube length label and the scene edge) are
   shortened and repositioned so they read fully in Arabic
   and English.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[54] = buildEdBench) and publishes
   window.ORB_LAB_54 = { meta: { id: 54, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey, gateKeyDiam } for the
   loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 53
   split: the LAB_DEFS[54] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls edMakeSample's sibling edMakeSamples from here),
   the theory, quiz and numeric content for experiment 54, and
   the fs54 workspace shell, prep contract and prediction, free
   play, sound and Orbi guidance blocks, which read this
   module's functions at run time behind their existing typeof
   guards. Shared primitives that stay in the shell and are
   named here: the platform helpers T, AR, b14Screw,
   feedbackBox, typesetInlineTex, renderLabInstructions and
   completeExp, the kit graph helpers labPlot12 and labFit,
   and the instrument kit LAB_INSTRUMENTS (its ranged
   voltmeter). No other ed helper is called directly by any
   other experiment's bench (grep proof at build time: zero
   references to LAB_ED, ED_GEOM or any ed function outside
   this module and the LAB_DEFS[54] descriptor across
   index.html and labs/*.js).
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 54: ELECTRON DIFFRACTION
   M4 REBUILD (2026-12-06) to the realistic-bench paradigm of
   Experiments 51 and 53. ONE unified workspace: the
   diffraction tube, its fluorescent screen with the
   millimetre ruler, the high-voltage supply base with a
   rotary voltage knob, a power rocker and the gun heater
   are all drawn in one scene, and every control is worked
   by DIRECT MANIPULATION ONLY: the knob is rotated by
   dragging it, the measuring marker is dragged by hand
   along the screen ruler, the power rocker and the gun
   body are tapped in the scene, and the voltmeter range is
   chosen with chips. There are no HTML sliders and no
   typed readings anywhere: the diameter of a ring is the
   standing marker diameter (twice the standing marker
   radius), recorded ring by ring with the record-diameter
   button, and a row is recorded from the standing knob
   voltage and the two standing recorded diameters.

   SINGLE SOURCE OF TRUTH: ED_GEOM below defines the
   screen centre, the pixel-per-millimetre scale and every
   hit rectangle exactly once; the scene drawing, the
   ruler, the marker drag conversion and the hit tests all
   read it, so the drawn marker is the measured marker.
   The physics is likewise single-sourced: edLambda feeds
   the drawn rings and both computed spacings, LAB_ED.L is
   the stated tube length everywhere, and each target
   sample carries its own two stated spacings, read by the
   scene, the extraction and the finish text alike. Values
   are kept at full precision and rounded only at display:
   the marker stands on a 0.125 mm radius grid, so every
   recorded diameter stands on the ruler least count of
   0.25 mm exactly (the step the marker pads are labelled
   with), and the recorded voltage is the standing knob
   voltage the voltmeter needle itself shows.

   SAMPLES: three polycrystalline target foils ride on the
   bench. Target A is the shipped graphite (0.213 / 0.123
   nm, unchanged); targets B and C are two further foils
   with clearly separated stated spacings (0.234 / 0.135
   and 0.191 / 0.117 nm), a paradigm-forced extension of
   the shipped single-target bench, declared in the build
   report: the shipped gates (power, heater, voltmeter
   overload, at least four voltages spanning at least
   170 V), the extraction formulas and the scoring formula
   are unchanged, applied per target, and completing ONE
   target satisfies the goal. Each target keeps its own
   rows, table, graph and extraction preserved.

   AUDIT CARRIED OVER: the shipped perfection pass bounded
   the full generatable space at the 0.5 mm diameter
   granularity (worst log-log slope difference 2.12
   percent, worst mean main-ring spacing error 0.37
   percent); the sweep step correction refined the marker
   granularity to 0.25 mm, inside those audited bounds, so
   the bounds stand as worst cases, and the M4 Node audit
   re-verified them per target under the marker procedure.
   ============================================================ */
const LAB_ED={L:55,TARGETS:[{D1:0.213,D2:0.123},{D1:0.234,D2:0.135},{D1:0.191,D2:0.117}],VMIN:120,VMAX:300,VSTEP:10,MINSPAN:170,MINROWS:4,RANGES:[150,300]};
/* ED_GEOM: the one measurement-geometry definition of
   this bench. The screen centre and the pixel-per-mm
   scale place the ruler, the rings and the marker; the
   knob centre and radius place the drawn knob and its
   drag; the rectangles are the hit areas of the power
   rocker, the gun body (heater) and the two marker step
   pads. Scene, hit tests and conversions all read this. */
const ED_GEOM={cx:272,cy:106,pxMm:1,scrR:55,
  knob:{x:170,y:214,r:15,hit:21},
  pwr:{x:48,y:200,w:54,h:30},
  heat:{x:22,y:78,w:48,h:56},
  padL:{x:212,y:248,w:42,h:26},padR:{x:260,y:248,w:42,h:26}};
function edLambda(V){return 1.22643/Math.sqrt(V);}
/* Standing marker diameters on their 0.25 mm grid,
   displayed exactly (never rounded to a coarser digit
   than the grid itself holds). */
function edFmtD(v){return (Math.round(v*100)/100).toString();}
function edDiam(V,d){return 2*LAB_ED.L*edLambda(V)/d;}
function edSpacing(V,D){return 2*LAB_ED.L*edLambda(V)/D;}
function edMakeSamples(){return LAB_ED.TARGETS.map(t=>({D1:t.D1,D2:t.D2,rows:[]}));}
function edSample(b){return b.samples[b.ix||0];}
function edMirror(session){session.rows=edSample(session.bench).rows;}
function edSceneInner(b){
  const G=ED_GEOM,smp=edSample(b);
  const beamOn=b.power&&b.heater;
  const r1=edDiam(b.Vset,smp.D1)/2,r2=edDiam(b.Vset,smp.D2)/2;
  const ka=(-120+240*(b.Vset-LAB_ED.VMIN)/(LAB_ED.VMAX-LAB_ED.VMIN))*Math.PI/180;
  const kx=(G.knob.x+10*Math.sin(ka)).toFixed(1),ky=(G.knob.y-10*Math.cos(ka)).toFixed(1);
  const mx=G.cx+b.mkr*G.pxMm;
  let ruler="";
  for(let mm=-55;mm<=55;mm++){
    const x=G.cx+mm*G.pxMm,h=mm%10===0?10:(mm%5===0?6:3);
    ruler+=`<line x1="${x}" y1="106" x2="${x}" y2="${106+h}" stroke="#8fa89b" stroke-width="${mm%5===0?0.9:0.6}"/>`;
    if(mm%10===0){const ex=Math.abs(mm)===50;
    const tl=mm<0?" textLength=\"16\" lengthAdjust=\"spacingAndGlyphs\"":(mm>0?" textLength=\"14\" lengthAdjust=\"spacingAndGlyphs\"":"");
    ruler+=`<text x="${ex?x+(mm<0?8:-8):x}" y="${ex?99:((mm/10)%2!==0?149:127)}" text-anchor="middle"${tl} style="font-size:13.5px;font-weight:600;fill:#d9e8dc">${mm<0?"\u2212"+Math.abs(mm):mm}</text>`;}
  }
  let lattice="";
  for(let ly=0;ly<5;ly++)for(let lx=0;lx<2;lx++)lattice+=`<circle cx="${(148.1+lx*2.4).toFixed(1)}" cy="${84+ly*11}" r="0.85" fill="#aeb6c2" opacity="0.85"/>`;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+17}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:10px;font-weight:700">${label}</text>`;
  return `
   <defs>
    <linearGradient id="edGlass" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#ffffff" stop-opacity="0.15"/>
     <stop offset="0.45" stop-color="#ffffff" stop-opacity="0.03"/>
     <stop offset="1" stop-color="#ffffff" stop-opacity="0.10"/>
    </linearGradient>
    <radialGradient id="edPhos" cx="0.5" cy="0.46" r="0.62">
     <stop offset="0" stop-color="#14382a"/>
     <stop offset="0.78" stop-color="#0b2119"/>
     <stop offset="1" stop-color="#06120d"/>
    </radialGradient>
    <linearGradient id="edCab" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#3d4656"/>
     <stop offset="1" stop-color="#232932"/>
    </linearGradient>
   </defs>
   <rect x="6" y="240" width="150" height="34" rx="6" fill="#0b1a21"/>
   <text x="81" y="253" text-anchor="middle" style="fill:#9fd8bb;font-size:8px;font-weight:700">${T("قطر علامة القياس الواقف","STANDING MARKER DIAMETER")}</text>
   <text x="81" y="269" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:13px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${beamOn?("D = "+edFmtD(2*b.mkr)+" mm"):"— —"}</text>
   <rect class="b13-bench" x="0" y="278" width="360" height="6"/>
   <rect class="b13-benchfront" x="0" y="284" width="360" height="16"/>
   <rect x="12" y="196" width="336" height="36" rx="7" fill="url(#edCab)" stroke="${b.sel==="pwr"?"var(--amber)":"#12161c"}" stroke-width="${b.sel==="pwr"?2:0.8}"/>
   <rect x="12" y="196" width="336" height="9" rx="7" fill="#ffffff" opacity="0.07"/>
   <circle cx="34" cy="214" r="8" fill="#f87171" opacity="${b.power?0.22:0}"/>
   <circle cx="34" cy="214" r="4.2" fill="${b.power?"#f87171":"#40282a"}" stroke="#12161c" stroke-width="0.8"/>
   <rect x="${G.pwr.x}" y="${G.pwr.y}" width="${G.pwr.w}" height="${G.pwr.h}" rx="5" fill="${b.power?"#14532d":"#1c2025"}" stroke="${b.sel==="pwr"?"#fbbf24":"#5b6572"}" stroke-width="${b.sel==="pwr"?2:1.2}"/>
   <text x="${G.pwr.x+G.pwr.w/2}" y="${G.pwr.y+19}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${b.power?"#86efac":"#9aa5b3"}">${b.power?"ON":"OFF"}</text>
   <text x="238" y="210" text-anchor="middle" style="font-size:10px;fill:#d7dde6">${T("مصدر الجهد العالي","high-voltage supply")}</text>
   <text x="238" y="222" text-anchor="middle" style="font-size:9px;fill:#8b96a5">${T("أدر المقبض · المفتاح","drag knob · tap rocker")}</text>
   <circle cx="${G.knob.x}" cy="${G.knob.y}" r="${G.knob.r}" fill="#171c24" stroke="${b.sel==="knob"?"var(--amber)":"#5b6572"}" stroke-width="${b.sel==="knob"?2.4:1.4}"/>
   <line x1="${G.knob.x}" y1="${G.knob.y}" x2="${kx}" y2="${ky}" stroke="#e5e7eb" stroke-width="2" stroke-linecap="round"/>
   <circle cx="${G.knob.x}" cy="${G.knob.y}" r="2.2" fill="#9aa5b3"/>
   <text x="${G.knob.x}" y="${G.knob.y+27}" text-anchor="middle" style="font-size:9px;fill:#8b96a5">V</text>
   ${[196,202,208,214].map(y=>`<line x1="288" y1="${y+9}" x2="330" y2="${y+9}" stroke="#12161c" stroke-width="2.6" stroke-linecap="round"/>`).join("")}
   <circle cx="21" cy="205" r="1.8" fill="#79828f"/><circle cx="21" cy="221" r="1.8" fill="#79828f"/><circle cx="339" cy="205" r="1.8" fill="#79828f"/><circle cx="339" cy="221" r="1.8" fill="#79828f"/>
   <rect class="ins-metal" x="88" y="164" width="12" height="24"/>
   <rect class="ins-metal" x="240" y="164" width="12" height="24"/>
   <rect x="16" y="48" width="328" height="116" rx="58" fill="url(#edGlass)" stroke="rgba(125,180,230,.38)" stroke-width="1.3"/>
   <rect x="42" y="57" width="276" height="9" rx="4.5" fill="#ffffff" opacity="0.10"/>
   <rect class="b13-body" x="28" y="84" width="34" height="44" rx="6"${b.sel==="heat"?" stroke=\"var(--amber)\" stroke-width=\"2.2\"":""}/>
   <rect class="b13-shade" x="28" y="84" width="34" height="11" rx="6"/>
   ${b14Screw(36,92)}${b14Screw(54,92)}
   <path d="M36 118 q3 -6 6 0 q3 6 6 0 q3 -6 6 0" fill="none" stroke="${beamOn?"#f59e0b":"var(--muted)"}" stroke-width="1.8" opacity="${beamOn?1:0.4}"/>
   <rect class="ins-metal" x="64" y="90" width="7" height="32"/>
   <rect class="ins-metal" x="76" y="87" width="10" height="38" rx="2"/>
   <rect x="79" y="93" width="4" height="26" fill="#11151a" opacity="0.55"/>
   <rect class="ins-metal" x="92" y="85" width="4" height="42"/>
   <rect class="ins-metal" x="102" y="91" width="3" height="30"/>
   <text class="ins-num-sm" style="font-size:13.5px" x="72" y="38" text-anchor="middle">${T("المدفع الإلكتروني","electron gun")}</text>
   ${beamOn?`<line x1="105" y1="106" x2="145" y2="106" stroke="#93c5fd" stroke-width="5" opacity="0.16"/><line x1="105" y1="106" x2="145" y2="106" stroke="#93c5fd" stroke-width="2.2" opacity="0.85"/>`:""}
   <rect class="ins-metal" x="147" y="128" width="3" height="32"/>
   <rect x="144" y="72" width="7" height="62" rx="2" fill="#2e3540" stroke="var(--ink)" stroke-width="0.8"/>
   ${lattice}
   <text class="ins-num-sm" style="font-size:13.5px" x="168" y="38" text-anchor="middle">${T("الهدف ","Target ")}${"ABC"[b.ix||0]}</text>
   ${beamOn?`<polygon points="152,106 272,${(106-r2).toFixed(1)} 272,${(106+r2).toFixed(1)}" fill="#93c5fd" opacity="0.07"/>
   <polygon points="152,106 272,${(106-r1).toFixed(1)} 272,${(106+r1).toFixed(1)}" fill="#93c5fd" opacity="0.09"/>`:""}
   <circle cx="272" cy="106" r="58.5" fill="#222932" stroke="#59636f" stroke-width="2"/>
   <circle cx="272" cy="106" r="55" fill="url(#edPhos)" stroke="rgba(125,211,252,.30)" stroke-width="1"/>
   <circle cx="231" cy="65" r="1.7" fill="#8b96a5"/><circle cx="313" cy="65" r="1.7" fill="#8b96a5"/><circle cx="231" cy="147" r="1.7" fill="#8b96a5"/><circle cx="313" cy="147" r="1.7" fill="#8b96a5"/>
   <line x1="272" y1="54" x2="272" y2="158" stroke="rgba(143,168,155,.30)" stroke-width="0.7" stroke-dasharray="3 3"/>
   ${beamOn?`<circle cx="${G.cx}" cy="${G.cy}" r="${r2.toFixed(1)}" fill="none" stroke="#86efac" stroke-width="6" opacity="0.15"/>
   <circle cx="${G.cx}" cy="${G.cy}" r="${r2.toFixed(1)}" fill="none" stroke="#86efac" stroke-width="2.3" opacity="0.8"/>
   <circle cx="${G.cx}" cy="${G.cy}" r="${r1.toFixed(1)}" fill="none" stroke="#86efac" stroke-width="6.5" opacity="0.17"/>
   <circle cx="${G.cx}" cy="${G.cy}" r="${r1.toFixed(1)}" fill="none" stroke="#86efac" stroke-width="2.8" opacity="0.95"/>
   <circle cx="272" cy="106" r="5.5" fill="#d1fae5" opacity="0.22"/>
   <circle cx="272" cy="106" r="2.4" fill="#d1fae5" opacity="0.95"/>`:`<circle cx="272" cy="106" r="2" fill="#33503f"/>`}
   <line x1="217" y1="106" x2="327" y2="106" stroke="#8fa89b" stroke-width="0.8"/>
   ${ruler}
   ${beamOn?`<circle cx="272" cy="106" r="${(b.mkr*G.pxMm).toFixed(1)}" fill="none" stroke="#fbbf24" stroke-width="1" stroke-dasharray="4 3" opacity="${b.sel==="marker"?0.95:0.55}"/>
   <line x1="${mx.toFixed(1)}" y1="52" x2="${mx.toFixed(1)}" y2="160" stroke="#fbbf24" stroke-width="${b.sel==="marker"?2.4:1.6}"/>
   <circle cx="${mx.toFixed(1)}" cy="158" r="5" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>`:""}
   <line x1="151" y1="171" x2="269" y2="171" stroke="var(--muted)" stroke-width="0.7"/>
   <line x1="151" y1="168" x2="151" y2="174" stroke="var(--muted)" stroke-width="0.7"/>
   <line x1="269" y1="168" x2="269" y2="174" stroke="var(--muted)" stroke-width="0.7"/>
   <text class="ins-num-sm" style="font-size:15px" x="196" y="182" text-anchor="middle" dir="ltr">L = ${LAB_ED.L} mm</text>
   <text class="ins-num-sm" style="font-size:12.5px" x="298" y="182" text-anchor="middle">${T("الشاشة الفلورية","fluorescent screen")}</text>
   ${b.power&&!b.heater?`<text x="92" y="154" text-anchor="middle" style="font-size:12px;font-weight:700;fill:var(--red)">${T("لا شعاع: سخّان المدفع مطفأ","NO BEAM: gun heater off")}</text>`:""}
   ${pad(G.padL,"−0.25",b.sel==="padL")}${pad(G.padR,"+0.25",b.sel==="padR")}
   <text class="ins-num-sm" x="257" y="240" text-anchor="middle">${T("وسادتا خطوة العلامة (mm)","marker step pads (mm)")}</text>`;
}
/* The bench state line (#edState), composed as the batch
   standard three short lines (Step / Recorded / Next). Every
   value is read from the same bench state the shipped long
   state line read: the target in use with its stated ring
   spacings, the power and heater states, the standing
   voltage and marker diameter, the recorded rows and their
   voltage span, the two pending diameters and the completed
   targets. It never states a ring diameter or how close the
   marker stands to a ring edge. */
function edStageText(session,b){
  const names=["A","B","C"];
  const smp=edSample(b),rows=smp.rows;
  const span=rows.length?Math.max.apply(null,rows.map(r=>r.V))-Math.min.apply(null,rows.map(r=>r.V)):0;
  const ok=rows.length>=LAB_ED.MINROWS&&span>=LAB_ED.MINSPAN;
  const doneSamples=b.samples.filter(ss=>ss.rows.length>=LAB_ED.MINROWS&&(Math.max.apply(null,ss.rows.map(r=>r.V))-Math.min.apply(null,ss.rows.map(r=>r.V)))>=LAB_ED.MINSPAN).length;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط مفتاح الطاقة على قاعدة المصدر","the power is off, switch it on by tapping the power rocker on the supply base")
    :!b.heater?T("سخّان المدفع مطفأ وتشغيله بضغط جسم المدفع في المشهد","the gun heater is off, switch it on by tapping the body of the gun in the scene")
    :ok?T("الاستخراج مكتمل والإنهاء من لوحته","the extraction is complete, finishing from its panel")
    :T("قياس قطري الحلقتين عند الجهود وتسجيل الصفوف","measuring the two ring diameters at each voltage and recording the rows");
  const rec=T("سجّلت: هدف ","Recorded: target ")+names[b.ix||0]
    +T(" · صفوف "," · rows ")+rows.length+T(" من "," of ")+LAB_ED.MINROWS
    +T(" · امتداد جهد "," · voltage span ")+span+" V"
    +T(" · قطر داخلية "," · inner diameter ")+(b.pendD1!=null?edFmtD(b.pendD1)+" mm":T("لم يُسجّل","not yet"))
    +T(" · قطر خارجية "," · outer diameter ")+(b.pendD2!=null?edFmtD(b.pendD2)+" mm":T("لم يُسجّل","not yet"))
    +T(" · أهداف مكتملة "," · completed targets ")+doneSamples+T(" من 3"," of 3");
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط مفتاح الطاقة على قاعدة مصدر الجهد العالي في المشهد","tap the power rocker on the high-voltage supply base in the scene")
    :!b.heater?T("اضغط جسم المدفع الإلكتروني في المشهد لتشغيل سخّانه فتظهر الحلقات","tap the body of the electron gun in the scene to switch its heater on, so the rings appear")
    :ok?T("افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها","open the graph and extraction panel, read your result, and press the finish button in it")
    :(b.pendD1!=null&&b.pendD2!=null)?T("اضغط زر تسجيل هذا الصف، ثم أدر مقبض الجهد إلى جهد آخر وكرر","press Record this row, then rotate the voltage knob to another voltage and repeat")
    :T("أدر مقبض الجهد بسحبه، واسحب العلامة إلى حافة الحلقة المختارة واضبطها بالوسادتين ثم سجّل قطرها","rotate the voltage knob by dragging it, drag the marker to the edge of the chosen ring, refine it with the pads, then record its diameter");
  return T("الخطوة: ","Step: ")+step
    +"\n"+rec+T(" · الجهد الواقف "," · standing voltage ")+b.Vset+" V"
      +T(" · قطر العلامة الواقف "," · standing marker diameter ")+edFmtD(2*b.mkr)+" mm"
    +"\n"+T("التالي: ","Next: ")+next;
}

function buildEdBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one graphite target and one shared row
     list) into the samples shape: the saved rows become
     target A's rows (the shipped graphite, unchanged), and
     targets B and C start fresh, so every session offers
     three targets. The apparatus state carries over. */
  if(!Array.isArray(b.samples)){
    const rows=session.rows||[];
    b.samples=edMakeSamples();
    b.samples[0].rows=rows;
    b.ix=0;b.tblOpen=false;b.sel="knob";b.mkr=20;b.tgt="in";b.pendD1=null;b.pendD2=null;
    delete b.tab;
  }
  if(b.heater==null)b.heater=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="knob";
  if(b.mkr===undefined)b.mkr=20;
  if(!b.tgt)b.tgt="in";
  if(b.pendD1===undefined)b.pendD1=null;
  if(b.pendD2===undefined)b.pendD2=null;
  edMirror(session);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="edState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" data-tsample="0"></button>
     <button type="button" class="lab-chip" data-tsample="1"></button>
     <button type="button" class="lab-chip" data-tsample="2"></button>
     <span class="lab-chip" id="edStat"></span>
   </div>
   <div class="lab-scene" id="edScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل أنبوبة حيود الإلكترونات: اضغط مفتاح الطاقة على قاعدة مصدر الجهد العالي للطاقة، واضغط جسم المدفع الإلكتروني لتبديل سخّانه، وأدر مقبض الجهد بسحبه بيدك حول مركزه، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على حافة حلقة الهدف، واضبطها بوسادتي خطوة العلامة أو بأسهم لوحة المفاتيح ربع مليمتر في كل ضغطة","The electron diffraction tube workspace: tap the power rocker on the high-voltage supply base for power, tap the body of the electron gun to switch its heater, rotate the voltage knob by dragging it around its centre, drag the measuring marker by hand on the screen ruler until its line stands on the edge of the target ring, and refine it with the marker step pads or the keyboard arrows, a quarter of a millimetre per press")}"><svg id="ed2Svg" viewBox="0 0 360 300" role="img" aria-label="${T("أنبوبة حيود إلكترونات واقعية على قاعدة مصدر جهد عالٍ بمفتاح طاقة ومقبض جهد دوّار: مدفع إلكتروني بسخّان وهدف متعدد التبلور وشاشة فلورية عليها حلقتا حيود ومسطرة مليمترية وعلامة قياس متحركة ووسادتا خطوة","A realistic electron diffraction tube on a high-voltage supply base with a power rocker and a rotary voltage knob: an electron gun with a heater, a polycrystalline target and a fluorescent screen carrying two diffraction rings, a millimetre ruler, a movable measuring marker and two step pads")}"></svg></div>
   <div class="lab-matrow" style="align-items:center;margin-top:10px">
     ${LAB_ED.RANGES.map(r=>`<button type="button" class="lab-chip" data-range="${r}">${T("مدى الفولتميتر ","Voltmeter range ")}${r} V</button>`).join("")}
   </div>
   <p class="b15-ovl" id="edOvl" style="display:none">${T("زيادة حمل: الجهد فوق مدى الفولتميتر المختار والإبرة مثبّتة عند نهاية التدريج. بدّل إلى مدى 300 V قبل التسجيل.","OVERLOAD: the voltage is above the selected voltmeter range and the needle is pinned at full scale. Switch to the 300 V range before recording.")}</p>
   <div style="margin-top:6px" id="edVM"></div>
   <div class="lab-matrow" style="margin-top:10px">
     <button type="button" class="lab-chip" id="edTgtIn" style="width:auto"></button>
     <button type="button" class="lab-chip" id="edTgtOut" style="width:auto"></button>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="edTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="edRecD" style="flex:1;min-height:52px">${T("تسجيل قطر هذه الحلقة (قطر العلامة الواقف في نافذة القراءة)","Record this ring's diameter (the standing marker diameter in the readout window)")}</button>
   </div>
   <button class="btn amber block" id="edRec" style="margin-top:10px;min-height:52px">${T("تسجيل هذا الصف (الجهد الواقف والقطرين المسجلين والتباعدين المحسوبين)","Record this row (the standing voltage, the two recorded diameters and the two computed spacings)")}</button>
   <p class="small lab-hint" id="edHint"></p>
   <div id="edTblPanel" style="display:none"></div>
   <div id="edData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#edHint");
  const svg=q("#ed2Svg");
  const sampleNames=["A","B","C"];
  const over=()=>b.power&&b.Vset>b.range;
  const paintScene=()=>{if(svg)svg.innerHTML=edSceneInner(b);};
  const paintVM=()=>{const vm=q("#edVM");if(vm)vm.innerHTML=LAB_INSTRUMENTS.voltmeterR(b.power?b.Vset:0,b.range);};
  const paintState=()=>{
    const tb=q("#edTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const st=q("#edStat");
    if(st)st.textContent=T("صفوف هذا الهدف: "+AR(session.rows.length),"Rows of this target: "+session.rows.length);
    stage.querySelectorAll("[data-tsample]").forEach(ch=>{
      const ix=+ch.dataset.tsample,ss=b.samples[ix];
      const dn=ss.rows.length>=LAB_ED.MINROWS&&(Math.max.apply(null,ss.rows.map(r=>r.V))-Math.min.apply(null,ss.rows.map(r=>r.V)))>=LAB_ED.MINSPAN;
      ch.textContent=T("الهدف ","Target ")+sampleNames[ix]+(ix===0?T(" (جرافيت)"," (graphite)"):"")+(dn?T("، مكتمل"," , complete"):"");
      ch.classList.toggle("on",(b.ix||0)===ix);
      ch.classList.toggle("done",dn);
    });
    stage.querySelectorAll("[data-range]").forEach(ch=>ch.classList.toggle("on",b.range===+ch.dataset.range));
    const ov=q("#edOvl");if(ov)ov.style.display=over()?"":"none";
    const ti=q("#edTgtIn"),to=q("#edTgtOut");
    if(ti){ti.textContent=T("الحلقة الداخلية","Inner ring")+(b.pendD1!=null?T("، سُجّل قطرها "," , diameter recorded ")+edFmtD(b.pendD1)+" mm":"");ti.classList.toggle("on",b.tgt==="in");ti.classList.toggle("done",b.pendD1!=null);}
    if(to){to.textContent=T("الحلقة الخارجية","Outer ring")+(b.pendD2!=null?T("، سُجّل قطرها "," , diameter recorded ")+edFmtD(b.pendD2)+" mm":"");to.classList.toggle("on",b.tgt==="out");to.classList.toggle("done",b.pendD2!=null);}
    const stx=q("#edState");
    if(stx)stx.textContent=edStageText(session,b);
  };
  const paintAll=()=>{paintScene();paintVM();paintState();paintEdData(session);};
  session._ed2Paint=paintAll;
  const fitTarget=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;edMirror(session);
    b.pendD1=null;b.pendD2=null;b.mkr=20;
    paintAll();
    const ss=edSample(b);
    hint.textContent=T("ركّبت الهدف ","You fitted target ")+sampleNames[ix]+T(" بتباعديه المعلنين "," with its stated spacings of ")+ss.D1.toFixed(3)+" / "+ss.D2.toFixed(3)+" nm"+T(": صفوفه المسجلة "," : its recorded rows are ")+ss.rows.length+T("، محفوظة كما تركتها، وحلقتاه تقفان عند قطرين مختلفين عن غيره. بيانات الأهداف الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , preserved exactly as you left them, and its two rings stand at different diameters from the others. The data of the other targets are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#edTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#edTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  stage.querySelectorAll("[data-tsample]").forEach(ch=>{ch.onclick=()=>fitTarget(+ch.dataset.tsample);});
  stage.querySelectorAll("[data-range]").forEach(ch=>{ch.onclick=()=>{b.range=+ch.dataset.range;paintAll();};});
  q("#edTgtIn").onclick=()=>{b.tgt="in";paintState();};
  q("#edTgtOut").onclick=()=>{b.tgt="out";paintState();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown
     themselves: the power rocker toggles the power, the gun
     body toggles the heater, and each marker step pad tap
     moves the marker by exactly 0.25 mm at pointerdown.
     The knob and marker drags carry their pointer id, end
     at pointerup or pointercancel, and are never cancelled
     by a pointermove that reports no button held. The knob
     converts its accumulated drag angle through the same
     angle the scene pointer is drawn at, and the marker
     converts through the one ED_GEOM definition. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintVM();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/360,r.height/300);
    const ox=(r.width-360*sc)/2,oy=(r.height-300*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const setMarker=mm=>{b.mkr=Math.max(0,Math.min(ED_GEOM.scrR,Math.round(mm*8)/8));};
  const setV=v=>{
    const nv=Math.max(LAB_ED.VMIN,Math.min(LAB_ED.VMAX,Math.round(v/LAB_ED.VSTEP)*LAB_ED.VSTEP));
    if(nv!==b.Vset){b.Vset=nv;b.pendD1=null;b.pendD2=null;}
  };
  const knobAng=p=>Math.atan2(p.x-ED_GEOM.knob.x,-(p.y-ED_GEOM.knob.y))*180/Math.PI;
  const stepPad=(dir,sel)=>{
    b.sel=sel;
    setMarker(b.mkr+dir*0.125);
    const sceneBox=q("#edScene");if(sceneBox)sceneBox.focus();
    paintAll();
    hint.textContent=T("خطوة علامة: قطر العلامة الواقف الآن ","Marker step: the standing marker diameter is now ")+edFmtD(2*b.mkr)+" mm"+T(" في نافذة القراءة. تابع بوسادتي الخطوة ±0.25 mm أو بأسهم لوحة المفاتيح حتى يقف خط العلامة ودائرتها المتقطعة على حافة حلقة الهدف بالضبط."," in the readout window. Continue with the ±0.25 mm step pads or the keyboard arrows until the marker line and its dashed circle stand exactly on the edge of the target ring.");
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
    if(inRect(p,ED_GEOM.padL)){stepPad(-1,"padL");return;}
    if(inRect(p,ED_GEOM.padR)){stepPad(1,"padR");return;}
    if(inRect(p,ED_GEOM.pwr)){
      b.sel="pwr";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: إبرة الفولتميتر حيّة، وبضغط جسم المدفع لتشغيل سخّانه تظهر الحلقات ويمكنك القياس والتسجيل.","The bench is on: the voltmeter needle is live, and once you tap the gun body to switch its heater on, the rings appear and you can measure and record.")
        :T("أُطفئت المنصة: الإبرة عند الصفر والحلقات مظلمة، والتسجيل مرفوض حتى تعيد تشغيلها بضغط مفتاح الطاقة. صفوفك المسجلة محفوظة كما هي.","The bench is off: the needle sits at zero, the rings are dark, and recording is refused until you switch it back on by tapping the power rocker. Your recorded rows are kept as they are.");
      paintAll();
      return;
    }
    if(inRect(p,ED_GEOM.heat)){
      b.sel="heat";b.heater=!b.heater;
      hint.textContent=b.heater
        ?T("سخّان المدفع يعمل: الكاثود ساخن، فإذا كانت الطاقة تعمل ظهر الشعاع وحلقتا الحيود على الشاشة.","The gun heater is on: the cathode is hot, and if the power is on, the beam and the two diffraction rings appear on the screen.")
        :T("سخّان المدفع مطفأ: الكاثود بارد فلا شعاع في الأنبوبة والحلقات مظلمة، ولا صف يُسجَّل حتى تعيد تشغيله بضغط جسم المدفع.","The gun heater is off: the cathode is cold, there is no beam in the tube, the rings are dark, and no row is recorded until you switch it back on by tapping the gun body.");
      paintAll();
      return;
    }
    if(Math.hypot(p.x-ED_GEOM.knob.x,p.y-ED_GEOM.knob.y)<=ED_GEOM.knob.hit){
      drag={role:"knob",pid:e.pointerId,last:knobAng(p),acc:0,startV:b.Vset};
      b.sel="knob";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#edScene");if(sceneBox)sceneBox.focus();
      e.preventDefault();
      return;
    }
    const mx=ED_GEOM.cx+b.mkr*ED_GEOM.pxMm;
    if(Math.abs(p.x-mx)<=11&&p.y>=48&&p.y<=168){
      /* Relative drag: the grab offset between the pointer
         and the marker line is preserved for the whole
         drag, so grabbing the dot or the line off-centre
         never snaps the marker to the pointer, and the
         diameter follows the pointer's travel exactly. */
      drag={role:"marker",pid:e.pointerId,off:p.x-mx};
      b.sel="marker";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#edScene");if(sceneBox)sceneBox.focus();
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
    if(drag.role==="marker")setMarker((p.x-drag.off-ED_GEOM.cx)/ED_GEOM.pxMm);
    else if(drag.role==="knob"){
      const a=knobAng(p);
      let d=a-drag.last;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      setV(drag.startV+drag.acc*0.75);
    }
    paintSoon();
  });
  const endDrag=e=>{
    if(!drag)return;
    /* The release point is the last segment of the drag:
       apply it, so a drag whose final travel arrives with
       the pointerup itself is never silently dropped. */
    if(e&&e.type==="pointerup"&&drag.role==="marker"&&e.pointerId===drag.pid){
      const p=svgPt(e);setMarker((p.x-drag.off-ED_GEOM.cx)/ED_GEOM.pxMm);
    }
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#edScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    if(b.sel==="knob"){setV(b.Vset+(up?LAB_ED.VSTEP:-LAB_ED.VSTEP));}
    else{b.sel="marker";setMarker(b.mkr+(up?0.125:-0.125));}
    paintAll();
  });
  q("#edRecD").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط مفتاح الطاقة على قاعدة المصدر أولًا، فمن غير طاقة الإبرة عند الصفر والحلقات مظلمة ولا تسجيل.","The power is off: switch it on by tapping the power rocker on the supply base first; with no power the needle sits at zero, the rings are dark and recording is disabled.");return;}
    if(!b.heater){hint.textContent=T("سخّان المدفع مطفأ: الكاثود بارد فلا شعاع في الأنبوبة والحلقات مظلمة. شغّله بضغط جسم المدفع في المشهد أولًا.","The gun heater is off: the cathode is cold, there is no beam in the tube and the rings are dark. Switch it on by tapping the body of the gun in the scene first.");return;}
    if(!(b.mkr>0)){hint.textContent=T("العلامة عند المركز: اسحبها بيدك على مسطرة الشاشة حتى يقف خطها على حافة الحلقة الهدف أولًا.","The marker is at the centre: drag it by hand on the screen ruler until its line stands on the edge of the target ring first.");return;}
    if(b.tgt==="in")b.pendD1=2*b.mkr;else b.pendD2=2*b.mkr;
    paintAll();
    hint.textContent=T("سُجّل قطر الحلقة ","The diameter of the ")+(b.tgt==="in"?T("الداخلية","inner ring"):T("الخارجية","outer ring"))+T(" وهو قطر العلامة الواقف نفسه في نافذة القراءة: "," was recorded, and it is the standing marker diameter itself in the readout window: ")+edFmtD(2*b.mkr)+" mm"+T(". اختر الحلقة الأخرى من شريحتي الحلقات واسحب العلامة إلى حافتها وسجّل قطرها، ثم سجّل الصف.",". Choose the other ring from the two ring chips, drag the marker to its edge and record its diameter, then record the row.");
  };
  q("#edRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط مفتاح الطاقة على قاعدة المصدر أولًا، فمن غير طاقة الإبرة عند الصفر والحلقات مظلمة ولا تسجيل.","The power is off: switch it on by tapping the power rocker on the supply base first; with no power the needle sits at zero, the rings are dark and recording is disabled.");return;}
    if(!b.heater){hint.textContent=T("سخّان المدفع مطفأ: الكاثود بارد فلا شعاع في الأنبوبة والحلقات مظلمة، ولا صف يُسجَّل. شغّله بضغط جسم المدفع في المشهد أولًا.","The gun heater is off: the cathode is cold, there is no beam in the tube, the rings are dark, and no row is recorded. Switch it on by tapping the body of the gun in the scene first.");return;}
    if(over()){hint.textContent=T("زيادة حمل على مدى الفولتميتر المختار: بدّل إلى مدى 300 V حتى تستطيع قراءة الجهد بصدق، ثم سجّل.","Overload on the selected voltmeter range: switch to the 300 V range so you can read the voltage honestly, then record.");return;}
    if(b.pendD1==null||b.pendD2==null){hint.textContent=T("سجّل قطري الحلقتين أولًا عند هذا الجهد: اختر كل حلقة من شريحتيها، واسحب العلامة إلى حافتها، واضغط زر تسجيل قطر الحلقة. تغيير الجهد يصفّر القطرين لأن الحلقتين تغيّرتا حجمهما.","Record the two ring diameters first at this voltage: choose each ring from its chip, drag the marker to its edge, and press Record this ring's diameter. Changing the voltage clears the two diameters because both rings have changed size.");return;}
    const D1=b.pendD1,D2=b.pendD2;
    if(!(D2>D1)){hint.textContent=T("القطر الخارجي المسجل يجب أن يكون أكبر من الداخلي: الحلقة الخارجية أوسع دائمًا. راجع قراءتيك على المسطرة: ربما سجّلت الحلقتين بالترتيب المعكوس.","The recorded outer diameter must be larger than the inner one: the outer ring is always wider. Review your two readings on the ruler: you may have recorded the two rings in the reversed order.");return;}
    const row={V:b.Vset,D1:D1,D2:D2,d1:edSpacing(b.Vset,D1),d2:edSpacing(b.Vset,D2)};
    const ix=session.rows.findIndex(r=>r.V===row.V);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.V-y.V);
    paintAll();
    hint.textContent=T("سُجّل الصف في جدول هذا الهدف بتباعديه المحسوبين من هندسة الأنبوبة. أدر مقبض الجهد بسحبه إلى جهد آخر وكرر القياس.","Row recorded in the table of this target with its two spacings computed from the tube geometry. Rotate the voltage knob by dragging it to another voltage and repeat the measurement.");
  };
  paintAll();
}
function paintEdData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#edTblPanel"),pD=stage.querySelector("#edData");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  if(!Array.isArray(b.samples))return;
  const smp=edSample(b);
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول الهدف ","Table of target ")}<b>Target ${sampleNames[b.ix||0]}</b>${T(" بتباعديه المعلنين "," with its stated spacings of ")}<b dir="ltr">${smp.D1.toFixed(3)} / ${smp.D2.toFixed(3)} nm</b>${T(" وطول الأنبوبة المعلن "," and the stated tube length ")}<b dir="ltr">L = ${LAB_ED.L} mm</b>${T(". كل صف يُختم بالجهد الواقف على مقبض الجهد وقطري العلامة المسجلين على شبكتهما من 0.25 مليمتر لحظة التسجيل، ويُحسب تباعدا الحلقتين منهما بهندسة الأنبوبة."," . Every row is stamped with the standing voltage on the voltage knob and the two marker diameters recorded on their 0.25 mm grid at the moment of recording, and the two ring spacings are computed from them by the tube geometry.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذا الهدف: شغّل الطاقة والسخّان من المشهد، وأدر مقبض الجهد بسحبه، واسحب العلامة إلى حافتي الحلقتين وسجّل قطريهما ثم سجّل الصف.","No rows yet for this target: switch the power and the heater on in the scene, rotate the voltage knob by dragging it, drag the marker to the edges of the two rings and record their diameters, then record the row.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.V}</td><td dir="ltr">${edFmtD(r.D1)}</td><td dir="ltr">${edFmtD(r.D2)}</td><td dir="ltr">${r.d1.toFixed(4)}</td><td dir="ltr">${r.d2.toFixed(4)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("جهد التسريع V (فولت)","Accelerating voltage V (volts)")}</th><th>${T("قطر الداخلية D1 (mm)","Inner diameter D1 (mm)")}</th><th>${T("قطر الخارجية D2 (mm)","Outer diameter D2 (mm)")}</th><th>${T("تباعدك من الداخلية d (nm)","Your spacing from the inner ring d (nm)")}</th><th>${T("تباعدك من الخارجية d (nm)","Your spacing from the outer ring d (nm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);if(session._ed2Paint)session._ed2Paint();};});
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Target ${sampleNames[b.ix||0]}${T(" : لوغاريتم طولك الموجي من الحلقة الرئيسية مقابل لوغاريتم الجهد، ومتوسط تباعد الحلقة الرئيسية."," : the logarithm of your wavelength from the main ring against the logarithm of the voltage, and the mean spacing of the main ring.")}</h3>`;
  const span=rows.length?Math.max.apply(null,rows.map(r=>r.V))-Math.min.apply(null,rows.map(r=>r.V)):0;
  if(rows.length<LAB_ED.MINROWS||span<LAB_ED.MINSPAN){
    const miss=[];
    if(rows.length<LAB_ED.MINROWS)miss.push(T("صفوف عند جهود مختلفة: "+AR(rows.length)+" من "+AR(LAB_ED.MINROWS),"rows at different voltages: "+rows.length+" of "+LAB_ED.MINROWS));
    if(span<LAB_ED.MINSPAN)miss.push(T("امتداد جهد لا يقل عن "+AR(LAB_ED.MINSPAN)+" V (عندك الآن "+AR(span)+" V)","a voltage span of at least "+LAB_ED.MINSPAN+" V (you currently have "+span+" V)"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل بيانات هذا الهدف. الناقص الآن: ","The graph and extraction unlock when the data of this target is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const pts=rows.map(r=>({x:Math.log(r.V),y:Math.log(r.D1*smp.D1/(2*LAB_ED.L))}));
  const fit=labFit(pts,"x","y");
  const mx=pts.reduce((s,p)=>s+p.x,0)/pts.length,my=pts.reduce((s,p)=>s+p.y,0)/pts.length;
  let sxy=0,sxx=0;pts.forEach(p=>{sxy+=(p.x-mx)*(p.y-my);sxx+=(p.x-mx)*(p.x-mx);});
  const lamFirst=rows[0].D1*smp.D1/(2*LAB_ED.L);
  if(!fit){
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي صف غير منطقي ثم قِس من جديد.","The current readings do not give a usable extraction line. Review the table, delete any row that looks wrong, and measure again.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  const slopeDiff=Math.abs(fit.slope-(-0.5))/0.5*100;
  const meanD1=rows.reduce((s,r)=>s+r.d1,0)/rows.length;
  const errD=Math.abs(meanD1-smp.D1)/smp.D1*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(slopeDiff+errD)/2)));
  let html=labPlot12(pts,{prefix:"edG",aria:T("رسم لوغاريتم طولك الموجي من الحلقة الرئيسية مقابل لوغاريتم الجهد مع خط أفضل مطابقة","Graph of the logarithm of your wavelength from the main ring against the logarithm of the voltage, with a best fit line"),xTitle:"ln V",yTitle:"ln λ (nm)",fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(2)});
  html+=`<p class="lab-eq" dir="ltr">ln λ = ${fit.slope.toFixed(3)} · ln V ${fit.inter<0?"-":"+"} ${Math.abs(fit.inter).toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة حساب الطول الموجي من صفك الأول: λ = قطر الداخلية × تباعد الهدف المقبول ÷ ضعف طول الأنبوبة، بأرقام صفك أنت","Wavelength step from your first row: λ = inner diameter × accepted target spacing ÷ twice the tube length, with your own row's numbers")}</span><b dir="ltr">${edFmtD(rows[0].D1)} × ${smp.D1} ÷ ${2*LAB_ED.L} = ${lamFirst.toFixed(4)} nm</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب الميل: مجموع (ln V − متوسطه) × (ln λ − متوسطه) ÷ مجموع (ln V − متوسطه)²، من صفوفك كلها","Slope step: sum of (ln V − its mean) × (ln λ − its mean) ÷ sum of (ln V − its mean)², over all your rows")}</span><b dir="ltr">${sxy.toFixed(3)} ÷ ${sxx.toFixed(3)} = ${fit.slope.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب متوسط التباعد: مجموع تباعدات الحلقة الرئيسية من صفوفك ÷ عدد الصفوف","Mean spacing step: the sum of your main-ring spacings from your rows ÷ the number of rows")}</span><b dir="ltr">${rows.map(r=>r.d1.toFixed(4)).join(" + ")} ÷ ${rows.length} = ${meanD1.toFixed(4)} nm</b></div>
     <div class="lab-xrow"><span>${T("ميل خطك على الرسم اللوغاريتمي المزدوج","Slope of your line on the log-log plot")}</span><b dir="ltr">${fit.slope.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("ميل دي برولي المتوقع: λ تتناسب مع 1 على جذر V","Expected de Broglie slope: λ proportional to 1 over root V")}</span><b dir="ltr">-0.500</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في الميل","Percentage difference of the slope")}</span><b dir="ltr">${slopeDiff.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("متوسط تباعدك للحلقة الرئيسية (الداخلية)","Your mean spacing for the main (inner) ring")}</span><b dir="ltr">${meanD1.toFixed(4)} nm</b></div>
     <div class="lab-xrow"><span>${T("تباعد الهدف المقبول للحلقة الرئيسية","Accepted target spacing of the main ring")}</span><b dir="ltr">${smp.D1} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ متوسط التباعد","Percentage error of the mean spacing")}</span><b dir="ltr">${errD.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="edFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const dn2=ss.rows.length>=LAB_ED.MINROWS&&(Math.max.apply(null,ss.rows.map(r=>r.V))-Math.min.apply(null,ss.rows.map(r=>r.V)))>=LAB_ED.MINSPAN;
    return "Target "+sampleNames[i2]+": "+(dn2?T("مكتمل","complete"):T("صفوف ","rows ")+ss.rows.length+"/"+LAB_ED.MINROWS);
  }).join(T(" · "," · "));
  html+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الأهداف: ","Targets progress: ")}${sumLine}</p>`;
  pD.innerHTML=out+html;
  const fb=pD.querySelector("#edFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "حققت فرضية دي برولي بنفسك على الهدف "+sampleNames[b.ix||0]+": سرّعت إلكترونات بجهود قرأتها على فولتميتر ذي مديات، وقست قطري حلقتي حيود الهدف بسحب علامة القياس بيدك على مسطرة الشاشة عند "+AR(rows.length)+" جهود مختلفة، فحسبت المنصة من كل قطر تباعد الحلقة من هندسة الأنبوبة المعلنة. ورسم لوغاريتم طولك الموجي من الحلقة الرئيسية مقابل لوغاريتم الجهد استقام على خط ميله "+AR(fit.slope.toFixed(3))+" مقابل ميل دي برولي المتوقع -0.500، بنسبة فرق "+AR(slopeDiff.toFixed(1))+"٪، وجاء متوسط تباعدك للحلقة الرئيسية "+AR(meanD1.toFixed(4))+" nm مقابل المقبول "+AR(smp.D1)+" nm، بنسبة خطأ "+AR(errD.toFixed(1))+"٪. الدرس: الإلكترون، وهو جسيم له كتلة وشحنة، حيّد على البلورة كما تحيّد الأشعة السينية تمامًا، لأن طول موجته h على زخمه عند هذه الجهود بحجم تباعدات الذرات، وكلما زاد الجهد قصُر الطول الموجي وضاقت الحلقات بمقدار الجذر التربيعي بالضبط.",
      "You tested the de Broglie hypothesis yourself on target "+sampleNames[b.ix||0]+": you accelerated electrons through voltages you read on a ranged voltmeter and measured the diameters of the two diffraction rings of the target by dragging the measuring marker by hand on the screen ruler at "+rows.length+" different voltages, and the bench computed each ring spacing from the stated tube geometry. Your graph of the logarithm of your wavelength from the main ring against the logarithm of the voltage straightened onto a line of slope "+fit.slope.toFixed(3)+" against the expected de Broglie slope of -0.500, a percentage difference of "+slopeDiff.toFixed(1)+"%, and your mean spacing for the main ring came out as "+meanD1.toFixed(4)+" nm against the accepted "+smp.D1+" nm, a percentage error of "+errD.toFixed(1)+"%. The lesson: the electron, a particle with mass and charge, diffracted on the crystal exactly as X-rays do, because its wavelength, h over its momentum, is the size of atomic spacings at these voltages, and the higher the voltage, the shorter the wavelength and the narrower the rings, by exactly a square root.");
    completeExp(session.exp,score,explain);
    if(session._ed2Paint)session._ed2Paint();
  };
}
/* ---------- Exp 54 extraction, calc and gate mirrors ----------
   Pure views over the bench state, mirroring paintEdData and
   the shipped record handlers exactly (same rows, same span
   gate, same least squares sums as the shell labFit, same
   slope and mean spacing arithmetic, same gate order), for
   the workspace rail, the Orbi guidance strip, the sound
   block and tests. They name gates and state only; in
   particular they never report a ring diameter or how far
   the marker stands from a ring edge. */
function edExtractBench(b){
  const names=["A","B","C"];
  const smp=edSample(b),rows=smp.rows;
  const span=rows.length?Math.max.apply(null,rows.map(r=>r.V))-Math.min.apply(null,rows.map(r=>r.V)):0;
  if(rows.length<LAB_ED.MINROWS||span<LAB_ED.MINSPAN)
    return {ok:false,done:rows.length,span:span,ix:b.ix||0,sampleName:names[b.ix||0]};
  const pts=rows.map(r=>({x:Math.log(r.V),y:Math.log(r.D1*smp.D1/(2*LAB_ED.L))}));
  const n=pts.length;let sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(p=>{sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  const den=n*sxx-sx*sx;
  if(!den)return {ok:false,done:rows.length,span:span,ix:b.ix||0,sampleName:names[b.ix||0]};
  const slope=(n*sxy-sx*sy)/den,inter=(sy-slope*sx)/n;
  const slopeDiff=Math.abs(slope-(-0.5))/0.5*100;
  const meanD1=rows.reduce((s,r)=>s+r.d1,0)/rows.length;
  const errD=Math.abs(meanD1-smp.D1)/smp.D1*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(slopeDiff+errD)/2)));
  return {ok:true,done:rows.length,span:span,ix:b.ix||0,sampleName:names[b.ix||0],
    slope:slope,inter:inter,slopeDiff:slopeDiff,meanD1:meanD1,errD:errD,score:score};
}
function edCalcOf(b){
  const names=["A","B","C"];
  const ex=edExtractBench(b);
  const smp=edSample(b);
  const perSample=b.samples.map((ss,i2)=>{
    const sp=ss.rows.length?Math.max.apply(null,ss.rows.map(r=>r.V))-Math.min.apply(null,ss.rows.map(r=>r.V)):0;
    return {name:names[i2],D1:ss.D1,D2:ss.D2,rows:ss.rows.length,span:sp,
      complete:ss.rows.length>=LAB_ED.MINROWS&&sp>=LAB_ED.MINSPAN,
      current:i2===(b.ix||0)};
  });
  return {ix:b.ix||0,sampleName:names[b.ix||0],
    power:!!b.power,heater:!!b.heater,Vset:b.Vset,range:b.range,
    overload:!!(b.power&&b.Vset>b.range),
    D1:smp.D1,D2:smp.D2,L:LAB_ED.L,
    tgt:b.tgt,mkr:b.mkr,pendD1:b.pendD1,pendD2:b.pendD2,
    rows:smp.rows.length,span:ex.span,
    minRows:LAB_ED.MINROWS,minSpan:LAB_ED.MINSPAN,
    done:ex.done,ok:ex.ok,
    slope:ex.ok?ex.slope:null,slopeDiff:ex.ok?ex.slopeDiff:null,
    meanD1:ex.ok?ex.meanD1:null,errD:ex.ok?ex.errD:null,
    doneSamples:perSample.filter(x=>x.complete).length,
    perSample:perSample};
}
/* The shipped record gates, pure: each mirrors, in the shipped
   order, what a press of its record button does at the bench's
   current state, and returns the name of the gate that would
   refuse it (or null when the press lands). */
function edGateKeyDiam(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(!b.heater)return "heaterOff";
  if(!(b.mkr>0))return "markerCentre";
  return null;
}
function edGateKeyRow(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(!b.heater)return "heaterOff";
  if(b.power&&b.Vset>b.range)return "overload";
  if(b.pendD1==null||b.pendD2==null)return "diametersFirst";
  if(!(b.pendD2>b.pendD1))return "outerLarger";
  return null;
}

/* ---------- Exp 54 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[54]=buildEdBench;
window.ORB_LAB_54={meta:{id:54,engine:"1.0"},
  mount:function(session){return buildEdBench(session);},
  paintData:function(session){return paintEdData(session);},
  extract:edExtractBench,calc:edCalcOf,gateKey:edGateKeyRow,gateKeyDiam:edGateKeyDiam};
