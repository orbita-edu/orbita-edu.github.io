/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 33 (the photoelectric
   effect. The learner fits one of three photocathode metals whose
   work functions are hidden from the stated set 1.9, 2.1 and 2.3
   eV, shines seven stated sources from 4.2 to 7.8 (x10^14 Hz)
   through a rotating filter wheel, raises the retarding voltage
   by hand with the coarse and vernier knobs until the
   photocurrent panel reads zero, and records the standing
   effective setting itself as the stopping voltage, or an honest
   no emission below threshold. Four or more emitting sources for
   one metal unlock the graph of stopping voltage against
   frequency, whose slope times the electron charge is the
   learner's Planck constant and whose frequency intercept gives
   the threshold frequency and the work function; completing any
   one metal satisfies the goal).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 33; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line (#peState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the new
   peStageText, every value still read from the same bench state.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[33] = buildPeBench) and publishes
   window.ORB_LAB_33 = { meta: { id: 33, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.

   What stays in index.html on purpose, mirroring the Exp 79
   split: the LAB_DEFS[33] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 33, and the
   fs33 workspace shell, prep contract and prediction, free play,
   sound and Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards.
   Shared primitives that stay in the shell and are named here:
   peNest (the instrument nesting helper, also called by the
   benches of Experiments 34 and others, so it stays inline),
   the standing-rule helpers b15TabsHTML, b15WireTabs,
   b15DarkPanel and the kit voltmeterR, the scatter graph builder
   labPlot12 and the least squares labFit, and the platform
   helpers T, AR, LANG, ri, b14Screw, feedbackBox,
   typesetInlineTex, renderLabInstructions and completeExp. No
   other pe helper is called directly by any other experiment's
   bench.
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 33: THE PHOTOELECTRIC EFFECT
   The shipped bench (batch 15, perfection pass 2026-12-01):
   a photocell whose cathode work function is drawn hidden
   from 1.9, 2.1 and 2.3 eV, lit by seven stated sources from
   4.2 to 7.8 (x10^14 Hz) as colour filters on a rotating
   wheel that blocks the beam and refuses recording while it
   turns; the photocurrent is I = 12 sqrt(1 - V/Vs)
   microamperes displayed at 0.01 uA; the retarding setting
   is a coarse setting on a 0.01 V grid plus a vernier fine
   adjust (b.vf, clicks of 0.001 V, plus and minus 10 mV),
   read through peVeff as the single source for the model,
   the voltmeter needle, the overload check and the scene
   knobs. Four or more emitting sources unlock the graph of
   Vs against f, whose slope times e is the learner's Planck
   constant and whose frequency intercept gives the
   threshold frequency and the work function; the score is
   100 minus the mean of the h and phi percentage errors.
   Shipped calibration, re-audited exhaustively on the final
   basis over all three work functions, every recordable
   subset of four or more emitting sources and both approach
   strategies: worst per-row stopping setting deviation
   1.03 percent, worst extraction errors 0.06 percent on h,
   0.05 on the threshold frequency and 0.11 on the work
   function. Instrument spans: the 3 V voltmeter range
   (default) suits the largest stopping voltage (1.33 V),
   the panel spans 0 to 20 uA against a 12 uA maximum, the
   supply spans 0 to 5 V.
   REBUILT to the flagship realistic bench paradigm in
   Modern Physics Round M1: one unified workspace whose only
   contents are the apparatus scene and a slim toolbar (the
   readings table behind its button, with the row count on
   the button, and one record button whose meaning follows
   the source standing in the beam). The graph and the
   extraction sit below the workspace and update on their
   own. Direct manipulation only: the filter is chosen by
   tapping its pad in the scene or its window on the wheel
   itself, the coarse and vernier knobs of the retarding
   supply are turned by dragging them in a circle in the
   scene (or tapped to select them and stepped with the
   arrow keys), the voltmeter range is switched by tapping
   the voltmeter body, and the power by tapping the lamp
   body; there are no sliders and no typed readings
   anywhere. PARADIGM CHANGE, declared: the shipped bench
   made the learner type the voltmeter reading of the
   stopping voltage and rounded it at record to 0.001 V;
   the flagship paradigm forbids typed readings, so the
   record button now captures the standing effective
   retarding voltage itself, the very value peVeff gives
   the model, the needle and the knobs, exactly as the
   rebuilt bench of Experiment 87 captures its standing
   analyser position. The learner still reads the voltmeter
   by eye to know where the setting stands, and the
   stopping setting is still found on the same 0.001 V
   grid, so the shipped calibration above carries over
   unchanged. SAMPLES RULE: the tray holds the three
   photocathode metals of the generator's own work function
   set (1.9, 2.1 and 2.3 eV, in an order that changes every
   session), each keeping its own preserved table, graph
   and extraction, and completing any one metal satisfies
   the goal; b.phi is always synced to the fitted metal, so
   the shipped LAB_PC helpers below are reused unchanged.
   Helper names carry the pe2 prefix.
   ============================================================ */
const LAB_PC={KPE:0.4135668,I0:12,HACC:6.62607015,srcs:[
  {f:4.2,lam:714,col:"#ef4444",ar:"أحمر",en:"red"},
  {f:4.8,lam:625,col:"#f97316",ar:"برتقالي",en:"orange"},
  {f:5.4,lam:555,col:"#22c55e",ar:"أخضر",en:"green"},
  {f:6.0,lam:500,col:"#06b6d4",ar:"سماوي",en:"cyan"},
  {f:6.6,lam:454,col:"#3b82f6",ar:"أزرق",en:"blue"},
  {f:7.2,lam:416,col:"#8b5cf6",ar:"بنفسجي",en:"violet"},
  {f:7.8,lam:384,col:"#a855f7",ar:"قرب فوق البنفسجي",en:"near ultraviolet"}]};
function pcVs(b,f){return LAB_PC.KPE*f-b.phi;}
function pcEmits(b,f){return LAB_PC.KPE*f>b.phi;}
/* The effective retarding voltage, from the single bench
   source: the coarse control setting (0.01 V grid) plus the
   vernier fine adjust b.vf (millivolts, -10 to +10). The
   voltmeter needle, the photocurrent model, the overload
   check and the supply knob in the scene all read this one
   value, so what is displayed is always what is used. */
function peVeff(b){return (Math.round(b.Vset*1000)+(b.vf||0))/1000;}
function pcI(b){
  if(!b.power)return 0;
  if(b.fwTurn)return 0; /* the turning filter wheel blocks the beam */
  const s=LAB_PC.srcs[b.src];
  if(!pcEmits(b,s.f))return 0;
  const q=1-peVeff(b)/pcVs(b,s.f);
  return q<=0?0:LAB_PC.I0*Math.sqrt(q);
}
/* The filter wheel: the seven sources are seven colour
   filters on one wheel. Filter i sits at wheel angle
   i*step, and the wheel rotation that brings filter i into
   the beam (pointing toward the photocell) is -i*step.
   b.fwAng is the wheel's current rotation in degrees and
   lives in the bench state, so it survives repaints; while
   b.fwTurn is set the wheel is between filters, the beam
   is blocked and recording is refused. */
const PE_FW={step:360/7,dur:900};
function peFwAngleFor(i){return -i*PE_FW.step;}
function pcIDisp(b){return Math.round(pcI(b)*100)/100;}
function pePanelSVG(b){
  if(!b.power)return b15DarkPanel("PHOTOCURRENT",T("شغّل طاقة المنصة لتشغيل عدّاد التيار","Switch the bench power on to run the current meter"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة تيار ضوئي رقمية تعرض التيار بالميكروأمبير","A digital photocurrent panel displaying the current in microamperes")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">PHOTOCURRENT</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${pcIDisp(b).toFixed(2)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">µA</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 20 µA</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.01 µA</text>
  </svg>`;
}
/* The fitted photocathode metal and its extraction, pure:
   the shipped paintPeData mathematics (least squares line of
   the learner's stopping voltages against frequency, Planck
   constant from the slope times e, threshold frequency from
   the frequency intercept, work function from the two, and
   the shipped score of 100 minus the mean of the h and phi
   percentage errors), computed per metal from its own rows. */
function pe2Metal(b){return b.metals[b.ix||0];}
function pe2Extract(m){
  const rows=m.rows,em=rows.filter(r=>!r.none);
  let fit=null,hHat=null,errH=null,f0Hat=null,errF=null,phiHat=null,errP=null,score=null;
  if(em.length>=4){
    fit=labFit(em.map(r=>({x:r.f,y:r.Vs})),"x","y");
    if(fit&&!(fit.slope>0))fit=null;
    if(fit){
      hHat=fit.slope*16.02176634;
      errH=Math.abs(hHat-LAB_PC.HACC)/LAB_PC.HACC*100;
      f0Hat=-fit.inter/fit.slope;
      const f0Acc=m.phi/LAB_PC.KPE;
      errF=Math.abs(f0Hat-f0Acc)/f0Acc*100;
      phiHat=fit.slope*f0Hat;
      errP=Math.abs(phiHat-m.phi)/m.phi*100;
      score=Math.max(0,Math.min(100,Math.round(100-(errH+errP)/2)));
    }
  }
  return {rows:rows,em:em,fit:fit,hHat:hHat,errH:errH,f0Hat:f0Hat,f0Acc:m.phi/LAB_PC.KPE,errF:errF,phiHat:phiHat,errP:errP,ok:!!fit,score:score};
}
/* The workspace scene of the rebuilt Exp 33 bench, drawn at
   the standing state: the metals tray and the source pads,
   the lamp, the filter wheel at its standing angle b.fwAng
   (the filter drawn in the beam is the filter the model
   uses, from the single source b.src), the photocell, the
   retarding supply with its coarse and vernier knobs, and
   the kit voltmeter and photocurrent panel nested as real
   instruments. */
function pe2SceneInner(b){
  const m=pe2Metal(b),s=LAB_PC.srcs[b.src],I=pcI(b),em=b.power&&pcEmits(b,s.f);
  const metalNames=["A","B","C"];
  /* ----- metals tray and source pads ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("معادن الكاثود الضوئي (اضغط معدنًا لتركيبه)","Photocathode metals (tap one to fit it)")}</text>`;
  b.metals.forEach((mm,i)=>{
    const ex=pe2Extract(mm),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${ex.ok?"#4ade80":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("معدن","Metal")} ${metalNames[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${mm.rows.length} ${T("صفوف","rows")}${ex.ok?T(" · اكتمل"," · done"):""}</text>`;
  });
  let sp=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  sp+=`<text class="ins-num-sm" x="326" y="33">${T("مصادر الضوء: اضغط مرشحًا ليدور إلى الشعاع (f بوحدة 10¹⁴ هرتز)","Light sources: tap a filter to turn it into the beam (f in 10¹⁴ Hz)")}</text>`;
  LAB_PC.srcs.forEach((sc,i)=>{
    const col=i%4,row=(i/4)|0,x=322+col*56,y=40+row*32;
    const inBeam=!b.fwTurn&&i===b.src,target=b.fwTurn&&i===(b.fwTo||0);
    sp+=`<rect x="${x}" y="${y}" width="50" height="26" rx="7" fill="var(--amber)" opacity="${inBeam?0.28:0.05}"/>`;
    sp+=`<rect x="${x}" y="${y}" width="50" height="26" rx="7" fill="none" stroke="${inBeam||target?"var(--amber)":"var(--line)"}" stroke-width="${inBeam||target?1.8:1}"/>`;
    sp+=`<circle cx="${x+12}" cy="${y+13}" r="6.5" fill="${sc.col}" stroke="var(--ink)" stroke-width="0.8"/>`;
    sp+=`<text class="ins-num" x="${x+23}" y="${y+17}" dir="ltr">${sc.f.toFixed(1)}</text>`;
  });
  if(b.fwTurn){
    sp+=`<text class="ins-num-sm" x="698" y="58" text-anchor="end">${T("عجلة المرشحات تدور الآن:","The filter wheel is turning:")}</text>`;
    sp+=`<text class="ins-num-sm" x="698" y="78" text-anchor="end">${T("الشعاع محجوب والتسجيل مرفوض","the beam is blocked and recording")}</text>`;
    sp+=`<text class="ins-num-sm" x="698" y="96" text-anchor="end">${T("حتى تستقر العجلة.","is refused until it settles.")}</text>`;
  }else{
    sp+=`<text class="ins-num-sm" x="698" y="58" text-anchor="end">${T("المرشح الواقف في الشعاع الآن:","The filter standing in the beam now:")}</text>`;
    sp+=`<text class="ins-num" x="698" y="78" text-anchor="end" dir="ltr">f = ${s.f.toFixed(1)} ×10¹⁴ Hz</text>`;
    sp+=`<text class="ins-num-sm" x="698" y="96" text-anchor="end"><tspan dir="ltr">λ ≈ ${s.lam} nm</tspan> · ${LANG==="en"?s.en:s.ar}</text>`;
  }
  /* ----- the optical bench ----- */
  let dots="";
  if(em&&I>0){
    const nd=Math.max(1,Math.round(5*I/LAB_PC.I0));
    for(let i=0;i<nd;i++){
      const x=348+i*11+(i%2)*3,y=252+((i*37)%17)-8;
      dots+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#fbbf24" opacity="${(0.35+0.6*I/LAB_PC.I0).toFixed(2)}"/>`;
    }
  }
  let wins="";
  for(let i=0;i<LAB_PC.srcs.length;i++){
    let a=((b.fwAng||0)+PE_FW.step*i)*Math.PI/180;
    const wx=185+42*Math.cos(a),wy=252+42*Math.sin(a);
    wins+=`<circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="13.5" fill="none" stroke="var(--muted)" stroke-width="1.4"/><circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="11" fill="${LAB_PC.srcs[i].col}" opacity="0.9" stroke="var(--ink)" stroke-width="0.8"/>`;
    if(!b.fwTurn&&i===b.src)wins+=`<circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="16.5" fill="none" stroke="var(--amber)" stroke-width="2"/>`;
  }
  let vents="";
  for(let v=0;v<3;v++)vents+=`<rect x="47" y="${234+v*7}" width="24" height="3.6" rx="1.8" class="ins-metal"/>`;
  const knobC=(-135+270*Math.min(5,Math.max(0,b.Vset))/5).toFixed(1);
  const knobF=(((b.vf||0)/10)*135).toFixed(1);
  let s1=`<rect class="b13-body" x="38" y="226" width="62" height="50" rx="7"/>
   <rect class="b13-shade" x="38" y="226" width="62" height="13" rx="7"/>
   ${vents}
   ${b14Screw(46,268)}${b14Screw(92,268)}
   <rect class="ins-metal" x="98" y="242" width="10" height="18" rx="2"/>
   <circle cx="110" cy="251" r="6" fill="#fdf6d8" stroke="var(--ink)" stroke-width="1.2" opacity="${b.power?1:0.3}"/>
   ${b.power?`<circle cx="110" cy="251" r="13" fill="none" stroke="#fde68a" stroke-width="1.4" opacity="0.45"/>`:""}
   <rect class="ins-metal" x="64" y="276" width="10" height="56"/>
   <rect class="ins-metal" x="50" y="332" width="38" height="6" rx="2"/>
   <polygon points="116,247 124,245 124,255 116,253" fill="#fdf6d8" opacity="${b.power?0.35:0.05}"/>
   <circle cx="185" cy="252" r="64" class="b13-body"/>
   <circle cx="185" cy="252" r="55" fill="var(--surface2)" stroke="var(--line)" stroke-width="1"/>
   ${wins}
   <circle cx="185" cy="252" r="5" class="ins-hub"/>
   <polygon points="253,246 261,252 253,258" fill="var(--ink)" opacity="0.55"/>
   <polygon points="250,245 314,242 314,258 250,255" fill="${s.col}" opacity="${b.power&&!b.fwTurn?0.30:0.04}"/>
   <rect x="312" y="216" width="232" height="72" rx="14" class="ins-glass"/>
   <rect x="330" y="228" width="10" height="48" fill="${s.col}" opacity="0.55" stroke="var(--ink)" stroke-width="1"/>
   <rect x="326" y="222" width="18" height="5" class="ins-metal"/>
   <circle cx="498" cy="252" r="13" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <line x1="511" y1="252" x2="530" y2="252" stroke="var(--ink)" stroke-width="2"/>
   ${dots}
   <rect class="ins-metal" x="420" y="288" width="10" height="44"/>
   <rect class="ins-metal" x="400" y="332" width="50" height="6" rx="2"/>
   <rect class="b13-body" x="552" y="198" width="154" height="124" rx="10"/>
   <rect class="b13-shade" x="552" y="198" width="154" height="14" rx="10"/>
   ${b14Screw(560,314)}${b14Screw(698,314)}
   <text class="ins-num-sm" x="629" y="222" text-anchor="middle">RETARDING SUPPLY</text>
   <text class="ins-num-sm" x="629" y="238" text-anchor="middle" dir="ltr">0 - 5 V</text>
   ${b.sel==="coarse"?`<circle cx="596" cy="272" r="33" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <circle cx="596" cy="272" r="27" class="ins-metal"/>
   <circle cx="596" cy="272" r="20" fill="var(--surface)" stroke="var(--muted)" stroke-width="1"/>
   <g transform="rotate(${knobC} 596 272)"><line x1="596" y1="271" x2="596" y2="256" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></g>
   <circle cx="596" cy="272" r="3.5" class="ins-hub"/>
   ${b.sel==="fine"?`<circle cx="668" cy="272" r="25" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <circle cx="668" cy="272" r="19" class="ins-metal"/>
   <circle cx="668" cy="272" r="13" fill="var(--surface)" stroke="var(--muted)" stroke-width="1"/>
   <g transform="rotate(${knobF} 668 272)"><line x1="668" y1="271" x2="668" y2="260" stroke="var(--red)" stroke-width="2.4" stroke-linecap="round"/></g>
   <circle cx="668" cy="272" r="2.6" class="ins-hub"/>
   <text class="ins-num-sm" x="596" y="312" text-anchor="middle">${T("الخشن · 0.01 V","coarse · 0.01 V")}</text>
   <text class="ins-num-sm" x="668" y="312" text-anchor="middle">${T("الفيرنيه · 0.001 V","vernier · 0.001 V")}</text>
   <polyline points="335,288 335,306 596,306" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
   <rect class="b13-bench" x="0" y="340" width="720" height="8"/>
   <rect class="b13-benchfront" x="0" y="348" width="720" height="12"/>
   <text class="ins-num-sm" x="69" y="380" text-anchor="middle">${T("المصباح (اضغطه للطاقة)","lamp (tap it for power)")}</text>
   <text class="ins-num-sm" x="185" y="380" text-anchor="middle">${T("عجلة المرشحات (اضغط مرشحًا عليها)","filter wheel (tap a filter on it)")}</text>
   <text class="ins-num-sm" x="428" y="380" text-anchor="middle">${T("الخلية الضوئية","photocell")}</text>
   <text class="ins-num-sm" x="629" y="380" text-anchor="middle">${T("مصدر جهد الإعاقة (اسحب مقبضيه)","retarding supply (drag its knobs)")}</text>`;
  /* ----- the instruments row ----- */
  let s2=peNest(LAB_INSTRUMENTS.voltmeterR(b.power?peVeff(b):0,b.range),16,396,252,225);
  s2+=peNest(pePanelSVG(b),292,416,252,137);
  s2+=`<text class="ins-num-sm" x="142" y="636" text-anchor="middle">${T("الفولتميتر (اضغطه لتبديل مداه 3 V / 15 V)","voltmeter (tap it to switch its 3 V / 15 V range)")}</text>`;
  s2+=`<text class="ins-num-sm" x="418" y="578" text-anchor="middle">${T("لوحة التيار الضوئي","photocurrent panel")}</text>`;
  if(b.power&&peVeff(b)>b.range)s2+=`<text class="ins-num-sm" x="418" y="606" text-anchor="middle" style="font-weight:700;fill:var(--red)">${T("زيادة حمل: الإبرة مثبتة عند نهاية التدريج، فبدّل المدى بضغط الفولتميتر","Overload: the needle is pinned at full scale, so tap the voltmeter to switch its range")}</text>`;
  s2+=`<rect x="560" y="416" width="146" height="137" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  s2+=`<text class="ins-num-sm" x="570" y="438">${T("المحدد للأسهم:","Selected for the arrows:")}</text>`;
  s2+=`<text class="ins-num" x="570" y="462">${b.sel==="fine"?T("مقبض الفيرنيه","the vernier knob"):T("المقبض الخشن","the coarse knob")}</text>`;
  s2+=`<text class="ins-num-sm" x="570" y="488">${T("اسحبه بحركة دائرية،","Drag it in a circle,")}</text>`;
  s2+=`<text class="ins-num-sm" x="570" y="508">${T("أو اضغطه واضبطه بالأسهم:","or tap it and step it:")}</text>`;
  s2+=`<text class="ins-num-sm" x="570" y="530" dir="ltr">${T("الخشن","coarse")} 0.01 V</text>`;
  s2+=`<text class="ins-num-sm" x="570" y="548" dir="ltr">${T("الفيرنيه","vernier")} 0.001 V</text>`;
  return tray+sp+s1+s2;
}
/* ---------- Exp 33 stage-card text (Lab System V2) ----------
   The batch standard three short lines (Step / Recorded /
   Next), composed from the same bench state the shipped
   state line read. It states only what the bench shows openly
   (the fitted metal, the source standing in the beam, the
   lamp, the wheel, whether this source emits for this metal
   as the record button itself states, and the learner's own
   recorded counts); it never states a hidden work function,
   a stopping voltage still to be found, or how close the
   standing setting is to it. */
function peStageText(session,b,ex,done){
  const m=pe2Metal(b),s=LAB_PC.srcs[b.src],names=["A","B","C"];
  const nNone=m.rows.filter(r=>r.none).length;
  const rec=T("سجّلت: معدن ","Recorded: metal ")+names[b.ix||0]
    +T(" صفوفه "," rows ")+m.rows.length
    +T(" · باعثة "," · emitting ")+ex.em.length+T(" من 4 مطلوبة"," of 4 required")
    +(nNone?T(" · لا انبعاث "," · no emission ")+nNone:"")
    +T(" · معادن مكتملة "," · completed metals ")+done+T(" من 3"," of 3");
  let step,next;
  if(session.finished){
    step=T("الخطوة: انتهت التجربة وحُفظت نتيجتها","Step: the experiment is finished and its result is saved");
    next=T("التالي: راجع جدولك ورسمك واستخراجك من لوحتيهما","Next: review your table, graph and extraction from their panels");
  }else if(!b.power){
    step=T("الخطوة: المنصة مطفأة والمعدن المركّب ","Step: the bench is off and the fitted metal is ")+names[b.ix||0];
    next=T("التالي: شغّل الطاقة بضغط جسم المصباح، ثم اختر مصدرًا وانتظر استقرار عجلة المرشحات","Next: switch the power on by tapping the lamp body, then choose a source and wait for the filter wheel to settle");
  }else if(b.fwTurn){
    step=T("الخطوة: عجلة المرشحات تدور والشعاع محجوب","Step: the filter wheel is turning and the beam is blocked");
    next=T("التالي: انتظر حتى تستقر العجلة في الشعاع، فلا قراءة ولا تسجيل أثناء دورانها","Next: wait until the wheel settles into the beam, for there is no reading and no recording while it turns");
  }else if(!pcEmits(b,s.f)){
    step=T("الخطوة: المصدر الواقف في الشعاع ","Step: the source standing in the beam, ")+s.f.toFixed(1)+T(" ×10¹⁴ هرتز، لا انبعاث منه لهذا المعدن"," x10^14 Hz, gives no emission for this metal");
    next=T("التالي: اضغط زر التسجيل فيُسجَّل «لا انبعاث» بصدق، ثم انتقل إلى مصدر أعلى ترددًا","Next: press the record button to record an honest no emission, then move to a higher frequency source");
  }else if(pcIDisp(b)>0){
    step=T("الخطوة: المصدر ","Step: the source ")+s.f.toFixed(1)+T(" ×10¹⁴ هرتز باعث والتيار الضوئي لم يصفر بعد"," x10^14 Hz emits and the photocurrent has not reached zero yet");
    next=T("التالي: ارفع جهد الإعاقة بالمقبض الخشن ثم الفيرنيه حتى تقرأ لوحة التيار 0.00 بالضبط","Next: raise the retarding voltage with the coarse knob, then the vernier, until the current panel reads exactly 0.00");
  }else if(ex.ok){
    step=T("الخطوة: التيار صفر عند الإعداد الواقف واستخراج هذا المعدن مكتمل","Step: the current is zero at the standing setting and this metal's extraction is complete");
    next=T("التالي: سجّل هذا المصدر إن لم يكن مسجلًا، ثم افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء","Next: record this source if it is not recorded yet, then open the graph and extraction panel, read your result and press the finish button");
  }else{
    step=T("الخطوة: التيار الضوئي صفر عند الإعداد الواقف لهذا المصدر الباعث","Step: the photocurrent is zero at the standing setting for this emitting source");
    next=T("التالي: ارجع بالفيرنيه نقرة نقرة ما دامت اللوحة عند 0.00، فآخر إعداد يقرأ صفرًا هو جهد إيقافك، ثم سجّله","Next: click the vernier back one click at a time while the panel stays at 0.00; the last setting still reading zero is your stopping voltage, then record it");
  }
  return step+"\n"+rec+"\n"+next;
}
function buildPeBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one hidden work function and one shared row
     list) into the metals shape: the metal whose work
     function matches the saved one keeps the saved rows, the
     other two metals start empty, and the apparatus state
     (source, power, settings, wheel) carries over as it was. */
  if(!Array.isArray(b.metals)){
    const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
    const oldPhi=b.phi!=null?b.phi:2.1;
    b.metals=perm().map(k=>{
      const mm={phi:[1.9,2.1,2.3][k],rows:[]};
      if(mm.phi===oldPhi)mm.rows=session.rows||[];
      return mm;
    });
    b.ix=Math.max(0,b.metals.findIndex(mm=>mm.phi===oldPhi));
    b.tblOpen=false;b.sel="coarse";
    delete b.tab;
  }
  if(b.power===undefined)b.power=false;
  if(b.src===undefined)b.src=0;
  if(b.Vset===undefined)b.Vset=0;
  if(b.vf===undefined)b.vf=0;
  if(b.range===undefined)b.range=3;
  if(b.fwAng===undefined)b.fwAng=peFwAngleFor(b.src);
  if(b.fwTurn===undefined)b.fwTurn=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="coarse";
  b.phi=pe2Metal(b).phi;
  session.rows=pe2Metal(b).rows;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="peState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="peScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل التأثير الكهروضوئي: اضغط معدن كاثود على الصينية لتركيبه، واضغط مرشح مصدر على لوحته أو على عجلة المرشحات ليدور إلى الشعاع، واضغط جسم المصباح للطاقة، واسحب مقبضي مصدر جهد الإعاقة بحركة دائرية لضبط الجهد وقراءته على الفولتميتر، واضغط الفولتميتر لتبديل مداه، واستخدم الأسهم لضبط المقبض المحدد","The photoelectric workspace: tap a cathode metal on the tray to fit it, tap a source filter on its panel or on the filter wheel to turn it into the beam, tap the lamp body for power, drag the two knobs of the retarding supply in a circle to set the voltage and read it on the voltmeter, tap the voltmeter to switch its range, and use the arrow keys to step the selected knob")}"><svg id="pe2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة تأثير كهروضوئي واقعية: صينية عليها ثلاثة معادن كاثود، ولوحة عليها سبعة مرشحات مصادر، ومصباح وعجلة مرشحات دوارة وخلية ضوئية ومصدر جهد إعاقة بمقبض خشن ومقبض فيرنيه، وفولتميتر تناظري بمدى قابل للتبديل ولوحة تيار ضوئي رقمية","A realistic photoelectric bench: a tray with three cathode metals, a panel with seven source filters, a lamp, a rotating filter wheel, a photocell, a retarding supply with a coarse knob and a vernier knob, an analog voltmeter with a switchable range and a digital photocurrent panel")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="peTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="peRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="peHint"></p>
   <div id="peTblPanel" style="display:none"></div>
   <div id="peData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#peHint");
  const svg=q("#pe2Svg");
  const metalNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=pe2SceneInner(b);};
  const paintState=()=>{
    const m=pe2Metal(b),ex=pe2Extract(m),s=LAB_PC.srcs[b.src];
    const done=b.metals.filter(mm=>pe2Extract(mm).ok).length;
    const tb=q("#peTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+m.rows.length+")";
    const rb=q("#peRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.fwTurn?T("عجلة المرشحات تدور: انتظر حتى تستقر","The filter wheel is turning: wait until it settles")
      :!pcEmits(b,s.f)?T("تسجيل: لا انبعاث من هذا المصدر","Record: no emission from this source")
      :T("تسجيل جهد الإيقاف عند الإعداد الواقف","Record the stopping voltage at the standing setting");
    const stx=q("#peState");
    if(stx)stx.textContent=peStageText(session,b,ex,done);
  };
  const paintAll=()=>{paintScene();paintState();paintPeData(session);};
  session._pe2Paint=paintAll;
  const fitMetal=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    b.phi=pe2Metal(b).phi;
    session.rows=pe2Metal(b).rows;
    paintAll();
    const mm=pe2Metal(b),ex=pe2Extract(mm);
    hint.textContent=T("ركّبت معدن الكاثود ","You fitted cathode metal ")+metalNames[ix]+T(": صفوفه المسجلة "," : its recorded rows are ")+mm.rows.length+T(" منها باعثة "," of them emitting ")+ex.em.length+T("، محفوظة كما تركتها، ودالة شغله من مجموعة المنصة نفسها وتختلف عن غيره. بيانات المعادن الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , preserved exactly as you left them, and its work function is from the same set of the bench and differs from the others. The data of the other metals are preserved exactly as they are and never mix.");
  };
  /* Turning the filter wheel: the wheel state (b.fwAng,
     b.fwTurn, b.fwTo) lives in the bench state. While it
     turns, the model source is still the outgoing filter,
     the beam is blocked (pcI reads zero) and the record
     handler refuses; on arrival b.src becomes the chosen
     filter, so the wavelength the model uses follows the
     wheel's position from the one source b.src. */
  const turnWheelTo=i=>{
    if(b.fwTurn||i===b.src)return;
    const from=b.fwAng||0;
    let to=peFwAngleFor(i);
    while(to-from>180)to-=360;
    while(to-from<-180)to+=360;
    b.fwTurn=true;b.fwTo=i;
    const t0=Date.now();
    const tick=()=>{
      if(!document.getElementById("pe2Svg")){
        b.fwAng=to;b.src=i;b.fwTurn=false;return;
      }
      const p=Math.min(1,(Date.now()-t0)/PE_FW.dur);
      b.fwAng=from+(to-from)*(p*(2-p));
      if(p<1){paintScene();paintState();b.fwTimer=setTimeout(tick,40);}
      else{b.fwAng=to;b.src=i;b.fwTurn=false;paintAll();}
    };
    b.fwTimer=setTimeout(tick,40);
    paintScene();paintState();
  };
  const chooseSource=i=>{
    if(session.finished)return;
    if(b.fwTurn){hint.textContent=T("عجلة المرشحات ما زالت تدور: انتظر حتى يستقر المرشح في الشعاع.","The filter wheel is still turning: wait until the filter settles into the beam.");return;}
    if(i===b.src){hint.textContent=T("هذا المرشح واقف في الشعاع أصلًا: اختر مرشحًا آخر من لوحته أو من العجلة نفسها.","This filter is already standing in the beam: choose another filter from its panel or from the wheel itself.");return;}
    turnWheelTo(i);
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#peTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#peTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
    const sc=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*sc)/2,oy=(r.height-640*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const phiC=p=>Math.atan2(-(p.y-272),p.x-596)*180/Math.PI;
  const phiF=p=>Math.atan2(-(p.y-272),p.x-668)*180/Math.PI;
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
      if(row!==(b.ix||0))fitMetal(row);
      return;
    }
    for(let i=0;i<LAB_PC.srcs.length;i++){
      const col=i%4,row=(i/4)|0,x=322+col*56,y=40+row*32;
      if(p.x>=x&&p.x<=x+50&&p.y>=y&&p.y<=y+26){chooseSource(i);return;}
    }
    if(p.x>=30&&p.x<=118&&p.y>=214&&p.y<=300){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: الشعاع ولوحة التيار والفولتميتر يعملون الآن، ويمكنك القياس والتسجيل.","The bench is on: the beam, the current panel and the voltmeter now work, and you can measure and record.")
        :T("أُطفئت المنصة: لا شعاع ولا قراءة على اللوحة ولا على الفولتميتر، والتسجيل مرفوض حتى تشغّلها من جديد. قراءاتك المسجلة محفوظة كما هي.","The bench is off: no beam and no reading on the panel or the voltmeter, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    const dW=Math.hypot(p.x-185,p.y-252);
    if(dW>=24&&dW<=66){
      let th=Math.atan2(p.y-252,p.x-185)*180/Math.PI;if(th<0)th+=360;
      let best=0,bd=1e9;
      for(let i=0;i<LAB_PC.srcs.length;i++){
        let a=((b.fwAng||0)+PE_FW.step*i)%360;if(a<0)a+=360;
        let d=Math.abs(th-a);if(d>180)d=360-d;
        if(d<bd){bd=d;best=i;}
      }
      chooseSource(best);
      return;
    }
    if(Math.hypot(p.x-596,p.y-272)<=36){
      drag={role:"coarse",pid:e.pointerId,startV:b.Vset,lastPhi:phiC(p),acc:0};
      b.sel="coarse";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(Math.hypot(p.x-668,p.y-272)<=27){
      drag={role:"fine",pid:e.pointerId,startVf:b.vf||0,lastPhi:phiF(p),acc:0};
      b.sel="fine";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=16&&p.x<=268&&p.y>=396&&p.y<=621){
      b.range=b.range===3?15:3;
      hint.textContent=b.range===3
        ?T("مدى الفولتميتر الآن 3 فولت وأصغر تدريج فيه 0.1 فولت: الإبرة تُقرأ عليه بوضوح أكبر لجهود الإيقاف التي لا تتجاوز 1.33 فولت.","The voltmeter range is now 3 volts with a least count of 0.1 volt: the needle reads far more clearly on it for stopping voltages that never exceed 1.33 volts.")
        :T("مدى الفولتميتر الآن 15 فولت وأصغر تدريج فيه 0.5 فولت: مدى أوسع لكن بقراءة أخشن، فارجع إلى مدى 3 فولت عند القياس الدقيق.","The voltmeter range is now 15 volts with a least count of 0.5 volt: a wider range but a coarser reading, so return to the 3 volt range for careful measurement.");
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
  /* The knob math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    if(drag.role==="coarse"){
      const phi=phiC(p);
      let d=phi-drag.lastPhi;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.acc+=d;drag.lastPhi=phi;
      b.Vset=Math.max(0,Math.min(5,Math.round((drag.startV-drag.acc*0.01)*100)/100));
    }else if(drag.role==="fine"){
      const phi=phiF(p);
      let d=phi-drag.lastPhi;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.acc+=d;drag.lastPhi=phi;
      b.vf=Math.max(-10,Math.min(10,Math.round(drag.startVf-drag.acc*0.15)));
    }
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyDrag(p);}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#peScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const d=up?1:-1;
    if(b.sel==="fine")b.vf=Math.max(-10,Math.min(10,(b.vf||0)+d));
    else b.Vset=Math.max(0,Math.min(5,Math.round((b.Vset+d*0.01)*100)/100));
    paintAll();
  });
  q("#peRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const m=pe2Metal(b),s=LAB_PC.srcs[b.src];
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط جسم المصباح أولًا، فمن غير طاقة لا تيار ولا قراءة ولا تسجيل.","The power is off: switch it on by tapping the lamp body first; with no power there is no current, no reading and no recording.");return;}
    if(b.fwTurn){hint.textContent=T("عجلة المرشحات ما زالت تدور والشعاع محجوب، فصفر اللوحة الآن ليس جهد إيقاف ولا حكمًا على الانبعاث: انتظر حتى تستقر العجلة ثم قِس وسجّل.","The filter wheel is still turning and the beam is blocked, so the panel zero now is neither a stopping voltage nor a judgement on emission: wait until the wheel settles, then measure and record.");return;}
    if(!pcEmits(b,s.f)){
      const row={f:s.f,Vs:null,none:true,flt:b.src};
      const ix=m.rows.findIndex(r=>Math.abs(r.f-s.f)<1e-9);
      if(ix>=0)m.rows.splice(ix,1,row);else m.rows.push(row);
      m.rows.sort((x,y)=>x.f-y.f);
      paintAll();
      hint.textContent=T("سُجّل «لا انبعاث» لهذا المصدر في جدول هذا المعدن: تردده تحت عتبة هذا المعدن فلا يحرر إلكترونات مهما اشتد الضوء. اختر المصدر التالي وكرر.","No emission is recorded for this source in the table of this metal: its frequency is below the threshold of this metal, so it frees no electrons however bright the light. Select the next source and repeat.");
      return;
    }
    if(pcIDisp(b)>0){hint.textContent=T("التيار لم يصل إلى الصفر بعد: ارفع جهد الإعاقة ببطء بسحب المقبض الخشن بحركة دائرية حتى تقرأ لوحة التيار 0.00 بالضبط، ثم اضبط بالفيرنيه.","The current has not reached zero yet: raise the retarding voltage slowly by dragging the coarse knob in a circle until the current panel reads exactly 0.00, then refine with the vernier.");return;}
    const Vs=peVeff(b);
    const row={f:s.f,Vs:Vs,none:false,flt:b.src};
    const ix=m.rows.findIndex(r=>Math.abs(r.f-s.f)<1e-9);
    if(ix>=0)m.rows.splice(ix,1,row);else m.rows.push(row);
    m.rows.sort((x,y)=>x.f-y.f);
    paintAll();
    hint.textContent=T("سُجّل جهد الإيقاف "+Vs.toFixed(3)+" فولت لهذا المصدر في جدول هذا المعدن، وهو الإعداد الفعّال الواقف نفسه الذي قرأته على الفولتميتر. اختر المصدر التالي وكرر.","The stopping voltage of "+Vs.toFixed(3)+" volts for this source is recorded in the table of this metal: it is the standing effective setting itself, the one you read on the voltmeter. Select the next source and repeat.");
  };
  paintAll();
}
function paintPeData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#peTblPanel"),pD=stage.querySelector("#peData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.metals))return;
  const m=pe2Metal(b),ex=pe2Extract(m),rows=m.rows;
  const metalNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول معدن الكاثود ","Table of cathode metal ")}<b>Metal ${metalNames[b.ix||0]}</b>${T(". كل صف يُختم بتردد مصدره ومرشحه، وجهد إيقافه هو الإعداد الفعّال الواقف نفسه لحظة التسجيل كما رسمته إبرة الفولتميتر ومقبضا المصدر، ودالة شغل هذا المعدن مخفية حتى الاستخراج."," . Every row is stamped with the frequency and filter of its source, its stopping voltage is the standing effective setting itself at the moment of recording, as the voltmeter needle and the two supply knobs drew it, and the work function of this metal is hidden until the extraction.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذا المعدن: شغّل المنصة، واختر مصدرًا، وأوجد جهد إيقافه أو سجّل «لا انبعاث» بصدق، ثم اضغط زر التسجيل.","No rows yet for this metal: switch the bench on, choose a source, find its stopping voltage or record an honest no emission, then press the record button.")}</p>`;
  }else{
    const body=rows.map((r,i)=>{
      const s=LAB_PC.srcs[r.flt!==undefined?r.flt:LAB_PC.srcs.findIndex(x=>Math.abs(x.f-r.f)<1e-9)];
      return `<tr><td dir="ltr">${r.f.toFixed(1)}</td><td><span dir="ltr">${s?s.lam:""} nm</span> · ${s?(LANG==="en"?s.en:s.ar):""}</td><td>${r.none?T("لا انبعاث","no emission"):`<span dir="ltr">${r.Vs.toFixed(3)} V</span>`}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-pedel="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
    }).join("");
    th+=`<table class="tt"><thead><tr><th>${T("التردد f (×10¹⁴ هرتز)","Frequency f (×10¹⁴ Hz)")}</th><th>${T("الطول الموجي λ والمرشح","Wavelength λ and filter")}</th><th>${T("جهد الإيقاف Vs","Stopping voltage Vs")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="peClearMetal" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذا المعدن والبدء من جديد","Clear the rows of this metal and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-pedel]").forEach(x=>{x.onclick=()=>{m.rows.splice(+x.dataset.pedel,1);if(session._pe2Paint)session._pe2Paint();};});
  const clrM=pT.querySelector("#peClearMetal");
  if(clrM)clrM.onclick=()=>{m.rows.length=0;if(session._pe2Paint)session._pe2Paint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Metal ${metalNames[b.ix||0]}${T(" : جهد الإيقاف مقابل التردد، والميل في شحنة الإلكترون هو ثابت بلانك"," : stopping voltage against frequency, and the slope times the electron charge is Planck's constant")}</h3>`;
  if(ex.em.length>=2){
    out+=labPlot12(ex.em.map(r=>({x:r.f,y:r.Vs})),{prefix:"pe2G",aria:T("رسم جهد الإيقاف مقابل التردد من قراءاتك مع خط أفضل مطابقة","Graph of stopping voltage against frequency from your readings with the best fit line"),xTitle:T("التردد f (×10¹⁴ هرتز)","Frequency f (×10¹⁴ Hz)"),yTitle:T("جهد الإيقاف Vs (فولت)","Stopping voltage Vs (V)"),xMin:4,xMax:8.5,yMin:0,fit:ex.fit||undefined,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
    if(ex.fit)out+=`<p class="lab-eq" dir="ltr">Vs = ${ex.fit.slope.toFixed(3)} · f ${ex.fit.inter<0?"−":"+"} ${Math.abs(ex.fit.inter).toFixed(3)}</p>`;
  }
  if(!ex.ok){
    if(ex.em.length>=4){
      out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable extraction line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    }else{
      out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تسجّل جهود إيقاف لأربعة مصادر باعثة على الأقل لهذا المعدن. عندك الآن ","The graph and extraction unlock when you record stopping voltages for at least four emitting sources for this metal. You currently have ")}${ex.em.length}${T(" من "," of ")}4.</p>`;
    }
    pD.innerHTML=out;return;
  }
  const fit=ex.fit,slope=fit.slope,inter=fit.inter;
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة","Slope of the best fit line")}</span><b dir="ltr">${slope.toFixed(4)} V per 10¹⁴ Hz</b></div>
     <div class="lab-xrow"><span>${T("ثابت بلانك الذي قسته (الميل في الشحنة e)","Your Planck constant (slope times the charge e)")}</span><b dir="ltr">h = ${ex.hHat.toFixed(3)} ×10⁻³⁴ J·s</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لثابت بلانك","Accepted value of Planck's constant")}</span><b dir="ltr">h = 6.626 ×10⁻³⁴ J·s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ ثابت بلانك","Percentage error of your Planck constant")}</span><b dir="ltr">${ex.errH.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("تردد العتبة الذي قسته (مقطع الخط مع محور التردد)","Your threshold frequency (the frequency-axis intercept)")}</span><b dir="ltr">f0 = ${ex.f0Hat.toFixed(2)} ×10¹⁴ Hz</b></div>
     <div class="lab-xrow"><span>${T("تردد العتبة المقبول لهذا المعدن","Accepted threshold frequency of this metal")}</span><b dir="ltr">f0 = ${ex.f0Acc.toFixed(2)} ×10¹⁴ Hz</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ تردد العتبة","Percentage error of the threshold frequency")}</span><b dir="ltr">${ex.errF.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("دالة الشغل التي قستها (h في تردد العتبة)","Your work function (h times the threshold frequency)")}</span><b dir="ltr">φ = ${ex.phiHat.toFixed(2)} eV</b></div>
     <div class="lab-xrow"><span>${T("دالة الشغل المقبولة لهذا المعدن","Accepted work function of this metal")}</span><b dir="ltr">φ = ${m.phi.toFixed(1)} eV</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ دالة الشغل","Percentage error of the work function")}</span><b dir="ltr">${ex.errP.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="peFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.metals.map((mm,i2)=>{
    const e2=pe2Extract(mm);
    return "Metal "+metalNames[i2]+": "+(e2.ok?T("مكتمل، ثابت بلانكه ","complete, its Planck constant ")+e2.hHat.toFixed(3)+T(" بخطأ "," with an error of ")+e2.errH.toFixed(2)+"%":T("مصادر باعثة ","emitting sources ")+e2.em.length+"/4");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المعادن: ","Metals progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#peFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const nNone=rows.filter(r=>r.none).length;
    const explain=T(
      "قست التأثير الكهروضوئي بنفسك على معدن الكاثود "+metalNames[b.ix||0]+": زرت "+AR(rows.length)+" مصادر معلنة التردد، فرفعت جهد الإعاقة عند كل مصدر باعث بسحب مقبضي مصدره بيدك حتى قرأت لوحة التيار الضوئي صفرًا وسجّلت الإعداد الفعّال الواقف نفسه كما رسمته إبرة الفولتميتر، وسجّلت «لا انبعاث» عن "+AR(nNone)+" من المصادر الواقعة تحت العتبة. فرسم جهد الإيقاف مقابل التردد استقام على خط ميله "+AR(slope.toFixed(4))+" فولت لكل 10¹⁴ هرتز، فجاء ثابت بلانك الذي قسته بضرب الميل في شحنة الإلكترون "+AR(ex.hHat.toFixed(3))+" ×10⁻³⁴ جول ثانية مقابل المقبول 6.626، بنسبة خطأ "+AR(ex.errH.toFixed(1))+"٪. ومقطع الخط مع محور التردد أعطى تردد عتبتك "+AR(ex.f0Hat.toFixed(2))+" ×10¹⁴ هرتز، ومنه دالة شغلك "+AR(ex.phiHat.toFixed(2))+" إلكترون فولت مقابل المقبولة "+AR(m.phi.toFixed(1))+"، بنسبة خطأ "+AR(ex.errP.toFixed(1))+"٪. الدرس: الفوتون الواحد يدفع دالة الشغل كاملة ثمنًا لتحرير إلكترون واحد، والفائض وحده يصير جهد إيقاف، ولهذا لا تصنع الشدة انبعاثًا تحت العتبة مهما علت.",
      "You measured the photoelectric effect yourself on cathode metal "+metalNames[b.ix||0]+": you visited "+rows.length+" sources of stated frequency, raised the retarding voltage at each emitting source by dragging the two knobs of its supply by hand until the photocurrent panel read zero, and recorded the standing effective setting itself, as the voltmeter needle drew it, and recorded no emission for "+nNone+" of the sources below threshold. Your graph of stopping voltage against frequency straightened onto a line of slope "+slope.toFixed(4)+" volts per 10^14 Hz, so your Planck constant, the slope times the electron charge, came out as "+ex.hHat.toFixed(3)+" x10^-34 J s against the accepted 6.626, a percentage error of "+ex.errH.toFixed(1)+"%. The intercept of the line on the frequency axis gave your threshold frequency, "+ex.f0Hat.toFixed(2)+" x10^14 Hz, and from it your work function of "+ex.phiHat.toFixed(2)+" eV against the accepted "+m.phi.toFixed(1)+" eV, a percentage error of "+ex.errP.toFixed(1)+"%. The lesson: one photon pays the whole work function to free one electron, and only the surplus becomes a stopping voltage, which is why intensity, however high, makes no emission below threshold.");
    completeExp(session.exp,ex.score,explain);
    if(session._pe2Paint)session._pe2Paint();
  };
}

/* ---------- Exp 33 read-only views for the Lab System V2 shell,
   guidance and tests. They only read the bench state; the shipped
   extraction above is unchanged and is what extract runs on the
   fitted metal's recorded rows. calc states only what the bench
   shows openly and what the learner's own work shows: the fitted
   metal, the lamp, the source standing in the beam, the wheel,
   whether this source emits for this metal as the record button
   itself states, whether the panel reads zero, the voltmeter
   range, and the recorded, emitting, no-emission and completed
   counts per metal, with the learner's own extracted values once
   the extraction is open. It never states a hidden work
   function or a stopping voltage still to be found. */
function peExtractBench(b){
  if(!b||!Array.isArray(b.metals))return {ok:false};
  return pe2Extract(pe2Metal(b));
}
function peCalcOf(b){
  const names=["A","B","C"];
  const m=pe2Metal(b),ex=pe2Extract(m),src=LAB_PC.srcs[b.src];
  const per=b.metals.map(function(mm,k){
    const e2=pe2Extract(mm);
    return {k:k,name:names[k],rows:mm.rows.length,em:e2.em.length,
      none:mm.rows.filter(function(r){return r.none;}).length,ok:e2.ok};
  });
  return {ix:b.ix||0,metal:names[b.ix||0],power:!!b.power,src:b.src,
    f:src.f,lam:src.lam,srcAr:src.ar,srcEn:src.en,fwTurn:!!b.fwTurn,
    range:b.range,sel:b.sel,emits:pcEmits(b,src.f),
    currentZero:pcIDisp(b)===0,
    rows:m.rows.length,em:ex.em.length,
    none:m.rows.filter(function(r){return r.none;}).length,
    noneFreqs:m.rows.filter(function(r){return r.none;}).map(function(r){return r.f;}),
    ok:ex.ok,hHat:ex.ok?ex.hHat:null,phiHat:ex.ok?ex.phiHat:null,
    f0Hat:ex.ok?ex.f0Hat:null,
    completed:per.filter(function(x){return x.ok;}).length,per:per};
}
/* The shipped record gate, pure: mirrors, in the shipped order,
   what a press of the record button does at the bench's current
   state, and returns the name of the gate that would refuse it
   (or null when the press lands a recorded row: a stopping
   voltage, or an honest no emission below threshold). It
   computes with the bench state only and names gates only. */
function peGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.fwTurn)return "wheelTurning";
  const src=LAB_PC.srcs[b.src];
  if(!pcEmits(b,src.f))return null;
  if(pcIDisp(b)>0)return "currentNotZero";
  return null;
}

/* ---------- Exp 33 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[33]=buildPeBench;
window.ORB_LAB_33={meta:{id:33,engine:"1.0"},
  mount:function(session){return buildPeBench(session);},
  paintData:function(session){return paintPeData(session);},
  extract:peExtractBench,calc:peCalcOf,gateKey:peGateKey};
