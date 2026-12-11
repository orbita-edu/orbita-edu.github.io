/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 34 (the electron
   charge to mass ratio e/m. The learner fits one of three coil
   current samples, 1.20, 1.50 and 1.80 A, so the Helmholtz coils
   make a stated field from the bench constant 0.80 mT/A, sets the
   accelerating voltage by hand on its 10 V grid from 100 to 300 V
   and reads it on the ranged voltmeter, switches the gun heater
   by tapping the gun, and drags the measuring marker along the
   tube ruler to the far edge of the glowing beam circle, the
   record button capturing the standing voltage and diameter
   themselves. Four or more rows spanning at least 120 V at the
   sample current unlock the graph of radius squared against
   voltage at the fixed field: the mean of e/m over the rows and
   the slope value are the two extracted values, and completing
   any one sample satisfies the goal).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 34; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line (#emState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the new
   emStageText, every value still read from the same bench state.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[34] = buildEmBench) and publishes
   window.ORB_LAB_34 = { meta: { id: 34, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.

   What stays in index.html on purpose, mirroring the Exp 33
   split: the LAB_DEFS[34] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 34, and the
   fs34 workspace shell, prep contract and prediction, free play,
   sound and Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards.
   Shared primitives that stay in the shell and are named here:
   peNest (the instrument nesting helper, also called by the
   benches of Experiments 33 and others, so it stays inline),
   the standing-rule helper b15DarkPanel and the kit
   voltmeterR, the scatter graph builder labPlot12 and the least
   squares labFit, and the platform helpers T, AR, ri, b14Screw,
   feedbackBox, typesetInlineTex, renderLabInstructions and
   completeExp. No other em helper is called directly by any
   other experiment's bench.
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 34: CHARGE TO MASS RATIO e/m
   The shipped bench (batch 15, perfection pass 2026-12-01):
   an electron beam tube in a Helmholtz field of the stated
   constant 0.80 mT per ampere; the accelerating supply clicks
   in 10 V steps from 100 to 300 V so every set voltage sits
   exactly on a tick of both voltmeter ranges (150 and 300 V,
   least counts 5 and 10 V), the coil current runs from 1.00
   to 2.00 A in 0.05 A steps, the beam diameter is drawn by
   emD on a 0.5 mm grid and read from the entry point, and
   row recording is refused on voltmeter overload and while
   the electron gun heater is off. Four or more rows with a
   fixed-field sweep of at least three rows spanning at
   least 120 V unlock the extraction: e/m per row and its
   mean, plus the graph of r squared against V at the fixed
   field, whose slope gives a second value; the score is 100
   minus the mean of the two percentage errors. Shipped
   calibration, re-audited exhaustively on the final basis
   (21 voltages by 21 currents): worst single-row e/m error
   1.08 percent, worst mean error 0.58 percent, worst
   fixed-field sweep slope error 2.59 percent. Diameters
   span 42 to 146 mm.
   REBUILT to the flagship realistic bench paradigm in
   Modern Physics Round M1: one unified workspace whose only
   contents are the apparatus scene and a slim toolbar (the
   readings table behind its button, with the row count on
   the button, and one record button). The graph and the
   extraction sit below the workspace and update on their
   own. Direct manipulation only: the accelerating voltage
   is set by dragging the supply knob in a circle in the
   scene on its shipped 10 V grid, the measuring marker is
   dragged by hand along the tube ruler to the far edge of
   the beam circle, the gun heater is switched by tapping
   the electron gun, the power by tapping the rocker on the
   supply, and the voltmeter range by tapping the voltmeter
   body; there are no sliders and no typed readings
   anywhere. PARADIGM CHANGES, declared: (1) the shipped
   two-step record (record the diameter, type the voltmeter
   reading, record the row) collapses into one capture of
   the standing settings themselves, the set voltage on its
   10 V grid (which sits exactly on a tick of both voltmeter
   ranges, so the needle, the row and the score still read
   one number) and the standing marker position on its
   0.5 mm grid, exactly as the rebuilt bench of Experiment
   87 captures its standing analyser position; (2) the
   samples rule below fixes the coil current within a
   sample, so the shipped gate (four or more rows in total
   plus one fixed-field sweep of three or more rows
   spanning at least 120 V) reads per sample as four or
   more rows at the sample current spanning at least 120 V,
   which is the same gate, because every row of a sample
   shares its field and the extreme rows of any four are a
   three row sweep of the same span. SAMPLES RULE: the tray
   holds three coil current samples from the bench's own
   generator range (1.20, 1.50 and 1.80 A, in an order that
   changes every session), each keeping its own preserved
   table, graph and extraction, and completing any one
   sample satisfies the goal; b.Iset is always synced to
   the fitted sample, so the shipped LAB_EMR constants and
   the emD model below are reused unchanged. Helper names
   carry the em2 prefix.
   ============================================================ */
const LAB_EMR={ACC:1.758820088e11,kB:0.80}; /* kB: mT per ampere, stated on the bench */
/* The ONE reading geometry of this bench, defined here once
   and shared by every component that touches a diameter: the
   scene drawing (the beam circle, the printed ruler and the
   marker line in em2SceneInner) and the pointer conversion of
   the drag handlers in buildEmBench (setMarker and the marker
   hit test). EX is the entry point on the tube axis in scene
   units, PX the scale in pixels per millimetre, CY the tube
   axis. Because the drawing and the measurement conversion
   read these same two numbers, a diameter a learner measures
   on the drawn circle is exactly the diameter the record
   stamps and the extraction scores: one source of truth for
   the physics (LAB_EMR above) and one for the geometry. */
const EM_EX=170,EM_PX=1.85,EM_CY=270;
function emD(V,I){const B=LAB_EMR.kB*I*1e-3;const d=2*Math.sqrt(2*V/(LAB_EMR.ACC*B*B))*1000;return Math.round(d*2)/2;}
function emPanelSVG(b){
  if(!b.power)return b15DarkPanel("COIL SOURCE",T("شغّل طاقة المنصة لتشغيل مصدر الملفات","Switch the bench power on to run the coil source"));
  const B=LAB_EMR.kB*b.Iset;
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة مصدر ملفات رقمية تعرض تيار الملفات والمجال المحسوب من الثابت المعلن","A digital coil source panel displaying the coil current and the field computed from the stated constant")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <circle class="ins-hub" cx="30" cy="26" r="3"/><circle class="ins-hub" cx="330" cy="26" r="3"/><circle class="ins-hub" cx="30" cy="144" r="3"/><circle class="ins-hub" cx="330" cy="144" r="3"/>
    <circle cx="322" cy="86" r="11" class="ins-metal"/><line x1="322" y1="86" x2="329" y2="79" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">COIL SOURCE</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="168" y="95" text-anchor="middle">${b.Iset.toFixed(2)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">A</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">B = 0.80 mT/A × I = ${B.toFixed(2)} mT</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.05 A</text>
  </svg>`;
}
/* The fitted coil current sample and its extraction, pure:
   the shipped paintEmData mathematics (e/m per row from the
   row's own numbers by 2V over B squared r squared and its
   mean, the least squares line of r squared in cm squared
   against V at the sample's fixed field, the slope value of
   e/m, and the shipped score of 100 minus the mean of the
   two percentage errors), computed per sample from its own
   rows, with the shipped gates read per sample as stated in
   the bench comment above. */
function em2Sample(b){return b.samples[b.ix||0];}
function em2Extract(smp){
  const rows=smp.rows;
  const emOf=r=>{const BT=r.B*1e-3,rm=r.r*1e-3;return 2*r.V/(BT*BT*rm*rm);};
  let mean=null,errMean=null,fit=null,emSlope=null,errSlope=null,score=null,span=0;
  if(rows.length){
    span=Math.max.apply(null,rows.map(r=>r.V))-Math.min.apply(null,rows.map(r=>r.V));
    const ems=rows.map(emOf);
    mean=ems.reduce((a,c)=>a+c,0)/ems.length;
    errMean=Math.abs(mean-LAB_EMR.ACC)/LAB_EMR.ACC*100;
  }
  const gate=rows.length>=4&&span>=120;
  if(gate){
    const pts=rows.map(r=>({x:r.V,y:Math.pow(r.r/10,2)}));
    fit=labFit(pts,"x","y");
    if(fit&&!(fit.slope>0))fit=null;
    if(fit){
      const BT=rows[0].B*1e-3;
      emSlope=2/(fit.slope*1e-4*BT*BT);
      errSlope=Math.abs(emSlope-LAB_EMR.ACC)/LAB_EMR.ACC*100;
      score=Math.max(0,Math.min(100,Math.round(100-(errMean+errSlope)/2)));
    }
  }
  return {rows:rows,gate:gate,span:span,mean:mean,errMean:errMean,fit:fit,emSlope:emSlope,errSlope:errSlope,ok:gate&&!!fit,score:score};
}
/* The workspace scene of the rebuilt Exp 34 bench, drawn at
   the standing state: the samples tray and the stated
   constant panel, the electron gun with its heater state,
   the Helmholtz coils wound with copper turns, the beam
   circle drawn by emD from the single source (b.Vset and
   the sample current in b.Iset), the millimetre ruler with
   its zero under the entry point and the draggable
   measuring marker standing at b.marker, and the kit
   voltmeter, the coil source panel and the accelerating
   supply with its draggable knob and power rocker nested or
   drawn as real instruments. Reading geometry: the entry
   point EX on the tube axis, the scale at 1.85 px per
   millimetre, the ruler at y 440. */
function em2SceneInner(b){
  const smp=em2Sample(b);
  const sampleNames=["A","B","C"];
  const beamOn=b.power&&b.heater;
  const d=beamOn?emD(b.Vset,b.Iset):0,PX=EM_PX,EX=EM_EX,CY=EM_CY;
  const cx=EX+d*PX/2,rPx=d*PX/2,mx=EX+b.marker*PX;
  /* ----- samples tray and stated constant panel ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("عينات تيار الملفات (اضغط عينة لتركيبها)","Coil current samples (tap one to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const ex=em2Extract(ss),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${ex.ok?"#4ade80":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("عينة","Sample")} ${sampleNames[i]} · <tspan dir="ltr">I = ${ss.I.toFixed(2)} A</tspan></text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ss.rows.length} ${T("صفوف","rows")}${ex.ok?T(" · اكتملت"," · done"):""}</text>`;
  });
  let ip=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  ip+=`<text class="ins-num-sm" x="326" y="33">${T("ثابت هلمهولتز المعلن على المنصة:","The Helmholtz constant stated on the bench:")}</text>`;
  ip+=`<text class="ins-num" x="326" y="58" dir="ltr">B = 0.80 mT/A × I</text>`;
  ip+=`<text class="ins-num-sm" x="326" y="80">${T("تيار العينة المركبة ","Fitted sample current ")}<tspan dir="ltr">I = ${smp.I.toFixed(2)} A</tspan>${T("، فالمجال "," , so the field is ")}<tspan dir="ltr">B = ${(LAB_EMR.kB*smp.I).toFixed(2)} mT</tspan></text>`;
  ip+=`<text class="ins-num-sm" x="326" y="100" style="font-weight:700;fill:${b.heater?"#b45309":"var(--red)"}">${b.heater?T("سخّان المسدس يعمل (اضغط المسدس لتبديله)","Gun heater on (tap the gun to switch it)"):T("سخّان المسدس مطفأ: لا شعاع حتى تشغّله بضغط المسدس","Gun heater off: no beam until you switch it on by tapping the gun")}</text>`;
  /* ----- the tube and its coils ----- */
  const coil=X=>{
    let s2=`<rect class="ins-metal" x="${X-14}" y="420" width="28" height="16" rx="3"/>`;
    for(let k=5;k>=0;k--){
      s2+=`<ellipse cx="${X}" cy="${CY}" rx="${(12+k*2.2).toFixed(1)}" ry="${(146+k*1.2).toFixed(1)}" fill="none" stroke="${k%2?"#8a4f1c":"#c47b3a"}" stroke-width="2.1" opacity="0.9"/>`;
    }
    s2+=`<ellipse cx="${X}" cy="${CY}" rx="10" ry="144" fill="none" stroke="var(--ink)" stroke-width="1.4" opacity="0.65"/>`;
    return s2;
  };
  let ruler="";
  for(let v=-40;v<=165;v++){
    const x=EX+v*PX;
    if(x<92||x>480)continue;
    const h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="440" x2="${x.toFixed(1)}" y2="${440+h}" stroke="var(--muted)" stroke-width="${v%5===0?1:0.6}"/>`;
    if(v%20===0)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="472" text-anchor="middle">${v}</text>`;
  }
  let arrow="";
  if(beamOn){
    const a=-0.85,ax=cx+rPx*Math.cos(a),ay=CY+rPx*Math.sin(a),deg=(a*180/Math.PI+90).toFixed(1);
    arrow=`<g transform="translate(${ax.toFixed(1)} ${ay.toFixed(1)}) rotate(${deg})"><polygon points="-4,-11 4,-11 0,-2" fill="#38bdf8" opacity="0.95"/></g>`;
  }
  const filOn=beamOn;
  let s1=`<text class="ins-num-sm" x="300" y="430" text-anchor="middle" style="paint-order:stroke;stroke:var(--surface);stroke-width:3.5">${T("ملفا هلمهولتز","Helmholtz coils")}</text>
   ${coil(232)}${coil(368)}
   <circle cx="300" cy="${CY}" r="148" fill="none" stroke="var(--muted)" stroke-width="1" opacity="0.45"/>
   <circle cx="300" cy="${CY}" r="146" class="ins-glass"/>
   <path d="M 208 156 A 146 146 0 0 1 356 138" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.20" stroke-linecap="round"/>
   <rect x="6" y="240" width="98" height="60" rx="10" class="ins-glass"/>
   <rect class="ins-metal" x="12" y="249" width="13" height="42" rx="2"/>
   <path d="M 14 270 l 2.5 -5 l 2.5 10 l 2.5 -10 l 2.5 10 l 2 -5" fill="none" stroke="${filOn?"#f59e0b":"var(--muted)"}" stroke-width="1.8" stroke-linecap="round" opacity="${filOn?1:0.5}"/>
   ${filOn?`<circle cx="17" cy="270" r="9" fill="#f59e0b" opacity="0.22"/>`:""}
   <line x1="33" y1="250" x2="33" y2="290" stroke="var(--muted)" stroke-width="1.4"/>
   <line x1="37" y1="250" x2="37" y2="290" stroke="var(--muted)" stroke-width="1.4"/>
   <line x1="41" y1="250" x2="41" y2="290" stroke="var(--muted)" stroke-width="1.4"/>
   <rect class="ins-metal" x="50" y="258" width="6" height="24" rx="1"/>
   <rect class="ins-metal" x="62" y="264" width="16" height="12" rx="2"/>
   <text class="ins-num-sm" x="55" y="230" text-anchor="middle">${T("المسدس الإلكتروني","electron gun")}</text>
   ${beamOn?`<circle cx="${cx.toFixed(1)}" cy="${CY}" r="${rPx.toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="7" opacity="0.16"/><circle cx="${cx.toFixed(1)}" cy="${CY}" r="${rPx.toFixed(1)}" fill="none" stroke="#7dd3fc" stroke-width="3.4" opacity="0.35"/><circle cx="${cx.toFixed(1)}" cy="${CY}" r="${rPx.toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="2.2" opacity="0.95"/><line x1="78" y1="${CY}" x2="${EX}" y2="${CY}" stroke="#38bdf8" stroke-width="2" opacity="0.8"/><line x1="${EX}" y1="${CY}" x2="${cx.toFixed(1)}" y2="${CY}" stroke="#38bdf8" stroke-width="1.2" opacity="0.5"/>${arrow}<line x1="${(EX+d*PX).toFixed(1)}" y1="${CY}" x2="${(EX+d*PX).toFixed(1)}" y2="440" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>`:""}
   ${b.power&&!b.heater?`<text class="ins-num-sm" x="330" y="258" text-anchor="middle" style="font-weight:700;fill:var(--red)">${T("لا شعاع: السخّان مطفأ","No beam: the heater is off")}</text><text class="ins-num-sm" x="330" y="274" text-anchor="middle">${T("الكاثود بارد فلا إلكترونات تنبعث","the cathode is cold, so no electrons are emitted")}</text>`:""}
   ${!b.power?`<text class="ins-num-sm" x="330" y="266" text-anchor="middle" style="font-weight:700;fill:var(--red)">${T("لا شعاع: الطاقة مطفأة من مفتاح المصدر","No beam: the power is off at the supply rocker")}</text>`:""}
   <circle cx="${EX}" cy="${CY}" r="3.4" fill="var(--amber)"/>
   <text class="ins-num-sm" x="${EX}" y="326" text-anchor="middle" style="paint-order:stroke;stroke:var(--surface);stroke-width:3.5">${T("نقطة الدخول (صفر المسطرة)","entry point (ruler zero)")}</text>
   <rect class="b13-bench" x="0" y="436" width="720" height="6"/>
   <rect x="92" y="440" width="388" height="14" class="b13-body"/>
   <line x1="92" y1="440" x2="480" y2="440" stroke="#ffffff" stroke-width="1" opacity="0.35"/>
   ${ruler}
   <line x1="${mx.toFixed(1)}" y1="150" x2="${mx.toFixed(1)}" y2="468" stroke="var(--amber)" stroke-width="2"/>
   <circle cx="${mx.toFixed(1)}" cy="142" r="7" fill="var(--amber)"/>
   <polygon points="${mx.toFixed(1)},156 ${(mx-5).toFixed(1)},164 ${(mx+5).toFixed(1)},164" fill="var(--amber)"/>`;
  /* ----- the instruments row ----- */
  const knobV=(-135+270*(Math.min(300,Math.max(100,b.Vset))-100)/200).toFixed(1);
  let s2=peNest(LAB_INSTRUMENTS.voltmeterR(b.power?b.Vset:0,b.range),16,484,204,182);
  s2+=peNest(emPanelSVG(b),240,516,224,122);
  s2+=`<rect class="b13-body" x="492" y="492" width="212" height="148" rx="10"/>
   <rect class="b13-shade" x="492" y="492" width="212" height="14" rx="10"/>
   ${b14Screw(500,632)}${b14Screw(696,632)}
   <text class="ins-num-sm" x="598" y="520" text-anchor="middle">ACCELERATING SUPPLY</text>
   ${b.sel==="V"?`<circle cx="566" cy="574" r="35" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <circle cx="566" cy="574" r="29" class="ins-metal"/>
   <circle cx="566" cy="574" r="21" fill="var(--surface)" stroke="var(--muted)" stroke-width="1"/>
   <g transform="rotate(${knobV} 566 574)"><line x1="566" y1="573" x2="566" y2="557" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></g>
   <circle cx="566" cy="574" r="3.5" class="ins-hub"/>
   <text class="ins-num-sm" x="566" y="619" text-anchor="middle">${T("مقبض الجهد","voltage knob")}</text>
   <text class="ins-num-sm" x="566" y="633" text-anchor="middle">${T("(اسحبه دائريًا)","(drag it in a circle)")}</text>
   <rect x="652" y="540" width="38" height="68" rx="6" fill="var(--surface2)" stroke="var(--line)" stroke-width="1.2"/>
   <circle cx="671" cy="${b.power?552:596}" r="9" class="ins-metal"/>
   <text class="ins-num-sm" x="671" y="626" text-anchor="middle">${T("الطاقة","power")}</text>
   <text class="ins-num-sm" x="118" y="678" text-anchor="middle">${T("الفولتميتر (اضغطه لتبديل مداه)","voltmeter (tap it to switch its range)")}</text>
   <text class="ins-num-sm" x="352" y="656" text-anchor="middle">${T("مصدر الملفات: تيار العينة ومجالها","coil source: the sample current and its field")}</text>
   <text class="ins-num-sm" x="598" y="656" text-anchor="middle">${T("مصدر التسريع (المفتاح للطاقة)","accelerating supply (rocker for power)")}</text>`;
  if(b.power&&b.Vset>b.range)s2+=`<text class="ins-num-sm" x="360" y="644" text-anchor="middle" style="font-weight:700;fill:var(--red);paint-order:stroke;stroke:var(--surface);stroke-width:3.5">${T("زيادة حمل: الإبرة مثبتة عند نهاية التدريج، فبدّل المدى بضغط الفولتميتر","Overload: the needle is pinned at full scale, so tap the voltmeter to switch its range")}</text>`;
  return tray+ip+s1+s2;
}
/* The batch standard three short lines (Step / Recorded /
   Next), composed from the same bench state the shipped
   state line read. It states only what the bench shows openly
   (the fitted sample and its stated current and field, the
   power, the heater, the set voltage and the voltmeter range,
   and the learner's own recorded counts and voltage span); it
   never states the accepted e/m, the true beam diameter, or
   how close the standing marker is to the far edge. */
function emStageText(session,b,ex,done){
  const smp=em2Sample(b),names=["A","B","C"];
  const rec=T("سجّلت: عينة ","Recorded: sample ")+names[b.ix||0]
    +T(" صفوفها "," rows ")+smp.rows.length+T(" من 4 مطلوبة"," of 4 required")
    +T(" · مدى جهدها "," · voltage span ")+Math.round(ex.span)+" V"+T(" من 120 مطلوبة"," of 120 required")
    +T(" · عينات مكتملة "," · completed samples ")+done+T(" من 3"," of 3");
  let step,next;
  if(session.finished){
    step=T("الخطوة: انتهت التجربة وحُفظت نتيجتها","Step: the experiment is finished and its result is saved");
    next=T("التالي: راجع جدولك ورسمك واستخراجك من لوحتيهما","Next: review your table, graph and extraction from their panels");
  }else if(!b.power){
    step=T("الخطوة: المنصة مطفأة والعينة المركّبة ","Step: the bench is off and the fitted sample is ")+names[b.ix||0]+T(" عند "," at ")+smp.I.toFixed(2)+" A";
    next=T("التالي: شغّل الطاقة من مفتاح مصدر التسريع المتأرجح، وتأكد أن سخّان المسدس يعمل","Next: switch the power on at the rocker of the accelerating supply, and make sure the gun heater is on");
  }else if(!b.heater){
    step=T("الخطوة: الطاقة تعمل وسخّان المسدس مطفأ فلا شعاع في الأنبوبة","Step: the power is on and the gun heater is off, so there is no beam in the tube");
    next=T("التالي: اضغط جسم المسدس الإلكتروني لتشغيل السخّان حتى يظهر الشعاع","Next: tap the body of the electron gun to switch the heater on so the beam appears");
  }else if(b.Vset>b.range){
    step=T("الخطوة: جهد التسريع ","Step: the accelerating voltage ")+b.Vset+T(" V فوق مدى الفولتميتر "," V is above the voltmeter range ")+b.range+" V";
    next=T("التالي: اضغط جسم الفولتميتر لتبديل مداه حتى تقع الإبرة داخل التدريج","Next: tap the voltmeter body to switch its range until the needle is on scale");
  }else if(ex.ok){
    step=T("الخطوة: استخراج عينة ","Step: the extraction of sample ")+names[b.ix||0]+T(" مكتمل من صفوفك"," is complete from your rows");
    next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ قيمتي e/m من أرقامك ثم اضغط زر الإنهاء","Next: open the graph and extraction panel, read your two e/m values from your numbers, then press the finish button");
  }else{
    step=T("الخطوة: قياس قطر دائرة الشعاع عند جهد ","Step: measuring the beam circle diameter at a voltage of ")+b.Vset+T(" V ومجال العينة "," V and the sample field ")+(LAB_EMR.kB*smp.I).toFixed(2)+" mT";
    next=T("التالي: اسحب علامة القياس إلى الحافة البعيدة للدائرة ثم اضغط زر التسجيل، ووسّع مدى جهدك","Next: drag the measuring marker to the far edge of the circle, then press the record button, and widen your voltage span");
  }
  return step+"\n"+rec+"\n"+next;
}
function buildEmBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one free coil current and one shared row
     list) into the samples shape: a saved row joins the
     sample whose current it was measured at, when one of
     the three sample currents matches it, and the apparatus
     state (voltage, range, marker, heater) carries over. */
  if(!Array.isArray(b.samples)){
    const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
    b.samples=perm().map(k=>({I:[1.20,1.50,1.80][k],rows:[]}));
    (session.rows||[]).forEach(r=>{
      const sm=b.samples.find(s2=>Math.abs(s2.I-r.I)<1e-9);
      if(sm)sm.rows.push(r);
    });
    b.samples.forEach(sm=>sm.rows.sort((x,y)=>x.V-y.V));
    b.ix=0;b.tblOpen=false;b.sel="V";
    delete b.tab;delete b.recD;
  }
  if(b.heater==null)b.heater=true; /* benches created before the heater switch default to heater on */
  if(b.power===undefined)b.power=false;
  if(b.Vset===undefined)b.Vset=150;
  if(b.range===undefined)b.range=300;
  if(b.marker===undefined)b.marker=40;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="V";
  b.Iset=em2Sample(b).I;
  session.rows=em2Sample(b).rows;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="emState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="emScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل نسبة شحنة الإلكترون إلى كتلته: اضغط عينة تيار ملفات على الصينية لتركيبها، واضغط المسدس الإلكتروني لتبديل سخّانه، واسحب مقبض مصدر التسريع بحركة دائرية لضبط الجهد وقراءته على الفولتميتر، واسحب علامة القياس على مسطرة الأنبوبة إلى الحافة البعيدة لدائرة الشعاع، واضغط مفتاح المصدر المتأرجح للطاقة، واضغط الفولتميتر لتبديل مداه، واستخدم الأسهم لضبط العنصر المحدد","The e/m workspace: tap a coil current sample on the tray to fit it, tap the electron gun to switch its heater, drag the accelerating supply knob in a circle to set the voltage and read it on the voltmeter, drag the measuring marker on the tube ruler to the far edge of the beam circle, tap the supply rocker for power, tap the voltmeter to switch its range, and use the arrow keys to step the selected part")}"><svg id="em2Svg" viewBox="0 0 720 680" role="img" aria-label="${T("منصة قياس نسبة شحنة الإلكترون إلى كتلته واقعية: صينية عليها ثلاث عينات تيار ملفات، وأنبوبة شعاع إلكتروني داخل ملفي هلمهولتز ملفوفين بسلك نحاسي ومسدس إلكتروني بسخّان، ودائرة شعاع متوهجة تقاس على مسطرة مليمترية بعلامة قياس متحركة، وفولتميتر تناظري بمدى قابل للتبديل ولوحة مصدر ملفات رقمية ومصدر تسريع بمقبض ومفتاح طاقة","A realistic e/m bench: a tray with three coil current samples, an electron beam tube inside Helmholtz coils wound with copper wire with an electron gun with a heater, a glowing beam circle measured on a millimetre ruler with a movable measuring marker, an analog voltmeter with a switchable range, a digital coil source panel and an accelerating supply with a knob and a power rocker")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="emTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="emRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="emHint"></p>
   <div id="emTblPanel" style="display:none"></div>
   <div id="emData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#emHint");
  const svg=q("#em2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=em2SceneInner(b);};
  const paintState=()=>{
    const smp=em2Sample(b),ex=em2Extract(smp);
    const done=b.samples.filter(ss=>em2Extract(ss).ok).length;
    const tb=q("#emTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#emRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل الصف عند هذا الإعداد (الجهد وتيار العينة والقطر الواقف)","Record the row at this setting (voltage, sample current, standing diameter)");
    const stx=q("#emState");
    if(stx)stx.textContent=emStageText(session,b,ex,done);
  };
  const paintAll=()=>{paintScene();paintState();paintEmData(session);};
  session._em2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    b.Iset=em2Sample(b).I;
    session.rows=em2Sample(b).rows;
    paintAll();
    const sm=em2Sample(b),ex=em2Extract(sm);
    hint.textContent=T("ركّبت عينة تيار الملفات ","You fitted coil current sample ")+sampleNames[ix]+T(" عند "," at ")+sm.I.toFixed(2)+" A"+T(": صفوفها المسجلة "," : its recorded rows are ")+sm.rows.length+T(" محفوظة كما تركتها، ومجالها "," preserved exactly as you left them, and its field is ")+(LAB_EMR.kB*sm.I).toFixed(2)+" mT"+T(" ثابت لها وحدها في كل صفوفها. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , fixed for it alone across all its rows. The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#emTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#emTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
    const sc=Math.min(r.width/720,r.height/680);
    const ox=(r.width-720*sc)/2,oy=(r.height-680*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const EX=EM_EX,PX=EM_PX;
  const setMarker=x=>{b.marker=Math.max(0,Math.min(160,Math.round((x-EX)/PX*2)/2));};
  const phiV=p=>Math.atan2(-(p.y-574),p.x-566)*180/Math.PI;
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
      if(row!==(b.ix||0))fitSample(row);
      return;
    }
    if(p.x>=0&&p.x<=150&&p.y>=228&&p.y<=312){
      b.heater=!b.heater;
      hint.textContent=b.heater
        ?T("يعمل سخّان المسدس: الكاثود ساخن والشعاع ظاهر في الأنبوبة ما دامت الطاقة تعمل، ويمكنك القياس والتسجيل.","The gun heater is on: the cathode is hot and the beam shows in the tube while the power is on, and you can measure and record.")
        :T("أُطفئ سخّان المسدس: الكاثود بارد فاختفى الشعاع فورًا، ولا قطر يُقاس ولا تسجيل حتى تعيد تشغيله بضغط المسدس. صفوفك المسجلة محفوظة كما هي.","The gun heater is off: the cathode is cold, so the beam vanished at once, and there is no diameter to measure and no recording until you switch it back on by tapping the gun. Your recorded rows are kept as they are.");
      paintAll();
      return;
    }
    const mx=EX+b.marker*PX;
    if((Math.abs(p.x-mx)<=16&&p.y>=128&&p.y<=472)||(p.x>=92&&p.x<=480&&p.y>=432&&p.y<=478)){
      /* The marker keeps its grab offset, so grabbing the ruler
         strip away from the standing line never snaps it (Round 5
         drag audit); the V knob is incremental already. */
      drag={role:"mark",pid:e.pointerId,off:p.x-mx};
      b.sel="mark";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(Math.hypot(p.x-566,p.y-574)<=38){
      drag={role:"V",pid:e.pointerId,startV:b.Vset,lastPhi:phiV(p),acc:0};
      b.sel="V";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=644&&p.x<=698&&p.y>=532&&p.y<=616){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل الطاقة: الفولتميتر ولوحة مصدر الملفات يعملان، والشعاع ظاهر ما دام السخّان يعمل، ويمكنك القياس والتسجيل.","The power is on: the voltmeter and the coil source panel work, the beam shows while the heater is on, and you can measure and record.")
        :T("أُطفئت الطاقة: إبرة الفولتميتر عند الصفر واللوحة مطفأة والشعاع مختفٍ، والتسجيل مرفوض حتى تعيد تشغيلها من مفتاح المصدر. صفوفك المسجلة محفوظة كما هي.","The power is off: the voltmeter needle is at zero, the panel is dark and the beam is gone, and recording is refused until you switch it back on at the supply rocker. Your recorded rows are kept as they are.");
      paintAll();
      return;
    }
    if(p.x>=16&&p.x<=220&&p.y>=484&&p.y<=666){
      b.range=b.range===150?300:150;
      hint.textContent=b.range===150
        ?T("مدى الفولتميتر الآن 150 فولت وأصغر تدريج فيه 5 فولت: يناسب الجهود حتى 150 فولت فقط، وما فوقه يثبّت الإبرة عند نهاية التدريج ويُرفض التسجيل.","The voltmeter range is now 150 volts with a least count of 5 volts: it suits voltages up to 150 volts only, and anything above it pins the needle at full scale and recording is refused.")
        :T("مدى الفولتميتر الآن 300 فولت وأصغر تدريج فيه 10 فولت: يغطي مدى التسريع كله، وكل جهد مضبوط بخطوات 10 فولت يجلس على تدريجة صحيحة فيه.","The voltmeter range is now 300 volts with a least count of 10 volts: it covers the whole accelerating range, and every voltage set in 10 volt steps sits on an exact tick of it.");
      paintAll();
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
    if(drag.role==="mark"){
      setMarker(p.x-drag.off);
    }else if(drag.role==="V"){
      const phi=phiV(p);
      let d=phi-drag.lastPhi;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.acc+=d;drag.lastPhi=phi;
      /* SWEEP FIX (H2): the drag gain is the drawn knob
         scale itself, 200 V over its 270 degree arc
         (20/27 V per degree), the 1:1 convention of the
         platform's other supply knobs (Franck-Hertz 15/270,
         transistor 200/270 and 12/270), so the pointer
         stays under the dragging finger wherever on the
         knob body the drag began. The shipped gain of
         10/9 V per degree (the 300 V ceiling spread over
         the arc) raced the pointer 1.5x ahead of the
         finger, which read as the knob answering only at
         its pointer. The 10 V grid, the 100 to 300 V
         range and every recorded value are unchanged. */
      b.Vset=Math.max(100,Math.min(300,Math.round((drag.startV-drag.acc*(20/27))/10)*10));
    }
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#emScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const d=up?1:-1;
    if(b.sel==="mark")b.marker=Math.max(0,Math.min(160,b.marker+d*0.5));
    else b.Vset=Math.max(100,Math.min(300,b.Vset+d*10));
    paintAll();
  });
  q("#emRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const smp=em2Sample(b);
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها من مفتاح المصدر المتأرجح أولًا، فمن غير طاقة لا شعاع ولا قياس ولا تسجيل.","The power is off: switch it on at the supply rocker first; with no power there is no beam, no measurement and no recording.");return;}
    if(!b.heater){hint.textContent=T("سخّان المسدس مطفأ: الكاثود بارد فلا شعاع في الأنبوبة ولا قطر يُقاس. شغّله بضغط المسدس الإلكتروني أولًا.","The gun heater is off: the cathode is cold, so there is no beam in the tube and no diameter to measure. Switch it on by tapping the electron gun first.");return;}
    if(!(b.marker>0)){hint.textContent=T("اسحب علامة القياس إلى الحافة البعيدة لدائرة الشعاع أولًا: العلامة ما زالت عند صفر المسطرة فلا قطر عندك بعد.","Drag the measuring marker onto the far edge of the beam circle first: the marker is still at the ruler zero, so you have no diameter yet.");return;}
    if(b.Vset>b.range){hint.textContent=T("الفولتميتر فوق مداه المختار والإبرة مثبتة عند نهاية التدريج، والإبرة المثبتة ليست قراءة. بدّل إلى مدى أكبر بضغط الفولتميتر أولًا.","The voltmeter is above its selected range and the needle is pinned at full scale, and a pinned needle is not a reading. Switch to a higher range by tapping the voltmeter first.");return;}
    const row={V:b.Vset,I:smp.I,B:LAB_EMR.kB*smp.I,d:b.marker,r:b.marker/2};
    const ix=smp.rows.findIndex(r=>r.V===row.V);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((x,y)=>x.V-y.V);
    paintAll();
    hint.textContent=T("سُجّل الصف في جدول هذه العينة: جهد "+row.V+" فولت عند تيار "+row.I.toFixed(2)+" أمبير وقطر "+row.d.toFixed(1)+" مم، وهو الجهد المضبوط نفسه على شبكة 10 فولت والقطر الواقف نفسه لعلامة القياس. غيّر الجهد بسحب مقبض المصدر وكرر، ووسّع مدى جهدك حتى 120 فولت على الأقل.","The row is recorded in the table of this sample: a voltage of "+row.V+" volts at a current of "+row.I.toFixed(2)+" amperes and a diameter of "+row.d.toFixed(1)+" mm, being the set voltage itself on its 10 volt grid and the standing diameter of the measuring marker itself. Change the voltage by dragging the supply knob and repeat, and widen your voltage span to at least 120 volts.");
  };
  paintAll();
}
function paintEmData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#emTblPanel"),pD=stage.querySelector("#emData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=em2Sample(b),ex=em2Extract(smp),rows=smp.rows;
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة تيار الملفات ","Table of coil current sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(" عند "," at ")}<b dir="ltr">I = ${smp.I.toFixed(2)} A</b>${T(". ثابت المجال المعلن "," . The stated field constant is ")}<b dir="ltr">B = 0.80 mT/A × I</b>${T("، وكل صف يُختم بالجهد المضبوط نفسه على شبكته من 10 فولت كما رسمته إبرة الفولتميتر، وبالقطر الواقف نفسه لعلامة القياس على مسطرة الأنبوبة من نقطة الدخول، ونصف قطره نصفه."," , and every row is stamped with the set voltage itself on its 10 volt grid, as the voltmeter needle drew it, and with the standing diameter of the measuring marker itself on the tube ruler from the entry point, its radius being its half.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه العينة: شغّل الطاقة والسخّان، واضبط الجهد، واسحب علامة القياس إلى الحافة البعيدة للدائرة، واضغط زر التسجيل.","No rows yet for this sample: switch the power and the heater on, set the voltage, drag the measuring marker to the far edge of the circle, and press the record button.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.V.toFixed(0)}</td><td dir="ltr">${r.I.toFixed(2)}</td><td dir="ltr">${r.B.toFixed(2)}</td><td dir="ltr">${r.d.toFixed(1)}</td><td dir="ltr">${r.r.toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-emdel="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th>${T("تيار الملفات I (A)","Coil current I (A)")}</th><th>${T("المجال B (mT)","Field B (mT)")}</th><th>${T("القطر d (mm)","Diameter d (mm)")}</th><th>${T("نصف القطر r (mm)","Radius r (mm)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="emClearSample" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-emdel]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.emdel,1);if(session._em2Paint)session._em2Paint();};});
  const clrS=pT.querySelector("#emClearSample");
  if(clrS)clrS.onclick=()=>{smp.rows.length=0;if(session._em2Paint)session._em2Paint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Sample ${sampleNames[b.ix||0]}${T(" : مربع نصف القطر مقابل جهد التسريع عند مجال العينة الثابت"," : radius squared against accelerating voltage at the fixed field of the sample")}</h3>`;
  if(rows.length>=2){
    const pts=rows.map(r=>({x:r.V,y:Math.pow(r.r/10,2)}));
    out+=labPlot12(pts,{prefix:"em2G",aria:T("رسم مربع نصف القطر مقابل جهد التسريع عند مجال ثابت من قراءاتك مع خط أفضل مطابقة","Graph of radius squared against accelerating voltage at fixed field from your readings with the best fit line"),xTitle:T("جهد التسريع V (فولت)","Accelerating voltage V (V)"),yTitle:T("مربع نصف القطر r² (سم²)","Radius squared r² (cm²)"),zeroX:true,zeroY:true,fit:ex.fit||undefined,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    if(ex.fit)out+=`<p class="lab-eq" dir="ltr">r² = ${ex.fit.slope.toFixed(4)} · V ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(4)}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(rows.length<4)miss.push(T("صفوف مسجلة لهذه العينة: "+rows.length+" من 4","recorded rows of this sample: "+rows.length+" of 4"));
    if(ex.span<120)miss.push(T("مدى جهد يمتد 120 فولت على الأقل عند تيار العينة الثابت (مداك الآن "+Math.round(ex.span)+" فولت)","a voltage span of at least 120 V at the fixed sample current (your span now is "+Math.round(ex.span)+" V)"));
    if(rows.length>=4&&ex.span>=120)miss.push(T("خط استخراج صالح من الصفوف الحالية","a usable extraction line from the current rows"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل بيانات هذه العينة. الناقص الآن: ","The extraction unlocks when the data of this sample is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  const fit=ex.fit;
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط e/m من صفوفك كلها (2V على B²r² لكل صف)","Mean e/m from all your rows (2V over B²r² per row)")}</span><b dir="ltr">${(ex.mean/1e11).toFixed(4)} ×10¹¹ C/kg</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لنسبة e/m","Accepted value of e/m")}</span><b dir="ltr">1.7588 ×10¹¹ C/kg</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ المتوسط","Percentage error of the mean")}</span><b dir="ltr">${ex.errMean.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("ميل خط المسح عند B = ","Slope of the sweep line at B = ")}${smp.I? (LAB_EMR.kB*smp.I).toFixed(2):""} mT</span><b dir="ltr">${fit.slope.toFixed(4)} cm²/V</b></div>
     <div class="lab-xrow"><span>${T("قيمة e/m من ميل المسح وحده","e/m from the sweep slope alone")}</span><b dir="ltr">${(ex.emSlope/1e11).toFixed(4)} ×10¹¹ C/kg</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ فحص الميل","Percentage error of the slope check")}</span><b dir="ltr">${ex.errSlope.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="emFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=em2Extract(ss);
    return "Sample "+sampleNames[i2]+": "+(e2.ok?T("مكتملة، متوسط e/m فيها ","complete, its mean e/m is ")+(e2.mean/1e11).toFixed(4)+T(" بخطأ "," with an error of ")+e2.errMean.toFixed(2)+"%":T("صفوف ","rows ")+ss.rows.length+"/4");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#emFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست نسبة شحنة الإلكترون إلى كتلته بنفسك على عينة تيار الملفات "+sampleNames[b.ix||0]+" عند "+AR(smp.I.toFixed(2))+" أمبير: ضبطت جهد التسريع بسحب مقبض مصدره بيدك وقرأته على الفولتميتر، فحسبت المنصة المجال من الثابت المعلن 0.80 مللي تسلا لكل أمبير، وسحبت علامة القياس بيدك على مسطرة الأنبوبة من نقطة الدخول إلى الحافة البعيدة لدائرة الشعاع المتوهجة عند "+AR(rows.length)+" إعدادات جهد. فجاء متوسط e/m من صفوفك "+AR((ex.mean/1e11).toFixed(4))+" ×10¹¹ كولوم لكل كيلوجرام مقابل المقبول 1.7588، بنسبة خطأ "+AR(ex.errMean.toFixed(1))+"٪. وأكّد مسحك عند المجال الثابت "+AR((LAB_EMR.kB*smp.I).toFixed(2))+" مللي تسلا النتيجة من ميل خط مربع نصف القطر مقابل الجهد وحده: "+AR((ex.emSlope/1e11).toFixed(4))+" ×10¹¹، بنسبة خطأ "+AR(ex.errSlope.toFixed(1))+"٪. الدرس: القوة المغناطيسية عمودية على السرعة دائمًا، فهي تثني الشعاع في دائرة من غير أن تسرّعه، ونصف قطر الدائرة وحده مع الجهد والمجال يكفي لكشف e/m.",
      "You measured the charge to mass ratio of the electron yourself on coil current sample "+sampleNames[b.ix||0]+" at "+smp.I.toFixed(2)+" A: you set the accelerating voltage by dragging the knob of its supply by hand and read it on the voltmeter, so the bench computed the field from the stated constant of 0.80 mT per ampere, and you dragged the measuring marker by hand on the tube ruler from the entry point to the far edge of the glowing beam circle at "+rows.length+" voltage settings. The mean e/m from your rows came out as "+(ex.mean/1e11).toFixed(4)+" x10^11 C/kg against the accepted 1.7588, a percentage error of "+ex.errMean.toFixed(1)+"%. And your sweep at the fixed field of "+(LAB_EMR.kB*smp.I).toFixed(2)+" mT confirmed the result from the slope of the line of radius squared against voltage alone: "+(ex.emSlope/1e11).toFixed(4)+" x10^11, a percentage error of "+ex.errSlope.toFixed(1)+"%. The lesson: the magnetic force is always perpendicular to the velocity, so it bends the beam into a circle without speeding it up, and the radius of that circle, with the voltage and the field, is enough to reveal e/m.");
    completeExp(session.exp,ex.score,explain);
    if(session._em2Paint)session._em2Paint();
  };
}
/* ---------- Exp 34 read-only views for the Lab System V2 shell,
   guidance and tests. They only read the bench state; the shipped
   extraction above is unchanged and is what extract runs on the
   fitted sample's recorded rows. calc states only what the bench
   shows openly and what the learner's own work shows: the fitted
   sample and its stated current and field, the power, the heater,
   the set voltage, the voltmeter range and whether it is
   overloaded, the standing marker position the learner set, and
   the recorded row counts, voltage spans and completed counts per
   sample, with the learner's own extracted values once the
   extraction is open. It never states the accepted e/m or the
   true beam diameter, and never how close the marker stands to
   the far edge. */
function emExtractBench(b){
  if(!b||!Array.isArray(b.samples))return {ok:false};
  return em2Extract(em2Sample(b));
}
function emCalcOf(b){
  const names=["A","B","C"];
  const smp=em2Sample(b),ex=em2Extract(smp);
  const per=b.samples.map(function(ss,k){
    const e2=em2Extract(ss);
    return {k:k,name:names[k],I:ss.I,B:LAB_EMR.kB*ss.I,rows:ss.rows.length,
      span:Math.round(e2.span),ok:e2.ok};
  });
  return {ix:b.ix||0,sample:names[b.ix||0],I:smp.I,B:LAB_EMR.kB*smp.I,
    power:!!b.power,heater:!!b.heater,Vset:b.Vset,range:b.range,
    overload:!!(b.power&&b.Vset>b.range),marker:b.marker,
    rows:smp.rows.length,span:Math.round(ex.span),ok:ex.ok,
    meanHat:ex.ok?ex.mean/1e11:null,slopeHat:ex.ok?ex.emSlope/1e11:null,
    completed:per.filter(function(x){return x.ok;}).length,per:per};
}
/* The shipped record gate, pure: mirrors, in the shipped order,
   what a press of the record button does at the bench's current
   state, and returns the name of the gate that would refuse it
   (or null when the press lands a recorded row). It computes
   with the bench state only and names gates only. */
function emGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(!b.heater)return "heaterOff";
  if(!(b.marker>0))return "markerZero";
  if(b.Vset>b.range)return "overload";
  return null;
}

/* ---------- Exp 34 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[34]=buildEmBench;
window.ORB_LAB_34={meta:{id:34,engine:"1.0"},
  mount:function(session){return buildEmBench(session);},
  paintData:function(session){return paintEmData(session);},
  extract:emExtractBench,calc:emCalcOf,gateKey:emGateKey};
