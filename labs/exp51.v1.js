/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 51 (X-ray
   diffraction. The learner fits one of three powder samples
   from the tray in the scene, switches the X-ray tube on by
   tapping its body, and for each of the four stated FCC rings
   (111), (200), (220) and (311) drags the detector arm by hand
   around the goniometer, hunts the centre of the ring peak on
   the crosshair of the detector view with the vernier step
   pads or the keyboard arrows at 0.1 degree per step, and
   records the standing 2-theta from the readout window at the
   stated wavelength of 0.154 nm. The bench computes each ring
   spacing from Bragg's law and the lattice constant from each
   ring, and completing all four rings of a sample unlocks the
   graph of sine squared of the angle against h squared plus
   k squared plus l squared and the extraction: the mean
   lattice constant over the four rings, its percentage error
   and the consistency spread of the per-ring values).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 51; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line (#xrState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new xrStageText, every value still read from the same bench
   state.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[51] = buildXrBench) and publishes
   window.ORB_LAB_51 = { meta: { id: 51, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.

   What stays in index.html on purpose, mirroring the Exp 37
   split: the LAB_DEFS[51] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls LAB_XRD and xrMakeSamples from here), the theory,
   quiz and numeric content for experiment 51, and the fs51
   workspace shell, prep contract and prediction, free play,
   sound and Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards.
   Shared primitives that stay in the shell and are named here:
   the platform helpers T, AR, ri, LANG, b14Screw, feedbackBox,
   typesetInlineTex, renderLabInstructions and completeExp, and
   the kit graph helpers labFit and labPlot12. No other xr
   helper is called directly by any other experiment's bench
   (grep proof at build time: zero references to LAB_XRD,
   XR_GEOM or any xr function outside this module and the
   LAB_DEFS[51] descriptor across index.html and labs/*.js).
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 51: X-RAY DIFFRACTION (XRD)
   A powder diffractometer in the spectrometer reading
   pattern of batch 14: a degree scale with a vernier style
   readout window at 0.1 degree, as in Exp 37. The X-ray
   wavelength is stated on the bench (copper K alpha,
   0.154 nm). The sample is a cubic powder of hidden lattice
   constant; the learner turns the detector arm to centre
   each of the four stated FCC rings, (111), (200), (220)
   and (311), on the crosshair of the detector view and
   records its 2-theta. The bench computes each spacing d
   from Bragg's law and each per-ring lattice constant; the
   extraction compares their mean a with the accepted value
   and reports the consistency spread of the per-ring values.

   PERFECTION PASS AUDIT (2026-12-02): the full generatable
   space is the five lattice constants of Aset crossed with
   the four FCC rings (N = 3, 4, 8, 11) at the stated copper
   K alpha wavelength 0.154 nm, the same value the model and
   the extraction compute with. Perfect readings rounded
   once at record time to the readout's 0.1 degree least
   count give a worst per-ring spacing and lattice constant
   error of 0.127 percent (a = 0.495, ring (200)), a worst
   mean error of 0.054 percent and a worst consistency
   spread of 0.175 percent; even a full half least count
   (0.05 degree in 2 theta) at the smallest Bragg angle
   (a = 0.540, ring (111), 2 theta = 28.6 degrees) costs
   only 0.171 percent, far inside the 3.5 percent rule on
   every learner-visible comparison. The closest pair of
   peaks in any session stands 4.54 degrees apart (a =
   0.540, rings (111) and (200)), 45 least counts, every
   peak is labelled by its stated indices in the detector
   view, and recording is gated on the peak sitting on the
   crosshair, so a correct reading cannot land on the wrong
   peak. All twenty true angles lie between 28.6 and 90.4
   degrees, inside the 20 to 95 degree arm travel. Defects
   fixed in this pass: the recorded angle is now rounded
   once at record time to the 0.1 degree least count, so
   displayed equals stored equals scored; recording is
   gated on centring, with a bilingual message naming what
   is missing and why; the extraction now shows the
   computation step with the learner's own numbers for
   every ring plus the fit line's slope and intercept; and
   the bench gained a live radiation counter whose rate
   follows the detector arm's actual position, computed
   from the same Bragg angles (xrCountRate), so sweeping
   the arm across any ring raises the count from the single
   source of truth.
   ============================================================ */
const LAB_XRD={LAM:0.154,Aset:[0.360,0.405,0.450,0.495,0.540],
  RINGS:[{key:"111",hkl:"(111)",N:3},{key:"200",hkl:"(200)",N:4},{key:"220",hkl:"(220)",N:8},{key:"311",hkl:"(311)",N:11}]};
/* SINGLE SOURCE OF TRUTH for the Exp 51 bench geometry
   (the Exp 34 rule): the goniometer centre, the scale
   radii, the arm length, the detector-view mapping
   (pixels per degree, window half width and the centring
   tolerance the record gate uses), the X-ray tube body
   rectangle, the vernier pad rectangles and the sample
   tray layout are defined exactly once here, and the
   scene drawing, the pointer hit tests, the drag
   conversion and the record gate all read this one
   definition, so the drawn arm is the measured arm. The
   physics is likewise single-sourced: LAB_XRD.LAM and
   each sample's lattice constant feed xrTwoTheta, the
   live counter rate and the extraction alike, and the
   recorded angle is the standing displayed angle, kept
   on the 0.1 degree grid by the drag rounding and the
   vernier pads alike. */
const XR_GEOM={cx:140,cy:104,sIn:56,sMid:59.5,sOut:66,sLab:77,armLen:100,
  viewCx:180,viewPxPerDeg:36,viewHalf:4.3,centreTol:0.06,
  tube:{x:4,y:86,w:96,h:36},
  padL:{x:282,y:56,w:34,h:24},padR:{x:320,y:56,w:34,h:24},
  tray:{x:16,y:302,w:328,h:34},vials:[116,204,292]};
function xrRing(b,key){return LAB_XRD.RINGS.find(r=>r.key===key);}
function xrSample(b){return b.samples[b.ix||0];}
/* Three powder samples per session, drawn from the
   generator's own Aset with clearly separated lattice
   constants: the first keeps the session's drawn value,
   the other two are drawn without replacement from the
   rest of the set, so every session offers three distinct
   samples, each with its own preserved ring readings. */
function xrMakeSamples(firstA,firstRec){
  const pool=LAB_XRD.Aset.filter(v=>v!==firstA);
  const out=[{a:firstA,rec:firstRec||{}}];
  while(out.length<3&&pool.length)out.push({a:pool.splice(ri(0,pool.length-1),1)[0],rec:{}});
  return out;
}
function xrTwoTheta(b,N){
  const d=b.a/Math.sqrt(N);
  return 2*Math.asin(LAB_XRD.LAM/(2*d))*180/Math.PI;
}
/* Live radiation counter: the count rate at the detector
   arm's ACTUAL position, from the same Bragg angles the
   model uses (single source of truth). A small stated
   background plus one Gaussian peak per ring, strongest
   for (111); sweeping the arm across any ring raises the
   count whether or not that ring is the selected target. */
function xrCountRate(b){
  if(!b.power)return 0;
  const I={"111":1500,"200":920,"220":640,"311":480};
  let rate=14;
  for(const r of LAB_XRD.RINGS){
    const off=xrTwoTheta(b,r.N)-b.ang;
    rate+=(I[r.key]||0)*Math.exp(-Math.pow(off/0.5,2));
  }
  return Math.round(rate);
}

function xrSceneInner(b){
  const G=XR_GEOM,C={x:G.cx,y:G.cy},rad=d=>d*Math.PI/180,th=b.ang;
  const ring=xrRing(b,b.ring),trueT=xrTwoTheta(b,ring.N);
  const rate=xrCountRate(b);
  let scale="";
  for(let a=0;a<=100;a+=2){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?G.sIn:G.sMid,r2=G.sOut;
    scale+=`<line x1="${(C.x+r1*c).toFixed(1)}" y1="${(C.y-r1*s).toFixed(1)}" x2="${(C.x+r2*c).toFixed(1)}" y2="${(C.y-r2*s).toFixed(1)}" class="${a%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%10===0&&a<100)scale+=`<text class="ins-num-sm" x="${(C.x+G.sLab*c).toFixed(1)}" y="${(C.y-G.sLab*s+3).toFixed(1)}" text-anchor="middle">${a}</text>`;
  }
  const ex=C.x+G.armLen*Math.cos(rad(th)),ey=C.y-G.armLen*Math.sin(rad(th));
  let field="";
  if(b.power){
    const off=trueT-th;
    if(Math.abs(off)<=G.viewHalf){
      const x=G.viewCx+off*G.viewPxPerDeg,cen=Math.abs(off)<=G.centreTol;
      if(cen)field+=`<rect x="${(x-6).toFixed(1)}" y="216" width="12" height="46" fill="#fbbf24" opacity="0.22"/>`;
      field+=`<polygon points="${(x-7).toFixed(1)},262 ${x.toFixed(1)},${cen?220:228} ${(x+7).toFixed(1)},262" fill="#fbbf24" opacity="${cen?1:0.8}"/>`;
    }
  }
  let noise="";
  [38,71,104,150,205,243,289,322].forEach((nx,i)=>{noise+=`<rect x="${nx}" y="${259+(i%3)}" width="3" height="2" fill="#57e389" opacity="0.28"/>`;});
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+16}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:10px;font-weight:700">${label}</text>`;
  const pads=pad(G.padL,"−0.1°",b.sel==="padL")+pad(G.padR,"+0.1°",b.sel==="padR")
    +`<text class="ins-num-sm" x="318" y="93" text-anchor="middle">${T("وسادتا فيرنير الخطوة","vernier step pads")}</text>`;
  let tray=`<rect x="${G.tray.x}" y="${G.tray.y}" width="${G.tray.w}" height="${G.tray.h}" rx="8" class="b13-body"/><rect x="${G.tray.x}" y="${G.tray.y}" width="${G.tray.w}" height="10" rx="8" class="b13-shade"/>
   <text class="ins-num-sm" x="24" y="318">${T("عينات","powder")}<tspan x="24" dy="12">${T("المسحوق","samples")}</tspan></text>`;
  G.vials.forEach((vx,i)=>{
    const on=(b.ix||0)===i,sm=b.samples?b.samples[i]:null;
    const doneN=sm?LAB_XRD.RINGS.filter(r=>sm.rec[r.key]!=null).length:0;
    tray+=`<rect x="${vx-24}" y="309" width="48" height="20" rx="5" fill="#fef3c7" stroke="${on?"var(--amber)":"#78716c"}" stroke-width="${on?2.4:1.1}"/>`
      +`<circle cx="${vx-13}" cy="319" r="1.3" fill="#b45309" opacity="0.7"/><circle cx="${vx-7}" cy="316.5" r="1" fill="#b45309" opacity="0.7"/><circle cx="${vx-9}" cy="322" r="1.1" fill="#b45309" opacity="0.7"/>`
      +`<text x="${vx+9}" y="324" text-anchor="middle" style="font-size:12px;font-weight:800" fill="#292524">${"ABC"[i]}</text>`
      +(doneN===4?`<text x="${vx+19}" y="316" text-anchor="middle" style="font-size:10px;font-weight:800" fill="#15803d">✓</text>`:"");
  });
  return `
   <defs>
     <linearGradient id="xr51Tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7e5e4"/><stop offset=".45" stop-color="#a8a29e"/><stop offset="1" stop-color="#d6d3d1"/></linearGradient>
     <radialGradient id="xr51Gonio" cx=".5" cy=".42" r=".68"><stop offset="0" stop-color="#fafaf9"/><stop offset=".7" stop-color="#e7e5e4"/><stop offset="1" stop-color="#c9c2bb"/></radialGradient>
     <linearGradient id="xr51Arm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#d97706"/></linearGradient>
   </defs>
   <ellipse cx="140" cy="191" rx="98" ry="5" fill="#000" opacity="0.13"/>
   <rect class="b13-bench" x="0" y="193" width="360" height="5"/>
   <circle cx="${C.x}" cy="${C.y}" r="85" fill="url(#xr51Gonio)" stroke="#78716c" stroke-width="1.5"/>
   <circle cx="${C.x}" cy="${C.y}" r="68" fill="none" stroke="#a8a29e" stroke-width="0.8" opacity="0.7"/>
   <circle cx="${C.x}" cy="${C.y}" r="46" fill="none" stroke="#a8a29e" stroke-width="0.7" opacity="0.5"/>
   ${scale}
   <rect x="${G.tube.x}" y="${G.tube.y}" width="${G.tube.w}" height="${G.tube.h}" rx="6" fill="url(#xr51Tube)" stroke="${b.sel==="tube"?"var(--amber)":"#57534e"}" stroke-width="${b.sel==="tube"?2.4:1}"/>
   <line x1="14" y1="90" x2="14" y2="118" stroke="#78716c" stroke-width="1.4" opacity="0.55"/><line x1="21" y1="90" x2="21" y2="118" stroke="#78716c" stroke-width="1.4" opacity="0.55"/><line x1="28" y1="90" x2="28" y2="118" stroke="#78716c" stroke-width="1.4" opacity="0.55"/><line x1="35" y1="90" x2="35" y2="118" stroke="#78716c" stroke-width="1.4" opacity="0.55"/>
   <polygon points="52,93 63,113 41,113" fill="#facc15" stroke="#713f12" stroke-width="1"/>
   <text x="52" y="110" text-anchor="middle" style="font-size:11px;font-weight:800" fill="#422006">!</text>
   <text x="80" y="101" text-anchor="middle" style="font-size:8px;font-weight:800" fill="#292524">X-RAY</text>
   <text x="80" y="112" text-anchor="middle" style="font-size:6.5px;font-weight:700" fill="#57534e">Cu Kα</text>
   ${b14Screw(10,92)}${b14Screw(94,116)}
   <rect x="98" y="99" width="6" height="10" fill="#fde68a" stroke="#92400e" stroke-width="0.7"/>
   <text class="ins-num-sm" x="50" y="136" text-anchor="middle">${T("أنبوبة الأشعة السينية (اضغطها للطاقة)","X-ray tube (tap it for power)")}</text>
   <line x1="104" y1="104" x2="${C.x}" y2="104" stroke="#fde68a" stroke-width="2.2" opacity="${b.power?0.55:0.12}"/>
   <line x1="${C.x}" y1="104" x2="336" y2="104" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.55"/>
   <line x1="${C.x}" y1="104" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#fbbf24" stroke-width="3" opacity="0.5"/>
   <g transform="translate(${C.x} ${C.y}) rotate(${(-th).toFixed(1)})">
     <rect x="-27" y="-5" width="19" height="10" rx="3" fill="#a8a29e" stroke="#57534e" stroke-width="0.8"/>
     <rect x="18" y="-6" width="66" height="12" rx="4" fill="url(#xr51Arm)" stroke="${b.sel==="arm"?"#b45309":"#92400e"}" stroke-width="${b.sel==="arm"?2:0.7}"/>
     ${b14Screw(30,0)}${b14Screw(72,0)}
     <polygon points="56,-3.5 65,0 56,3.5" fill="#fff7ed"/>
     <rect x="82" y="-3" width="3" height="6" fill="#292524"/>
     <rect x="85" y="-9" width="19" height="18" rx="4" fill="url(#xr51Tube)" stroke="${b.sel==="arm"?"#b45309":"#57534e"}" stroke-width="${b.sel==="arm"?1.8:0.9}"/>
     <circle cx="99" cy="0" r="2.2" fill="#0b1a21"/>
   </g>
   <circle cx="${C.x}" cy="${C.y}" r="15" fill="#d6d3d1" stroke="#78716c" stroke-width="1.1"/>
   <circle cx="${C.x}" cy="${C.y}" r="8.5" fill="#fef3c7" stroke="#b45309" stroke-width="0.9"/>
   <circle cx="${C.x-2.5}" cy="${C.y-2}" r="1.3" fill="#b45309" opacity="0.65"/>
   <circle cx="${C.x+3}" cy="${C.y+1}" r="1" fill="#b45309" opacity="0.65"/>
   <circle cx="${C.x}" cy="${C.y+3.5}" r="1.1" fill="#b45309" opacity="0.65"/>
   <circle class="ins-hub" cx="${C.x}" cy="${C.y}" r="2.4"/>
   <text class="ins-num-sm" x="292" y="172" text-anchor="middle">${T("العينة ","Sample ")}${"ABC"[b.ix||0]}${T(" على المسرح"," on the stage")}</text>
   <text class="ins-num-sm" x="238" y="150">${T("تدريج الدرجات (2θ)","degree scale (2θ)")}</text>
   <rect x="6" y="6" width="124" height="44" rx="6" fill="#0b1a21"/>
   <text x="68" y="20" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">${T("عدّاد الإشعاع","RADIATION COUNTER")}</text>
   <text x="68" y="38" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:14px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?(rate+" cps"):"OFF"}</text>
   <rect x="14" y="43" width="108" height="4" rx="2" fill="#14303c"/>
   <rect x="14" y="43" width="${b.power?Math.max(2,Math.min(108,Math.round(108*rate/1550))):0}" height="4" rx="2" fill="#57e389"/>
   <rect x="230" y="6" width="124" height="44" rx="6" fill="#0b1a21"/>
   <text x="292" y="20" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">${T("قراءة الكاشف","DETECTOR READOUT")}</text>
   <text x="292" y="40" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:15px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("2θ = "+th.toFixed(1)+"°"):"OFF"}</text>
   ${pads}
   <rect x="24" y="198" width="312" height="74" fill="#0b1a21"/>
   <rect x="24" y="198" width="312" height="74" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="30" y="212" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">${T("منظر الكاشف: قمّة الحلقة ","Detector view: the peak of ring ")}${ring.hkl}</text>
   ${noise}
   ${field}
   <line x1="180" y1="198" x2="180" y2="272" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="24" y1="262" x2="336" y2="262" stroke="var(--muted)" stroke-width="0.8" opacity="0.6"/>
   <text class="ins-lc" x="180" y="288" text-anchor="middle">${T("اسحب ذراع الكاشف بيدك، واصطد المركز بوسادتي الفيرنير ±0.1° تحت نافذة القراءة أو بأسهم لوحة المفاتيح","Drag the detector arm by hand, and hunt the centre with the ±0.1° vernier pads under the readout window or the keyboard arrows")}</text>
   ${tray}`;
}

/* The bench state line (#xrState), composed as the batch
   standard three short lines (Step / Recorded / Next). Every
   value is read from the same bench state the shipped long
   state line read: the fitted sample, the power state, the
   target ring, the standing detector angle, the recorded
   rings of the fitted sample and the completed samples. It
   never states a hidden lattice constant or the angle at
   which any ring stands. */
function xrStageText(session,b){
  const names=["A","B","C"];
  const smp=xrSample(b);
  const doneRings=LAB_XRD.RINGS.filter(r=>smp.rec[r.key]!=null);
  const doneSamples=b.samples.filter(ss=>LAB_XRD.RINGS.every(r=>ss.rec[r.key]!=null)).length;
  const rec=T("سجّلت: عينة ","Recorded: sample ")+names[b.ix||0]+T("، حلقات "," , rings ")+doneRings.length+T(" من 4"," of 4")
    +(doneRings.length?" · "+doneRings.map(r=>r.hkl+" "+smp.rec[r.key].toFixed(1)+"°").join(" · "):"")
    +T(" · عينات مكتملة "," · completed samples ")+doneSamples+T(" من 3"," of 3");
  let step,next;
  if(session.finished){
    step=T("الخطوة: انتهت التجربة وحُفظت نتيجتها","Step: the experiment is finished and its result is saved");
    next=T("التالي: راجع جدولك ورسمك واستخراجك من لوحتيهما","Next: review your table, graph and extraction from their panels");
  }else if(!b.power){
    step=T("الخطوة: الطاقة مطفأة ونافذة القراءة وعدّاد الإشعاع مظلمان، والطول الموجي المعلن λ = 0.154 nm","Step: the power is off and the readout window and radiation counter are dark, and the stated wavelength is λ = 0.154 nm");
    next=T("التالي: اضغط جسم أنبوبة الأشعة السينية في المشهد لتشغيلها، واختر عينة من الصينية أسفل المشهد إن أردت غير المركّبة","Next: tap the body of the X-ray tube in the scene to switch it on, and choose a sample from the tray at the bottom of the scene if you want a different one fitted");
  }else if(doneRings.length===4){
    step=T("الخطوة: سجّلت حلقات عينة ","Step: all four rings of sample ")+names[b.ix||0]+T(" الأربع والرسم والاستخراج مفتوحان"," are recorded and the graph and extraction are open");
    next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ متوسط ثابت الشبيكة من أرقامك واضغط زر الإنهاء، أو ركّب عينة أخرى من الصينية","Next: open the graph and extraction panel, read the mean lattice constant from your numbers and press the finish button, or fit another sample from the tray");
  }else{
    step=T("الخطوة: الطاقة تعمل والعينة المركّبة ","Step: the power is on, the fitted sample is ")+names[b.ix||0]+T(" والحلقة الهدف "," and the target ring is ")+xrRing(b,b.ring).hkl+T("، وزاوية الكاشف الواقفة 2θ = "," , and the standing detector angle is 2θ = ")+b.ang.toFixed(1)+"°";
    next=T("التالي: اسحب ذراع الكاشف حتى تجلس قمة الحلقة على الشعيرة في منظر الكاشف، واضبط بالفيرنير، وسجّل زاويتها","Next: drag the detector arm until the peak of the ring sits on the crosshair in the detector view, refine with the vernier, and record its angle");
  }
  return step+"\n"+rec+"\n"+next;
}

function buildXrBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one hidden lattice constant and one shared
     ring record) into the samples shape: the saved constant
     and its recorded rings become the first sample, two
     further distinct samples are drawn from the rest of the
     generator's own Aset, and the apparatus state (power,
     target ring, arm angle) carries over as it was. */
  if(!Array.isArray(b.samples)){
    b.samples=xrMakeSamples(b.a!=null?b.a:LAB_XRD.Aset[0],b.rec||{});
    b.ix=0;b.tblOpen=false;b.sel="arm";
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="arm";
  b.a=xrSample(b).a;b.rec=xrSample(b).rec;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="xrState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     ${LAB_XRD.RINGS.map(r=>`<button type="button" class="lab-chip" data-ring="${r.key}">${T("الحلقة ","Ring ")}${r.hkl}</button>`).join("")}
   </div>
   <div class="lab-scene" id="xrScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مقياس حيود الأشعة السينية: اضغط جسم أنبوبة الأشعة السينية لتبديل الطاقة، واضغط عينة مسحوق على الصينية أسفل المشهد لتركيبها، واسحب ذراع الكاشف بيدك حول مقياس الزوايا حتى تجلس قمة الحلقة الهدف على شعيرة التصويب في منظر الكاشف، واضبط الزاوية بوسادتي خطوة الفيرنير تحت نافذة القراءة أو بأسهم لوحة المفاتيح عُشر درجة في كل ضغطة، واقرأ الزاوية الواقفة في نافذة قراءة الكاشف","The X-ray diffractometer workspace: tap the body of the X-ray tube to switch the power, tap a powder sample on the tray at the bottom of the scene to fit it, drag the detector arm by hand around the goniometer until the peak of the target ring sits on the crosshair in the detector view, refine the angle with the two vernier step pads under the readout window or with the keyboard arrows, a tenth of a degree per press, and read the standing angle in the detector readout window")}"><svg id="xr2Svg" viewBox="0 0 360 344" role="img" aria-label="${T("مقياس حيود أشعة سينية واقعي: أنبوبة أشعة سينية بملصق تحذير يسارًا وعينة مسحوق على مسرح دائري عند مركز مقياس الزوايا وذراع كاشف تدور على تدريج درجات وعدّاد إشعاع حي يتبع موضع الذراع ونافذة قراءة رقمية ووسادتا خطوة فيرنير وصينية عليها ثلاث عينات مسحوق، وأسفله منظر الكاشف بقمة الحلقة المستهدفة وشعيرة تصويب","A realistic X-ray diffractometer: an X-ray tube with a warning label on the left, a powder sample on a round stage at the centre of the goniometer, a detector arm turning over a degree scale, a live radiation counter following the arm position, a digital readout window, two vernier step pads and a tray with three powder samples, and below it the detector view with the target ring peak and a crosshair")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="xrTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="xrRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="xrHint"></p>
   <div id="xrTblPanel" style="display:none"></div>
   <div id="xrData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#xrHint");
  const svg=q("#xr2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=xrSceneInner(b);};
  const paintState=()=>{
    const smp=xrSample(b);
    const done=LAB_XRD.RINGS.filter(r=>smp.rec[r.key]!=null).length;
    const doneSamples=b.samples.filter(ss=>LAB_XRD.RINGS.every(r=>ss.rec[r.key]!=null)).length;
    const tb=q("#xrTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+done+")";
    const rb=q("#xrRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل زاوية هذه الحلقة (الزاوية الواقفة في نافذة القراءة)","Record the angle of this ring (the standing angle in the readout window)");
    stage.querySelectorAll("[data-ring]").forEach(ch=>{
      const k=ch.dataset.ring;
      ch.classList.toggle("on",b.ring===k);
      ch.classList.toggle("done",smp.rec[k]!=null);
      ch.textContent=T("الحلقة ","Ring ")+xrRing(b,k).hkl+(smp.rec[k]!=null?T("، سُجّلت "," , recorded ")+smp.rec[k].toFixed(1)+"°":"");
    });
    const stx=q("#xrState");
    if(stx)stx.textContent=xrStageText(session,b);
  };
  const paintAll=()=>{paintScene();paintState();paintXrData(session);};
  session._xr2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    b.a=xrSample(b).a;b.rec=xrSample(b).rec;
    paintAll();
    const sm=xrSample(b),dn=LAB_XRD.RINGS.filter(r=>sm.rec[r.key]!=null).length;
    hint.textContent=T("ركّبت عينة المسحوق ","You fitted powder sample ")+sampleNames[ix]+T(": حلقاتها المسجلة "," : its recorded rings are ")+dn+T(" من 4، محفوظة كما تركتها، وثابت شبيكتها مختلف عن غيرها فتقف حلقاتها عند زوايا براج مختلفة. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," of 4, preserved exactly as you left them, and its lattice constant differs from the others, so its rings stand at different Bragg angles. The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#xrTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#xrTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  stage.querySelectorAll("[data-ring]").forEach(ch=>{ch.onclick=()=>{b.ring=ch.dataset.ring;b.sel="arm";paintAll();};});
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown themselves:
     the tube body toggles the power, a tray vial fits its
     sample, and each vernier pad tap steps the arm by
     exactly 0.1 degree at pointerdown. The arm drag carries
     its pointer id, ends at pointerup or pointercancel, and
     is never cancelled by a pointermove that reports no
     button held. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/360,r.height/344);
    const ox=(r.width-360*sc)/2,oy=(r.height-344*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const ptrAng=p=>{let a=Math.atan2(-(p.y-XR_GEOM.cy),p.x-XR_GEOM.cx)*180/Math.PI;if(a<0)a+=360;return a;};
  const setAng=a=>{b.ang=Math.max(20,Math.min(95,Math.round(a*10)/10));};
  const stepPad=(dir,sel)=>{
    b.sel=sel;
    setAng(b.ang+dir*0.1);
    const sceneBox=q("#xrScene");if(sceneBox)sceneBox.focus();
    paintAll();
    hint.textContent=T("خطوة فيرنير: زاوية الكاشف الواقفة الآن ","Vernier step: the standing detector angle is now ")+b.ang.toFixed(1)+"°"+T(" في نافذة القراءة. تابع بوسادتي الفيرنير ±0.1° أو بأسهم لوحة المفاتيح حتى تجلس القمة على الشعيرة ويبلغ عدّاد الإشعاع قمته."," in the readout window. Continue with the ±0.1° vernier pads or the keyboard arrows until the peak sits on the crosshair and the radiation counter reaches its peak.");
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
    if(inRect(p,XR_GEOM.padL)){stepPad(-1,"padL");return;}
    if(inRect(p,XR_GEOM.padR)){stepPad(1,"padR");return;}
    if(p.y>=XR_GEOM.tray.y&&p.y<=XR_GEOM.tray.y+XR_GEOM.tray.h&&p.x>=XR_GEOM.tray.x&&p.x<=XR_GEOM.tray.x+XR_GEOM.tray.w){
      const third=XR_GEOM.tray.w/3;
      const ix=Math.max(0,Math.min(2,Math.floor((p.x-XR_GEOM.tray.x)/third)));
      b.sel="tray";
      if(ix!==(b.ix||0))fitSample(ix);else paintAll();
      return;
    }
    if(inRect(p,XR_GEOM.tube)){
      b.sel="tube";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: نافذة قراءة الكاشف وعدّاد الإشعاع يعملان، ويمكنك صيد الحلقات والتسجيل.","The bench is on: the detector readout window and the radiation counter work, and you can hunt the rings and record.")
        :T("أُطفئت المنصة: نافذة القراءة وعدّاد الإشعاع مظلمان، والتسجيل مرفوض حتى تعيد تشغيلها بضغط جسم الأنبوبة. قراءاتك المسجلة محفوظة كما هي.","The bench is off: the readout window and the radiation counter are dark, and recording is refused until you switch it back on by tapping the tube body. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    const distC=Math.hypot(p.x-XR_GEOM.cx,p.y-XR_GEOM.cy);
    const ex=XR_GEOM.cx+XR_GEOM.armLen*Math.cos(b.ang*Math.PI/180),ey=XR_GEOM.cy-XR_GEOM.armLen*Math.sin(b.ang*Math.PI/180);
    const distHead=Math.hypot(p.x-ex,p.y-ey);
    let dAng=ptrAng(p)-b.ang;if(dAng>180)dAng-=360;else if(dAng<-180)dAng+=360;
    if((distC>=26&&distC<=124&&Math.abs(dAng)<=12)||distHead<=24){
      /* The arm keeps its grab offset in angle (dAng, already
         computed above), so grabbing it off its standing angle
         never snaps it (Round 5 drag audit). */
      drag={role:"arm",pid:e.pointerId,off:dAng};
      b.sel="arm";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#xrScene");if(sceneBox)sceneBox.focus();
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
    if(drag.role==="arm")setAng(ptrAng(p)-drag.off);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#xrScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    b.sel="arm";
    setAng(b.ang+(up?0.1:-0.1));
    paintAll();
  });
  q("#xrRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط جسم أنبوبة الأشعة السينية في المشهد أولًا، فمن غير طاقة لا أشعة ولا قمم ولا تسجيل.","The power is off: switch it on by tapping the body of the X-ray tube in the scene first; with no power there is no beam, no peaks and no recording.");return;}
    const trueT=xrTwoTheta(b,xrRing(b,b.ring).N);
    if(Math.abs(b.ang-trueT)>XR_GEOM.centreTol){hint.textContent=T("قمة الحلقة ليست على شعيرة التصويب بعد: اسحب ذراع الكاشف بيدك حتى تقترب القمة، ثم اصطد المركز بوسادتي خطوة الفيرنير ±0.1° تحت نافذة القراءة أو بأسهم لوحة المفاتيح حتى تجلس القمة تمامًا على الشعيرة الصفراء في مركز منظر الكاشف وتتوهج ويبلغ عدّاد الإشعاع قمته، ثم سجّل. التسجيل الآن سيحفظ زاوية ليست زاوية براج لهذه الحلقة.","The peak of this ring is not on the crosshair yet: drag the detector arm by hand until the peak approaches, then hunt the centre with the ±0.1° vernier step pads under the readout window or with the keyboard arrows until the peak sits exactly on the yellow crosshair at the centre of the detector view and glows and the radiation counter reaches its peak, then record. Recording now would store an angle that is not the Bragg angle of this ring.");return;}
    b.rec[b.ring]=Math.round(b.ang*10)/10;
    paintAll();
    hint.textContent=T("سُجّلت زاوية الحلقة في جدول هذه العينة وحُسب تباعدها وثابت الشبيكة منها، والزاوية المسجلة هي الواقفة في نافذة القراءة نفسها. اختر الحلقة التالية وحاذِ قمتها على الشعيرة وسجّلها.","The ring angle is recorded in the table of this sample, and its spacing and lattice constant are computed from it; the recorded angle is the very one standing in the readout window. Choose the next ring, align its peak on the crosshair, and record it.");
  };
  paintAll();
}

function paintXrData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#xrTblPanel"),pD=stage.querySelector("#xrData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=xrSample(b),rec=smp.rec;
  const sampleNames=["A","B","C"];
  const dOf=r=>{const th=rec[r.key]/2*Math.PI/180;return LAB_XRD.LAM/(2*Math.sin(th));};
  const aOf=r=>dOf(r)*Math.sqrt(r.N);
  const done=LAB_XRD.RINGS.filter(r=>rec[r.key]!=null);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة المسحوق ","Table of powder sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(" عند الطول الموجي المعلن "," at the stated wavelength ")}<b dir="ltr">λ = 0.154 nm</b>${T(". كل صف يُختم بزاوية الكاشف الواقفة نفسها في نافذة القراءة على شبكتها من 0.1 درجة لحظة التسجيل، ويُحسب تباعد الحلقة وثابت الشبيكة منها بقانون براج."," . Every row is stamped with the detector angle itself standing in the readout window on its 0.1 degree grid at the moment of recording, and the ring spacing and the lattice constant are computed from it by Bragg's law.")}</p>`;
  if(!done.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا حلقات بعد لهذه العينة: شغّل المنصة بضغط جسم الأنبوبة، واختر حلقة، واسحب ذراع الكاشف حتى تجلس قمتها على الشعيرة، واصطد المركز بوسادتي الفيرنير، ثم سجّل زاويتها من نافذة القراءة.","No rings yet for this sample: switch the bench on by tapping the tube body, choose a ring, drag the detector arm until its peak sits on the crosshair, hunt the centre with the vernier pads, then record its angle from the readout window.")}</p>`;
  }else{
    const body=done.map(r=>`<tr><td dir="ltr">${r.hkl}</td><td dir="ltr">${r.N}</td><td dir="ltr">${rec[r.key].toFixed(1)}°</td><td dir="ltr">${(rec[r.key]/2).toFixed(2)}°</td><td dir="ltr">${dOf(r).toFixed(4)}</td><td dir="ltr">${aOf(r).toFixed(4)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-xrdel="${r.key}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("مؤشرات الحلقة (hkl)","Ring indices (hkl)")}</th><th>${T("h²+k²+l²","h²+k²+l²")}</th><th>${T("زاويتك 2θ (درجة)","Your 2θ (deg)")}</th><th>${T("زاويتك θ (درجة)","Your θ (deg)")}</th><th>${T("تباعدك d (nm)","Your spacing d (nm)")}</th><th>${T("ثابت شبيكتك من هذه الحلقة a (nm)","Your lattice constant from this ring a (nm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-xrdel]").forEach(x=>{x.onclick=()=>{delete rec[x.dataset.xrdel];if(session._xr2Paint)session._xr2Paint();};});
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Sample ${sampleNames[b.ix||0]}${T(" : مربع جيب الزاوية مقابل مجموع مربعات المؤشرات، ومتوسط ثابت الشبيكة على الحلقات الأربع"," : sine squared of the angle against the sum of the squared indices, and the mean lattice constant over the four rings")}</h3>`;
  if(done.length<LAB_XRD.RINGS.length){
    const miss=LAB_XRD.RINGS.filter(r=>rec[r.key]==null).map(r=>r.hkl);
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تسجّل الحلقات الأربع كلها لهذه العينة. الناقص الآن: ","The graph and extraction unlock when all four rings of this sample are recorded. Still missing: ")}${miss.join(" · ")}.</p>`;
    pD.innerHTML=out;return;
  }
  const ais=LAB_XRD.RINGS.map(aOf);
  const mean=ais.reduce((s,v)=>s+v,0)/ais.length;
  const spread=(Math.max.apply(null,ais)-Math.min.apply(null,ais))/mean*100;
  const errA=Math.abs(mean-smp.a)/smp.a*100;
  const score=Math.max(0,Math.min(100,Math.round(100-errA-spread/2)));
  const pts=LAB_XRD.RINGS.map(r=>{const th2=rec[r.key]/2*Math.PI/180;return {x:r.N,y:Math.pow(Math.sin(th2),2)};});
  const fit=labFit(pts,"x","y");
  const stepsHtml=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span><b>${T("خطوات الحساب بأرقامك نفسها","The computation, with your own numbers")}</b></span></div>
     ${LAB_XRD.RINGS.map((r,i)=>{const thD=rec[r.key]/2,sn=Math.sin(thD*Math.PI/180);return `<div class="lab-xrow"><span dir="ltr">${r.hkl}: θ = ${rec[r.key].toFixed(1)}° / 2 = ${thD.toFixed(2)}°, sin θ = ${sn.toFixed(4)}, d = 0.154 / (2 × ${sn.toFixed(4)}) = ${dOf(r).toFixed(4)} nm, a = d × √${r.N} = ${ais[i].toFixed(4)} nm</span></div>`;}).join("")}
     <div class="lab-xrow"><span dir="ltr">mean a = (${ais.map(v=>v.toFixed(4)).join(" + ")}) / 4 = ${mean.toFixed(4)} nm</span></div>
     <div class="lab-xrow"><span>${T("خط أفضل مطابقة في الرسم: الميل ","Best-fit line of the graph: slope ")}<b dir="ltr">${fit?fit.slope.toFixed(4):"—"}</b>${T(" والمقطع "," and intercept ")}<b dir="ltr">${fit?fit.inter.toFixed(4):"—"}</b>${fit&&fit.slope>0?T("، ومن الميل وحده: ","; from the slope alone: ")+"a = λ / (2 × √slope) = "+'<b dir="ltr">'+(LAB_XRD.LAM/(2*Math.sqrt(fit.slope))).toFixed(4)+' nm</b>':""}</span></div>
   </div>`;
  let html=labPlot12(pts,{prefix:"xrG",aria:T("رسم مربع جيب زاويتك مقابل h²+k²+l² من قراءاتك مع خط أفضل مطابقة","Graph of the square of the sine of your angle against h squared plus k squared plus l squared from your readings with the best fit line"),xTitle:"h² + k² + l²",yTitle:"sin² θ",xMin:0,xMax:12,yMin:0,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(2)});
  html+=`<div class="lab-extract">
     ${LAB_XRD.RINGS.map((r,i)=>`<div class="lab-xrow"><span>${T("ثابت شبيكتك من الحلقة ","Your lattice constant from ring ")}${r.hkl}</span><b dir="ltr">${ais[i].toFixed(4)} nm</b></div>`).join("")}
     <div class="lab-xrow"><span>${T("متوسط ثابت شبيكتك على الحلقات الأربع","Mean of your lattice constant over the four rings")}</span><b dir="ltr">${mean.toFixed(4)} nm</b></div>
     <div class="lab-xrow"><span>${T("ثابت الشبيكة المقبول لهذه العينة","Accepted lattice constant of this sample")}</span><b dir="ltr">${smp.a.toFixed(3)} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ متوسطك","Percentage error of your mean")}</span><b dir="ltr">${errA.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("اتساق قيمك: مدى الحلقات الأربع (الأكبر ناقص الأصغر) على المتوسط","Consistency of your values: the spread of the four rings (largest minus smallest) over the mean")}</span><b dir="ltr">${spread.toFixed(2)}%</b></div>
   </div>${stepsHtml}
   <button class="btn primary block" id="xrFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const dn2=LAB_XRD.RINGS.filter(r=>ss.rec[r.key]!=null).length;
    return "Sample "+sampleNames[i2]+": "+(dn2===4?T("مكتملة","complete"):T("حلقات ","rings ")+dn2+"/4");
  }).join(T(" · "," · "));
  html+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out+html;
  const fb=pD.querySelector("#xrFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const det=LAB_XRD.RINGS.map((r,i)=>r.hkl+" "+T("عند ","at ")+rec[r.key].toFixed(1)+"°"+T(" أعطت "," giving ")+"a = "+ais[i].toFixed(4)+" nm").join(T("، و"," , "));
    const explain=T(
      "قست حيود الأشعة السينية لمسحوق مكعب بنفسك على عينة المسحوق "+sampleNames[b.ix||0]+": سحبت ذراع الكاشف بيدك واصطدت مركز كل قمة بوسادتي خطوة الفيرنير حتى جلست قمة كل حلقة من الحلقات الأربع المعلنة المؤشرات على شعيرة تصويب منظر الكاشف وقرأت زاويتها 2θ في نافذة القراءة لأقرب 0.1 درجة عند الطول الموجي المعلن 0.154 nm، فحسب قانون براج تباعد كل حلقة وثابت الشبيكة منها: "+det+". فجاء متوسط ثابت شبيكتك "+AR(mean.toFixed(4))+" nm مقابل المقبول "+AR(smp.a.toFixed(3))+" nm، بنسبة خطأ "+AR(errA.toFixed(1))+"٪، وبمدى اتساق بين قيم حلقاتك "+AR(spread.toFixed(2))+"٪ فقط. الدرس: البلورة نفسها هي المحزز، وكل حلقة مستوى بلوري يلمع وحده عند زاوية براج الخاصة به، وتطابق ثابت الشبيكة من حلقات مختلفة هو توقيع البنية المكعبة الصحيحة.",
      "You measured the X-ray diffraction of a cubic powder yourself on powder sample "+sampleNames[b.ix||0]+": you dragged the detector arm by hand and hunted the centre of each peak with the vernier step pads until the peak of each of the four rings of stated indices sat on the crosshair of the detector view and you read its angle 2θ in the readout window to the nearest 0.1 degree at the stated wavelength of 0.154 nm, and Bragg's law gave each ring spacing and the lattice constant from it: "+det+". Your mean lattice constant came out as "+mean.toFixed(4)+" nm against the accepted "+smp.a.toFixed(3)+" nm, a percentage error of "+errA.toFixed(1)+"%, with a consistency spread between your ring values of only "+spread.toFixed(2)+"%. The lesson: the crystal itself is the grating, each ring is one family of crystal planes flashing alone at its own Bragg angle, and the agreement of the lattice constant from different rings is the signature of the correct cubic structure.");
    completeExp(session.exp,score,explain);
    if(session._xr2Paint)session._xr2Paint();
  };
}


/* ---------- Exp 51 read-only views for the Lab System V2 shell,
   guidance and tests. They only read the bench state; the shipped
   extraction above is unchanged and is what extract mirrors on the
   recorded ring angles of the fitted sample, with the shipped
   formulas and the shipped score. calc states only what the bench
   shows openly and what the learner's own work shows: the stated
   wavelength, the fitted sample letter, the power state, the
   standing detector angle, the target ring, each ring's recorded
   angle with the spacing and lattice constant computed from it,
   each sample's recorded ring count, and the learner's own mean
   lattice constant once all four rings of the fitted sample are
   recorded. It never states any hidden or accepted lattice
   constant, or the angle at which any ring stands before the
   learner records it. */
function xrExtractBench(b){
  if(!b||!Array.isArray(b.samples))return {ok:false,done:0};
  const names=["A","B","C"];
  const smp=xrSample(b),rec=smp.rec;
  const done=LAB_XRD.RINGS.filter(r=>rec[r.key]!=null);
  if(done.length<4)return {ok:false,done:done.length,ix:b.ix||0,sampleName:names[b.ix||0]};
  const rowsX=LAB_XRD.RINGS.map(r=>{
    const th=rec[r.key]/2*Math.PI/180;
    const d=LAB_XRD.LAM/(2*Math.sin(th));
    return {key:r.key,hkl:r.hkl,N:r.N,ang:rec[r.key],d:d,a:d*Math.sqrt(r.N)};
  });
  const ais=rowsX.map(r=>r.a);
  const mean=ais.reduce((sv,v)=>sv+v,0)/ais.length;
  const spread=(Math.max.apply(null,ais)-Math.min.apply(null,ais))/mean*100;
  const errA=Math.abs(mean-smp.a)/smp.a*100;
  const score=Math.max(0,Math.min(100,Math.round(100-errA-spread/2)));
  return {ok:true,done:4,ix:b.ix||0,sampleName:names[b.ix||0],rows:rowsX,
    mean:mean,errA:errA,spread:spread,score:score};
}
function xrCalcOf(b){
  const names=["A","B","C"];
  const ex=xrExtractBench(b);
  const smp=xrSample(b),rec=smp.rec;
  const ring=xrRing(b,b.ring)||LAB_XRD.RINGS[0];
  const perRing=LAB_XRD.RINGS.map(r=>{
    const has=rec[r.key]!=null;
    const d=has?LAB_XRD.LAM/(2*Math.sin(rec[r.key]/2*Math.PI/180)):null;
    return {key:r.key,hkl:r.hkl,N:r.N,rec:has?rec[r.key]:null,
      d:d,a:has?d*Math.sqrt(r.N):null};
  });
  const perSample=b.samples.map((ss,i2)=>{
    const dn=LAB_XRD.RINGS.filter(r=>ss.rec[r.key]!=null).length;
    return {name:names[i2],done:dn,complete:dn===4,current:i2===(b.ix||0)};
  });
  return {lam:LAB_XRD.LAM,ix:b.ix||0,sampleName:names[b.ix||0],
    power:!!b.power,ang:b.ang,ring:ring.key,ringHkl:ring.hkl,ringN:ring.N,
    done:ex.done,ok:ex.ok,meanHat:ex.ok?ex.mean:null,
    doneSamples:perSample.filter(x=>x.complete).length,
    perRing:perRing,perSample:perSample};
}
/* The shipped record gate, pure: mirrors, in the shipped order,
   what a press of the record button does at the bench's current
   state, and returns the name of the gate that would refuse it
   (or null when the press lands a recorded angle). It computes
   with the bench state only and names gates only; in particular
   it never reports how far the arm stands from the peak. */
function xrGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  const trueT=xrTwoTheta(b,xrRing(b,b.ring).N);
  if(Math.abs(b.ang-trueT)>XR_GEOM.centreTol)return "notCentred";
  return null;
}

/* ---------- Exp 51 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[51]=buildXrBench;
window.ORB_LAB_51={meta:{id:51,engine:"1.0"},
  mount:function(session){return buildXrBench(session);},
  paintData:function(session){return paintXrData(session);},
  extract:xrExtractBench,calc:xrCalcOf,gateKey:xrGateKey};
