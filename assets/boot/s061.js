
"use strict";
/* ============================================================
   PHASE 2, BATCH 18: Experiments 44, 49 and 51 (alpha, beta,
   gamma and penetration; the Earth's magnetic field; X-ray
   diffraction) as hands-on benches on the same lab engine,
   reusing the kit instruments: the SCALED STOPWATCH and the
   Geiger counter pattern of Exp 41 (Exp 44), the kit SCALED
   STOPWATCH in the learner's own hands (Exp 49), and the
   spectrometer reading pattern of batch 14, a degree scale
   with a vernier style readout window at 0.1 degree
   (Exp 51). Descriptors are merged into LAB_DEFS and builders
   into LAB_BENCH_BUILDERS below, so the existing routing
   picks them up with no other system change.

   THE STANDING RULES of batches 15 to 17 apply in full:
   every bench and its instructions screen open with a
   one-sentence AIM; instructions follow the fixed structure
   (Aim, The idea in brief, Your steps, How you extract the
   result, Watch out) through the structured descriptor
   fields; the layout is compact, with the table, graph and
   extraction in the b15 tabbed sections; controls are real,
   with a working power switch on every bench that has a
   supply (off means a dark counter panel and recording
   disabled; Exp 49 has no supply at all, a dip circle and a
   suspended magnet being passive instruments); scenes use
   the approved high-detail style (b13 shaded bodies,
   screws, printed scales, bench surface).

   CALIBRATION (audited over the full generatable parameter
   space with perfect readings at real instrument
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 44: session backgrounds 24, 30 and 36 counts per
   minute, unshielded source rates 850, 950 and 1050 (alpha),
   1150, 1300 and 1450 (beta) and 1500, 1650 and 1800
   (gamma) counts per minute, gamma half-value thicknesses
   in lead of 9, 10 and 11 mm, beta attenuation coefficient
   in aluminium fixed at 1.6 per mm (half-value thickness
   0.43 mm); counts are integers, the counter presenting the
   model mean count for the learner's own stopwatch time
   (the declared idealization of Exp 41). PERFECTION PASS
   2026-12-02: recording is gated at the full stated 60 s
   interval (TMIN 59.5, resumable), count, stored time and
   rate derive from one source at the watch least count of
   0.1 s, and stored rates are rounded once at record time
   to the displayed 0.1 counts per minute so the fits run
   on the table's own numbers. Over all 243 session
   combinations and 343,602 adversarial stopwatch sets at
   or above the gate, the worst gamma half-value thickness
   error is 0.20 percent, the worst beta half-value
   thickness error is 0.70 percent, the alpha paper verdict
   ratio never exceeds 0.0012 against its stated 0.05
   threshold, the beta aluminium verdict ratio never
   exceeds 0.0025 against 0.05, and the gamma lead verdict
   fraction stays between 0.214 and 0.284 inside its stated
   band of 0.10 to 0.60. (The pre-pass bench, whose gate
   accepted counts from 10 s, reached 3.68 percent on the
   beta half-value thickness and breached the rule.)
   Exp 49: session total fields 40, 42 and 44 microtesla and
   integer dip angles 41 to 45 degrees, so a perfect dip
   reading at the 1 degree granularity of the circle is
   exact; the stated magnet (magnetic moment 0.90 A m^2,
   moment of inertia 4.2e-6 kg m^2) then has periods of
   2.36 to 2.55 s, and 20 oscillations take 47.1 to 51.0
   experiment seconds on the scaled stopwatch. With the
   recorded time off by up to a full display step of 0.1
   experiment second in either direction, the worst error
   on the horizontal component and on the total field is
   0.61 percent.
   Exp 51: stated wavelength 0.154 nm (copper K alpha),
   hidden lattice constants 0.360, 0.405, 0.450, 0.495 and
   0.540 nm, the four stated FCC rings (111), (200), (220)
   and (311) at 2-theta between 28.6 and 90.4 degrees, read
   at the 0.1 degree granularity of the readout window.
   Over every session value and every ring, the worst
   per-ring lattice constant error is 0.13 percent, the
   worst error of the mean over the four rings is 0.05
   percent, and the worst consistency spread of the
   per-ring values is 0.18 percent.
   ============================================================ */

/* ============================================================
   EXP 44: ALPHA, BETA, GAMMA AND PENETRATION
   The Geiger counter pattern of Exp 41 on a fixed geometry:
   the background is measured first with the shutter closed
   over the selected source position and subtracted from
   every later row. Three stated sources (alpha, beta,
   gamma) and a stated absorber set (none, paper, aluminium
   0.5, 1, 2 and 4 mm, lead 2, 5, 10 and 20 mm). The bench
   plots ln corrected rate against thickness for beta in
   aluminium and for gamma in lead, each with a least
   squares line; the extraction takes the gamma half-value
   thickness in lead from the slope against the accepted
   session value, and checks the three penetration verdicts
   against the learner's own recorded rates with stated
   thresholds.
   PERFECTION PASS (2026-12-02). The shipped bench stated a
   60 s counting interval but its record gate accepted any
   count of 10 s or more, its counter read the raw watch
   value while rows stored the time rounded to 0.1 s, and
   its stored rates were unrounded while the table displays
   0.1 counts per minute, so the fits and verdicts ran on
   numbers the learner could not see. Replicating the
   shipped semantics over all 243 sessions with adversarial
   stopwatch sets down to the accepted 10 s floor (246,888
   evaluations) gave a worst beta half-value thickness error
   of 3.68 percent (background 36, beta rate 1150, short
   counts), BREACHING the 3.5 percent rule on a visible
   comparison, with the worst background rate error at 10.7
   percent and the worst fit-point corrected rate error at
   11.7 percent; the worst gamma half-value thickness error
   was 1.46 percent and the verdicts held. Three discipline
   fixes, the Exp 36 and 41 pattern: recording is gated at
   the full stated interval (TMIN 59.5, resumable, refusal
   stated bilingually and naming the missing interval);
   count, stored time and rate derive from one source at
   the watch least count of 0.1 s (abWatchT); and every
   stored rate is rounded once at record time to the
   displayed 0.1 counts per minute, so the log fits (free
   intercept, stated openly in the extraction text) and the
   verdicts run on exactly the numbers in the table.
   Re-audit on the fixed basis over all 243 sessions,
   corner sets at 59.5, 60, 62 and 65 s and 343,602
   evaluations including the optional lead 2 mm row: worst
   gamma half-value thickness error 0.20 percent, worst
   beta 0.70 percent, alpha verdict ratio at most 0.0012
   and beta 0.0025 against the stated 0.05 thresholds,
   gamma 20 mm fraction between 0.214 and 0.284 inside its
   stated 0.10 to 0.60 band, worst fit-point corrected rate
   error 2.18 percent, all inside the 3.5 percent rule.
   Part C adds a real sliding absorber tray: the selected
   sheet rides a tray that lifts it clear of the beam or
   sets it back into the slot (lever chip, or press the
   sheet in the scene, 650 ms travel), the effective
   absorber in the path is one source (abEffAbs) read by
   the model, the panel, the scene and every recorded row,
   and while the tray travels the watch cannot run and
   recording is refused.
   ============================================================ */
const LAB_ABS={Bset:[24,30,36],Aset:[850,950,1050],Btset:[1150,1300,1450],Gset:[1500,1650,1800],HVTset:[9,10,11],SCALE:10,MUB:1.6,T:60,TMIN:59.5,TRAY:650,
  SRCS:[
    {key:"a",sym:"α",ar:"ألفا",en:"alpha",col:"#f87171"},
    {key:"b",sym:"β",ar:"بيتا",en:"beta",col:"#38bdf8"},
    {key:"g",sym:"γ",ar:"جاما",en:"gamma",col:"#a78bfa"}],
  ABSLIST:[
    {key:"none",x:0,mat:"none",ar:"بدون ماصّ",en:"no absorber"},
    {key:"paper",x:0,mat:"paper",ar:"ورقة",en:"paper sheet"},
    {key:"al05",x:0.5,mat:"al",ar:"ألمنيوم 0.5 مم",en:"aluminium 0.5 mm"},
    {key:"al1",x:1,mat:"al",ar:"ألمنيوم 1 مم",en:"aluminium 1 mm"},
    {key:"al2",x:2,mat:"al",ar:"ألمنيوم 2 مم",en:"aluminium 2 mm"},
    {key:"al4",x:4,mat:"al",ar:"ألمنيوم 4 مم",en:"aluminium 4 mm"},
    {key:"pb2",x:2,mat:"pb",ar:"رصاص 2 مم",en:"lead 2 mm"},
    {key:"pb5",x:5,mat:"pb",ar:"رصاص 5 مم",en:"lead 5 mm"},
    {key:"pb10",x:10,mat:"pb",ar:"رصاص 10 مم",en:"lead 10 mm"},
    {key:"pb20",x:20,mat:"pb",ar:"رصاص 20 مم",en:"lead 20 mm"}]};
function abSrc(b){return LAB_ABS.SRCS.find(s=>s.key===b.src);}
function abAbs(b){return LAB_ABS.ABSLIST.find(a=>a.key===b.abs);}
/* The watch reading at its own least count of 0.1 experiment
   second: the count on the panel, the stored time and every
   rate derive from this one number, so displayed equals
   stored equals scored (the Exp 41 pattern). */
function abWatchT(session){return session.sw?Math.round(session.sw.value()*10)/10:0;}
function abR1(v){return Math.round(v*10)/10;}
/* The sliding absorber tray: b.trayTo is the settled target
   (1 = the selected sheet sits in the beam slot, 0 = the
   tray has carried it up clear of the beam), and during a
   slide b.trayFrom, b.trayT0, b.trayDur and b.trayMove
   describe the travel. The state lives in the bench state
   and survives repaints. The absorber the beam actually
   meets is a single source, abEffAbs: the selected sheet
   when the tray is in, no absorber when the tray is out,
   and the count model, the counter panel label, the scene
   and every recorded row all read that one source. While
   the tray travels the watch cannot run and recording is
   refused: a count belongs to one settled tray state. */
function abTrayTarget(b){
  if(b.trayTo===undefined||b.trayTo===null)return 1;
  return b.trayTo;
}
function abTrayPos(b){
  if(b.trayMove){
    const p=Math.min(1,(performance.now()-b.trayT0)/Math.max(1,b.trayDur||LAB_ABS.TRAY));
    const e=p*(2-p);
    return b.trayFrom+(b.trayTo-b.trayFrom)*e;
  }
  return abTrayTarget(b);
}
function abEffAbs(b){
  return abTrayTarget(b)<1?LAB_ABS.ABSLIST[0]:abAbs(b);
}
function abTrans(b,srcKey,abs){
  if(abs.mat==="none")return 1;
  if(srcKey==="a")return 0;
  if(srcKey==="b"){
    if(abs.mat==="paper")return 0.97;
    if(abs.mat==="al")return Math.exp(-LAB_ABS.MUB*abs.x);
    return Math.exp(-3*abs.x);
  }
  if(abs.mat==="paper")return 0.995;
  if(abs.mat==="al")return Math.exp(-0.02*abs.x);
  return Math.exp(-Math.LN2/b.HVT*abs.x);
}
function abRate(b){
  if(b.stage===1)return b.B;
  return b.B+b.R[b.src]*abTrans(b,b.src,abEffAbs(b));
}
function abCountAt(b,tExp){return Math.round(abRate(b)*tExp/60);}
function abPanelSVG(b,count){
  if(!b.power)return b15DarkPanel("GEIGER COUNTER",T("شغّل طاقة المنصة لتشغيل عدّاد جايجر","Switch the bench power on to run the Geiger counter"));
  let lbl,lamp,trayTxt;
  if(b.stage===1){lbl="SHUTTER CLOSED";lamp="#ef4444";trayTxt="";}
  else if(b.trayMove){lbl=T("الصينية تتحرك","TRAY MOVING");lamp="#f59e0b";trayTxt="";}
  else if(abTrayTarget(b)<1){lbl=abSrc(b).sym+" · "+T("الصينية خارجة: لا ماصّ في الشعاع","TRAY OUT: NO ABSORBER IN BEAM");lamp="#f59e0b";trayTxt=T("الصينية خارجة","TRAY OUT");}
  else{lbl=abSrc(b).sym+" · "+(LANG==="en"?abAbs(b).en:abAbs(b).ar);lamp="#22c55e";trayTxt=T("الصينية بالداخل","TRAY IN");}
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة عدّاد جايجر رقمية تعرض العدد الصحيح المجموع والمصدر والماصّ الفعلي في مسار الشعاع وحالة صينية الماصّات","A digital Geiger counter panel displaying the accumulated integer count, the source, the absorber actually in the beam path and the absorber tray state")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    ${b14Screw(30,26)}${b14Screw(330,26)}${b14Screw(30,144)}${b14Screw(330,144)}
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">GEIGER COUNTER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${count}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">cts</text>
    <circle cx="68" cy="138" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
    <text class="ins-num-sm" x="84" y="142">${lbl}</text>
    <text class="ins-num-sm" x="330" y="142" text-anchor="end">${trayTxt}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 count</text>
  </svg>`;
}
function abSceneSVG(b){
  const s=abSrc(b),abs=abAbs(b),eff=abEffAbs(b);
  const pos=abTrayPos(b);
  const tr=b.stage===1?0:abTrans(b,b.src,eff);
  /* Beam: a first segment from the source face to the sheet,
     and a second from the sheet to the tube window only when
     the effective absorber actually transmits. */
  let rays="";
  if(b.power&&b.stage===2&&!b.trayMove){
    for(let i=0;i<5;i++){
      const y=(99+i*5.5).toFixed(1);
      rays+=`<line x1="266" y1="${y}" x2="188" y2="${y}" stroke="${s.col}" stroke-width="1.6" opacity="0.5" stroke-dasharray="3 4"/>`;
      if(tr>0.003)rays+=`<line x1="178" y1="${y}" x2="88" y2="${y}" stroke="${s.col}" stroke-width="1.6" opacity="${(0.15+0.45*tr).toFixed(2)}" stroke-dasharray="3 4"/>`;
    }
  }
  /* The selected sheet, drawn on its sliding carrier. The
     carrier group travels up by 58 units as the tray slides
     out, carrying the sheet clear of the beam. */
  let sheet="";
  if(abs.mat==="paper")sheet=`<rect x="180.5" y="74" width="5" height="72" fill="#f8fafc" stroke="var(--ink)" stroke-width="0.8"/><line x1="182" y1="78" x2="182" y2="142" stroke="var(--muted)" stroke-width="0.7" opacity="0.6"/>`;
  else if(abs.mat==="al"){const w=Math.max(6,3+2.2*abs.x);sheet=`<rect x="${(183-w/2).toFixed(1)}" y="74" width="${w.toFixed(1)}" height="72" fill="#9ca3af" stroke="var(--ink)" stroke-width="1"/><line x1="${(183-w/6).toFixed(1)}" y1="78" x2="${(183-w/6).toFixed(1)}" y2="142" stroke="#d1d5db" stroke-width="1" opacity="0.7"/><line x1="${(183+w/6).toFixed(1)}" y1="78" x2="${(183+w/6).toFixed(1)}" y2="142" stroke="#6b7280" stroke-width="1" opacity="0.5"/>`;}
  else if(abs.mat==="pb"){const w=Math.max(6,3+1.1*abs.x);sheet=`<rect x="${(183-w/2).toFixed(1)}" y="74" width="${w.toFixed(1)}" height="72" fill="#4b5563" stroke="var(--ink)" stroke-width="1"/><rect x="${(183-w/2).toFixed(1)}" y="74" width="${w.toFixed(1)}" height="10" fill="#6b7280" opacity="0.8"/>${w>=13?`<text x="183" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#f3f4f6">Pb</text>`:""}`;}
  const dy=((1-pos)*-58).toFixed(1);
  const trayGrp=abs.mat==="none"
    ?`<g class="ab-tray-grp" style="cursor:pointer"><title>${T("صينية الماصّات: اضغط لإدخالها أو إخراجها","Absorber tray: press to slide it in or out")}</title><g transform="translate(0 ${dy})"><rect x="170" y="70" width="26" height="80" rx="3" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><rect x="196" y="102" width="17" height="5" rx="2" class="ins-metal"/><circle cx="218" cy="104.5" r="5.5" class="ins-hub"/></g></g>`
    :`<g class="ab-tray-grp" style="cursor:pointer"><title>${T("صينية الماصّات: اضغط لإدخال الصفيحة أو إخراجها من مسار الشعاع","Absorber tray: press to slide the sheet into or out of the beam path")}</title><g transform="translate(0 ${dy})"><rect x="168" y="68" width="30" height="84" rx="3" class="ins-metal" opacity="0.45"/>${sheet}<rect x="196" y="102" width="17" height="5" rx="2" class="ins-metal"/><circle cx="218" cy="104.5" r="5.5" class="ins-hub"/></g></g>`;
  /* Radiation trefoil printed on the source pot face. */
  const cx=297,cy=114;let blades="";
  [-90,30,150].forEach(a=>{
    const p=(r,deg)=>{const q=(a+deg)*Math.PI/180;return (cx+r*Math.cos(q)).toFixed(1)+" "+(cy+r*Math.sin(q)).toFixed(1);};
    blades+=`<path d="M ${p(5,-27)} L ${p(11,-27)} A 11 11 0 0 1 ${p(11,27)} L ${p(5,27)} A 5 5 0 0 0 ${p(5,-27)} Z" fill="#1f2937"/>`;
  });
  /* Centimetre ruler under the beam, zero at the tube window. */
  let ticks="";
  for(let cm=0;cm<=20;cm++){
    const x=86+9.3*cm;
    ticks+=`<line x1="${x.toFixed(1)}" y1="155" x2="${x.toFixed(1)}" y2="${cm%5===0?166:161}" class="${cm%5===0?"ins-tick-l":"ins-tick"}"/>`;
    if(cm%5===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="178" text-anchor="middle">${cm}</text>`;
  }
  const slotCap=b.stage===1?T("الحاجز مغلق","shutter closed")
    :(abTrayTarget(b)<1?T("الصينية خارجة: لا ماصّ في مسار الشعاع","tray out: no absorber in the beam")
    :(LANG==="en"?eff.en:eff.ar)+(b.trayMove?T(" — الصينية تتحرك"," — tray moving"):T(" — الصينية بالداخل"," — tray in")));
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("منصة امتصاص: أنبوبة جايجر مولر يسارًا على حامل، وفتحة ماصّات في المنتصف تحمل الصفيحة المختارة على صينية منزلقة تُدخلها في مسار الشعاع أو تُخرجها منه، ومصدر مختوم في وعاء رصاصي يمينًا على مسافة ثابتة، وحاجز رصاصي يغلق على المصدر في مرحلة الخلفية","An absorption bench: a Geiger-Muller tube on a stand at the left, an absorber slot in the middle holding the selected sheet on a sliding tray that carries it into or out of the beam path, a sealed source in a lead pot on the right at a fixed distance, and a lead shutter closed over the source in the background stage")}">
   <rect class="b13-bench" x="0" y="192" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="200" width="360" height="16"/>
   <rect class="ins-metal" x="30" y="184" width="52" height="7" rx="2"/>
   <rect class="ins-metal" x="44" y="126" width="5" height="58"/>
   <rect class="ins-metal" x="64" y="126" width="5" height="58"/>
   ${b14Screw(36,187)}${b14Screw(76,187)}
   <rect class="b13-body" x="26" y="94" width="60" height="32" rx="14"/>
   <rect class="b13-shade" x="26" y="94" width="60" height="10" rx="5"/>
   <line x1="33" y1="110" x2="76" y2="110" stroke="var(--ink)" stroke-width="1" opacity="0.55"/>
   <rect class="ins-metal" x="20" y="100" width="7" height="20" rx="2"/>
   <rect x="80" y="98" width="5" height="24" rx="2" fill="#fbbf24" opacity="${b.power?(b.stage===1?0.3:(0.25+0.45*Math.max(tr,0.02))).toFixed(2):0.12}"/>
   <path d="M50 126 C 50 158, 96 148, 128 172 C 152 189, 196 192, 238 192" fill="none" stroke="var(--ink)" stroke-width="1.8" opacity="0.45"/>
   <text class="ins-num-sm" x="53" y="86" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <text class="ins-num-sm" x="94" y="86">${T("النافذة","window")}</text>
   <rect class="ins-metal" x="80" y="148" width="262" height="7" rx="2"/>
   ${ticks}
   <text class="ins-num-sm" x="350" y="178" text-anchor="end">cm</text>
   ${rays}
   <rect class="ins-metal" x="163" y="52" width="4" height="106"/>
   <rect class="ins-metal" x="199" y="52" width="4" height="106"/>
   ${b14Screw(165,58)}${b14Screw(201,58)}
   <rect class="ins-metal" x="158" y="156" width="50" height="6" rx="2"/>
   ${trayGrp}
   <text class="ins-num-sm" x="183" y="190" text-anchor="middle">${slotCap}</text>
   <rect class="ins-metal" x="258" y="146" width="76" height="8" rx="2"/>
   ${b14Screw(266,150)}${b14Screw(326,150)}
   <rect class="ins-metal" x="276" y="126" width="6" height="22"/>
   <rect class="ins-metal" x="312" y="126" width="6" height="22"/>
   <rect x="268" y="82" width="58" height="64" rx="7" fill="#6b7280" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="268" y="82" width="58" height="12" rx="6" fill="#4b5563" opacity="0.8"/>
   <rect x="262" y="74" width="70" height="10" rx="4" fill="#4b5563" stroke="var(--ink)" stroke-width="1.2"/>
   <circle cx="${cx}" cy="${cy}" r="17" fill="${s.col}" stroke="var(--ink)" stroke-width="1.6" opacity="${b.stage===1?0.3:1}"/>
   ${blades}
   <circle cx="${cx}" cy="${cy}" r="2.4" fill="#1f2937"/>
   <text class="ins-num" x="297" y="64" text-anchor="middle">${s.sym}</text>
   ${b.stage===1?`<rect x="285" y="68" width="24" height="8" rx="3" class="ins-metal"/><rect x="264" y="76" width="66" height="72" rx="4" fill="#6b7280" stroke="var(--ink)" stroke-width="1.4"/><rect x="264" y="76" width="66" height="11" rx="4" fill="#4b5563" opacity="0.65"/><text x="297" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#f3f4f6">Pb</text>
   <text class="ins-num-sm" x="297" y="168" text-anchor="middle">${T("الحاجز الرصاصي مغلق","lead shutter closed")}</text>`:
   `<text class="ins-num-sm" x="297" y="168" text-anchor="middle">${T("مصدر ","source ")}${LANG==="en"?s.en:s.ar}</text>`}
   <text class="ins-num-sm" x="92" y="28" text-anchor="middle">${T("مسافة مصدر–أنبوبة ثابتة","fixed source–tube distance")}</text>
  </svg>`;
}


function buildAbsBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_ABS.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center">
     <span id="abPwr"></span>
     <button type="button" class="lab-chip" id="abStage1"></button>
     <button type="button" class="lab-chip" id="abStage2"></button>
     <button type="button" class="lab-chip" id="abTrayBtn"></button>
   </div>
   <div class="lab-matrow" id="abSrcs">
     ${LAB_ABS.SRCS.map(s=>`<button type="button" class="lab-chip" data-src="${s.key}">${s.sym} ${LANG==="en"?s.en:s.ar}</button>`).join("")}
   </div>
   <div class="lab-matrow" id="abAbss">
     ${LAB_ABS.ABSLIST.map(a=>`<button type="button" class="lab-chip" data-abs="${a.key}">${LANG==="en"?a.en:a.ar}</button>`).join("")}
   </div>
   <div class="lab-scene" id="abScene" dir="ltr"></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="abCounter"></div>
     <div id="abSw"></div>
   </div>
   <button class="btn amber block" id="abRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="abHint"></p>
   ${b15TabsHTML("ab")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#abHint");
  if(session.sw)q("#abSw").appendChild(session.sw.el);
  let lastCount=-1,lastPower=null,lastStage=null,lastSrc=null,lastAbs=null,lastTray=null;
  const curCount=()=>{if(!b.power||b.trayMove)return 0;return abCountAt(b,abWatchT(session));};
  const paintCounter=()=>{
    const ct=q("#abCounter");if(!ct)return;
    const c=curCount();
    const tk=abTrayTarget(b)+(b.trayMove?"m":"");
    if(c!==lastCount||b.power!==lastPower||b.stage!==lastStage||b.src!==lastSrc||b.abs!==lastAbs||tk!==lastTray){lastCount=c;lastPower=b.power;lastStage=b.stage;lastSrc=b.src;lastAbs=b.abs;lastTray=tk;ct.innerHTML=abPanelSVG(b,c);}
  };
  const toggleTray=()=>{
    if(b.trayMove)return;
    const cur=abTrayTarget(b);
    b.trayFrom=abTrayPos(b);b.trayTo=cur===1?0:1;b.trayT0=performance.now();b.trayDur=LAB_ABS.TRAY;b.trayMove=true;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
      session.sw.reset();
      hint.textContent=b.trayTo===1
        ?T("أدخلت الصينية فصُفّر العدّاد والساعة: انتظر حتى تستقر الصفيحة في مسار الشعاع ثم ابدأ عدًّا جديدًا.","You slid the tray in, so the counter and the watch were reset: wait until the sheet settles in the beam path, then start a fresh count.")
        :T("أخرجت الصينية فصُفّر العدّاد والساعة: انتظر حتى تستقر الصفيحة بعيدًا عن مسار الشعاع ثم ابدأ عدًّا جديدًا بلا ماصّ.","You slid the tray out, so the counter and the watch were reset: wait until the sheet settles clear of the beam path, then start a fresh count with no absorber.");
    }
    paint();
  };
  const paint=()=>{
    const sc=q("#abScene");if(sc){sc.innerHTML=abSceneSVG(b);const tg=sc.querySelector(".ab-tray-grp");if(tg)tg.addEventListener("click",toggleTray);}
    const pw=q("#abPwr");if(pw)pw.innerHTML=b15PwrHTML("abPwrBtn",b.power);
    const pb=q("#abPwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;lastPower=null;paint();paintCounter();};
    const tb=q("#abTrayBtn");
    if(tb){
      tb.textContent=b.trayMove?T("صينية الماصّات تتحرك الآن","The absorber tray is moving now")
        :(abTrayTarget(b)===1?T("الصينية مُدخلة: اسحبها لإخراج الصفيحة من الشعاع","Tray in: slide it out to lift the sheet clear of the beam")
        :T("الصينية مُخرجة: ادفعها لإدخال الصفيحة في الشعاع","Tray out: slide it in to put the sheet into the beam"));
      tb.classList.toggle("on",abTrayTarget(b)===1);
      tb.onclick=toggleTray;
    }
    const s1=q("#abStage1"),s2=q("#abStage2");
    if(s1){s1.textContent=T("المرحلة ١: الخلفية (الحاجز مغلق)","Stage 1: background (shutter closed)")+(b.bg?T("، سُجّلت "," , recorded ")+AR(b.bg.rate.toFixed(1))+T(" عدّ/دقيقة"," counts/min"):"");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",!!b.bg);}
    if(s2){s2.textContent=T("المرحلة ٢: الامتصاص (الحاجز مفتوح)","Stage 2: absorption (shutter open)");s2.classList.toggle("on",b.stage===2);}
    stage.querySelectorAll("#abSrcs [data-src]").forEach(ch=>{
      const k=ch.dataset.src;
      ch.disabled=(b.stage===1);
      ch.classList.toggle("on",b.src===k);
      ch.classList.toggle("done",session.rows.some(r=>r.src===k));
    });
    stage.querySelectorAll("#abAbss [data-abs]").forEach(ch=>{
      const k=ch.dataset.abs;
      ch.disabled=(b.stage===1);
      ch.classList.toggle("on",b.abs===k);
      ch.classList.toggle("done",session.rows.some(r=>r.src===b.src&&r.abs===k));
    });
    const rec=q("#abRec");if(rec)rec.textContent=b.stage===1?T("تسجيل عدّ الخلفية (العدد والزمن)","Record the background count (count and time)"):T("تسجيل هذا العدّ (المصدر والماصّ والعدد الكلي والمعدّل المصحح)","Record this count (source, absorber, total count and corrected rate)");
    paintCounter();
  };
  paint();paintAbsData(session);b15WireTabs(stage,"ab",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const resetSwSoft=msg=>{
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();lastCount=-1;if(msg)hint.textContent=msg;}
  };
  q("#abStage1").onclick=()=>{
    if(b.stage===1)return;
    b.stage=1;resetSwSoft(T("رجعت إلى مرحلة الخلفية فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا بالحاجز مغلقًا.","You returned to the background stage, so the counter and the watch were reset: start a fresh count with the shutter closed."));
    paint();
  };
  q("#abStage2").onclick=()=>{
    if(!b.bg){hint.textContent=T("المرحلة الثانية مقفلة حتى تقيس الخلفية: الخلفية تُقاس أولًا دائمًا، لأن كل عدّ لاحق يشملها ويجب طرحها منه.","Stage two stays locked until you measure the background: the background is always measured first, because every later count includes it and it must be subtracted.");return;}
    if(b.stage===2)return;
    b.stage=2;resetSwSoft(T("فتحت الحاجز فصُفّر العدّاد والساعة: ابدأ عدّ المصدر الأول.","You opened the shutter, so the counter and the watch were reset: start the count of your first source."));
    paint();
  };
  stage.querySelectorAll("#abSrcs [data-src]").forEach(ch=>{ch.onclick=()=>{
    if(b.stage===1||ch.dataset.src===b.src)return;
    b.src=ch.dataset.src;resetSwSoft(T("غيّرت المصدر فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا.","You changed the source, so the counter and the watch were reset: start a fresh count."));
    paint();
  };});
  stage.querySelectorAll("#abAbss [data-abs]").forEach(ch=>{ch.onclick=()=>{
    if(b.stage===1||ch.dataset.abs===b.abs)return;
    b.abs=ch.dataset.abs;resetSwSoft(T("غيّرت الماصّ فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا.","You changed the absorber, so the counter and the watch were reset: start a fresh count."));
    paint();
  };});
  q("#abRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on first; with no power the counter is dark and recording is disabled.");return;}
    if(b.trayMove){hint.textContent=T("الصينية ما زالت تتحرك: انتظر حتى تستقر الصفيحة مُدخلة في مسار الشعاع أو مُخرجة بعيدًا عنه، ثم سجّل.","The tray is still moving: wait until the sheet settles, slid into the beam path or clear of it, then record.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const tq=abWatchT(session);
    if(!(tq>=LAB_ABS.TMIN)){
      hint.textContent=b.stage===1
        ?T("عدّ الخلفية لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. الخلفية تُطرح من كل عدّ لاحق، ومعدّلها من عدّ قصير يتأرجح بتقريب العدد الصحيح وحده فيشوّه كل معدّل مصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The background count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. The background is subtracted from every later count, and its rate from a short count swings on integer rounding alone and would distort every corrected rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.")
        :T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. خلف الماصّات السميكة يجمع العدّاد أعدادًا صغيرة، وتقريب العدد الصحيح وحده يشوّه معدّلها المصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. Behind thick absorbers the counter collects only small numbers, and integer rounding alone would distort their corrected rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");
      return;
    }
    const N=curCount();
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const tr=tq;
    if(b.stage===1){
      b.bg={N:N,t:tr,rate:abR1(N*60/tr)};
      session.sw.reset();lastCount=-1;
      paint();paintAbsData(session);
      hint.textContent=T("سُجّلت الخلفية: معدّلها من عدّك وزمنك، وستطرحه المنصة من كل عدّ في المرحلة الثانية. افتح المرحلة الثانية من شريحة المرحلة بالأعلى.","Background recorded: its rate comes from your count and your time, and the bench will subtract it from every stage two count. Open stage two from the stage chip above.");
      return;
    }
    const tot=abR1(N*60/tr);
    const row={src:b.src,abs:abEffAbs(b).key,N:N,t:tr,tot:tot,rate:abR1(tot-b.bg.rate)};
    const ix=session.rows.findIndex(r=>r.src===row.src&&r.abs===row.abs);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    const so=LAB_ABS.SRCS.map(s=>s.key),ao=LAB_ABS.ABSLIST.map(a=>a.key);
    session.rows.sort((x,y)=>so.indexOf(x.src)-so.indexOf(y.src)||ao.indexOf(x.abs)-ao.indexOf(y.abs));
    session.sw.reset();lastCount=-1;paintCounter();
    paint();paintAbsData(session);
    hint.textContent=(abTrayTarget(b)<1&&b.abs!=="none")
      ?T("سُجّل العدّ في الجدول صفَّ «بدون ماصّ» لأن الصينية كانت مُخرجة والصفيحة المختارة خارج مسار الشعاع، وصُفّرت الساعة. أدخل الصينية إن أردت عدّ الصفيحة نفسها، أو بدّل المصدر أو الماصّ وكرر العدّ الكامل بالفترة نفسها.","Count recorded in the table as the no absorber row, because the tray was out and the selected sheet stood clear of the beam path, and the watch was reset. Slide the tray in if you want to count through that sheet itself, or change the source or the absorber and repeat the full count over the same interval.")
      :T("سُجّل العدّ في الجدول وصُفّرت الساعة. بدّل المصدر أو الماصّ وكرر العدّ الكامل بالفترة نفسها.","Count recorded in the table and the watch reset. Change the source or the absorber and repeat the full count over the same interval.");
  };
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, and it advances the
     absorber tray while a slide is in progress, repainting
     the scene so the travel the bench state describes is the
     travel on screen. While the tray travels the watch
     cannot run: a count belongs to one settled tray state,
     never to a moving sheet. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(b.trayMove){
      const p=Math.min(1,(performance.now()-b.trayT0)/Math.max(1,b.trayDur||LAB_ABS.TRAY));
      if(session.sw&&session.sw.isRunning()){
        session.sw.reset();
        hint.textContent=T("الصينية تتحرك فلا يبدأ العدّ: انتظر حتى تستقر الصفيحة ثم شغّل ساعة الإيقاف.","The tray is moving, so counting cannot start: wait until the sheet settles, then start the stopwatch.");
      }
      if(p>=1)b.trayMove=false;
      paint();
    }
    if(session.sw)session.sw.update();
    paintCounter();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintAbsData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#abPaneT"),pG=stage.querySelector("#abPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const bgLine=b.bg?`<p class="small" style="margin:8px 0 0">${T("الخلفية التي قستها: ","Your measured background: ")}<b dir="ltr">${b.bg.N} cts / ${b.bg.t.toFixed(1)} s = ${b.bg.rate.toFixed(1)} counts/min</b>${T("، مطروحة من كل صف بالأسفل."," , subtracted from every row below.")}</p>`:"";
  if(!rows.length){
    pT.innerHTML=bgLine+`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد في المرحلة الثانية: قِس الخلفية أولًا، ثم افتح الحاجز وعدّ عند مصدر وماصّ وسجّل.","No stage two rows yet: measure the background first, then open the shutter, count at a source and absorber, and record it.")}</p>`;
  }else{
    const body=rows.map((r,i)=>{
      const s=LAB_ABS.SRCS.find(x=>x.key===r.src),a=LAB_ABS.ABSLIST.find(x=>x.key===r.abs);
      return `<tr><td>${s.sym} ${LANG==="en"?s.en:s.ar}</td><td>${LANG==="en"?a.en:a.ar}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.tot.toFixed(1)}</td><td dir="ltr">${r.rate.toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;
    }).join("");
    pT.innerHTML=bgLine+`<table class="tt"><thead><tr><th>${T("المصدر","Source")}</th><th>${T("الماصّ","Absorber")}</th><th>${T("العدد الكلي N","Total count N")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)")}</th><th>${T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintAbsData(session);};});
  const rowOf=(src,abs)=>rows.find(r=>r.src===src&&r.abs===abs);
  const need=[
    ["a","none",T("ألفا بدون ماصّ","alpha with no absorber")],
    ["a","paper",T("ألفا مع الورقة","alpha with paper")],
    ["b","none",T("بيتا بدون ماصّ","beta with no absorber")],
    ["b","al05",T("بيتا مع ألمنيوم 0.5 مم","beta with aluminium 0.5 mm")],
    ["b","al1",T("بيتا مع ألمنيوم 1 مم","beta with aluminium 1 mm")],
    ["b","al2",T("بيتا مع ألمنيوم 2 مم","beta with aluminium 2 mm")],
    ["b","al4",T("بيتا مع ألمنيوم 4 مم","beta with aluminium 4 mm")],
    ["g","none",T("جاما بدون ماصّ","gamma with no absorber")],
    ["g","pb5",T("جاما مع رصاص 5 مم","gamma with lead 5 mm")],
    ["g","pb10",T("جاما مع رصاص 10 مم","gamma with lead 10 mm")],
    ["g","pb20",T("جاما مع رصاص 20 مم","gamma with lead 20 mm")]];
  const miss=[];
  if(!b.bg)miss.push(T("قياس الخلفية في المرحلة الأولى","the background measurement of stage one"));
  need.forEach(n=>{if(!rowOf(n[0],n[1]))miss.push(n[2]);});
  if(miss.length){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل البيانات. الناقص الآن: ","The graphs and extraction unlock when the data is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  /* Beta: ln corrected rate against aluminium thickness, points with
     a corrected rate of at least 20 counts per minute only, because
     the logarithm of a near background rate carries no information. */
  const bPts=rows.filter(r=>r.src==="b"&&(r.abs==="none"||LAB_ABS.ABSLIST.find(a=>a.key===r.abs).mat==="al")&&r.rate>=20)
    .map(r=>({x:LAB_ABS.ABSLIST.find(a=>a.key===r.abs).x,y:Math.log(r.rate)})).sort((x,y)=>x.x-y.x);
  const bFit=bPts.length>=3?labFit(bPts,"x","y"):null;
  /* Gamma: ln corrected rate against lead thickness. */
  const gPts=rows.filter(r=>r.src==="g"&&(r.abs==="none"||LAB_ABS.ABSLIST.find(a=>a.key===r.abs).mat==="pb")&&r.rate>0)
    .map(r=>({x:LAB_ABS.ABSLIST.find(a=>a.key===r.abs).x,y:Math.log(r.rate)})).sort((x,y)=>x.x-y.x);
  const gFit=gPts.length>=3?labFit(gPts,"x","y"):null;
  if(!bFit||!(bFit.slope<0)||!gFit||!(gFit.slope<0)){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خطوط استخراج صالحة. راجع الجدول واحذف أي صف غير منطقي ثم عُدّ من جديد.","The current readings do not give usable extraction lines. Review the table, delete any row that looks wrong, and count again.")}</p>`;
    return;
  }
  const hvtB=Math.LN2/(-bFit.slope),hvtBAcc=Math.LN2/LAB_ABS.MUB;
  const errB=Math.abs(hvtB-hvtBAcc)/hvtBAcc*100;
  const hvtG=Math.LN2/(-gFit.slope);
  const errG=Math.abs(hvtG-b.HVT)/b.HVT*100;
  /* The three penetration verdicts, checked against the learner's own
     recorded rates with the thresholds stated beside each verdict. */
  const vA={ok:rowOf("a","paper").rate<=0.05*rowOf("a","none").rate,ratio:rowOf("a","paper").rate/rowOf("a","none").rate};
  const vB={ok:rowOf("b","al4").rate<=0.05*rowOf("b","none").rate,ratio:rowOf("b","al4").rate/rowOf("b","none").rate};
  const gFrac=rowOf("g","pb20").rate/rowOf("g","none").rate;
  const vG={ok:gFrac>=0.10&&gFrac<=0.60,ratio:gFrac};
  const fails=(vA.ok?0:1)+(vB.ok?0:1)+(vG.ok?0:1);
  const score=Math.max(0,Math.min(100,Math.round(100-errG-12*fails)));
  const mark=ok=>ok?T("ناجح ✓","PASS ✓"):T("غير ناجح ✗","FAIL ✗");
  let html=labPlot12(bPts,{prefix:"abB",aria:T("رسم لوغاريتم المعدّل المصحح لبيتا مقابل سمك الألمنيوم من قراءاتك مع خط أفضل مطابقة","Graph of the logarithm of the corrected beta rate against aluminium thickness from your readings with the best fit line"),xTitle:T("سمك الألمنيوم x (مم)","Aluminium thickness x (mm)"),yTitle:T("لوغاريتم المعدّل المصحح ln R","Logarithm of corrected rate, ln R"),xMin:0,xMax:2.5,fit:bFit,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  html+=labPlot12(gPts,{prefix:"abG",aria:T("رسم لوغاريتم المعدّل المصحح لجاما مقابل سمك الرصاص من قراءاتك مع خط أفضل مطابقة","Graph of the logarithm of the corrected gamma rate against lead thickness from your readings with the best fit line"),xTitle:T("سمك الرصاص x (مم)","Lead thickness x (mm)"),yTitle:T("لوغاريتم المعدّل المصحح ln R","Logarithm of corrected rate, ln R"),xMin:0,xMax:22,fit:gFit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("سمك تنصيف بيتا في الألمنيوم من ميل خطك","Your beta half-value thickness in aluminium, from your slope")}</span><b dir="ltr">${hvtB.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("سمك التنصيف المقبول لبيتا في الألمنيوم","Accepted beta half-value thickness in aluminium")}</span><b dir="ltr">${hvtBAcc.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في سمك تنصيف بيتا","Percentage difference of the beta half-value thickness")}</span><b dir="ltr">${errB.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل خط جاما في الرصاص (يساوي سالب معامل الامتصاص μ)","Slope of your gamma line in lead (equals minus the absorption coefficient μ)")}</span><b dir="ltr">${gFit.slope.toFixed(4)} /mm</b></div>
     <div class="lab-xrow"><span>${T("سمك تنصيف جاما في الرصاص من ميلك: ln2 على μ","Your gamma half-value thickness in lead, from your slope: ln 2 over μ")}</span><b dir="ltr">${hvtG.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("سمك التنصيف المقبول لجاما في رصاص هذه الجلسة","Accepted gamma half-value thickness in lead for this session")}</span><b dir="ltr">${b.HVT.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ سمك تنصيف جاما","Percentage error of the gamma half-value thickness")}</span><b dir="ltr">${errG.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("الحكم ١: ألفا توقفه الورقة (معدّلك المصحح مع الورقة عند 5٪ أو أقل من معدّلك بلا ماصّ: نسبتك ","Verdict 1: paper stops alpha (your corrected rate with paper at 5% or less of your rate with no absorber: your ratio ")}${(vA.ratio*100).toFixed(1)}%)</span><b>${mark(vA.ok)}</b></div>
     <div class="lab-xrow"><span>${T("الحكم ٢: بيتا يوقفه ألمنيوم بسمك مليمترات قليلة (معدّلك المصحح عند 4 مم عند 5٪ أو أقل من معدّلك بلا ماصّ: نسبتك ","Verdict 2: a few millimetres of aluminium stop beta (your corrected rate at 4 mm at 5% or less of your rate with no absorber: your ratio ")}${(vB.ratio*100).toFixed(1)}%)</span><b>${mark(vB.ok)}</b></div>
     <div class="lab-xrow"><span>${T("الحكم ٣: جاما يضعفه الرصاص ولا يوقفه (معدّلك المصحح عند رصاص 20 مم بين 10٪ و60٪ من معدّلك بلا ماصّ: نسبتك ","Verdict 3: lead only reduces gamma, it does not stop it (your corrected rate at 20 mm of lead between 10% and 60% of your rate with no absorber: your ratio ")}${(vG.ratio*100).toFixed(1)}%)</span><b>${mark(vG.ok)}</b></div>
   </div>
   <button class="btn primary block" id="abFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#abFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست اختراق الإشعاعات الثلاثة بنفسك: بدأت بالخلفية والحاجز مغلق فجاء معدّلها "+AR(b.bg.rate.toFixed(1))+" عدّ/دقيقة من عدّك وزمنك وطُرح من كل صف، ثم عددت عند كل مصدر مع ماصّاته بالفترة نفسها 60 ثانية. فرسم لوغاريتم معدّلك المصحح لجاما مقابل سمك الرصاص استقام على خط ميله "+AR(gFit.slope.toFixed(4))+" لكل مليمتر، فجاء سمك تنصيفك "+AR(hvtG.toFixed(2))+" مم مقابل المقبول "+AR(b.HVT.toFixed(1))+" مم، بنسبة خطأ "+AR(errG.toFixed(1))+"٪، وجاء سمك تنصيف بيتا في الألمنيوم من خطك "+AR(hvtB.toFixed(2))+" مم. والأحكام الثلاثة على معدّلاتك أنت: ألفا مع الورقة "+(vA.ok?"توقف":"لم يتوقف كما يجب")+"، وبيتا عند ألمنيوم 4 مم "+(vB.ok?"توقف":"لم يتوقف كما يجب")+"، وجاما عند رصاص 20 مم بقي عند "+AR((vG.ratio*100).toFixed(1))+"٪ من قيمته بلا ماصّ فهو "+(vG.ok?"مُضعَف فقط لا موقوف":"خارج النطاق المتوقع")+". الدرس: الأكثر تأيينًا هو الأقصر مدى، فألفا توقفه ورقة وبيتا مليمترات من المعدن، أما جاما فلا مدى قاطعًا له ويُدار بالتنصيف المتكرر في الرصاص.",
      "You measured the penetration of the three radiations yourself: you began with the background, shutter closed, and its rate came out as "+b.bg.rate.toFixed(1)+" counts per minute from your own count and time and was subtracted from every row, then you counted at each source with its absorbers over the same 60 second interval. Your graph of the logarithm of your corrected gamma rate against lead thickness straightened onto a line of slope "+gFit.slope.toFixed(4)+" per millimetre, giving your half-value thickness as "+hvtG.toFixed(2)+" mm against the accepted "+b.HVT.toFixed(1)+" mm, a percentage error of "+errG.toFixed(1)+"%, and your beta half-value thickness in aluminium from your line was "+hvtB.toFixed(2)+" mm. The three verdicts on your own rates: alpha with paper was "+(vA.ok?"stopped":"not stopped as it should be")+", beta at 4 mm of aluminium was "+(vB.ok?"stopped":"not stopped as it should be")+", and gamma at 20 mm of lead remained at "+(vG.ratio*100).toFixed(1)+"% of its unshielded value, so it was "+(vG.ok?"only reduced, not stopped":"outside the expected band")+". The lesson: the strongest ioniser has the shortest range, so paper stops alpha and millimetres of metal stop beta, while gamma has no definite range at all and is managed by repeated halving in lead.");
    completeExp(session.exp,score,explain);
  };
}

/* ============================================================
   EXP 49: THE EARTH'S MAGNETIC FIELD
   Two passive measurements, so this bench has no power
   supply and no power switch. Stage 1: a dip circle whose
   needle rests at the session dip angle on a printed degree
   scale; the learner reads it at the circle's 1 degree
   granularity and records their reading, rounded once at
   record time to that least count. Stage 2: a small magnet
   of stated magnetic moment and moment of inertia, suspended
   to oscillate in the horizontal plane; the learner times 20
   oscillations with the kit scaled stopwatch in their own
   hands, the recorded time is rounded once to the watch's
   0.1 s display, and the period gives the horizontal
   component Bh = 4 pi^2 I / (m T^2). The suspended magnet is
   swappable between three stated moments (LAB_EF.MAGS, one
   single source for the scene, the stated constants panel,
   the animation period and the extraction), fitted by tapping
   it in the magnet tray inside the scene; each magnet keeps
   its own recorded timings, table, graph and extraction,
   preserved across swaps (b.rowsSet), and completing any one
   magnet together with the dip angle satisfies the goal.
   REBUILT to the Exp 11 pattern (2026-12-05): both stages are
   drawn as real instruments on the dark lab table in one
   persistent 720x540 SVG scene, the dip is recorded by the
   Record button capturing the needle exactly as it stands on
   the printed scale at its 1 degree least count (no typed
   input anywhere), the magnet is timed with the kit scaled
   stopwatch whose own value the Record button captures, and
   the magnet's angle is a pure function of that same
   experiment time, so motion and watch share one time base
   at any frame rate. ONE declared model change in this
   rebuild: LAB_EF.SCALE went from 4 to 2. The compression
   multiplies the learner's own start/stop reaction error
   (a real-time quantity, about +-0.12 s per press) by the
   scale factor in experiment seconds, while the timed
   interval of 20 periods is fixed by the physics; at scale
   4 the fastest magnet's realistic single-attempt error
   tail crossed the standing 3.5 percent rule (worst 5.1
   percent over 13,500 simulated realistic sessions), which
   is the Exp 20 lesson in another form: the measurement
   chain must not amplify the learner's own procedure past
   the tolerance. At scale 2 the same harsh model stays
   inside the rule with margin; the generator sets, gates,
   stated constants and accepted values are untouched.
   The extraction compares their Bh with the accepted session
   value, and their total field B = Bh / cos(dip), built from
   their own two measurements, with the accepted total, and
   shows both computation steps with their numbers.
   Adversarial audit of the full generatable space (B in
   40/42/44 microtesla, dip 41..45 degrees, all three
   magnets, perfect readings at the instruments' granularity):
   worst error on any visible comparison 0.23 percent, at
   magnet C, B = 40, dip 42, far inside the 3.5 percent rule.
   ============================================================ */
const LAB_EF={Bset:[40,42,44],DIPset:[41,42,43,44,45],SCALE:2,NOSC:20,
  MAGS:[
    {key:"a",m:0.90,I:4.2e-6,nameAr:"المغناطيس أ",nameEn:"Magnet A"},
    {key:"b",m:0.60,I:4.2e-6,nameAr:"المغناطيس ب",nameEn:"Magnet B"},
    {key:"c",m:1.35,I:4.2e-6,nameAr:"المغناطيس ج",nameEn:"Magnet C"}
  ]};
function efMag(b){return LAB_EF.MAGS.find(g=>g.key===b.mag)||LAB_EF.MAGS[0];}
function efBhAcc(b){return b.Bacc*Math.cos(b.dip*Math.PI/180);}
function efPeriod(b){const g=efMag(b);return 2*Math.PI*Math.sqrt(g.I/(g.m*efBhAcc(b)*1e-6));}
function efBhOf(T,b){const g=efMag(b);return 4*Math.PI*Math.PI*g.I/(g.m*T*T)*1e6;}
function ef2DipInner(b){
  const cx=360,cy=200,R=138;
  let ticks="";
  for(let p=0;p<360;p+=5){
    const a=p*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    const is10=p%10===0,r1=is10?R-13:R-7;
    ticks+=`<line x1="${(cx+r1*c).toFixed(1)}" y1="${(cy+r1*s).toFixed(1)}" x2="${(cx+R*c).toFixed(1)}" y2="${(cy+R*s).toFixed(1)}" class="${is10?"ins-tick-l":"ins-tick"}"/>`;
    if(is10){
      const rd=90-Math.abs(90-(p%180));
      ticks+=`<text class="ins-num-sm" x="${(cx+(R+17)*c).toFixed(1)}" y="${(cy+(R+17)*s+4).toFixed(1)}" text-anchor="middle">${rd}</text>`;
    }
  }
  const da=b.dip*Math.PI/180;
  const nx=cx+(R-22)*Math.cos(da),ny=cy+(R-22)*Math.sin(da);
  const tx=cx-(R-30)*Math.cos(da),ty=cy-(R-30)*Math.sin(da);
  return `
   <defs>
    <linearGradient id="ef2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <radialGradient id="ef2Face" cx="42%" cy="36%" r="78%"><stop offset="0%" stop-color="#fffdf4"/><stop offset="68%" stop-color="#f3ecd9"/><stop offset="100%" stop-color="#dcd0b4"/></radialGradient>
    <linearGradient id="ef2Brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#eccd7d"/><stop offset="42%" stop-color="#bd9033"/><stop offset="58%" stop-color="#8a5f1a"/><stop offset="100%" stop-color="#dcb95f"/></linearGradient>
    <linearGradient id="ef2Wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a06c3c"/><stop offset="55%" stop-color="#7a4e26"/><stop offset="100%" stop-color="#57371a"/></linearGradient>
    <linearGradient id="ef2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5e7eb"/><stop offset="50%" stop-color="#9ca3af"/><stop offset="100%" stop-color="#6b7280"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#ef2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="360" cy="442" rx="150" ry="8" fill="#000" opacity=".32"/>
   <rect x="238" y="404" width="244" height="30" rx="5" fill="url(#ef2Wood)" stroke="#14171b" stroke-width="1.2"/>
   <rect x="238" y="404" width="244" height="8" rx="4" fill="#ffffff" opacity="0.13"/>
   ${b14Screw(258,419)}${b14Screw(462,419)}
   <rect x="338" y="352" width="44" height="54" fill="url(#ef2Steel)" stroke="#14171b" stroke-width="1.1"/>
   <rect x="322" y="344" width="76" height="12" rx="4" fill="url(#ef2Brass)" stroke="#14171b" stroke-width="1.1"/>
   <circle cx="${cx}" cy="${cy}" r="${R+15}" fill="url(#ef2Brass)" stroke="#101216" stroke-width="1.5"/>
   <circle cx="${cx}" cy="${cy}" r="${R+8}" fill="none" stroke="#000000" stroke-width="2" opacity="0.16"/>
   <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#ef2Face)" stroke="#14171b" stroke-width="1"/>
   ${ticks}
   <line x1="${cx-R}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="#8a94a0" stroke-width="1.2" stroke-dasharray="6 5" opacity="0.85"/>
   <line x1="${cx}" y1="${cy-R}" x2="${cx}" y2="${cy+R}" stroke="#8a94a0" stroke-width="1" stroke-dasharray="6 5" opacity="0.45"/>
   <line x1="${(tx+2).toFixed(1)}" y1="${(ty+3).toFixed(1)}" x2="${(nx+2).toFixed(1)}" y2="${(ny+3).toFixed(1)}" stroke="#000000" stroke-width="4" stroke-linecap="round" opacity="0.16"/>
   <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="url(#ef2Steel)" stroke-width="4" stroke-linecap="round"/>
   <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="6" fill="url(#ef2Steel)" stroke="#14171b" stroke-width="1"/>
   <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
   <line x1="${cx}" y1="${cy}" x2="${(cx+(R-44)*Math.cos(da)).toFixed(1)}" y2="${(cy+(R-44)*Math.sin(da)).toFixed(1)}" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
   <circle cx="${cx}" cy="${cy}" r="9" fill="url(#ef2Brass)" stroke="#14171b" stroke-width="1.1"/>
   <circle cx="${cx}" cy="${cy}" r="2.6" fill="#14171b"/>
   <ellipse cx="300" cy="118" rx="80" ry="24" transform="rotate(-26 300 118)" fill="#ffffff" opacity="0.10"/>
   <text x="${(nx+13).toFixed(1)}" y="${(ny+5).toFixed(1)}" style="fill:#ff7a6e;font-size:15px;font-weight:800">N</text>
   <text x="${cx+R+30}" y="${cy-10}" text-anchor="middle" font-size="11" fill="#aeb9c2">${T("الأفقي","horizontal")}</text>
   <text x="360" y="30" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="2" fill="#b6c1ca">${T("دائرة الميل","DIP CIRCLE")}</text>
   <text x="360" y="530" text-anchor="middle" font-size="11" fill="#8b96a1">LC = 1°</text>`;
}
function ef2OscInner(b){
  const g=efMag(b);
  let trayRows="";
  LAB_EF.MAGS.forEach((mg,s)=>{
    const cy=76+s*44,fitted=mg.key===b.mag;
    trayRows+=`
    <g opacity="${fitted?0.38:1}">
      <rect x="42" y="${cy-13}" width="58" height="26" rx="4" fill="#2f6bd8" stroke="#14171b" stroke-width=".9"/>
      <rect x="71" y="${cy-13}" width="29" height="26" rx="4" fill="#d83a2f" stroke="#14171b" stroke-width=".9"/>
      <text x="56" y="${cy+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">S</text>
      <text x="86" y="${cy+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">N</text>
    </g>
    <text x="112" y="${cy-1}" font-size="11.5" font-weight="700" fill="#e8eef4">${T(mg.nameAr,mg.nameEn)}</text>
    <text x="112" y="${cy+14}" font-size="9.5" fill="#8b96a1" dir="ltr">m = ${mg.m.toFixed(2)}</text>
    ${fitted?`<text x="200" y="${cy-16}" text-anchor="end" font-size="9.5" font-weight="700" fill="#7ee2a0">${T("معلّق الآن","SUSPENDED")}</text>`:`<rect x="26" y="${cy-19}" width="182" height="38" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  });
  return `
   <defs>
    <linearGradient id="efo2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="efo2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5e7eb"/><stop offset="50%" stop-color="#9ca3af"/><stop offset="100%" stop-color="#6b7280"/></linearGradient>
    <linearGradient id="efo2Red" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f87171"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#991b1b"/></linearGradient>
    <linearGradient id="efo2Blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e40af"/></linearGradient>
    <linearGradient id="efo2Plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#efe7d2"/><stop offset="100%" stop-color="#d8ccab"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#efo2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <g>
    <rect x="20" y="26" width="196" height="168" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="29" width="190" height="162" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="118" y="47" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("صينية المغناطيسات","MAGNET TRAY")}</text>
    ${trayRows}
   </g>
   <ellipse cx="460" cy="412" rx="215" ry="8" fill="#000" opacity=".32"/>
   <rect x="252" y="176" width="416" height="224" rx="8" fill="url(#efo2Plate)" stroke="#14171b" stroke-width="1.2"/>
   <rect x="252" y="176" width="416" height="10" rx="5" fill="#ffffff" opacity="0.25"/>
   ${b14Screw(266,190)}${b14Screw(654,190)}${b14Screw(266,386)}${b14Screw(654,386)}
   <line x1="272" y1="288" x2="648" y2="288" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="7 6" opacity="0.9"/>
   <polygon points="648,288 638,284 638,292" fill="#0f766e" opacity="0.9"/>
   <text x="640" y="206" text-anchor="end" font-size="11" fill="#5b5340">${T("خط الزوال المغناطيسي","magnetic meridian")}</text>
   <rect x="398" y="30" width="124" height="24" rx="6" fill="url(#efo2Steel)" stroke="#14171b" stroke-width="1.2"/>
   <rect x="398" y="30" width="124" height="7" rx="3.5" fill="#ffffff" opacity="0.35"/>
   ${b14Screw(412,42)}${b14Screw(508,42)}
   <text x="460" y="76" text-anchor="middle" font-size="11" fill="#aeb9c2">${T("منظر من الأعلى","view from above")}</text>
   <line x1="460" y1="54" x2="448" y2="262" stroke="#9aa4ae" stroke-width="1.3"/>
   <line x1="460" y1="54" x2="472" y2="262" stroke="#9aa4ae" stroke-width="1.3"/>
   <ellipse cx="460" cy="300" rx="86" ry="6" fill="#000000" opacity="0.14"/>
   <g id="ef2MagG">
     <path d="M448,272 Q460,258 472,272" fill="none" stroke="#14171b" stroke-width="2"/>
     <rect x="385" y="271" width="75" height="34" rx="6" fill="url(#efo2Blue)" stroke="#14171b" stroke-width="1.2"/>
     <rect x="460" y="271" width="75" height="34" rx="6" fill="url(#efo2Red)" stroke="#14171b" stroke-width="1.2"/>
     <rect x="385" y="271" width="150" height="9" rx="4" fill="#ffffff" opacity="0.20"/>
     <line x1="460" y1="271" x2="460" y2="305" stroke="#14171b" stroke-width="1.6"/>
     <text x="422" y="294" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:800">S</text>
     <text x="498" y="294" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:800">N</text>
   </g>
   <circle cx="460" cy="288" r="5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
   <text x="460" y="352" text-anchor="middle" font-size="12" fill="#3f3826">${T(g.nameAr,g.nameEn)}${T(": مغناطيس معلّق يتذبذب أفقيًا",": a suspended magnet oscillating horizontally")}</text>
   <text x="460" y="374" text-anchor="middle" font-size="11.5" fill="#3f3826" dir="ltr">m = ${g.m.toFixed(2)} A·m² · I = ${(g.I*1e6).toFixed(2)} ×10⁻⁶ kg·m²</text>
   <text x="460" y="440" text-anchor="middle" font-size="11" fill="#8b96a1">${T("المس مغناطيسًا آخر في الصينية لتعليقه مكانه: لكل مغناطيس توقيتاته المحفوظة في جدوله","Tap another magnet in the tray to suspend it instead: every magnet keeps its own saved timings in its table")}</text>`;
}
function buildEfBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_EF.SCALE);
  if(!b.mag)b.mag="a";
  if(!b.rowsSet)b.rowsSet={a:session.rows||[],b:[],c:[]};
  if(!b.rowsSet[b.mag])b.rowsSet[b.mag]=[];
  session.rows=b.rowsSet[b.mag];
  if(b.t0==null)b.t0=performance.now();
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 8px">${T("قياسان سلبيان بلا أي مصدر طاقة. المرحلة الأولى: دائرة ميل إبرتها مستقرة عند زاوية ميل هذه الجلسة، وتدريجها المطبوع أصغر قسم فيه درجة واحدة، فتقرأ موضع طرفها الشمالي الأحمر بعينك وزر التسجيل يلتقط الزاوية كما تقف الإبرة تمامًا. المرحلة الثانية: مغناطيس صغير معلّق يتذبذب أفقيًا، تختاره بالضغط عليه في صينية المغناطيسات داخل المشهد، وعزمُه المغناطيسي المعلن ","Two passive measurements with no power supply at all. Stage one: a dip circle whose needle rests at the dip angle of this session, its printed scale having a least count of one degree, so you read the position of its red north tip with your eye and the record button captures the angle exactly as the needle stands. Stage two: a small suspended magnet oscillating horizontally, which you choose by tapping it in the magnet tray inside the scene, its stated magnetic moment ")}<b dir="ltr" id="efIntroM"></b>${T(" وعزم قصوره المعلن "," and its stated moment of inertia ")}<b dir="ltr" id="efIntroI"></b>${T("، ولكل مغناطيس من الثلاثة توقيتاته المحفوظة في جدوله الخاص. ومقياس الزمن مضغوط ومعلن: كل ثانية حقيقية تساوي ثانيتين من زمن التجربة، وساعة الإيقاف تعرض زمن التجربة نفسه. القيم المقبولة للمجال مخفية حتى الاستخراج."," , and each of the three magnets keeps its own saved timings in its own table. The time scale is compressed and declared: one real second equals 2 experiment seconds, and the stopwatch displays experiment time itself. The accepted field values stay hidden until the extraction.")}</p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" id="efStage1"></button>
     <button type="button" class="lab-chip" id="efStage2"></button>
   </div>
   <p class="small" id="efState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="efScene" dir="ltr"><svg id="ef2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة مجال الأرض على طاولة المعمل: في المرحلة الأولى دائرة ميل نحاسية بتدريج درجات مطبوع وإبرة حرة طرفها الشمالي الأحمر مائل تحت الأفق عند زاوية ميل الجلسة، وفي المرحلة الثانية صينية فيها ثلاثة مغناطيسات معلنة العزم ومغناطيس قضيبي معلّق بخيط من حامل يتذبذب أفقيًا فوق لوحة مرسوم عليها خط الزوال المغناطيسي","The Earth's field bench on the lab table: in stage one a brass dip circle with a printed degree scale and a free needle whose red north tip dips below the horizontal at the dip angle of the session, and in stage two a tray of three magnets of stated moments and a bar magnet suspended by a thread from a stand, oscillating horizontally over a plate marked with the magnetic meridian line")}"></svg></div>
   <div id="efSwBox" style="margin-top:10px">
     <div class="lab-duo" style="flex-direction:column">
       <div id="efSw"></div>
       <div class="lab-extract" style="align-self:stretch;margin-top:0">
         <div class="lab-xrow"><span>${T("العزم المغناطيسي المعلن m","Stated magnetic moment m")}</span><b dir="ltr" id="efXM"></b></div>
         <div class="lab-xrow"><span>${T("عزم القصور المعلن I","Stated moment of inertia I")}</span><b dir="ltr" id="efXI"></b></div>
         <div class="lab-xrow"><span>${T("عدد الذبذبات المطلوب توقيته","Oscillations to time")}</span><b dir="ltr">20</b></div>
       </div>
     </div>
   </div>
   <button class="btn amber block" id="efRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="efHint"></p>
   ${b15TabsHTML("ef")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#efHint");
  const svg=q("#ef2Svg");
  if(session.sw)q("#efSw").appendChild(session.sw.el);
  const paint=()=>{
    const g=efMag(b);
    const im=q("#efIntroM");if(im)im.textContent="m = "+g.m.toFixed(2)+" A·m²";
    const ii=q("#efIntroI");if(ii)ii.textContent="I = "+(g.I*1e6).toFixed(2)+" ×10⁻⁶ kg·m²";
    const xm=q("#efXM");if(xm)xm.textContent=g.m.toFixed(2)+" A·m²";
    const xi=q("#efXI");if(xi)xi.textContent=(g.I*1e6).toFixed(2)+" ×10⁻⁶ kg·m²";
    const s1=q("#efStage1"),s2=q("#efStage2");
    if(s1){s1.textContent=T("المرحلة ١: زاوية الميل","Stage 1: the dip angle")+(b.dipRead!=null?T("، سُجّلت "," , recorded ")+AR(b.dipRead)+"°":"");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",b.dipRead!=null);}
    if(s2){s2.textContent=T("المرحلة ٢: ذبذبة المغناطيس","Stage 2: the magnet oscillation")+(session.rows.length?T("، محاولات مسجلة: "," , attempts recorded: ")+AR(session.rows.length):"");s2.classList.toggle("on",b.stage===2);s2.classList.toggle("done",session.rows.length>0);}
    const swb=q("#efSwBox");if(swb)swb.style.display=b.stage===2?"":"none";
    const st=q("#efState");
    if(st)st.innerHTML=b.stage===1
      ?T("دائرة الميل: الإبرة الحرة مستقرة وطرفها الشمالي الأحمر مائل تحت الخط الأفقي المتقطع. اقرأ موضعه على التدريج المطبوع لأقرب درجة واحدة (أصغر قسم 1°)، ثم اضغط زر «تسجيل زاوية الميل» فيلتقط الزاوية كما تقف الإبرة تمامًا.","Dip circle: the free needle is at rest with its red north tip tilted below the dashed horizontal line. Read its position on the printed scale to the nearest one degree (least count 1°), then press «Record the dip angle» and it captures the angle exactly as the needle stands.")
      :T("المغناطيس المعلّق الآن: ","The magnet now suspended: ")+"<b>"+T(g.nameAr,g.nameEn)+"</b>"+T("، يتذبذب أفقيًا حول خط الزوال. شغّل ساعة الإيقاف لحظة عبوره خط الزوال وعدّ عشرين ذبذبة كاملة ثم أوقفها وسجّل. بدّل المغناطيس بالضغط على آخر في الصينية داخل المشهد، ولكل مغناطيس توقيتاته المحفوظة."," , oscillating horizontally about the meridian line. Start the stopwatch at the instant it crosses the meridian, count twenty full oscillations, then stop it and record. Swap the magnet by tapping another one in the tray inside the scene; every magnet keeps its own saved timings.");
    const rc=q("#efRec");
    if(rc)rc.textContent=b.stage===1?T("تسجيل زاوية الميل","Record the dip angle"):T("تسجيل زمن العشرين ذبذبة","Record the time of the 20 oscillations");
    if(svg)svg.innerHTML=b.stage===1?ef2DipInner(b):ef2OscInner(b);
    paintEfData(session);
  };
  session._efPaint=paint;
  paint();b15WireTabs(stage,"ef",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#efStage1").onclick=()=>{if(b.stage!==1){b.stage=1;paint();}};
  q("#efStage2").onclick=()=>{if(b.stage!==2){b.stage=2;paint();}};
  const swapMagnet=key=>{
    if(b.mag===key)return;
    b.mag=key;session.rows=b.rowsSet[key];
    if(session.sw)session.sw.reset();
    b.t0=performance.now();
    paint();
    const g=efMag(b);
    hint.textContent=T("عُلّق ","Suspended ")+T(g.nameAr,g.nameEn)+T(" مكانه: عزمُه المغناطيسي المعلن "," in its place: its stated magnetic moment ")+g.m.toFixed(2)+T(" غيّر زمنه الدوري، والجدول المعروض الآن هو جدول هذا المغناطيس نفسه ("," changed its period, and the table now shown is this magnet's own (")+AR(session.rows.length)+T(" محاولات محفوظة له). توقيتات المغناطيسات الأخرى محفوظة كما هي في جداولها، وإكمال أي مغناطيس واحد مع زاوية الميل يحقق هدف التجربة."," attempts saved for it). The other magnets' timings are kept exactly as they are in their own tables, and completing any single magnet together with the dip angle achieves the aim of the experiment.");
  };
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates converted through the
     letterbox-aware svgPt (meet scale plus centred offsets),
     so taps land on the drawn tray rows at every workspace
     fit, height cap, hug and upscale. A tap applies at
     pointerdown itself, so no repaint can swallow it. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||b.stage!==2)return;
    const p=svgPt(e);
    if(p.x>=26&&p.x<=208&&p.y>=57&&p.y<=183){
      const ix=Math.floor((p.y-57)/44);
      if(ix>=0&&ix<3)swapMagnet(LAB_EF.MAGS[ix].key);
    }
  });
  q("#efRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.stage===1){
      /* Record captures the needle exactly as it stands on the
         printed scale, rounded once to the scale's own least
         count of one degree: displayed equals stored equals
         scored, as on every rebuilt bench. */
      b.dipRead=Math.round(b.dip);
      paint();
      hint.textContent=T("سُجّلت زاوية الميل ","The dip angle was recorded as ")+AR(b.dipRead)+T(" درجة كما وقفت الإبرة على التدريج. انتقل إلى المرحلة الثانية من شريحة المرحلة بالأعلى."," degrees, exactly as the needle stood on the scale. Move to stage two from the stage chip above.");
      return;
    }
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا لحظة إتمام الذبذبة العشرين، ثم سجّل.","Stop the stopwatch first at the instant the twentieth oscillation completes, then record.");return;}
    const t=session.sw.value();
    if(!(t>=20)){hint.textContent=T("الزمن قصير جدًا على عشرين ذبذبة: شغّل الساعة عند عبور للمغناطيس وعدّ عشرين ذبذبة كاملة قبل أن توقفها.","The time is far too short for twenty oscillations: start the watch at a crossing of the magnet and count twenty full oscillations before stopping it.");return;}
    const tr=+t.toFixed(1),Tm=tr/LAB_EF.NOSC;
    session.rows.push({t:tr,T:Tm,Bh:efBhOf(Tm,b)});
    session.sw.reset();
    paint();
    hint.textContent=T("سُجّلت المحاولة في جدول هذا المغناطيس. كرر التوقيت مرة أو مرتين إن أردت، فالاستخراج يأخذ متوسط زمنك الدوري.","Attempt recorded in this magnet's table. Repeat the timing once or twice if you wish; the extraction takes the mean of your periods.");
  };
  /* The magnet's angle is a pure function of the SAME
     experiment time the scaled stopwatch displays (absolute
     elapsed wall time times the stated scale, never frame
     deltas), so the motion the learner times and the watch
     share one time base at any frame rate: the magnet
     completes exactly one oscillation per efPeriod of the
     watch's own value. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    if(b.stage===2){
      const g=svg.querySelector("#ef2MagG");
      if(g){
        const tExp=(performance.now()-b.t0)*LAB_EF.SCALE/1000;
        const phi=28*Math.cos(2*Math.PI*tExp/efPeriod(b));
        g.setAttribute("transform",`rotate(${phi.toFixed(2)} 460 288)`);
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintEfData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#efPaneT"),pG=stage.querySelector("#efPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  if(b.dipRead==null&&!rows.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا قياسات بعد: اقرأ زاوية الميل في المرحلة الأولى، ثم وقّت عشرين ذبذبة في المرحلة الثانية.","No measurements yet: read the dip angle in stage one, then time twenty oscillations in stage two.")}</p>`;
  }else{
    let body="";
    if(b.dipRead!=null)body+=`<tr><td>${T("زاوية الميل δ","Dip angle δ")}</td><td dir="ltr">${b.dipRead}°</td><td dir="ltr">-</td><td dir="ltr">-</td><td></td></tr>`;
    body+=rows.map((r,i)=>`<tr><td>${T("زمن 20 ذبذبة، محاولة ","Time of 20 oscillations, attempt ")}${i+1}</td><td dir="ltr">${r.t.toFixed(1)} s</td><td dir="ltr">${r.T.toFixed(3)}</td><td dir="ltr">${r.Bh.toFixed(2)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delef="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr><th>${T("القياس","Measurement")}</th><th>${T("قيمتك","Your value")}</th><th>${T("الزمن الدوري T (ث)","Period T (s)")}</th><th>${T("مركّبتك الأفقية Bh (µT)","Your horizontal component Bh (µT)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
    pT.querySelectorAll("button[data-delef]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.delef,1);if(session._efPaint)session._efPaint();else paintEfData(session);});
  }
  if(b.dipRead==null||!rows.length){
    const miss=[];
    if(b.dipRead==null)miss.push(T("زاوية ميل مسجلة من المرحلة الأولى","a recorded dip angle from stage one"));
    if(!rows.length)miss.push(T("توقيت واحد على الأقل لعشرين ذبذبة من المرحلة الثانية","at least one timing of twenty oscillations from stage two"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين يكتمل القياسان. الناقص الآن: ","The extraction unlocks when both measurements are complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const Tmean=rows.reduce((s,r)=>s+r.T,0)/rows.length;
  const g=efMag(b);
  const Bh=efBhOf(Tmean,b),BhAcc=efBhAcc(b);
  const errBh=Math.abs(Bh-BhAcc)/BhAcc*100;
  const Btot=Bh/Math.cos(b.dipRead*Math.PI/180);
  const errB=Math.abs(Btot-b.Bacc)/b.Bacc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errBh+errB)/2)));
  let html="";
  if(rows.length>=1){
    html+=labPlot12(rows.map((r,i)=>({x:i+1,y:r.Bh})),{prefix:"efG",aria:T("رسم مركّبتك الأفقية من كل محاولة توقيت مقابل القيمة المقبولة","Graph of your horizontal component from each timing attempt against the accepted value"),xTitle:T("المحاولة","Attempt"),yTitle:"Bh (µT)",hline:BhAcc,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  }
  html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("زاوية ميلك المقروءة","Your read dip angle")}</span><b dir="ltr">${b.dipRead}°</b></div>
     <div class="lab-xrow"><span>${T("زاوية الميل المقبولة لهذه الجلسة","Accepted dip angle of this session")}</span><b dir="ltr">${b.dip}°</b></div>
     <div class="lab-xrow"><span>${T("متوسط زمنك الدوري من محاولاتك","Mean period from your attempts")}</span><b dir="ltr">${Tmean.toFixed(3)} s</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب المركّبة الأفقية: Bh = 4π²I ÷ (m × T²) بأرقامك أنت","Computation step for the horizontal component: Bh = 4π²I ÷ (m × T²) with your own numbers")}</span><b dir="ltr">4π² × ${(g.I*1e6).toFixed(2)}×10⁻⁶ ÷ (${g.m.toFixed(2)} × ${Tmean.toFixed(3)}²) = ${Bh.toFixed(2)} µT</b></div>
     <div class="lab-xrow"><span>${T("مركّبتك الأفقية Bh من زمنك الدوري","Your horizontal component Bh from your period")}</span><b dir="ltr">${Bh.toFixed(2)} µT</b></div>
     <div class="lab-xrow"><span>${T("المركّبة الأفقية المقبولة","Accepted horizontal component")}</span><b dir="ltr">${BhAcc.toFixed(2)} µT</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ المركّبة الأفقية","Percentage error of the horizontal component")}</span><b dir="ltr">${errBh.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب المجال الكلي: B = Bh ÷ cos(زاوية ميلك المقروءة) بأرقامك أنت","Computation step for the total field: B = Bh ÷ cos(your read dip angle) with your own numbers")}</span><b dir="ltr">${Bh.toFixed(2)} ÷ cos(${b.dipRead}°) = ${Btot.toFixed(2)} µT</b></div>
     <div class="lab-xrow"><span>${T("مجالك الكلي B من قياسيك معًا: Bh على جيب تمام زاوية ميلك","Your total field B from your two measurements together: Bh over cos of your dip angle")}</span><b dir="ltr">${Btot.toFixed(2)} µT</b></div>
     <div class="lab-xrow"><span>${T("المجال الكلي المقبول","Accepted total field")}</span><b dir="ltr">${b.Bacc.toFixed(1)} µT</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ المجال الكلي","Percentage error of the total field")}</span><b dir="ltr">${errB.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="efFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#efFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست مجال الأرض الأرضي بقياسين من يديك: قرأت زاوية الميل على دائرة الميل فجاءت "+AR(b.dipRead)+" درجة مقابل المقبولة "+AR(b.dip)+" درجة لهذه الجلسة، ثم وقّتّ عشرين ذبذبة كاملة للمغناطيس المعلّق بساعة الإيقاف في "+AR(rows.length)+" محاولة فجاء متوسط زمنك الدوري "+AR(Tmean.toFixed(3))+" ثانية. ومن العلاقة Bh تساوي 4π²I على mT² بالثابتين المعلنين جاءت مركّبتك الأفقية "+AR(Bh.toFixed(2))+" ميكروتسلا مقابل المقبولة "+AR(BhAcc.toFixed(2))+"، بنسبة خطأ "+AR(errBh.toFixed(1))+"٪. وقسمتها على جيب تمام زاوية ميلك أعطت مجالك الكلي "+AR(Btot.toFixed(2))+" ميكروتسلا مقابل المقبول "+AR(b.Bacc.toFixed(1))+"، بنسبة خطأ "+AR(errB.toFixed(1))+"٪. الدرس: البوصلة العادية ترى المركّبة الأفقية وحدها، والمجال الحقيقي مائل تحتها، ولا يكشفه كاملًا إلا قياس الميل وقياس الذبذبة معًا.",
      "You measured the Earth's field with two measurements from your own hands: you read the dip angle on the dip circle as "+b.dipRead+" degrees against the accepted "+b.dip+" degrees of this session, then you timed twenty full oscillations of the suspended magnet with the stopwatch in "+rows.length+" attempts, giving a mean period of "+Tmean.toFixed(3)+" seconds. From Bh equals 4 pi squared I over m T squared, with the two stated constants, your horizontal component came out as "+Bh.toFixed(2)+" microtesla against the accepted "+BhAcc.toFixed(2)+", a percentage error of "+errBh.toFixed(1)+"%. Dividing it by the cosine of your dip angle gave your total field, "+Btot.toFixed(2)+" microtesla against the accepted "+b.Bacc.toFixed(1)+", a percentage error of "+errB.toFixed(1)+"%. The lesson: an ordinary compass sees the horizontal component alone, while the true field tilts beneath it, and only the dip measurement and the oscillation measurement together reveal it whole.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Exp 51 bench code (moved to labs/exp51.v1.js) ----------
   The X-ray diffraction bench engine (LAB_XRD, XR_GEOM, the
   xrMakeSamples, xrTwoTheta and xrCountRate helpers,
   xrSceneInner, buildXrBench, paintXrData) lives in
   labs/exp51.v1.js (Lab System V2) and is loaded on demand by
   the Lab System V2 loader for experiment 51 in this file,
   exactly as Experiment 37's bench lives in labs/exp37.v1.js.
   What stays in this monolith for Experiment 51, and why: the
   LAB_DEFS[51] descriptor below with its init and instructions
   (platform registry data; its init runs only through
   startBenchLab, which the loader wraps, so LAB_XRD and
   xrMakeSamples exist by then), the theory, quiz and numeric
   content for 51, and the fs51 workspace shell, prep contract
   and prediction, free play, sound and Orbi guidance blocks,
   which read the bench's functions at run time behind their
   existing typeof guards, exactly as the fs37 shell reads
   Experiment 37's. The shared primitives the bench calls stay
   in this shell: T, AR, ri, LANG, b14Screw, feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp, labFit
   and labPlot12. */

/* ---------- Batch 18 descriptors ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 44: ALPHA, BETA, GAMMA AND PENETRATION. The
     Geiger counter pattern of Exp 41 on a fixed geometry:
     background first with the shutter closed, then counts
     for three stated sources against a stated absorber set.
     The graphs of ln corrected rate against thickness for
     beta in aluminium and gamma in lead give the half-value
     thicknesses, and the extraction checks the three
     penetration verdicts against the learner's own rates
     with stated thresholds. */
  44:{
    n:44,kind:"bench",
    formula:"I = I_0\\,e^{-\\mu x}, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu}",
    init(session){
      session.bench={B:LAB_ABS.Bset[ri(0,LAB_ABS.Bset.length-1)],R:{a:LAB_ABS.Aset[ri(0,LAB_ABS.Aset.length-1)],b:LAB_ABS.Btset[ri(0,LAB_ABS.Btset.length-1)],g:LAB_ABS.Gset[ri(0,LAB_ABS.Gset.length-1)]},HVT:LAB_ABS.HVTset[ri(0,LAB_ABS.HVTset.length-1)],power:false,stage:1,src:"a",abs:"none",bg:null,trayTo:1,trayFrom:1,trayT0:0,trayDur:650,trayMove:false,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"قياس كيف تخترق إشعاعات ألفا وبيتا وجاما ماصّات معلنة، واستخراج سمك تنصيف جاما في الرصاص من معدّلاتك المصححة.",
        idea:"الإشعاعات الثلاثة شخصيات مختلفة: ألفا ثقيل ومشحون فيفرّغ طاقته بالتأيين الكثيف على مسافة قصيرة فتوقفه ورقة، وبيتا أخف وأسرع فيمتد مداه مليمترات في المعدن، وجاما فوتونات بلا مدى قاطع: كل سمك إضافي من الرصاص يضرب شدته في العامل نفسه، فتهبط أسيًا ولا تقف أبدًا عند سمك محدد. وسمك التنصيف هو السمك الذي يخفض المعدّل إلى نصفه بالضبط، وهو ثابت لكل مادة وطاقة. وكما في كل عدّ إشعاعي، الخلفية جزء من كل عدد، فتُقاس أولًا بالحاجز مغلقًا وتُطرح من كل صف بشفافية.",
        steps:[
          "شغّل طاقة المنصة وابقَ في المرحلة الأولى: الحاجز الرصاصي مغلق على المصدر، فالعدّاد يعدّ إشعاع الخلفية وحده.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال فترة العدّ المعلنة كاملة، 60 ثانية من زمن التجربة، ثم أوقفها قرب 60.0 قدر استطاعتك: زمنك أنت هو ما يُسجَّل ويُحسب به المعدّل.",
          "اضغط زر تسجيل عدّ الخلفية: تحفظ المنصة معدّل خلفيتك لتطرحه من كل صف لاحق، ثم افتح المرحلة الثانية من شريحة المرحلة.",
          "اختر مصدر ألفا و«بدون ماصّ» وعُدّ بالفترة نفسها بالضبط وسجّل، ثم اختر الورقة وعُدّ وسجّل: هذان الصفان هما حكم الورقة على ألفا.",
          "اختر مصدر بيتا وعُدّ وسجّل عند: بدون ماصّ، ثم ألمنيوم 0.5 و1 و2 و4 مم بالترتيب.",
          "اختر مصدر جاما وعُدّ وسجّل عند: بدون ماصّ، ثم رصاص 5 و10 و20 مم (وتستطيع إضافة رصاص 2 مم أو ماصّات أخرى للمقارنة، فالجدول يقبلها كلها).",
          "افتح تبويب «الرسم والاستخراج»: اقرأ سمك تنصيف جاما من ميل خطك مقابل المقبول، وسمك تنصيف بيتا، والأحكام الثلاثة على معدّلاتك أنت، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل صف من عددك وزمنك وتطرح منه معدّل خلفيتك المقاس، ثم ترسم لوغاريتم المعدّل المصحح مقابل السمك مرتين: لبيتا في الألمنيوم (النقاط ذات المعدّل 20 عدّ/دقيقة فأكثر فقط، لأن لوغاريتم معدّل قريب من الخلفية لا يحمل معلومة) ولجاما في الرصاص، وتُمرّر خط أفضل مطابقة بالمربعات الصغرى في كل مرة، بمقطعٍ حرّ يُقدَّر من نقاطك نفسها: المقطع هو لوغاريتم معدّلك المصحح بلا ماصّ كما يقدّره الخط من بياناتك أنت، لا قيمة مفروضة من خارجها. مقدار ميل خط جاما هو معامل الامتصاص μ، وسمك تنصيفك هو ln2 على μ، وتقارنه المنصة بسمك تنصيف الجلسة المقبول مع نسبة الخطأ. ثم تتحقق من ثلاثة أحكام على معدّلاتك أنت بعتبات معلنة: ألفا مع الورقة عند 5٪ أو أقل من قيمته بلا ماصّ، وبيتا عند ألمنيوم 4 مم عند 5٪ أو أقل، وجاما عند رصاص 20 مم بين 10٪ و60٪ من قيمته بلا ماصّ.",
        watch:"أخطاء شائعة: تخطي قياس الخلفية أو تغيير فترة العدّ بين الصفوف، فالأعداد لا تقارَن إلا بفترة واحدة معلنة وخلفية واحدة مقاسة في الجلسة نفسها. وتغيير المصدر أو الماصّ في منتصف العدّ: التغيير يصفّر العدّاد والساعة، فأكمل كل عدّ حتى النهاية. والحكم على جاما بأنه «توقف» لأنه ضعف: الضعف الأسي لا يصل إلى الصفر أبدًا، والحكم الصحيح يُبنى على النسبة المتبقية لا على الانطباع."
      },
      en:{
        aim:"To measure how alpha, beta and gamma radiation penetrate stated absorbers, and to extract the half-value thickness of gamma in lead from your own corrected rates.",
        idea:"The three radiations are different characters: alpha is heavy and charged, so it dumps its energy in dense ionization over a short distance and a sheet of paper stops it; beta is lighter and faster, so its range stretches to millimetres in metal; gamma photons have no definite range at all, because every added thickness of lead multiplies their intensity by the same factor, so it falls exponentially and never stops at a definite thickness. The half-value thickness is the thickness that reduces the rate to exactly half, a constant for each material and energy. And as in all radiation counting, the background is part of every count, so it is measured first with the shutter closed and subtracted transparently from every row.",
        steps:[
          "Switch the bench power on and stay in stage one: the lead shutter is closed over the source, so the counter counts background radiation alone.",
          "Start the stopwatch with its own button and let the counter accumulate for the full stated counting interval, 60 seconds of experiment time, then stop it as close to 60.0 as you can: your own time is what is recorded and what the rate is computed from.",
          "Press Record the background count: the bench stores your background rate to subtract from every later row, then open stage two from the stage chip.",
          "Select the alpha source and no absorber, count over exactly the same interval and record, then select paper, count and record: these two rows are the verdict of paper on alpha.",
          "Select the beta source and count and record at: no absorber, then aluminium 0.5, 1, 2 and 4 mm in order.",
          "Select the gamma source and count and record at: no absorber, then lead 5, 10 and 20 mm (you may add lead 2 mm or other absorbers for comparison; the table accepts them all).",
          "Open the graph and extraction tab: read your gamma half-value thickness from your slope against the accepted value, your beta half-value thickness, and the three verdicts on your own rates, then press the finish button."
        ],
        extract:"The bench computes each row rate from your own count and time, subtracts your measured background rate, then plots the logarithm of the corrected rate against thickness twice: for beta in aluminium (only the points with a rate of 20 counts per minute or more, because the logarithm of a near background rate carries no information) and for gamma in lead, fitting a least squares line each time, with a free intercept estimated from your own points: the intercept is the logarithm of your unshielded corrected rate as the line itself estimates it from your data, not a value imposed from outside. The magnitude of the slope of your gamma line is the absorption coefficient μ, and your half-value thickness is ln 2 over μ, which the bench compares with the accepted session value, with the percentage error. It then checks three verdicts on your own rates with stated thresholds: alpha with paper at 5 percent or less of its unshielded rate, beta at 4 mm of aluminium at 5 percent or less, and gamma at 20 mm of lead between 10 and 60 percent of its unshielded rate.",
        watch:"Common mistakes: skipping the background measurement or changing the counting interval between rows, since counts are only comparable under one stated interval and one background measured in the same session. Changing the source or the absorber in the middle of a count: the change resets the counter and the watch, so finish every count to the end. And judging gamma as stopped because it weakened: exponential weakening never reaches zero, and the correct verdict is built on the remaining fraction, not on an impression."
      }
    }
  },
  /* Experiment 49: THE EARTH'S MAGNETIC FIELD. Two passive
     measurements: the dip angle read at 1 degree granularity
     on a dip circle, and the period of a suspended magnet
     from the learner's own stopwatch timing of 20
     oscillations, with the stated magnetic moment and moment
     of inertia giving the horizontal component; the total
     field follows from the learner's own two measurements. */
  49:{
    n:49,kind:"bench",
    formula:"B_h = \\frac{4\\pi^2 I}{m\\,T^2}, \\qquad B = \\frac{B_h}{\\cos\\delta}",
    init(session){
      session.bench={Bacc:LAB_EF.Bset[ri(0,LAB_EF.Bset.length-1)],dip:LAB_EF.DIPset[ri(0,LAB_EF.DIPset.length-1)],stage:1,mag:"a",dipRead:null,t0:null,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"قياس مجال الأرض المغناطيسي كاملًا: زاوية ميله على دائرة ميل، ومركّبته الأفقية من زمن ذبذبة مغناطيس معلّق، ثم مجاله الكلي من قياسيك معًا.",
        idea:"مجال الأرض ليس أفقيًا: إبرة حرة في مستوٍ رأسي تميل تحت الأفق بزاوية الميل δ، صفرًا عند خط الاستواء المغناطيسي و90 درجة عند القطبين، وقيمتها هنا في نطاق خطوط العرض المتوسطة الشمالية. والبوصلة العادية لا ترى إلا المركّبة الأفقية Bh، وهي التي تعيد المغناطيس المعلّق إلى خط الزوال كلما أُزيح، فيتذبذب بزمن دوري يطيع T تساوي 2π في جذر (I على mBh): كلما قويّت المركّبة الأفقية أسرع الذبذبة. فإذا قست الزاوية والزمن الدوري عرفت المركّبة الأفقية من الذبذبة، والمجال الكلي من قسمتها على جيب تمام زاوية ميلك.",
        steps:[
          "المرحلة الأولى: انظر إلى دائرة الميل. الإبرة مستقرة وطرفها الشمالي الأحمر مائل تحت الخط الأفقي المتقطع. اقرأ موضع طرفها على التدريج المطبوع لأقرب درجة واحدة، ثم اضغط «تسجيل زاوية الميل» فيلتقط الزر الزاوية كما تقف الإبرة على التدريج تمامًا.",
          "انتقل إلى المرحلة الثانية من شريحة المرحلة: المغناطيس المعلّق يتذبذب أفقيًا حول خط الزوال المتقطع، وعزمُه المغناطيسي وعزم قصوره معلنان على المنصة، ويمكنك تبديله بالضغط على مغناطيس آخر في صينية المغناطيسات داخل المشهد، والصينية تحمل ثلاث عينات مغناطيسية، ولكل مغناطيس توقيتاته المحفوظة في جدوله الخاص.",
          "شغّل ساعة الإيقاف بضغطة منك لحظة عبور المغناطيس خط الزوال في اتجاه بعينه، وعدّ ذبذبة كاملة كلما عاد إلى العبور نفسه بالاتجاه نفسه.",
          "عند إتمام الذبذبة العشرين أوقف الساعة بضغطة منك في اللحظة نفسها، واضغط «تسجيل زمن العشرين ذبذبة»: يحفظ الصف زمنك وزمنك الدوري ومركّبتك الأفقية منه.",
          "كرر التوقيت مرة أو مرتين إن أردت مزيدًا من الثقة: الاستخراج يأخذ متوسط زمنك الدوري من محاولاتك كلها.",
          "افتح تبويب «الرسم والاستخراج»: اقرأ مركّبتك الأفقية مقابل المقبولة، ومجالك الكلي من قياسيك معًا مقابل المقبول، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من متوسط زمنك الدوري تحسب المنصة مركّبتك الأفقية بالعلاقة Bh تساوي 4π²I على mT² بالثابتين المعلنين، وتقارنها بالمركّبة المقبولة لجلسة اليوم مع نسبة الخطأ. ثم تبني مجالك الكلي من قياسيك أنت معًا: Bh التي قستها مقسومة على جيب تمام زاوية الميل التي قرأتها، وتقارنه بالمجال الكلي المقبول مع نسبة الخطأ. وتظهر زاوية ميلك أيضًا بجانب المقبولة لترى جودة قراءتك للتدريج.",
        watch:"أخطاء شائعة: توقيت ذبذبة واحدة بدل عشرين، فخطأ رد فعلك عند البدء والإيقاف يقع كله على زمن دوري واحد قصير، بينما توقيت عشرين ذبذبة يقسم الخطأ نفسه على عشرين. وعدّ العبورات في الاتجاهين ذبذبات كاملة: الذبذبة الكاملة تنتهي عند العبور نفسه وبالاتجاه نفسه. وقراءة زاوية الميل من الطرف الجنوبي للإبرة بدل طرفها الشمالي الأحمر، فينعكس اتجاه الميل."
      },
      en:{
        aim:"To measure the Earth's magnetic field in full: its dip angle on a dip circle, its horizontal component from the oscillation period of a suspended magnet, and its total field from your two measurements together.",
        idea:"The Earth's field is not horizontal: a needle free in a vertical plane tilts below the horizontal by the dip angle δ, zero at the magnetic equator and 90 degrees at the poles, and here it lies in the range of middle northern latitudes. An ordinary compass sees only the horizontal component Bh, and that component is what swings a suspended magnet back to the meridian whenever it is displaced, so it oscillates with a period obeying T equals 2 pi times the root of I over m Bh: the stronger the horizontal component, the faster the oscillation. So if you measure the angle and the period, the oscillation gives you the horizontal component, and dividing it by the cosine of your dip angle gives you the total field.",
        steps:[
          "Stage one: look at the dip circle. The needle is at rest with its red north tip tilted below the dashed horizontal line. Read the position of its tip on the printed scale to the nearest one degree, then press «Record the dip angle» and the button captures the angle exactly as the needle stands on the scale.",
          "Move to stage two from the stage chip: the suspended magnet oscillates horizontally about the dashed meridian line, and its magnetic moment and moment of inertia are stated on the bench, and you can swap it by tapping another magnet in the magnet tray inside the scene: the tray holds three magnet samples, and each magnet keeps its own saved timings in its own table.",
          "Start the stopwatch with your own tap at the instant the magnet crosses the meridian in one chosen direction, and count one full oscillation each time it returns to the same crossing in the same direction.",
          "At the completion of the twentieth oscillation, stop the watch with your own tap at that same instant, and press «Record the time of the 20 oscillations»: the row stores your time, your period, and your horizontal component from it.",
          "Repeat the timing once or twice if you want more confidence: the extraction takes the mean of your periods over all your attempts.",
          "Open the graph and extraction tab: read your horizontal component against the accepted value, and your total field from your two measurements together against the accepted total, then press the finish button."
        ],
        extract:"From the mean of your periods the bench computes your horizontal component with Bh equals 4 pi squared I over m T squared, using the two stated constants, and compares it with the accepted component of this session, with the percentage error. It then builds your total field from your own two measurements together: your measured Bh divided by the cosine of the dip angle you read, and compares it with the accepted total field, with the percentage error. Your dip angle is also shown beside the accepted one so you can see the quality of your scale reading.",
        watch:"Common mistakes: timing one oscillation instead of twenty, because your reaction error at start and stop then falls entirely on one short period, while timing twenty oscillations divides the same error by twenty. Counting crossings in both directions as full oscillations: a full oscillation ends at the same crossing in the same direction. And reading the dip angle from the south end of the needle instead of its red north tip, which reverses the direction of the dip."
      }
    }
  },
  /* Experiment 51: X-RAY DIFFRACTION. A powder diffractometer
     in the direct-manipulation paradigm: the learner drags
     the detector arm by hand around the goniometer and hunts
     the centre of each of the four stated FCC rings with the
     vernier step pads (0.1 degree per tap, applied at
     pointerdown) or the keyboard arrows, recording its
     2-theta from the readout window at 0.1 degree
     granularity; the bench computes each spacing from
     Bragg's law, and the extraction compares the mean
     lattice constant over the rings with the accepted value
     and reports the consistency spread. Three powder
     samples with clearly separated lattice constants drawn
     from the generator's own Aset sit on the tray in the
     scene, each with its own preserved rings, table, graph
     and extraction; completing one sample satisfies the
     goal. */
  51:{
    n:51,kind:"bench",
    formula:"2\\,d\\,\\sin\\theta = \\lambda, \\qquad d_{hkl} = \\frac{a}{\\sqrt{h^2+k^2+l^2}}",
    init(session){
      const firstA=LAB_XRD.Aset[ri(0,LAB_XRD.Aset.length-1)];
      session.bench={samples:xrMakeSamples(firstA,{}),ix:0,a:firstA,power:false,ring:"111",ang:30,rec:{},tblOpen:false,sel:"arm"};
      session.bench.rec=session.bench.samples[0].rec;
    },
    instructions:{
      ar:{
        aim:"قياس ثابت الشبيكة a لمسحوق بلوري مكعب مجهول من قياساتك أنت: تركّب عينة مسحوق من صينية العينات الثلاث، وتشغّل أنبوبة الأشعة السينية بضغط جسمها، ثم تسحب ذراع الكاشف بيدك وتصطد مركز قمة كل حلقة من الحلقات الأربع المعلنة المؤشرات (111) و(200) و(220) و(311) بوسادتي خطوة الفيرنير حتى تجلس على شعيرة منظر الكاشف، وتسجّل زاويتها 2θ لأقرب 0.1° عند الطول الموجي المعلن 0.154 nm. من كل زاوية تحسب تباعد الحلقة بقانون براج وثابت الشبيكة منها، ومتوسط قيمك الأربع هو القيمة التي تحكم بها على قياسك.",
        idea:"أطوال موجات الأشعة السينية بحجم المسافات بين ذرات البلورة، فتعمل مستويات البلورة المتوازية عمل مرايا نصف شفافة مكدّسة: الشعاع المنعكس عن المستوى الأعمق يقطع مسافة إضافية 2d sinθ، ولا يتداخل الانعكاسان بناءً إلا حين تساوي هذه الإضافة أعدادًا صحيحة من الطول الموجي، وهذا هو قانون براج. والجهاز لا يقيس θ نفسها: الكاشف يدور بضعف زاوية السقوط، فما تقرؤه على التدريج وفي نافذة القراءة هو 2θ دائمًا، ونصفها هو ما يدخل قانون براج. وفي البلورة المكعبة يرتبط تباعد كل عائلة مستويات (hkl) بثابت الشبيكة الواحد a، فكل حلقة طريق مستقل إلى الثابت نفسه، واتفاق الطرق الأربعة هو فحص البنية.",
        steps:[
          "ركّب عينة المسحوق الأولى بالضغط عليها في صينية العينات أسفل المشهد: على الصينية ثلاث عينات (A وB وC) بثوابت شبيكة مختلفة، ولكل عينة حلقاتها وجدولها واستخراجها المحفوظة كما تتركها، وإكمال عينة واحدة يحقق هدف التجربة. ثم اضغط جسم أنبوبة الأشعة السينية في المشهد لتشغيل الطاقة فتضيء نافذة قراءة الكاشف وعدّاد الإشعاع. لاحظ الطول الموجي المعلن 0.154 nm وثابت الشبيكة مخفي حتى الاستخراج.",
          "اختر الحلقة الأولى (111) من شرائح الحلقات فوق المشهد. اسحب ذراع الكاشف بيدك من جسمها حول مقياس الزوايا وراقب منظر الكاشف بالأسفل وعدّاد الإشعاع: قمة الحلقة تنزلق عبر المنظر ويرتفع العدّ كلما اقتربت زاويتك من زاويتها الحقيقية.",
          "حين تقترب القمة من شعيرة التصويب، توقف عن السحب واصطد المركز بوسادتي خطوة الفيرنير ±0.1° تحت نافذة القراءة (كل ضغطة تحرّك الذراع عُشر درجة وتُطبَّق لحظة الضغط نفسها)، أو بأسهم لوحة المفاتيح بعد الضغط على الذراع لتركيز مساحة العمل، حتى تجلس القمة تمامًا على الشعيرة الصفراء في مركز المنظر وتتوهج ويبلغ عدّاد الإشعاع قمته. اقرأ 2θ في نافذة قراءة الكاشف العلوية: الزاوية الواقفة المعروضة هي قراءتك لأقرب 0.1 درجة، وهي ما سيُسجَّل حرفيًا.",
          "اضغط زر «تسجيل زاوية هذه الحلقة»: يحفظ الصف زاويتك الواقفة نفسها ويحسب تباعد الحلقة d من قانون براج وثابت الشبيكة منها، ويظهر في جدول القراءات خلف زر الجدول داخل مساحة العمل.",
          "كرر مع الحلقات (200) و(220) و(311) بالطريقة نفسها: سحب باليد، صيد بالفيرنير، قراءة من النافذة، تسجيل.",
          "افتح جدول القراءات بزر الجدول لمراجعة صفوف هذه العينة، ثم انظر أسفل مساحة العمل: الرسم والاستخراج يظهران تلقائيًا عند اكتمال الحلقات الأربع، فاقرأ ثابت شبيكتك من كل حلقة ومتوسطها مقابل المقبول ومدى اتساق قيمك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من زاويتك 2θ لكل حلقة تأخذ المنصة نصفها θ وتحسب التباعد من قانون براج d تساوي λ على 2 sinθ، ثم ثابت الشبيكة من هذه الحلقة بضرب d في جذر (h²+k²+l²) المعلن بجانبها. متوسط ثوابتك الأربعة هو نتيجتك، وتقارنه المنصة بثابت العينة المقبول مع نسبة الخطأ، وتعرض أيضًا مدى الاتساق: الفرق بين أكبر قيمك وأصغرها مقسومًا على المتوسط، فالقيم الأربع المتقاربة توقيع قياس نظيف وبنية مكعبة صحيحة. وترسم المنصة مربع جيب زاويتك مقابل (h²+k²+l²) مع خط أفضل مطابقة وميله: استقامته على خط يمر قرب الأصل فحص بصري ثانٍ للقانون نفسه.",
        watch:"أخطاء شائعة: إدخال 2θ كاملة في قانون براج بدل نصفها θ، وهو خطأ بعامل يقارب الضعف في التباعد. وتسجيل الزاوية والقمة ما زالت منحرفة عن الشعيرة: لا تسجّل إلا حين تجلس القمة على الشعيرة وتتوهج ويبلغ العدّاد قمته. والاعتماد على السحب الخشن وحده في الصيد النهائي: حركة صغيرة من يدك على الذراع تساوي أكثر من عُشر الدرجة، فالمركز يُصاد بوسادتي الفيرنير أو بالأسهم حصرًا. وخلط ترتيب الحلقات: الزوايا تكبر مع (h²+k²+l²)، فالحلقة (311) أبعد الحلقات زاوية دائمًا، وأي صف يخالف هذا الترتيب قراءة خاطئة تُعاد."
      },
      en:{
        aim:"To measure the lattice constant a of an unknown cubic crystal powder from your own measurements: you fit a powder sample from the tray of three samples, switch the X-ray tube on by tapping its body, then drag the detector arm by hand and hunt the centre of the peak of each of the four rings of stated indices, (111), (200), (220) and (311), with the vernier step pads until it sits on the crosshair of the detector view, and record its angle 2θ to the nearest 0.1 degree at the stated wavelength of 0.154 nm. From each angle you compute the ring spacing by Bragg's law and the lattice constant from it, and the mean of your four values is the value your measurement is judged by.",
        idea:"X-ray wavelengths are the size of the spacings between the atoms of a crystal, so the parallel crystal planes act as a stack of half transparent mirrors: the ray reflected from the deeper plane travels an extra distance of 2d sin theta, and the two reflections reinforce only when that extra distance equals whole numbers of wavelengths, which is Bragg's law. The instrument does not measure theta itself: the detector turns through twice the incidence angle, so what you read on the scale and in the readout window is always 2 theta, and half of it is what enters Bragg's law. In a cubic crystal the spacing of each family of planes (hkl) is tied to the single lattice constant a, so every ring is an independent route to the same constant, and the agreement of the four routes is the check of the structure.",
        steps:[
          "Fit the first powder sample by tapping it on the sample tray at the bottom of the scene: the tray holds three samples (A, B and C) with different lattice constants, each keeping its own rings, table and extraction preserved exactly as you leave them, and completing one sample achieves the goal of the experiment. Then tap the body of the X-ray tube in the scene to switch the power on, so the detector readout window and the radiation counter light. Note the stated wavelength of 0.154 nm; the lattice constant stays hidden until the extraction.",
          "Select the first ring, (111), from the ring chips above the scene. Drag the detector arm by hand, by its body, around the goniometer and watch the detector view below and the radiation counter: the ring peak slides across the view and the count rises as your angle approaches its true angle.",
          "When the peak nears the crosshair, stop dragging and hunt the centre with the two vernier step pads, ±0.1°, under the readout window (each tap moves the arm by a tenth of a degree and applies at the moment of the tap itself), or with the keyboard arrows after tapping the arm to focus the workspace, until the peak sits exactly on the yellow crosshair at the centre of the view and glows and the radiation counter reaches its peak. Read 2θ in the detector readout window above: the standing displayed angle is your reading to the nearest 0.1 degree, and it is exactly what will be recorded.",
          "Press «Record the angle of this ring»: the row stores your standing angle itself and computes the ring spacing d from Bragg's law and the lattice constant from it, and it appears in the readings table behind the table button inside the workspace.",
          "Repeat with rings (200), (220) and (311) in the same way: drag by hand, hunt with the vernier, read from the window, record.",
          "Open the readings table with the table button to review the rows of this sample, then look below the workspace: the graph and extraction appear automatically when the four rings are complete, so read your lattice constant from each ring, its mean against the accepted value, and the consistency spread of your values, then press the finish button."
        ],
        extract:"From your 2θ for each ring the bench takes its half, theta, and computes the spacing from Bragg's law, d equals lambda over 2 sin theta, then the lattice constant from that ring by multiplying d by the root of (h squared plus k squared plus l squared) stated beside it. The mean of your four constants is your result, which the bench compares with the accepted constant of the sample, with the percentage error, and it also shows the consistency spread: the difference between your largest and smallest values divided by the mean, since four close values are the signature of a clean measurement and a correct cubic structure. The bench also plots the square of the sine of your angle against (h squared plus k squared plus l squared) with a best fit line and its slope: its straightness on a line through near the origin is a second, visual check of the same law.",
        watch:"Common mistakes: putting the full 2θ into Bragg's law instead of its half theta, an error of nearly a factor of two in the spacing. Recording the angle while the peak still sits off the crosshair: record only when the peak sits on the crosshair and glows and the counter reaches its peak. Relying on the coarse drag alone for the final hunt: a small movement of your hand on the arm equals more than a tenth of a degree, so the centre is hunted with the vernier pads or the arrows only. And mixing up the order of the rings: the angles grow with (h squared plus k squared plus l squared), so ring (311) is always the widest angle, and any row that breaks this order is a wrong reading to be repeated."
      }
    }
  }

});

/* Register the batch 18 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[44]=buildAbsBench;
LAB_BENCH_BUILDERS[49]=buildEfBench;
/* LAB_BENCH_BUILDERS[51] is registered by labs/exp51.v1.js on load (Lab System V2). */
