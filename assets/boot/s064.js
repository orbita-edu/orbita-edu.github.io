
"use strict";
/* ============================================================
   PHASE 2, BATCH 21 (the final bench batch): Experiments
   58, 59 and 60 (nanoparticle sizing by diffraction and by
   Brownian motion, magnetic rigidity in an accelerator
   chamber, and the CHSH Bell test) as hands-on benches on
   the same lab engine, reusing the kit instruments: the
   screen ruler and marker pattern of Experiment 45 (Exp
   58 stage 1 and Exp 59), the kit glass THERMOMETER and
   the scaled STOPWATCH (Exp 58 stage 2), the ranged
   VOLTMETER of batch 15 (Exp 59), and the counting pattern
   of Experiment 41 with its scaled STOPWATCH and declared
   model statistics (Exp 60). Descriptors are merged into
   LAB_DEFS and builders into LAB_BENCH_BUILDERS below, so
   the existing routing picks them up with no other system
   change. With this batch all 60 experiments are hands-on
   benches.

   THE STANDING RULES of batches 15 to 20 apply in full:
   every bench and its instructions screen open with a
   one-sentence AIM; instructions follow the fixed
   structure (Aim, The idea in brief, Your steps, How you
   extract the result, Watch out) through the structured
   descriptor fields; the layout is compact, with the
   table, graph and extraction in the b15 tabbed sections;
   controls are real, with a working power switch on every
   bench (off means dark panels, no beam or spots, and
   recording disabled); scenes use the approved
   high-detail style (b13 shaded bodies, screws, printed
   scales, bench surface).

   CALIBRATION (audited over the full generatable parameter
   space with perfect readings at real instrument
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent; the audit ran
   on the shipped model functions themselves):
   Exp 58: session radii 350, 400, 450 and 500 nm (the
   diffraction spacing is twice the radius, a close packed
   monolayer), bath temperatures 50, 55 and 60 degrees with
   the stated water viscosities 0.55, 0.50 and 0.47 mPa s
   (the learner may also set the bath to any of the three
   temperatures before stepping; every readout follows the
   one bench temperature). Stage 1 spot positions are read
   on the screen ruler at 0.5 cm granularity: over every
   session radius with each spot read to its nearest mark,
   the worst diffraction spacing error is 0.25 percent.
   Stage 2 step squared displacements equal 4 D t for the
   learner's own stopwatch time rounded once at settle to
   the watch's 0.1 s display (the declared model), positions
   are read with the crosshair at 0.1 micrometre
   granularity: over every session combination and 240,000
   random walks with stopwatch times jittered by up to
   0.4 s, the worst fitted radius error is 2.84 percent and
   the worst two-ruler consistency difference is 2.92
   percent.
   Exp 59: accelerating voltages 100 to 300 V in 5 V steps
   read on the ranged voltmeter at its least count (0.5 V
   on the 150 range, 10 V on the 300 range, the finest
   non overloaded range being the taught choice), fields
   0.20 to 2.00 mT in 0.05 mT steps, diameters read with
   the marker at 0.05 cm granularity, true radii guarded
   to 2.2 to 15 cm. Over 60,000 random valid sessions of
   4 to 8 rows, the worst single row B r against p/q
   deviation is 2.01 percent, the worst mean ratio error
   is 1.19 percent, and the worst slope error of r against
   1/B over a fixed voltage sweep spanning at least 0.4
   per mT in 1/B is 1.11 percent.
   Exp 60: session visibilities 0.95, 0.97 and 0.99,
   coincidence totals 300 and 340 counts per stated
   interval, accidental counts 2 and 3; the model CHSH
   value S then lies between 2.63 and 2.77. Counts are
   the declared model counts for the learner's own
   stopwatch time, and E and S are computed from rates,
   so counting time cancels. Over every session
   combination and 8,000 random counting sessions with
   each run's time jittered between 18 and 22 s, the
   worst S error is 0.69 percent and the worst single E
   deviation is 0.005.
   ============================================================ */

/* ---------- Exp 58 bench code (moved to labs/exp58.v1.js) ----------
   The nanoparticle sizing bench (SAMPLES suspensions, the
   diffusion/qOf model, scene and extraction) lives in
   labs/exp58.v1.js as an ORB_ELEC_ENGINE spec, loaded on
   demand by the one generic lab loader. What stays in this
   monolith for Experiment 58, and why: the LAB_DEFS[58]
   descriptor below (replaced at load by ORB_ELEC_CFG[58],
   whose init is bench={} for the engine), the theory, quiz
   and numeric content for 58, and the fs58 workspace shell,
   prep contract and prediction, free play, sound and Orbi
   guidance blocks, which read the bench's functions at run
   time behind their existing typeof guards, exactly as the
   fs57 shell reads Experiment 57's. The shared primitives the
   bench calls stay in this shell: T, AR, filmScrew,
   feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, LAB_INSTRUMENTS, labPlot12 and labFit. */

/* ============================================================
   EXP 59: MAGNETIC RIGIDITY IN AN ACCELERATOR CHAMBER
   (rebuilt to the unified direct-manipulation paradigm,
   round N4, 2026-12-06). ONE workspace: the vacuum chamber
   with its centimetre grid and hand-dragged measuring
   marker, and at the foot of the same scene a control deck
   carrying the power rocker, the accelerating-voltage knob
   and the magnet-field knob (both rotated by circular
   drags and refined by their step pads: 5 V and 0.05 mT),
   the voltmeter range switch and the beam shutter lever.
   There are NO HTML sliders and NO typed readings anywhere
   on this bench: the learner sets the voltage on its
   unnumbered knob and reads it on the kit ranged voltmeter
   (150 and 300 V ranges, overload pinning and warning),
   sets the field on its knob and reads it on the field
   panel in tesla at 0.00005 T granularity, and measures
   the track diameter on the chamber grid with the marker.
   Pressing Record row stamps the three STANDING displayed
   values at that instant: the needle's reading (the set
   voltage rounded once to the selected range's least
   count, exactly what the eye reads off the dial), the
   field panel's standing field, and the marker's standing
   diameter. Rows store that voltage, the momentum over
   charge computed by the bench's displayed relativistic
   formula from it, the field and the radius. At least four
   rows, with a sweep of at least three rows at one fixed
   voltage spanning at least 0.4 per mT in 1/B, unlock the
   extraction below the workspace: the mean and spread of
   B times r against p over q, and the graph of r against
   1/B whose through-origin slope checks the same constant.
   The readings table sits behind the table button inside
   the workspace.
   THIS EXPERIMENT HAS NO MEASURED SAMPLE BY NATURE: it
   verifies a universal identity, B r = p/q, at settings the
   learner chooses freely; the accepted value (the ratio
   exactly 1.000, and p/q from the stated relation) is not
   the hidden property of any specimen, so no sample slots
   are offered (the Experiment 60 precedent).
   SINGLE SOURCE OF TRUTH (the Experiment 34 rule): the
   physical constants live once in LAB_RG and every
   measurement-geometry value (chamber entry, beam row,
   pixel-per-centimetre, deck rectangles, knob centres) once
   in RG_GEOM; the scene drawing, the knob and marker drag
   conversions, the pad and switch hit tests, the needle
   reading and the row stamps all read those two definitions
   and nothing else. Values are kept at full internal
   precision; rounding happens once, at display or at the
   record stamp, at the real instrument's resolution.
   CALIBRATION (unchanged from the shipped audit, which ran
   on the same model functions and granularities):
   accelerating voltages 100 to 300 V in 5 V steps read on
   the ranged voltmeter at its least count (5 V on the 150
   range, 10 V on the 300 range), fields 0.20 to 2.00 mT in
   0.05 mT steps, diameters read with the marker at 0.05 cm
   granularity, true radii guarded to 2.2 to 15 cm, and the
   full grid holds exactly 1327 recordable (V, B) pairs. An
   independent re-audit of the rebuilt bench (26,492 random
   realistic learner sessions of 4 to 8 rows, marker read to
   its nearest 0.05 cm, needle read at the least count of
   the finest non-overloaded range) found the worst single
   row B r against p/q deviation 2.01 percent, the worst
   mean ratio error 1.55 percent, and the worst slope error
   of r against 1/B 1.69 percent with the through-origin fit
   sum(xy)/sum(x^2) (the physics passes through the origin:
   r vanishes as 1/B vanishes), with a worst score of 99. The
   relativistic relation is used identically by the
   displayed formula, the model and the extraction (its
   correction at 300 V is 0.015 percent, and the stated rest
   energy 0.511 MeV is exactly LAB_RG.E0).
   DECLARED PARADIGM CHANGE (interaction only, no generator,
   gate, tolerance or scoring change): the old build let the
   learner type the voltage into a box; the row now stamps
   the needle's standing reading instead, and while the
   voltmeter is overloaded (set voltage above the selected
   range, needle pinned) no standing reading exists, so row
   recording is refused until a non-overloaded range is
   chosen on the deck switch. The old separate
   record-diameter step is merged into Record row, which
   stamps diameter, field and voltage together from their
   standing displays.
   ============================================================ */
const LAB_RG={E0:511000,EC:1.602176634e-19,CL:2.99792458e8};
function rgP(V){const KE=V*LAB_RG.EC;return Math.sqrt(KE*KE+2*KE*LAB_RG.E0*LAB_RG.EC)/LAB_RG.CL;}
function rgPQ(V){return rgP(V)/LAB_RG.EC*1e5;}
function rgRcm(V,BmT){return rgPQ(V)/BmT;}
/* RG_GEOM: the ONE measurement-geometry definition of this
   bench (the Experiment 34 rule). The chamber entry point
   and beam row, the pixel-per-centimetre scale of the
   chamber grid and ruler, and the hit rectangles and knob
   centres of the control deck drawn at the foot of the
   scene (power rocker, the two knobs and their step pads,
   the range switch, the shutter lever and the standing
   diameter window). The scene drawing, the circular knob
   drag conversions, the marker drag conversion, every hit
   test and the recorded diameter all read these numbers
   and nothing else, so the drawn instrument and the
   recorded value can never drift apart. */
const RG_GEOM={W:360,H:412,EX:54,CY:126,pxCm:8,
  deck:{x:4,y:288,w:352,h:116},
  pwr:{x:12,y:318,w:46,h:50},
  knobV:{cx:108,cy:343,r:25,hit:32},
  padVm:{x:142,y:327,w:24,h:32},padVp:{x:170,y:327,w:24,h:32},
  knobB:{cx:240,cy:343,r:25,hit:32},
  padBm:{x:274,y:327,w:24,h:32},padBp:{x:302,y:327,w:24,h:32},
  rng:{x:12,y:376,w:88,h:24},
  shut:{x:106,y:376,w:88,h:24},
  win:{x:200,y:376,w:148,h:24}};
/* Knob sweeps: the pointer angle (degrees, 0 at twelve
   o'clock, clockwise positive) maps linearly over the
   -135 to +135 degree sweep onto the knob's range, snapped
   to the generator step (5 V, 0.05 mT). One pair of
   conversions serves the drawing (value to angle) and the
   drag (angle to value), so the pointer the learner sees
   is the value the bench holds. */
function rgKnobAngle(kind,val){
  const f=kind==="V"?(val-100)/200:(val-0.2)/1.8;
  return -135+270*Math.max(0,Math.min(1,f));
}
function rgMarkerX(d){return RG_GEOM.EX+d*RG_GEOM.pxCm;}
function rgMarkerVal(px){return Math.max(0,Math.min(30,Math.round(((px-RG_GEOM.EX)/RG_GEOM.pxCm)*20)/20));}
/* The needle's standing reading: the set voltage rounded
   once to the selected range's least count (5 V on the 150
   range, 10 V on the 300 range), exactly what the eye reads
   off the voltmeter dial. Null while overloaded: the needle
   is pinned at full scale and no standing reading exists. */
function rgNeedleV(b){
  if(b.Vset>b.range)return null;
  const lc=b.range===150?5:10;
  return Math.round(b.Vset/lc)*lc;
}
function rgPanelSVG(b){
  if(!b.power)return b15DarkPanel("MAGNET FIELD",T("شغّل طاقة المنصة لتشغيل مصدر المغناطيس","Switch the bench power on to run the magnet supply"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة مجال مغناطيسي رقمية تعرض المجال داخل الغرفة بالتسلا","A digital magnetic field panel displaying the field inside the chamber in tesla")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">MAGNET FIELD · B</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle" style="font-size:27px">${(b.B/1000).toFixed(5)}</text>
    <text class="dig-unit" x="300" y="95" text-anchor="middle">T</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">electromagnet supply · 0.20 to 2.00 mT</text>
    <rect x="52" y="150" width="256" height="7" rx="3.5" fill="#38bdf8" opacity="0.18"/>
    <rect x="52" y="150" width="${(256*(b.B-0.2)/1.8).toFixed(1)}" height="7" rx="3.5" fill="#38bdf8" opacity="0.75"/>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.00005 T</text>
  </svg>`;
}
function rgKnobSVG(kind,val,sel){
  const k=kind==="V"?RG_GEOM.knobV:RG_GEOM.knobB;
  const a=rgKnobAngle(kind,val)*Math.PI/180;
  let ticks="";
  for(let i=0;i<=10;i++){
    const ta=(-135+27*i)*Math.PI/180,sx=Math.sin(ta),sy=-Math.cos(ta),long=i%5===0;
    ticks+=`<line x1="${(k.cx+(k.r+1)*sx).toFixed(1)}" y1="${(k.cy+(k.r+1)*sy).toFixed(1)}" x2="${(k.cx+(k.r+(long?7:4))*sx).toFixed(1)}" y2="${(k.cy+(k.r+(long?7:4))*sy).toFixed(1)}" stroke="#9aa5b3" stroke-width="${long?1.4:0.9}"/>`;
  }
  const e1=(-135)*Math.PI/180,e2=(135)*Math.PI/180;
  const lo=kind==="V"?"100":"0.2",hi=kind==="V"?"300":"2.0";
  return `${ticks}
   <text x="${(k.cx+(k.r+13)*Math.sin(e1)).toFixed(1)}" y="${(k.cy-(k.r+13)*Math.cos(e1)+3).toFixed(1)}" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${lo}</text>
   <text x="${(k.cx+(k.r+13)*Math.sin(e2)).toFixed(1)}" y="${(k.cy-(k.r+13)*Math.cos(e2)+3).toFixed(1)}" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${hi}</text>
   <circle cx="${k.cx}" cy="${k.cy}" r="${k.r}" fill="#2b333d" stroke="${sel?"#fbbf24":"#5b6572"}" stroke-width="${sel?2.4:1.4}"/>
   <circle cx="${k.cx}" cy="${k.cy}" r="${k.r-6}" fill="#1c222a" stroke="#12161c" stroke-width="0.8"/>
   <line x1="${k.cx}" y1="${k.cy}" x2="${(k.cx+(k.r-3)*Math.sin(a)).toFixed(1)}" y2="${(k.cy-(k.r-3)*Math.cos(a)).toFixed(1)}" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
   <circle cx="${k.cx}" cy="${k.cy}" r="4.2" fill="#39424e" stroke="#12161c" stroke-width="0.8"/>`;
}
function rgDeckSVG(b){
  const G=RG_GEOM;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+20).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:13px;font-weight:700">${label}</text>`;
  const lbl=(x,txt)=>`<text x="${x}" y="309" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${txt}</text>`;
  const r150=b.range===150;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   ${lbl(35,"POWER")}${lbl(108,"ACCEL V")}${lbl(168,"±5 V")}${lbl(240,"FIELD B")}${lbl(300,"±0.05 mT")}
   <rect x="${G.pwr.x}" y="${G.pwr.y}" width="${G.pwr.w}" height="${G.pwr.h}" rx="5" fill="${b.power?"#14532d":"#1c2025"}" stroke="${b.sel==="pwr"?"#fbbf24":"#5b6572"}" stroke-width="${b.sel==="pwr"?2.2:1.2}"/>
   <text x="${G.pwr.x+G.pwr.w/2}" y="${G.pwr.y+30}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${b.power?"#86efac":"#9aa5b3"}">${b.power?"ON":"OFF"}</text>
   ${rgKnobSVG("V",b.Vset,b.sel==="knobV")}
   ${pad(G.padVm,"−",b.sel==="padVm")}${pad(G.padVp,"+",b.sel==="padVp")}
   ${rgKnobSVG("B",b.B,b.sel==="knobB")}
   ${pad(G.padBm,"−",b.sel==="padBm")}${pad(G.padBp,"+",b.sel==="padBp")}
   <rect x="${G.rng.x}" y="${G.rng.y}" width="${G.rng.w}" height="${G.rng.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="rng"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="rng"?2.2:1.2}"/>
   <rect x="${r150?G.rng.x+2:G.rng.x+G.rng.w/2}" y="${G.rng.y+2}" width="${G.rng.w/2-4}" height="${G.rng.h-4}" rx="4" fill="#14532d"/>
   <text x="${G.rng.x+G.rng.w/4}" y="${G.rng.y+16}" text-anchor="middle" style="fill:${r150?"#86efac":"#7d8ea0"};font-size:10px;font-weight:800">150</text>
   <text x="${G.rng.x+3*G.rng.w/4}" y="${G.rng.y+16}" text-anchor="middle" style="fill:${!r150?"#86efac":"#7d8ea0"};font-size:10px;font-weight:800">300</text>
   <rect x="${G.shut.x}" y="${G.shut.y}" width="${G.shut.w}" height="${G.shut.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="shut"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="shut"?2.2:1.2}"/>
   <rect x="${b.shut?G.shut.x+2:G.shut.x+G.shut.w/2}" y="${G.shut.y+2}" width="${G.shut.w/2-4}" height="${G.shut.h-4}" rx="4" fill="${b.shut?"#7f1d1d":"#14532d"}"/>
   <text x="${G.shut.x+G.shut.w/4}" y="${G.shut.y+16}" text-anchor="middle" style="fill:${b.shut?"#fca5a5":"#7d8ea0"};font-size:9px;font-weight:800">${T("مغلق","SHUT")}</text>
   <text x="${G.shut.x+3*G.shut.w/4}" y="${G.shut.y+16}" text-anchor="middle" style="fill:${!b.shut?"#86efac":"#7d8ea0"};font-size:9px;font-weight:800">${T("مفتوح","OPEN")}</text>
   <rect x="${G.win.x}" y="${G.win.y}" width="${G.win.w}" height="${G.win.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="marker"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="marker"?2.2:1.2}"/>
   <text x="${G.win.x+G.win.w/2}" y="${G.win.y+16}" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:11px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">d = ${b.marker.toFixed(2)} cm</text>`;
}
function rgSceneSVG(b){
  const G=RG_GEOM,EX=G.EX,CY=G.CY,pxCm=G.pxCm;
  let grid="";
  for(let cm=-2;cm<=34;cm++){
    const x=EX+cm*pxCm;
    grid+=`<line x1="${x}" y1="16" x2="${x}" y2="236" stroke="var(--muted)" stroke-width="${cm%5===0?0.9:0.5}" opacity="${cm%5===0?0.4:0.2}"/>`;
  }
  for(let y=22;y<=230;y+=pxCm){
    grid+=`<line x1="32" y1="${y}" x2="328" y2="${y}" stroke="var(--muted)" stroke-width="0.5" opacity="0.18"/>`;
  }
  const rCm=(b.power&&!b.shut)?rgRcm(b.Vset,b.B):0,rPx=rCm*pxCm;
  const coilGlow=b.power?(0.10+0.30*(b.B-0.2)/1.8):0;
  const bladeTop=b.shut?CY-36:CY-110;
  const coils=[92,268].map(cx=>`<g><rect x="${cx-12}" y="240" width="24" height="34" fill="url(#rgSteel)"/><rect x="${cx-12}" y="240" width="24" height="7" fill="#ffffff" opacity="0.18"/><ellipse cx="${cx}" cy="${CY}" rx="16" ry="110" fill="none" stroke="url(#rgCopper)" stroke-width="13"/><ellipse cx="${cx}" cy="${CY}" rx="16" ry="110" fill="none" stroke="#40260e" stroke-width="13" stroke-dasharray="2.5 4.5" opacity="0.45"/><ellipse cx="${cx}" cy="${CY}" rx="16" ry="110" fill="none" stroke="#38bdf8" stroke-width="13" opacity="${coilGlow.toFixed(2)}"/></g>`).join("");
  let ruler="";
  for(let v=0;v<=30;v++){
    const x=EX+v*pxCm,h=v%5===0?10:6;
    ruler+=`<line x1="${x}" y1="246" x2="${x}" y2="${246+h}" stroke="var(--muted)" stroke-width="${v%5===0?1.1:0.7}"/>`;
    if(v%5===0)ruler+=`<text class="ins-num-sm" x="${x}" y="270" text-anchor="middle">${v}</text>`;
  }
  const mx=rgMarkerX(b.marker),selM=b.sel==="marker";
  return `<defs><clipPath id="rgClip"><rect x="32" y="16" width="296" height="220"/></clipPath><linearGradient id="rgSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ccd6dc"/><stop offset=".45" stop-color="#8d9aa3"/><stop offset="1" stop-color="#5b6871"/></linearGradient><linearGradient id="rgCopper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a4d1f"/><stop offset=".5" stop-color="#e8a558"/><stop offset="1" stop-color="#8a4d1f"/></linearGradient><linearGradient id="rgGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2" stop-opacity=".22"/><stop offset=".5" stop-color="#bfe3f2" stop-opacity=".05"/><stop offset="1" stop-color="#7fb6cc" stop-opacity=".15"/></linearGradient></defs>
   <rect class="b13-bench" x="0" y="274" width="360" height="8"/>
   ${coils}
   <rect x="32" y="16" width="296" height="220" fill="url(#rgGlass)"/>
   ${grid}
   <rect x="40" y="23" width="130" height="9" rx="4.5" fill="#ffffff" opacity="0.10"/>
   <g clip-path="url(#rgClip)">
   ${b.power?(b.shut?`<line x1="${EX}" y1="${CY}" x2="61" y2="${CY}" stroke="#38bdf8" stroke-width="5" opacity="0.30"/><line x1="${EX}" y1="${CY}" x2="61" y2="${CY}" stroke="#38bdf8" stroke-width="2" opacity="0.9"/><circle cx="61" cy="${CY}" r="4.5" fill="#7dd3fc" opacity="0.85"/>`:`<circle cx="${(EX+rPx).toFixed(1)}" cy="${CY}" r="${rPx.toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="6" opacity="0.16"/><circle cx="${(EX+rPx).toFixed(1)}" cy="${CY}" r="${rPx.toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="2.4" opacity="0.95"/><line x1="${EX}" y1="${CY}" x2="${(EX+2*rPx).toFixed(1)}" y2="${CY}" stroke="#38bdf8" stroke-width="1.3" opacity="0.55"/><line x1="${(EX+2*rPx).toFixed(1)}" y1="${CY}" x2="${(EX+2*rPx).toFixed(1)}" y2="246" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/><circle cx="${(EX+2*rPx).toFixed(1)}" cy="${CY}" r="3.2" fill="#7dd3fc"/>`):""}
   </g>
   <rect x="32" y="16" width="296" height="220" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
   <rect x="26" y="7" width="308" height="10" rx="3" fill="url(#rgSteel)"/>
   <rect x="26" y="235" width="308" height="10" rx="3" fill="url(#rgSteel)"/>
   ${b14Screw(36,12)}${b14Screw(324,12)}${b14Screw(36,240)}${b14Screw(324,240)}
   <rect class="b13-body" x="2" y="${CY-16}" width="50" height="32" rx="7"/>
   <rect class="b13-shade" x="2" y="${CY-16}" width="50" height="10" rx="7"/>
   ${b14Screw(10,CY-8)}${b14Screw(42,CY-8)}
   <polygon points="50,${CY-5} 56,${CY-2.4} 56,${CY+2.4} 50,${CY+5}" fill="url(#rgSteel)"/>
   <circle cx="52" cy="${CY}" r="3.4" fill="#fbbf24" opacity="${b.power?0.95:0.25}"/>
   <g><rect x="61" y="${bladeTop}" width="13" height="72" rx="2.5" fill="url(#rgSteel)" stroke="#3d4850" stroke-width="0.8"/><rect x="64.5" y="${bladeTop-9}" width="6" height="10" rx="2" fill="#3d4850"/>${b.shut?`<text class="ins-num-sm" x="67.5" y="${bladeTop+86}" text-anchor="middle">${T("الغالق","shutter")}</text>`:""}</g>
   <text class="ins-num-sm" x="27" y="${CY-26}" text-anchor="middle">${T("المسدس الإلكتروني","electron gun")}</text>
   <circle cx="${EX}" cy="${CY}" r="3.4" fill="var(--amber)"/>
   <text class="ins-num-sm" x="${EX}" y="${CY+34}" text-anchor="middle">${T("نقطة الدخول (صفر المسطرة)","entry point (ruler zero)")}</text>
   <text class="ins-num-sm" x="180" y="34" text-anchor="middle">${T("غرفة التفريغ: شبكة سنتيمترية، والمجال عمودي على الصفحة","Vacuum chamber: centimetre grid, field perpendicular to the page")}</text>
   <rect x="30" y="244" width="300" height="13" class="b13-body"/>
   ${ruler}
   ${selM?`<rect x="${(mx-7).toFixed(1)}" y="2" width="14" height="262" fill="#fbbf24" opacity="0.10"/>`:""}
   <line x1="${mx.toFixed(1)}" y1="10" x2="${mx.toFixed(1)}" y2="258" stroke="var(--amber)" stroke-width="${selM?3:2}"/>
   <polygon points="${mx.toFixed(1)},4 ${(mx-5).toFixed(1)},14 ${(mx+5).toFixed(1)},14" fill="var(--amber)"/>
   <rect x="${(mx-8).toFixed(1)}" y="0" width="16" height="6" rx="3" fill="var(--amber)"/>
   ${rgDeckSVG(b)}`;
}
function buildRgBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (slider controls, a typed voltage box and
     tabbed panes) into the unified direct-manipulation
     shape: the saved power, range, set voltage, field,
     marker and shutter states carry over untouched, the
     rows live in session.rows and are preserved as they
     are, and only the new interaction fields are added. */
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="knobV";
  delete b.tab;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="rgState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="rgScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الصلابة المغناطيسية: غرفة تفريغ بشبكة سنتيمترية وعلامة قياس تُسحب باليد على مسطرة الغرفة، ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ومقبض جهد تسريع ومقبض مجال مغناطيسي يُداران بالسحب الدائري مع وسادات خطوة، ومفتاح مدى الفولتميتر وذراع غالق الشعاع ونافذة القطر الواقف","The magnetic rigidity workspace: a vacuum chamber with a centimetre grid and a hand-dragged measuring marker on the chamber ruler, and a control deck at the foot of the scene carrying a power rocker, an accelerating voltage knob and a magnet field knob rotated by circular drags with step pads, the voltmeter range switch, the beam shutter lever and the standing diameter window")}"><svg id="rg2Svg" viewBox="0 0 360 412" role="img" aria-label="${T("منصة صلابة مغناطيسية: مسدس إلكتروني وغرفة تفريغ بملفَّي هلمهولتز وشعاع ينحني في قوس دائري يُقاس قطره بعلامة تُسحب باليد، ولوحة تحكم أسفل المشهد بمقبضَي جهد ومجال ومفتاحَي مدى وغالق","A magnetic rigidity bench: an electron gun and a vacuum chamber with Helmholtz coils and a beam curving in a circular arc whose diameter is measured with a hand-dragged marker, and a control deck at the foot of the scene with voltage and field knobs and range and shutter switches")}"></svg></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="rgVM"></div>
     <div id="rgPanel"></div>
   </div>
   <p class="small b15-ovl" id="rgOvl" style="display:none">${T("تحذير زيادة الحمل: الجهد المضبوط فوق مدى الفولتميتر المختار، فالإبرة مثبتة عند نهاية التدريج ولا توجد قراءة واقفة. بدّل مدى الفولتميتر من مفتاحه على لوحة التحكم إلى المدى الأكبر.","Overload warning: the set voltage is above the selected voltmeter range, so the needle is pinned at full scale and no standing reading exists. Switch the voltmeter range from its switch on the control deck to the higher range.")}</p>
   <button class="btn amber block" id="rgRecRow" style="margin-top:10px;min-height:52px">${T("تسجيل الصف بالقيم الواقفة (الجهد من الإبرة · المجال من اللوحة · القطر من العلامة)","Record row with the standing values (voltage from the needle · field from the panel · diameter from the marker)")}</button>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="rgTblBtn" style="min-height:52px"></button>
     <span class="lab-chip" id="rgStat"></span>
   </div>
   <p class="small lab-hint" id="rgHint"></p>
   <div id="rgTblPanel" style="display:none"></div>
   <div id="rgDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#rgHint");
  const svg=q("#rg2Svg");
  const paintScene=()=>{if(svg)svg.innerHTML=rgSceneSVG(b);};
  const paint=()=>{
    paintScene();
    const vm=q("#rgVM");if(vm)vm.innerHTML=LAB_INSTRUMENTS.voltmeterR(b.power?b.Vset:0,b.range);
    const pn=q("#rgPanel");if(pn)pn.innerHTML=rgPanelSVG(b);
    const ovl=q("#rgOvl");if(ovl)ovl.style.display=(b.power&&b.Vset>b.range)?"":"none";
    const tb=q("#rgTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const st=q("#rgStat");
    if(st)st.textContent=T("صفوف مسجلة: ","Recorded rows: ")+session.rows.length+T(" من 4 على الأقل"," of at least 4");
    const sx=q("#rgState");
    if(sx)sx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("شعاع إلكتروني في غرفة تفريغ بين ملفَّي هلمهولتز: الطاقة ","An electron beam in a vacuum chamber between Helmholtz coils: the power is ")+(b.power?T("تعمل","on"):T("مطفأة: اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيلها","off: tap the power rocker on the control deck at the foot of the scene to switch it on"))+T(". أدر مقبض جهد التسريع بالسحب الدائري (واضبطه بوسادتَي خطوته ±5 V) واقرأ الجهد على إبرة الفولتميتر تحت مساحة العمل، واختر أصغر مدى لا يثبّت الإبرة من مفتاح المدى على اللوحة. أدر مقبض المجال بالسحب الدائري (واضبطه بوسادتَي خطوته ±0.05 mT) واقرأ المجال على لوحته بالتسلا. اسحب علامة القياس بيدك على مسطرة الغرفة حتى يقف خطها على الحافة البعيدة للمسار، واقرأ القطر الواقف في نافذة اللوحة، ثم اضغط «تسجيل الصف»: يختم الصف القيم الواقفة الثلاث كما هي معروضة. جدولك خلف زر «جدول القراءات» داخل مساحة العمل، والرسم والاستخراج يظهران تحتها حين تكتمل البيانات.",". Rotate the accelerating voltage knob by circular drag (and refine it with its ±5 V step pads) and read the voltage on the voltmeter needle below the workspace, choosing the smallest range that does not pin the needle from the range switch on the deck. Rotate the field knob by circular drag (and refine it with its ±0.05 mT step pads) and read the field on its panel in tesla. Drag the measuring marker by hand on the chamber ruler until its line stands on the far edge of the track, read the standing diameter in the deck window, then press Record row: the row stamps the three standing values exactly as displayed. Your table sits behind the Readings table button inside the workspace, and the graph and extraction appear below it when the data is complete.");
  };
  const paintAll=()=>{paint();paintRgData(session);};
  session._rgPaint=paintAll;
  paint();paintRgData(session);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#rgTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#rgTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#rgRecRow").onclick=()=>{
    if(session.finished)return;
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا من مفتاح الطاقة على لوحة التحكم أسفل المشهد، فمن غير طاقة لا شعاع ولا قياس ولا تسجيل.","The power is off: switch it on first from the power rocker on the control deck at the foot of the scene; with no power there is no beam, no measurement and no recording.");return;}
    if(b.shut){hint.textContent=T("غالق الشعاع مغلق: صفيحته تحجب الشعاع عند مدخل الغرفة فلا مسار يُقاس. افتحه من ذراعه على لوحة التحكم أولًا.","The beam shutter is closed: its plate blocks the beam at the chamber entrance, so there is no track to measure. Open it from its lever on the control deck first.");return;}
    const V=rgNeedleV(b);
    if(V==null){hint.textContent=T("الفولتميتر زائد الحمل عند هذا الجهد: الإبرة مثبتة عند نهاية التدريج فلا قراءة واقفة تُختم. بدّل مفتاح المدى على لوحة التحكم إلى 300 V أو اخفض الجهد.","The voltmeter is overloaded at this voltage: the needle is pinned at full scale, so there is no standing reading to stamp. Switch the range switch on the control deck to 300 V or lower the voltage.");return;}
    const rt=rgRcm(b.Vset,b.B);
    if(rt<2.2||rt>15){hint.textContent=T("مسار الشعاع عند هذا الإعداد لا يناسب شبكة الغرفة (نصف قطره ","The beam track at this setting does not fit the chamber grid (its radius is ")+AR(rt.toFixed(1))+T(" cm): كبّر المجال أو صغّره، أو غيّر الجهد، حتى يقع نصف القطر بين 2.2 و15 سنتيمترًا."," cm): raise or lower the field, or change the voltage, until the radius lies between 2.2 and 15 centimetres.");return;}
    if(!(b.marker>0)){hint.textContent=T("حرّك علامة القياس إلى الحافة البعيدة للمسار أولًا: اسحبها بيدك على مسطرة الغرفة أو اضبطها بسهمَي لوحة المفاتيح وهي محددة.","Move the measuring marker onto the far edge of the track first: drag it by hand on the chamber ruler or refine it with the keyboard arrows while it is selected.");return;}
    const row={V:V,B:b.B,pq:rgPQ(V),d:b.marker,r:b.marker/2};
    const ix=session.rows.findIndex(r=>r.V===row.V&&r.B===row.B);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.V-y.V||x.B-y.B);
    paintAll();
    /* Hand keyboard focus back to the scene after the record
       click (it lands on the record button), so the arrow keys
       keep stepping the selected control (Round 6 sweep fix K7). */
    focusScene();
    hint.textContent=T("سُجّل الصف في الجدول بالقيم الواقفة: جهد ","Row recorded in the table with the standing values: voltage ")+AR(V)+T(" V من قراءة الإبرة على مدى "," V from the needle reading on the ")+AR(b.range)+T(" V، ومجال "," V range, field ")+(b.B/1000).toFixed(5)+T(" T، وقطر "," T, and diameter ")+AR(b.marker.toFixed(2))+T(" cm. غيّر المجال أو الجهد وكرر، وتذكّر مسح المجال عند جهد واحد ثابت للرسم."," cm. Change the field or the voltage and repeat, and remember the field sweep at one fixed voltage for the graph.");
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown themselves:
     the power rocker toggles the power, the range switch
     toggles the voltmeter range, the shutter lever toggles
     the shutter, and each step pad tap steps its knob's
     standing value by exactly one step (5 V, 0.05 mT) at
     pointerdown. The two knobs are rotated by circular
     drags around their centres and the marker is dragged by
     hand along the chamber ruler; drags carry their pointer
     id, end at pointerup or pointercancel, and are never
     cancelled by a pointermove that reports no button held.
     Every conversion reads the one RG_GEOM definition the
     scene itself is drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/RG_GEOM.W,r.height/RG_GEOM.H);
    const ox=(r.width-RG_GEOM.W*sc)/2,oy=(r.height-RG_GEOM.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const inKnob=(p,k)=>Math.hypot(p.x-k.cx,p.y-k.cy)<=k.hit;
  const focusScene=()=>{const sb=q("#rgScene");if(sb)sb.focus();};
  const setV=v=>{b.Vset=Math.max(100,Math.min(300,Math.round(v/5)*5));};
  const setB=v=>{b.B=Math.max(0.2,Math.min(2,Math.round(v*20)/20));};
  const setMarker=v=>{b.marker=rgMarkerVal(RG_GEOM.EX+v*RG_GEOM.pxCm);};
  const stepV=d=>{
    b.sel=d<0?"padVm":"padVp";setV(b.Vset+d);focusScene();paint();
    hint.textContent=T("خطوة جهد: الجهد المضبوط الآن ","Voltage step: the set voltage is now ")+AR(b.Vset)+T(" V، وقراءة الإبرة الواقفة على مدى "," V, and the needle's standing reading on the ")+AR(b.range)+T(" V هي "," V range is ")+(rgNeedleV(b)==null?T("زائدة الحمل: الإبرة مثبتة، بدّل إلى مدى أكبر","overloaded: the needle is pinned, switch to a higher range"):AR(rgNeedleV(b))+T(" V"," V"))+T(". تابع بمقبض الجهد أو وسادتَي خطوته ±5 V أو بسهمَي لوحة المفاتيح والمقبض محدد.",". Continue with the voltage knob, its ±5 V step pads, or the keyboard arrows with the knob selected.");
  };
  const stepB=d=>{
    b.sel=d<0?"padBm":"padBp";setB(b.B+d);focusScene();paint();
    hint.textContent=T("خطوة مجال: المجال الواقف على لوحته الآن ","Field step: the standing field on its panel is now ")+(b.B/1000).toFixed(5)+T(" T. تابع بمقبض المجال أو وسادتَي خطوته ±0.05 mT أو بسهمَي لوحة المفاتيح والمقبض محدد."," T. Continue with the field knob, its ±0.05 mT step pads, or the keyboard arrows with the knob selected.");
  };
  const stepMarker=d=>{
    b.sel="marker";setMarker(b.marker+d);focusScene();paint();
    hint.textContent=T("خطوة علامة: القطر الواقف في نافذة اللوحة الآن ","Marker step: the standing diameter in the deck window is now ")+b.marker.toFixed(2)+T(" cm. تابع بسحب العلامة بيدك أو بسهمَي لوحة المفاتيح وهي محددة حتى يقف خطها على الحافة البعيدة للمسار بالضبط."," cm. Continue by dragging the marker by hand or with the keyboard arrows while it is selected until its line stands exactly on the far edge of the track.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),G=RG_GEOM;
    if(inRect(p,G.pwr)){
      b.sel="pwr";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: الشعاع والفولتميتر ولوحة المجال حية، ويمكنك الإدارة والسحب والتسجيل.","The bench is on: the beam, the voltmeter and the field panel are live, and you can rotate, drag and record.")
        :T("أُطفئت المنصة: الشعاع مطفأ والألواح مظلمة والتسجيل مرفوض حتى تعيد تشغيلها بضغط مفتاح الطاقة. صفوفك المسجلة محفوظة كما هي.","The bench is off: the beam is out, the panels are dark and recording is refused until you switch it back on by tapping the power rocker. Your recorded rows are kept as they are.");
      paint();
      return;
    }
    if(inRect(p,G.padVm)){stepV(-5);return;}
    if(inRect(p,G.padVp)){stepV(5);return;}
    if(inRect(p,G.padBm)){stepB(-0.05);return;}
    if(inRect(p,G.padBp)){stepB(0.05);return;}
    if(inRect(p,G.rng)){
      b.sel="rng";b.range=b.range===150?300:150;focusScene();paint();
      hint.textContent=T("مدى الفولتميتر الآن ","The voltmeter range is now ")+AR(b.range)+T(" V: أصغر عدّ عليه "," V: its least count is ")+AR(b.range===150?5:10)+T(" V، فاختر دائمًا أصغر مدى لا يثبّت الإبرة عند الجهد المضبوط."," V, so always choose the smallest range that does not pin the needle at the set voltage.");
      return;
    }
    if(inRect(p,G.shut)){
      b.sel="shut";b.shut=!b.shut;focusScene();paint();
      hint.textContent=b.shut?T("أُغلق غالق الشعاع: صفيحته المعدنية تحجب الشعاع عند مدخل الغرفة، فلا يظهر مسار ولا يُسجَّل صف حتى تفتحه.","The beam shutter is closed: its steel plate blocks the beam at the chamber entrance, so no track appears and no row can be recorded until you open it."):T("فُتح غالق الشعاع: الشعاع يصل إلى الغرفة من جديد ويظهر مساره.","The beam shutter is open: the beam reaches the chamber again and its track appears.");
      return;
    }
    if(inRect(p,G.win)){
      /* The standing diameter window is the marker's own readout:
         it is drawn with the marker's selected highlight, so a tap
         on it must also SELECT the marker — without this hit test
         the tap fell through, b.sel kept the previously used
         control (the field knob, in the sweep's session), and the
         arrow keys then stepped that control instead of the
         diameter (Round 6 sweep fix K3b). */
      b.sel="marker";focusScene();paint();
      hint.textContent=T("نافذة القطر محددة: سهمَا لوحة المفاتيح يضبطان علامة القياس الآن (0.05 cm في الخطوة)، واسحب العلامة بيدك على مسطرة الغرفة حتى يقف خطها على الحافة البعيدة للمسار.","The diameter window is selected: the keyboard arrows now step the measuring marker (0.05 cm per step); drag the marker by hand on the chamber ruler until its line stands exactly on the far edge of the track.");
      return;
    }
    if(inKnob(p,G.knobV)){
      /* The knobs turn incrementally from the grab point (Round 5
         drag audit): the same 270 degree sweep and the same grids,
         but grabbing a knob away from its pointer never snaps the
         value. The marker keeps its grab offset the same way. */
      drag={role:"knobV",pid:e.pointerId,last:Math.atan2(p.x-G.knobV.cx,-(p.y-G.knobV.cy))*180/Math.PI,acc:0,startV:b.Vset};
      b.sel="knobV";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      focusScene();e.preventDefault();paintSoon();
      return;
    }
    if(inKnob(p,G.knobB)){
      drag={role:"knobB",pid:e.pointerId,last:Math.atan2(p.x-G.knobB.cx,-(p.y-G.knobB.cy))*180/Math.PI,acc:0,startV:b.B};
      b.sel="knobB";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      focusScene();e.preventDefault();paintSoon();
      return;
    }
    const mx=rgMarkerX(b.marker);
    if(Math.abs(p.x-mx)<=10&&p.y>=4&&p.y<=262){
      drag={role:"marker",pid:e.pointerId,off:p.x-mx};
      b.sel="marker";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      focusScene();e.preventDefault();paintSoon();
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
    if(drag.role==="knobV"||drag.role==="knobB"){
      const k=drag.role==="knobV"?RG_GEOM.knobV:RG_GEOM.knobB;
      const a=Math.atan2(p.x-k.cx,-(p.y-k.cy))*180/Math.PI;
      let d=a-drag.last;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      if(drag.role==="knobV")setV(drag.startV+drag.acc*200/270);
      else setB(drag.startV+drag.acc*1.8/270);
    }
    else if(drag.role==="marker")b.marker=rgMarkerVal(p.x-drag.off);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paint();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  q("#rgScene").addEventListener("keydown",e=>{
    if(session.finished)return;
    const L=e.key==="ArrowLeft",R=e.key==="ArrowRight";
    if(!L&&!R)return;
    const d=L?-1:1;
    if(b.sel==="knobB"||b.sel==="padBm"||b.sel==="padBp")stepB(0.05*d);
    else if(b.sel==="marker")stepMarker(0.05*d);
    else stepV(5*d);
    e.preventDefault();
  });
}
function paintRgData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const b=session.bench;
  const pT=stage.querySelector("#rgTblPanel"),pG=stage.querySelector("#rgDataBelow");
  if(!pT||!pG)return;
  const rows=session.rows;
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد: اضبط الجهد والمجال، وقِس قطر المسار، وسجّل أول صف.","No rows yet: set the voltage and the field, measure the track diameter, and record your first row.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.V.toFixed(0)}</td><td dir="ltr">${(r.B/1000).toFixed(5)}</td><td dir="ltr">${r.pq.toFixed(2)}</td><td dir="ltr">${r.d.toFixed(2)}</td><td dir="ltr">${r.r.toFixed(2)}</td><td dir="ltr">${(r.B*r.r).toFixed(2)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr><th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th>${T("المجال B (T)","Field B (T)")}</th><th>${T("الزخم على الشحنة p/q (mT·cm)","Momentum over charge p/q (mT·cm)")}</th><th>${T("القطر (cm)","Diameter (cm)")}</th><th>${T("نصف القطر r (cm)","Radius r (cm)")}</th><th>${T("حاصل B في r (mT·cm)","Product B times r (mT·cm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintRgData(session);const tb=stage.querySelector("#rgTblBtn");if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";const st=stage.querySelector("#rgStat");if(st)st.textContent=T("صفوف مسجلة: ","Recorded rows: ")+session.rows.length+T(" من 4 على الأقل"," of at least 4");};});
  const groups={};
  rows.forEach(r=>{const k=r.V.toFixed(0);(groups[k]=groups[k]||[]).push(r);});
  let sweep=null;
  Object.keys(groups).forEach(k=>{
    const g=groups[k];if(g.length<3)return;
    const xs=g.map(r=>1/r.B);
    const span=Math.max.apply(null,xs)-Math.min.apply(null,xs);
    if(span<0.4)return;
    if(!sweep||g.length>sweep.g.length||(g.length===sweep.g.length&&span>sweep.span))sweep={g:g,span:span,V:g[0].V,pq:g[0].pq};
  });
  if(rows.length<4||!sweep){
    const miss=[];
    if(rows.length<4)miss.push(T("صفوف مسجلة: "+AR(rows.length)+" من "+AR(4),"recorded rows: "+rows.length+" of 4"));
    if(!sweep)miss.push(T("مسح عند جهد واحد ثابت: 3 صفوف على الأقل يمتد مقلوب مجالها على 0.4 لكل mT على الأقل (مجالات من نحو 0.5 إلى نحو 2 mT مثلًا)","a sweep at one fixed voltage: at least 3 rows whose reciprocal field spans at least 0.4 per mT (fields from about 0.5 to about 2 mT, for example)"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل البيانات. الناقص الآن: ","The extraction unlocks when the data is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const ratios=rows.map(r=>(r.B*r.r)/r.pq);
  const mean=ratios.reduce((a,c)=>a+c,0)/ratios.length;
  const rMin=Math.min.apply(null,ratios),rMax=Math.max.apply(null,ratios);
  const errMean=Math.abs(mean-1)*100;
  const meanBr=rows.reduce((a,r)=>a+r.B*r.r,0)/rows.length;
  const meanPq=rows.reduce((a,r)=>a+r.pq,0)/rows.length;
  const pts=sweep.g.map(r=>({x:1/r.B,y:r.r}));
  let sxy=0,sxx=0;pts.forEach(p=>{sxy+=p.x*p.y;sxx+=p.x*p.x;});
  const fit=(sxx>0&&sxy>0)?{slope:sxy/sxx,inter:0}:null;
  if(!fit||!(fit.slope>0)){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("صفوف المسح الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current sweep rows do not give a usable extraction line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    return;
  }
  const errSlope=Math.abs(fit.slope-sweep.pq)/sweep.pq*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errMean+errSlope)/2)));
  let html=labPlot12(pts,{prefix:"rgG",aria:T("رسم نصف قطر المسار مقابل مقلوب المجال عند جهد ثابت من قراءاتك مع خط أفضل مطابقة ميله هو الزخم على الشحنة","Graph of the track radius against the reciprocal of the field at fixed voltage from your readings, with a best fit line whose slope is the momentum over charge"),xTitle:T("مقلوب المجال 1/B (لكل mT)","Reciprocal field 1/B (per mT)"),yTitle:T("نصف القطر r (cm)","Radius r (cm)"),zeroX:true,zeroY:true,fit:fit,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  html+=`<p class="lab-eq" dir="ltr">r = ${fit.slope.toFixed(2)} · (1/B)</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط حاصل B في r من صفوفك كلها","Mean product B times r from all your rows")}</span><b dir="ltr">${meanBr.toFixed(2)} mT·cm</b></div>
     <div class="lab-xrow"><span>${T("متوسط الزخم على الشحنة p/q من جهودك","Mean momentum over charge p/q from your voltages")}</span><b dir="ltr">${meanPq.toFixed(2)} mT·cm</b></div>
     <div class="lab-xrow"><span>${T("نسبة متوسط الحاصل إلى متوسط p/q (المقبول 1.000 بالضبط)","Ratio of the mean product to the mean p/q (accepted: exactly 1.000)")}</span><b dir="ltr">${mean.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ فحص الصلابة","Percentage error of the rigidity check")}</span><b dir="ltr">${errMean.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("انتشار نسب صفوفك (من الأصغر إلى الأكبر)","Spread of your row ratios (smallest to largest)")}</span><b dir="ltr">${rMin.toFixed(3)} to ${rMax.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("ميل خط r مقابل 1/B عند جهد المسح ","Slope of the r against 1/B line at the sweep voltage ")}${sweep.V.toFixed(0)} V</span><b dir="ltr">${fit.slope.toFixed(2)} mT·cm</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب الميل من صفوف مسحك (الخط يمر بالأصل، لأن نصف القطر يصفر حين يصفر مقلوب المجال): الميل = مجموع (1/B × r) ÷ مجموع (1/B)²","Slope computation step from your own sweep rows (the line passes through the origin, because the radius vanishes when the reciprocal field does): slope = sum of (1/B x r) / sum of (1/B) squared")}</span><b dir="ltr">${sxy.toFixed(2)} / ${sxx.toFixed(2)} = ${fit.slope.toFixed(2)} mT·cm</b></div>
     <div class="lab-xrow"><span>${T("الزخم على الشحنة عند ذلك الجهد من العلاقة المعلنة","Momentum over charge at that voltage from the stated relation")}</span><b dir="ltr">${sweep.pq.toFixed(2)} mT·cm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ فحص الميل","Percentage error of the slope check")}</span><b dir="ltr">${errSlope.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="rgFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#rgFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست صلابة الشعاع المغناطيسية بنفسك: ضبطت جهد التسريع وقرأته على الفولتميتر ذي المدى، وضبطت المجال على مصدره وقرأته بالتسلا، وقست قطر المسار الدائري على شبكة الغرفة بالسنتيمتر عند "+AR(rows.length)+" إعدادًا. فجاء متوسط حاصل B في r من صفوفك "+AR(meanBr.toFixed(2))+" ملي تسلا سنتيمتر مقابل متوسط الزخم على الشحنة من جهودك "+AR(meanPq.toFixed(2))+"، بنسبة "+AR(mean.toFixed(3))+" إلى الواحد الصحيح، ونسبة خطأ "+AR(errMean.toFixed(1))+"٪، وامتدت نسب صفوفك من "+AR(rMin.toFixed(3))+" إلى "+AR(rMax.toFixed(3))+". وأكّد مسحك عند الجهد الثابت "+AR(sweep.V.toFixed(0))+" فولت القصة نفسها من الرسم: ميل خط نصف القطر مقابل مقلوب المجال "+AR(fit.slope.toFixed(2))+" ملي تسلا سنتيمتر مقابل "+AR(sweep.pq.toFixed(2))+" من العلاقة، بنسبة خطأ "+AR(errSlope.toFixed(1))+"٪. الدرس: ما يقاومه الجسيم للانحناء ليس طاقته ولا سرعته بل زخمه على شحنته، وهذه الصلابة وحدها هي ما يُصمَّم عليه كل مسرّع: نصف القطر يساوي الصلابة مقسومة على المجال.",
      "You measured the magnetic rigidity of the beam yourself: you set the accelerating voltage and read it on the ranged voltmeter, set the field on its source and read it in tesla, and measured the diameter of the circular track on the chamber centimetre grid, at "+rows.length+" settings. The mean product B times r from your rows came out as "+meanBr.toFixed(2)+" mT cm against the mean momentum over charge from your voltages of "+meanPq.toFixed(2)+", a ratio of "+mean.toFixed(3)+" to the exact one, a percentage error of "+errMean.toFixed(1)+"%, and your row ratios spread from "+rMin.toFixed(3)+" to "+rMax.toFixed(3)+". Your sweep at the fixed voltage of "+sweep.V.toFixed(0)+" V confirmed the same story from the graph: the slope of the radius against reciprocal field line was "+fit.slope.toFixed(2)+" mT cm against "+sweep.pq.toFixed(2)+" from the relation, a percentage error of "+errSlope.toFixed(1)+"%. The lesson: what a particle resists bending with is neither its energy nor its speed but its momentum over its charge, and that rigidity alone is what every accelerator is designed around: the radius equals the rigidity divided by the field.");
    completeExp(session.exp,score,explain);
    if(session._rgPaint)session._rgPaint();
  };
}

/* ---------- Exp 60 bench code (moved to labs/exp60.v1.js) ----------
   The Bell test bench engine (LAB_BL, BL_GEOM, the blN20ang,
   blModelS and blModelE model helpers, the blDiscA,
   blDiscB, blTurning and blCounts state helpers, blPanelSVG,
   blDiscSVG, blSceneSVG, blStageText, buildBlBench,
   paintBlData) lives in labs/exp60.v1.js (Lab System V2) and
   is loaded on demand by the Lab System V2 loader for
   experiment 60 in this file, exactly as Experiment 58's bench
   lives in labs/exp58.v1.js. What stays in this monolith for
   Experiment 60, and why: the LAB_DEFS[60] descriptor below
   with its init and instructions (platform registry data; its
   init runs only through startBenchLab, which the loader
   wraps, so LAB_BL exists by then), the theory, quiz and
   numeric content for 60, and the fs60 workspace shell, prep
   contract and prediction, free play, sound and Orbi guidance
   blocks, which read the bench's functions at run time behind
   their existing typeof guards, exactly as the fs58 shell
   reads Experiment 58's. The shared primitives the bench calls
   stay in this shell: T, AR, b14Screw, b15DarkPanel,
   feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, LAB_INSTRUMENTS and labPlot12. */

/* ---------- Batch 21 descriptors ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 58: NANOPARTICLE SIZING (legacy descriptor,
     replaced at load by ORB_ELEC_CFG[58]; the live bench is
     the exp58 module spec). Stage 1 drags the measuring
     marker by hand on the screen ruler at 0.5 cm
     granularity (deck step pads and keyboard arrows refine
     it) and computes the particle spacing from the stated
     geometry; stage 2 tracks one particle over five stated
     stopwatch intervals, positions read by dragging the
     crosshair at 0.1 micrometre granularity (deck step
     pads and keyboard arrows refine it), and the slope of
     step squared displacement against step time gives D
     and the Stokes-Einstein radius, checked against the
     diffraction spacing. */
  58:{
    n:58,kind:"bench",
    formula:"d = \\frac{\\lambda}{\\sin\\theta}, \\qquad \\langle \\Delta r^2 \\rangle = 4Dt, \\qquad D = \\frac{k_B T}{6\\pi\\eta r}",
    init(session){
      session.bench={samples:npMakeSamples(),ix:0,power:false,stage:1,target:"L",marker:0,cx:0,cy:0,jigx:0,jigy:0,tblOpen:false,sel:"marker"};
      const b=session.bench,s=b.samples[0];
      b.r=s.r;b.Tc=s.Tc;b.recL=null;b.recR=null;b.step=1;b.settled=false;b.stepT=0;b.px=0;b.py=0;b.hintedShort=false;b.done2=false;
    },
    instructions:{
      ar:{
        aim:"قياس حجم جسيمات نانوية بمسطرتين مستقلتين من قياساتك أنت: تختار معلّقًا من ثلاثة معلّقات لاتكس A وB وC حجم جسيماته هو المجهول الذي تقيسه، ففي المرحلة الأولى تسجّل موضعي بقعتي حيود الرتبة الأولى لليزر معلن الطول الموجي 532 nm على مسطرة شاشة بعدها المعلن 0.50 m، فيخرج تباعد الجسيمات من امتدادك بين البقعتين، وفي الثانية تتتبع رقص جسيم واحد براونيًا عبر خمس خطوات بأزمنة معلنة من 10 إلى 50 ثانية عند حرارة حمّام ولزوجة معلنتين، فميل خط مربع إزاحة خطواتك مقابل زمنها يعطي ثابت الانتشار ومنه نصف قطرك بعلاقة ستوكس أينشتاين، ثم تقارن تباعد الحيود بضعف نصف قطرك البراوني، وإكمال معلّق واحد يحقق هدف التجربة.",
        idea:"الجسيم الصغير في سائل لا يسكن أبدًا: جزيئات السائل تضربه من كل الجهات، والضربات لا تتوازن على جسم بهذا الصغر، فيرقص رقصًا عشوائيًا هو الحركة البراونية. وكلما صغُر الجسيم رقص أعنف وانتشر أسرع، بعلاقة دقيقة تربط ثابت الانتشار بنصف القطر وحرارة السائل ولزوجته. وفي المقابل، طبقة متراصة من الجسيمات نفسها تعمل محزوز حيود: تباعد صفوفها هو قطر الجسيم نفسه، فيقيسه انحراف ضوء الليزر. مسطرتان فيزيائيتان مختلفتان تمامًا تقيسان الحجم نفسه، واتفاقهما هو الحكم.",
        steps:[
          "اختر معلّقًا من شرائح المعلّقات الثلاثة (أ أو ب أو ج): لكل معلّق جسيمات بحجم مختلف مجهول تقيسه بنفسك، ولكل معلّق مواضعه وخطواته ورسمه واستخراجه محفوظة كما تركتها، وإكمال معلّق واحد يحقق هدف التجربة.",
          "شغّل طاقة المنصة من مفتاح الطاقة على لوحة التحكم أسفل المشهد، وابقَ في المرحلة الأولى، ولاحظ طول موجة الليزر المعلن 532 nm وبعد الشاشة المعلن 0.50 m على بطاقة البيانات.",
          "اختر الهدف الأيسر (الرتبة −1)، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز بقعته، واضبط وقوفها بوسادتي الخطوة −0.5 و+0.5 cm على لوحة التحكم أو بسهمَي لوحة المفاتيح الأيمن والأيسر بعد ضغط المشهد، واقرأ موضعها الواقف في نافذة لوحة التحكم، ثم اضغط تسجيل موضع هذا الهدف، وكرر مع الهدف الأيمن (الرتبة +1).",
          "افتح المرحلة الثانية من شريحتها: اقرأ حرارة الماء على الترمومتر الزجاجي ولاحظ اللزوجة المعلنة عندها على بطاقة البيانات، فالمنصة تستخدمهما في علاقة ستوكس أينشتاين.",
          "لكل خطوة من الخطوات الخمس: شغّل ساعة الإيقاف حتى الفترة المعلنة لتلك الخطوة (10 ثم 20 ثم 30 ثم 40 ثم 50 ثانية من زمن التجربة) ثم أوقفها، فيستقر الجسيم عند موضعه الجديد.",
          "اسحب شعيرة التصويب بيدك داخل منظر المجهر حتى يطابق مركزها مركز الجسيم المستقر، واضبطها بوسادات الخطوة على لوحة التحكم (±0.1 µm لكل من س وص) أو بأسهم لوحة المفاتيح، واقرأ إحداثياتها في نافذة القراءة داخل المشهد لأقرب 0.1 µm، ثم اضغط «تسجيل موضع الجسيم لهذه الخطوة».",
          "بعد الخطوات الخمس انظر تحت مساحة العمل: يظهر رسم مربع الإزاحة مقابل الزمن واستخراجك كاملًا (تباعد الحيود ونسبة خطئه، وثابت انتشارك ونصف قطرك ونسبة خطئه، وفحص الاتساق بين المسطرتين)، وجدول قراءاتك خلف زر «جدول القراءات» داخل مساحة العمل، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من موضعي البقعتين تحسب المنصة الامتداد بينهما ونصف قطر الزاوية منه، فتباعد جسيماتك يساوي طول الموجة مقسومًا على جيب زاوية الحيود، وتقارنه بالتباعد المقبول لهذه الجلسة. ومن خطواتك البراونية تحسب مربع إزاحة كل خطوة من مواضعك أنت، وترسمه مقابل زمن الخطوة وتُمرّر خط أفضل مطابقة: ميله أربعة أمثال ثابت انتشارك، ومنه نصف قطرك بعلاقة ستوكس أينشتاين عند الحرارة واللزوجة المعلنتين، مقابل نصف القطر المقبول ونسبة الخطأ. وأخيرًا تقارن تباعد الحيود بضعف نصف قطرك البراوني وتُظهر نسبة الفرق بين المسطرتين المستقلتين بصراحة.",
        watch:"أخطاء شائعة: محاذاة العلامة على حافة البقعة لا على مركزها، فالامتداد بين الحافتين ليس هو الامتداد بين المركزين. وإيقاف ساعة الإيقاف قبل اكتمال الفترة المعلنة للخطوة: الخطوة لا تستقر إلا بعد الفترة، والزمن المسجل هو زمنك أنت فكن أمينًا فيه. ومحاولة تسجيل موضع الجسيم قبل استقراره بعد إيقاف الساعة: سجّل فقط حين يثبت الجسيم وتطابقه الشعيرة تمامًا."
      },
      en:{
        aim:"To measure the size of nanoparticles with two independent rulers from your own measurements: you choose one of three latex suspensions, A, B and C, whose particle size is the unknown you measure, and in stage one you record the positions of the two first order diffraction spots of a laser of stated wavelength 532 nm on the ruler of a screen at a stated distance of 0.50 m, so the particle spacing follows from your span between the spots, and in stage two you follow the Brownian dance of a single particle over five steps of stated intervals from 10 to 50 seconds at a stated bath temperature and viscosity, so the slope of your line of step squared displacement against time gives the diffusion constant and from it your radius by the Stokes-Einstein relation, then you compare the diffraction spacing with twice your Brownian radius, and completing one suspension achieves the goal of the experiment.",
        idea:"A small particle in a liquid never sits still: the molecules of the liquid strike it from every side, and the strikes do not balance on a body this small, so it dances a random dance that is Brownian motion. The smaller the particle, the more violent the dance and the faster the diffusion, by an exact relation tying the diffusion constant to the radius, the temperature of the liquid and its viscosity. In return, a close packed layer of the same particles acts as a diffraction grating: the spacing of its rows is the particle diameter itself, measured by the bending of laser light. Two completely different physical rulers measure the same size, and their agreement is the verdict.",
        steps:[
          "Choose a suspension from the three suspension chips (A, B or C): each suspension holds particles of a different unknown size that you measure yourself, and each keeps its own positions, steps, graph and extraction preserved exactly as you left them, and completing one suspension achieves the goal of the experiment.",
          "Switch the bench power on from the power rocker on the control deck at the foot of the scene, and stay in stage one, and note the stated laser wavelength of 532 nm and the stated screen distance of 0.50 m on the data card.",
          "Choose the left target (order −1), drag the measuring marker by hand on the screen ruler until its line stands on the centre of its spot, refine its standing with the −0.5 and +0.5 cm step pads on the control deck or with the left and right keyboard arrows after tapping the scene, read its standing position in the control deck window, and press «Record this target position», then repeat with the right target (order +1).",
          "Open stage two from its chip: read the water temperature on the glass thermometer and note the viscosity stated at it on the data card, for the bench uses both in the Stokes-Einstein relation.",
          "For each of the five steps: run the stopwatch to the stated interval of that step (10, then 20, 30, 40 and 50 seconds of experiment time) and stop it, and the particle settles at its new position.",
          "Drag the crosshair by hand inside the microscope view until its centre matches the centre of the settled particle, refine it with the step pads on the control deck (±0.1 µm for each of x and y) or with the keyboard arrows, read its coordinates in the readout window inside the scene to the nearest 0.1 micrometre, and press Record the particle position for this step.",
          "After the five steps look below the workspace: the graph of squared displacement against time and your full extraction appear there (the diffraction spacing and its percentage error, your diffusion constant and your radius with its percentage error, and the consistency check between the two rulers), your readings table sits behind the «Readings table» button inside the workspace, then press the finish button."
        ],
        extract:"From your two spot positions the bench computes the span between them and half of it as the tangent arm, so your particle spacing equals the wavelength divided by the sine of the diffraction angle, compared with the accepted spacing of this session. From your Brownian steps it computes the squared displacement of each step from your own positions, plots it against the step time and fits a best fit line: its slope is four times your diffusion constant, and from it your radius by the Stokes-Einstein relation at the stated temperature and viscosity, against the accepted radius with the percentage error. Finally it compares the diffraction spacing with twice your Brownian radius and reports the percentage difference between the two independent rulers honestly.",
        watch:"Common mistakes: aligning the marker on the edge of a spot instead of its centre, for the span between edges is not the span between centres. Stopping the stopwatch before the stated interval of the step completes: the step does not settle until the interval, and the recorded time is your own time, so be honest with it. And trying to record the particle position before it settles after you stop the watch: record only when the particle is still and the crosshair matches it exactly."
      }
    }
  },

  /* Experiment 59: MAGNETIC RIGIDITY. One unified
     workspace: the chamber with its hand-dragged marker
     and a control deck at the foot of the scene (power
     rocker, voltage and field knobs rotated by circular
     drags with step pads, voltmeter range switch, beam
     shutter lever, standing diameter window). The learner
     reads the voltage on the ranged voltmeter needle, the
     field on its panel in tesla, and the diameter on the
     chamber grid; Record row stamps the three standing
     values. Four rows with a fixed voltage field sweep
     unlock the rigidity check and the r against 1/B graph
     below the workspace. No measured sample by nature: a
     universal identity is verified, not a specimen. */
  59:{
    n:59,kind:"bench",
    formula:"r = \\frac{p}{qB}, \\qquad p = \\sqrt{2 m_e e V \\left(1 + \\frac{eV}{2 m_e c^2}\\right)}",
    init(session){
      session.bench={power:false,range:300,Vset:200,B:1.00,marker:0,shut:false,sel:"knobV",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"قياس صلابة شعاع إلكتروني مغناطيسيًا: إثبات أن حاصل المجال في نصف قطر المسار يساوي الزخم على الشحنة عند كل إعداد تضبطه.",
        idea:"الجسيم المشحون في مجال مغناطيسي منتظم لا يتسارع إلى الأمام أبدًا: القوة المغناطيسية عمودية على سرعته دائمًا، فتثنيه في دائرة ثابتة نصف قطرها هو الزخم مقسومًا على الشحنة في المجال. هذا الحاصل، الزخم على الشحنة، هو صلابة الجسيم: ما يقاوم به الانحناء، وهو الرقم الوحيد الذي تُبنى عليه المسرّعات كلها. والزخم نفسه لا يُقاس مباشرة، بل يصنعه جهد التسريع الذي تقرؤه على الفولتميتر، بالعلاقة النسبية المعلنة التي تصحح كون طاقة السكون للإلكترون 0.511 MeV ليست بعيدة تمامًا.",
        steps:[
          "شغّل طاقة المنصة من مفتاح الطاقة على لوحة التحكم أسفل المشهد. أدر مقبض جهد التسريع بالسحب الدائري حول مركزه حتى يقف مؤشره حيث تريد، واضبط وقوفه بوسادتَي خطوته (±5 V) على اللوحة أو بسهمَي لوحة المفاتيح الأيمن والأيسر بعد ضغط المشهد والمقبض محدّد.",
          "اختر للفولتميتر أصغر مدى لا يثبّت إبرته من مفتاح المدى على لوحة التحكم (150 أو 300 فولت)، واقرأ الجهد على تدريج الفولتميتر تحت مساحة العمل: قراءة الإبرة الواقفة هي ما سيُختم في الصف.",
          "أدر مقبض المجال بالسحب الدائري حول مركزه، واضبط وقوفه بوسادتَي خطوته (±0.05 mT) أو بسهمَي لوحة المفاتيح وهو محدّد، واقرأ المجال على لوحته بالتسلا.",
          "اسحب علامة القياس بيدك على مسطرة الغرفة حتى يقف خطها على الحافة البعيدة لمسار الشعاع، واضبط وقوفها بسهمَي لوحة المفاتيح وهي محددة، واقرأ القطر الواقف في نافذة لوحة التحكم.",
          "اضغط «تسجيل الصف»: يختم الصف قراءة الإبرة الواقفة والمجال الواقف والقطر الواقف كما هي معروضة في تلك اللحظة، مع الزخم على الشحنة محسوبًا من جهدك بالعلاقة المعلنة.",
          "كرر حتى أربعة إعدادات مختلفة على الأقل، وبينها مسح عند جهد واحد ثابت تغيّر فيه المجال وحده عبر مدى واسع، من نحو 0.5 إلى نحو 2 mT، في ثلاثة إعدادات على الأقل.",
          "إن خرج نصف القطر عن مدى شبكة الغرفة (2.2 إلى 15 cm) رفضت المنصة تسجيل الصف: غيّر المجال أو الجهد حتى يدخل المسار في الشبكة. وإن أغلقت غالق الشعاع من ذراعه على اللوحة حجب صفيحته الشعاع فلا مسار ولا تسجيل حتى تفتحه.",
          "جدول قراءاتك خلف زر «جدول القراءات» داخل مساحة العمل، وانظر تحتها لقراءة الرسم والاستخراج: فحص الصلابة (متوسط حاصل B في r مقابل متوسط p/q ونسبة خطئه وانتشار صفوفك) وفحص ميل خط r مقابل 1/B، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"لكل صف تحسب المنصة الزخم من جهدك أنت بالعلاقة النسبية المعلنة (طاقة الحركة من الجهد، والزخم من طاقة الحركة وطاقة السكون معًا)، فتكون p/q معلومة لكل صف. ثم تقارن حاصل المجال في نصف القطر المقاس عند كل صف بهذه القيمة: تعرض متوسط الحاصل ومتوسط p/q ونسبتهما إلى الواحد الصحيح ونسبة الخطأ وانتشار نسب صفوفك. وترسم نصف القطر مقابل مقلوب المجال لصفوف مسحك عند الجهد الثابت: خط مستقيم يمر بالأصل ميله هو p/q عند ذلك الجهد نفسه، وتقارنه بالقيمة من العلاقة مع نسبة الخطأ.",
        watch:"أخطاء شائعة: قراءة الجهد على مدى 300 فولت حين يكفي مدى 150، فأصغر عدّ على المدى الكبير 10 فولت كاملة ويلوث الزخم: اختر دائمًا أصغر مدى لا يزيد الحمل، فحين تثبت الإبرة عند نهاية التدريج لا توجد قراءة واقفة وترفض المنصة التسجيل. وتغيير الجهد أثناء مسح المجال، فيفسد خط الرسم الذي يشترط جهدًا واحدًا ثابتًا. ومحاذاة العلامة على الحافة القريبة للمسار أو على مركزه بدل حافته البعيدة: القطر يُقاس من نقطة الدخول (صفر المسطرة) إلى أبعد نقطة يبلغها الشعاع."
      },
      en:{
        aim:"To measure the magnetic rigidity of an electron beam: to prove that the product of field and track radius equals the momentum over charge at every setting you set.",
        idea:"A charged particle in a uniform magnetic field never accelerates forward: the magnetic force is always perpendicular to its velocity, so it bends it into a fixed circle whose radius is the momentum divided by the charge times the field. That quotient, the momentum over the charge, is the particle's rigidity: what it resists bending with, and the single number every accelerator is built around. The momentum itself is not measured directly: the accelerating voltage you read on the voltmeter makes it, through the stated relativistic relation that corrects for the electron rest energy of 0.511 MeV not being entirely remote.",
        steps:[
          "Switch the bench power on from the power rocker on the control deck at the foot of the scene. Rotate the accelerating voltage knob by a circular drag around its centre until its pointer stands where you want, and refine its standing with its two step pads (±5 V) on the deck or with the left and right keyboard arrows after tapping the scene with the knob selected.",
          "Choose for the voltmeter the smallest range that does not pin its needle from the range switch on the control deck (150 or 300 V), and read the voltage on the voltmeter dial below the workspace: the needle's standing reading is what the row will stamp.",
          "Rotate the field knob by a circular drag around its centre, refine its standing with its two step pads (±0.05 mT) or with the keyboard arrows while it is selected, and read the field on its panel in tesla.",
          "Drag the measuring marker by hand on the chamber ruler until its line stands on the far edge of the beam track, refine its standing with the keyboard arrows while it is selected, and read the standing diameter in the control deck window.",
          "Press Record row: the row stamps the needle's standing reading, the standing field and the standing diameter exactly as displayed at that moment, with the momentum over charge computed from your voltage by the stated relation.",
          "Repeat to at least four different settings, including a sweep at one fixed voltage where you change the field alone across a wide range, from about 0.5 to about 2 mT, in at least three settings.",
          "If the radius falls outside the chamber grid range (2.2 to 15 cm) the bench refuses to record the row: change the field or the voltage until the track fits the grid. And if you close the beam shutter from its lever on the deck, its plate blocks the beam, so there is no track and no recording until you open it.",
          "Your readings table sits behind the «Readings table» button inside the workspace, and look below it to read the graph and extraction: the rigidity check (the mean product B times r against the mean p/q, its percentage error and the spread of your rows) and the slope check of the r against 1/B line, then press the finish button."
        ],
        extract:"For each row the bench computes the momentum from your own voltage by the stated relativistic relation (the kinetic energy from the voltage, and the momentum from the kinetic energy and the rest energy together), so p/q is known for every row. It then compares the product of the field and your measured radius in each row with that value: it shows the mean product, the mean p/q, their ratio to the exact one, the percentage error, and the spread of your row ratios. And it plots the radius against the reciprocal of the field for your fixed voltage sweep rows: a straight line through the origin whose slope is p/q at that same voltage, compared with the value from the relation, with the percentage error.",
        watch:"Common mistakes: reading the voltage on the 300 V range when the 150 V range would do, for the least count on the large range is a full 10 V and it pollutes the momentum: always choose the smallest range that is not overloaded, for when the needle pins at full scale there is no standing reading and the bench refuses to record. Changing the voltage during the field sweep, which spoils the graph line that requires one fixed voltage. And aligning the marker on the near edge of the track or on its centre instead of its far edge: the diameter is measured from the entry point (the ruler zero) to the farthest point the beam reaches."
      }
    }
  },
  /* Experiment 60: THE BELL TEST. A CHSH counting bench:
     singles at each station, then coincidence counts at
     the four CHSH pairs and at each pair with station B
     turned by 90 degrees, all over the stated 20 second
     interval on the scaled stopwatch. The two analyser
     discs are dragged by hand around their centres
     (BL_GEOM is the one geometry definition), refined by
     the deck step pads at ±0.5 degrees or the keyboard
     arrows, and the plan chips still sweep them to the
     stated settings. The extraction builds the four E
     values from the learner's own rates, their S, the
     classical bound 2 and the session model value, with
     the verdict stated plainly. This experiment has no
     measured sample by nature: it measures the correlation
     of one prepared entangled state against the universal
     classical bound, so no sample slots are offered. */
  60:{
    n:60,kind:"bench",
    formula:"S = E(a, b) - E(a, b') + E(a', b) + E(a', b'), \\qquad |S| \\le 2",
    init(session){
      session.bench={vis:LAB_BL.Vset[ri(0,LAB_BL.Vset.length-1)],ntot:LAB_BL.Nset[ri(0,LAB_BL.Nset.length-1)],aacc:LAB_BL.Aset[ri(0,LAB_BL.Aset.length-1)],sa:LAB_BL.SAset[ri(0,LAB_BL.SAset.length-1)],sb:LAB_BL.SBset[ri(0,LAB_BL.SBset.length-1)],power:false,mode:"sA",aA:0,aB:22.5,discA:0,discB:22.5,anToA:0,anToB:22.5,turnA:false,turnB:false,tblOpen:false,sel:"discA",singA:null,singB:null,coinc:[null,null,null,null,null,null,null,null]};
    },
    instructions:{
      ar:{
        aim:"إجراء اختبار بل كامل بخطة CHSH من عدّاتك أنت: تعدّ مفردات كل محطة وحدها، ثم التوافقات عند ثمانية إعدادات معلنة لزاويتي المحلّلين (أ عند 0 و45 درجة، وب عند 22.5 و67.5 درجة وعموديتيهما)، بعدّ كامل الفترة المعلنة 20 ثانية عند كل إعداد. من معدلاتك تخرج قيم الارتباط الأربع E ثم قيمتك S بعلامات CHSH، وتحكم إن تجاوزت الحد الكلاسيكي 2 الذي لا تستطيع أي قصة متغيرات خفية محلية تخطيه.",
        idea:"زوج الفوتونات المتشابك يولد في حالة واحدة مشتركة لا تنفصل إلى حالتين منفردتين. فإذا قاس الطرفان بالاتجاه نفسه اتفقت نتيجتاهما دائمًا، وكل نتيجة منفردة عشوائية تمامًا. والسؤال الذي صاغه بل: هل يستطيع أي نموذج يحمل فيه كل فوتون تعليمات مسبقة خفية لكل زاوية ممكنة أن يعيد إنتاج قوة هذه الارتباطات عند كل الزوايا معًا؟ الجواب لا، وحدّه الأقصى هو متباينة CHSH: قيمة S لا تتجاوز 2 أبدًا، بينما تمنح ميكانيكا الكم حتى 2.83. العدّ الصادق على الخطة كاملة هو الحكم.",
        steps:[
          "شغّل طاقة المنصة من مفتاح الطاقة على لوحة التحكم أسفل المشهد. اختر شريحة مفردات أ وحدها من خطة القياس: شغّل ساعة الإيقاف وعدّ الفترة المعلنة كاملة (20 ثانية من زمن التجربة)، ثم أوقف الساعة واضغط تسجيل العدّ، وكرر مع شريحة مفردات ب وحدها.",
          "اختر شريحة الإعداد الأول S1 فتدور زاويتا المحطتين من تلقائهما إلى المضبوط بالضبط (أ 0 درجة وب 22.5 درجة): عدّ التوافقات على الفترة الكاملة نفسها وسجّل العدّ.",
          "تابع عبر الشرائح الثمانية كلها بالترتيب: S1 وS1 بعمودية (ب زائد 90 درجة) ثم S2 وعموديتها ثم S3 وعموديتها ثم S4 وعموديتها، بعدّ كامل الفترة عند كل شريحة من غير استعجال.",
          "إن أردت ضبط زاوية بنفسك: اسحب قرص المستقطب بيدك حول مركزه حتى يقف مؤشره على الزاوية التي تريدها على التدريج المطبوع، واضبط وقوفه بوسادتي خطوة محطته (±0.5°) على لوحة التحكم أسفل المشهد أو بسهمَي لوحة المفاتيح الأيمن والأيسر بعد ضغط المشهد والقرص محدّد، واقرأ الزاوية الواقفة في نافذة محطته أعلى المشهد. ولا تغيّر أي زاوية أثناء العدّ: تغييرها يصفّر الساعة والعدّاد، لأن العدّ عند زاوية غير مضبوطة ليس قياسًا للإعداد المعلن.",
          "جدول عدّاتك خلف زر «جدول القراءات» داخل مساحة العمل، وبعد اكتمال العدّات العشرة انظر تحت مساحة العمل: تظهر ارتباطاتك الأربعة E من معدلاتك، وقيمتك S، ومقارنتها بالحد الكلاسيكي 2 وبقيمة النموذج الكمومية في هذه الجلسة ونسبة الفرق، والحكم مكتوبًا صراحة.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ],
        extract:"من معدلات توافقاتك عند كل زوج وعموديته تحسب المنصة قيمة الارتباط E لكل من الإعدادات الأربعة: الفرق بين المعدلين مقسومًا على مجموعهما، فتكون E موجبة حين تتفق الزاويتان تقريبًا وسالبة حين تتعاكسان. ثم تجمع قيمك الأربع بعلامات CHSH المعلنة (الأولى ناقص الثانية زائد الثالثة زائد الرابعة) فتحصل على قيمتك S، وتقارنها بالحد الكلاسيكي 2 الذي لا تتجاوزه أي قصة متغيرات خفية محلية، وبقيمة النموذج الكمومية في هذه الجلسة مع نسبة الفرق، وتقرأ الحكم صراحة: فوق 2 تعني أن لا قصة تعليمات مسبقة محلية تنجو.",
        watch:"أخطاء شائعة: العدّ على فترة أقصر من المعلنة عند بعض الإعدادات، فتختل المعدلات وتتشوه قيم E: الفترة الكاملة نفسها عند كل إعداد شرط، والمنصة ترفض أي عدّ أقصر من 19.5 ثانية. ونسيان الإعدادات العمودية (ب زائد 90 درجة): قيمة E لا توجد من عدّ واحد، بل من زوج العدّين معًا. والظن أن تجاوز 2 يعني إرسال رسالة أسرع من الضوء: نتيجة كل طرف وحده عشوائية تمامًا، والارتباط لا يظهر إلا عند مقارنة القائمتين لاحقًا بقناة عادية."
      },
      en:{
        aim:"To run a complete Bell test on the CHSH plan from your own counts: count the singles at each station alone, then the coincidences at eight stated analyser settings (A at 0 and 45 degrees, B at 22.5 and 67.5 degrees and their perpendiculars), counting the full stated interval of 20 s at every setting. From your rates come the four correlation values E and then your value S with the CHSH signs, and you judge whether it passes the classical bound of 2, which no local hidden variable story can exceed.",
        idea:"An entangled photon pair is born in one shared state that does not separate into two individual states. If both ends measure along the same direction their results always agree, and each single result is completely random. Bell's question was this: can any model in which each photon carries hidden pre-set instructions for every possible angle reproduce the strength of these correlations at all angles together? The answer is no, and its ceiling is the CHSH inequality: the value S never exceeds 2, while quantum mechanics grants up to 2.83. Honest counting on the complete plan is the judge.",
        steps:[
          "Switch the bench power on from the power rocker on the control deck at the foot of the scene. Choose the Singles at A alone chip from the measurement plan: run the stopwatch and count the full stated interval (20 s of experiment time), then stop the watch and press Record the count, and repeat with the Singles at B alone chip.",
          "Choose the first setting chip S1 and the two station angles turn by themselves to the exact setting (A at 0 degrees and B at 22.5 degrees): count the coincidences over the same full interval and record the count.",
          "Continue through all eight chips in order: S1 and S1 perpendicular (B plus 90 degrees), then S2 and its perpendicular, then S3 and its perpendicular, then S4 and its perpendicular, counting the full interval at every chip without hurrying.",
          "If you want to set an angle yourself: drag the polarizer disc by hand around its centre until its pointer stands on the angle you want on the printed scale, refine its standing with its station's two step pads (±0.5°) on the control deck at the foot of the scene or with the left and right keyboard arrows after tapping the scene with the disc selected, and read the standing angle in its station window above the scene. Do not change either angle during a count: changing any angle resets the watch and the counter, because a count at an unset angle is not a measurement of the stated setting.",
          "Your counts table sits behind the «Readings table» button inside the workspace, and after all ten counts look below the workspace: your four correlations E from your rates appear there, your value S, its comparison with the classical bound of 2 and with the quantum model value of this session with the percentage difference, and the verdict written plainly.",
          "Press the finish button to save your result."
        ],
        extract:"From your coincidence rates at each pair and its perpendicular, the bench computes the correlation E for each of the four settings: the difference of the two rates divided by their sum, so E is positive when the angles nearly agree and negative when they oppose. It then combines your four values with the stated CHSH signs (the first minus the second plus the third plus the fourth) to give your value S, and compares it with the classical bound of 2 that no local hidden variable story exceeds, and with the quantum model value of this session, with the percentage difference, and you read the verdict plainly: above 2 means no local pre-set instruction story survives.",
        watch:"Common mistakes: counting over a shorter interval than stated at some settings, which unbalances the rates and distorts the E values: the same full interval at every setting is a condition, and the bench refuses any count shorter than 19.5 s. Forgetting the perpendicular settings (B plus 90 degrees): an E value does not exist from one count, only from the pair of counts together. And thinking that passing 2 means sending a message faster than light: each end's own result is completely random, and the correlation appears only when the two lists are compared later through an ordinary channel."
      }
    }
  }

});

/* Register the batch 21 builders with the existing bench engine. */
/* LAB_BENCH_BUILDERS[58] is registered by labs/exp58.v1.js on load (Lab System V2). */
LAB_BENCH_BUILDERS[59]=buildRgBench;
/* LAB_BENCH_BUILDERS[60] is registered by labs/exp60.v1.js on load (Lab System V2). */

