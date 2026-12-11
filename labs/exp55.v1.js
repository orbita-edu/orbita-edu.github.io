/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 55 (the Compton
   effect. The learner picks one of three X-ray sources, A, B
   and C, from the chips above the scene, switches the power by
   tapping the body of the X-ray source in the scene, drags the
   detector arm by hand around the graphite target on the
   printed degree scale (the two step pads and the keyboard
   arrows refine it by 0.1 degree), reads the standing angle in
   the readout window and the Bragg angle of the scattered peak
   on the crystal analyzer panel, and records the angle with
   the scattered wavelength the panel itself computed from its
   own displayed Bragg angle. At least five distinct angles
   spanning at least 1.2 in (1 minus cos theta) unlock the
   extraction: the slope of the through origin line of the
   wavelength shift against (1 minus cos theta) is the
   learner's Compton wavelength, compared with the accepted
   2.426 pm. Completing one source achieves the goal, and each
   source keeps its own preserved rows, table, graph and
   extraction).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 55; it is cached by the
   browser after that first load. The deliberate differences
   from the inline original are text composition only: the
   bench state line (#cmState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new cmStageText, every value still read from the same bench
   state (the completed-sources count it used to compute inside
   paintState is now computed inside cmStageText, so the old
   line was removed as dead), and two scene labels that
   overflowed the scene or ran under a drawn element (the X-ray
   source label above the source body, which ran off the left
   edge of the scene in both languages, and the hint line at
   the bottom of the scene, which ran over the arm step pads
   label) are shortened so they read fully in Arabic and
   English.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[55] = buildCmBench) and publishes
   window.ORB_LAB_55 = { meta: { id: 55, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.

   What stays in index.html on purpose, mirroring the Exp 54
   split: the LAB_DEFS[55] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls cmMakeSamples and reads LAB_CM from here), the
   theory, quiz and numeric content for experiment 55, and the
   fs55 workspace shell, prep contract and prediction, free
   play, sound and Orbi guidance blocks, which read this
   module's functions at run time behind their existing typeof
   guards. Shared primitives that stay in the shell and are
   named here: the platform helpers T, AR, b14Screw,
   b15DarkPanel, feedbackBox, typesetInlineTex,
   renderLabInstructions and completeExp, and the kit graph
   helper labPlot12. No other cm helper is called directly by
   any other experiment's bench (grep proof at build time: zero
   references to LAB_CM, CM_GEOM or any cm function outside
   this module and the LAB_DEFS[55] descriptor across
   index.html and labs/*.js; the cmb helpers of Exp 84 are a
   different bench).
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 55: THE COMPTON EFFECT
   M4 REBUILD (2026-12-06) to the realistic-bench paradigm
   of Experiments 51 and 53. ONE unified workspace: the
   scattering table with its printed degree scale, the
   graphite target and the physical detector arm are drawn
   in one scene together with the scattering-angle readout
   window, and the crystal analyzer panel and the stated
   data card sit in the workspace below it. DIRECT
   MANIPULATION ONLY: the detector arm is dragged by hand
   around the target, its angle is refined with two in-scene
   step pads of 0.1 degree (or the keyboard arrows), and the
   power is switched by tapping the X-ray source body in
   the scene. There is no HTML slider and nothing is typed:
   the recorded angle is the arm angle standing in the
   readout window, and the recorded scattered wavelength is
   the one the analyzer panel itself computes from its own
   displayed Bragg angle.

   SINGLE SOURCE OF TRUTH: CM_GEOM below defines the
   turntable centre, the arm length and every hit rectangle
   exactly once; the scene drawing, the pointer-angle
   conversion and the hit tests all read it, so the drawn
   arm is the measured arm. The physics chain is likewise
   single-sourced: cmLamP gives the true scattered
   wavelength, cmBragg rounds it through the analyzer's own
   0.001 degree Bragg granularity, and cmLamFromBragg turns
   the displayed Bragg angle back into the wavelength the
   panel headline shows and the row records, so the panel,
   the row stamp and the extraction can never disagree.
   The arm follows the dragging hand directly on the
   0.1 degree grid (the eased swing of the slider build is
   gone with the slider: an interaction change only, the
   model, gates and scoring are untouched).

   SAMPLES: the three source wavelengths of the shipped
   generator set LAB_CM.L0set (0.050, 0.060 and 0.071 nm)
   are now three selectable X-ray sources A, B and C on
   the bench, each with its own preserved rows, table,
   graph and extraction; the shipped gates (at least five
   distinct angles spanning at least 1.2 in 1 minus cos
   theta), the through-origin extraction and the scoring
   formula are unchanged, applied per source, and
   completing ONE source satisfies the goal. The measured
   unknown stays the Compton wavelength itself, a universal
   constant, so the extraction compares against the same
   accepted 2.426 pm for every source.
   ============================================================ */
const LAB_CM={LCpm:2.426,DA:0.201,L0set:[0.050,0.060,0.071]};
/* CM_GEOM: the one measurement-geometry definition of
   this bench. The turntable centre and the arm length
   place the degree scale, the arm and the detector head;
   the rectangles are the hit areas of the X-ray source
   body (power) and the two arm step pads. Scene, hit
   tests and the drag conversion all read this. */
const CM_GEOM={cx:150,cy:112,armLen:94,
  src:{x:4,y:94,w:72,h:36},
  padL:{x:16,y:196,w:42,h:26},padR:{x:64,y:196,w:42,h:26}};
function cmLamP(b,th){return b.lam0+0.002426*(1-Math.cos(th*Math.PI/180));}
function cmBragg(b,th){return Math.round(Math.asin(cmLamP(b,th)/(2*LAB_CM.DA))*180/Math.PI*1000)/1000;}
function cmLamFromBragg(thB){return 2*LAB_CM.DA*Math.sin(thB*Math.PI/180);}
function cmMakeSamples(){return LAB_CM.L0set.map(l0=>({lam0:l0,rows:[]}));}
function cmSample(b){return b.samples[b.ix||0];}
function cmMirror(session){const b=session.bench,s=cmSample(b);b.lam0=s.lam0;session.rows=s.rows;}
function cmPanelSVG(b){
  if(!b.power)return b15DarkPanel("CRYSTAL ANALYZER",T("شغّل طاقة المنصة لتشغيل محلل البلورة","Switch the bench power on to run the crystal analyzer"));
  const armA=(b.arm!=null?b.arm:b.ang),thB=cmBragg(b,armA),lam=cmLamFromBragg(thB);
  const sx0=52,sx1=308,lo=b.lam0-0.001,hi=b.lam0+0.0055;
  const xOf=v=>(sx0+(v-lo)/(hi-lo)*(sx1-sx0)).toFixed(1);
  const xU=xOf(b.lam0),xS=xOf(lam);
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة محلل البلورة: تعرض زاوية براج لقمة التشتت والطول الموجي المشتت المحسوب من تباعد المحلل المعلن، وشريط طيف تتحرك فيه قمة التشتت بعيدًا عن قمة المصدر كلما كبرت زاوية ذراع الكاشف الفعلية","The crystal analyzer panel: it displays the Bragg angle of the scattered peak and the scattered wavelength computed from the stated analyzer spacing, with a spectrum strip whose scattered peak moves away from the source peak as the detector arm's actual angle grows")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">CRYSTAL ANALYZER · LiF d = 0.201 nm</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="150" y="95" text-anchor="middle" style="font-size:30px">θB ${thB.toFixed(3)}°</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">λ' ${lam.toFixed(4)}</text>
    <circle cx="68" cy="132" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="136">λ' = 2 d sin θB · nm</text>
    <line x1="${sx0}" y1="166" x2="${sx1}" y2="166" stroke="var(--muted)" stroke-width="1.2"/>
    <path d="M ${(xU-7).toFixed(1)} 166 Q ${xU} 150 ${(+xU+7).toFixed(1)} 166" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
    <path d="M ${(xS-7).toFixed(1)} 166 Q ${xS} 148 ${(+xS+7).toFixed(1)} 166" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
    <text class="ins-num-sm" x="${xU}" y="178" text-anchor="middle">λ0</text>
    <text class="ins-num-sm" x="${xS}" y="178" text-anchor="middle" style="fill:#f59e0b;font-weight:700">λ'</text>
    <text class="ins-lc" x="180" y="190" text-anchor="middle">LC θB = 0.001° · λ' headline 0.0001 nm</text>
  </svg>`;
}
function cmDataSVG(b){
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("بطاقة بيانات المنصة المعلنة: طول موجة المصدر وهدف الجرافيت وتباعد بلورة المحلل","The stated bench data card: the source wavelength, the graphite target and the analyzer crystal spacing")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">STATED BENCH DATA</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="82" text-anchor="middle" style="font-size:24px">λ0 = ${b.lam0.toFixed(3)} nm</text>
    <text class="dig-unit" x="180" y="106" text-anchor="middle" style="font-size:13px">graphite target · analyzer d = 0.201 nm</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">${T("مصدر أشعة سينية وهدف جرافيت","X-ray source and graphite target")}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">${T("زاوية التشتت على تدريج الدرجات: نافذة قراءة 0.1°","Scattering angle on the degree scale: readout window 0.1°")}</text>
  </svg>`;
}
function cmSceneInner(b){
  const G=CM_GEOM,C={x:G.cx,y:G.cy},rad=d=>d*Math.PI/180,th=(b.arm!=null?b.arm:b.ang);
  let scale="";
  for(let a=0;a<=180;a+=5){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?62:66,r2=74;
    scale+=`<line x1="${(C.x+r1*c).toFixed(1)}" y1="${(C.y-r1*s).toFixed(1)}" x2="${(C.x+r2*c).toFixed(1)}" y2="${(C.y-r2*s).toFixed(1)}" class="${a%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%30===0)scale+=`<text class="ins-num-sm" x="${(C.x+86*c).toFixed(1)}" y="${(C.y-86*s+3).toFixed(1)}" text-anchor="middle">${a}</text>`;
  }
  const ex=C.x+G.armLen*Math.cos(rad(th)),ey=C.y-G.armLen*Math.sin(rad(th));
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+17}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:10px;font-weight:700">${label}</text>`;
  return `
   <rect x="228" y="6" width="126" height="42" rx="6" fill="#0b1a21"/>
   <text x="291" y="22" text-anchor="middle" style="fill:#9fd8bb;font-size:8.5px;font-weight:700">SCATTERING ANGLE</text>
   <text x="291" y="40" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:15px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("θ = "+th.toFixed(1)+"°"):"OFF"}</text>
   <rect class="b13-bench" x="0" y="228" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="236" width="360" height="16"/>
   <rect class="b13-body" x="52" y="60" width="252" height="118" rx="14"/>
   <rect class="b13-shade" x="52" y="60" width="252" height="12" rx="14"/>
   ${b14Screw(62,70)}${b14Screw(294,70)}${b14Screw(62,168)}${b14Screw(294,168)}
   <rect class="b13-body" x="8" y="100" width="62" height="24" rx="6"${b.sel==="src"?" stroke=\"var(--amber)\" stroke-width=\"2.2\"":""}/>
   <rect class="b13-shade" x="8" y="100" width="62" height="9" rx="6"/>
   ${b14Screw(17,108)}${b14Screw(61,108)}
   <rect x="30" y="96" width="10" height="32" rx="2" fill="#6b7280" stroke="var(--ink)" stroke-width="1"/>
   <circle cx="74" cy="112" r="3.4" fill="#fde68a" stroke="var(--ink)" stroke-width="1" opacity="${b.power?1:0.25}"/>
   <text class="ins-num-sm" x="39" y="88" text-anchor="middle">${T("مصدر الأشعة (للطاقة)","X-ray source (power)")}</text>
   <rect x="86" y="107" width="26" height="10" rx="3" class="b13-body"/>
   <rect x="90" y="110" width="18" height="4" rx="2" fill="#111827" opacity="0.65"/>
   <line x1="112" y1="112" x2="${C.x}" y2="112" stroke="#fde68a" stroke-width="2.4" opacity="${b.power?0.8:0.12}"/>
   <line x1="${C.x}" y1="112" x2="338" y2="112" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>
   <circle class="b13-body" cx="${C.x}" cy="${C.y}" r="46"/>
   ${scale}
   <rect x="${C.x-9}" y="${C.y-15}" width="18" height="30" fill="#374151" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="${C.x-9}" y="${C.y-15}" width="18" height="8" fill="#4b5563"/>
   <text class="ins-num-sm" x="${C.x}" y="${C.y+34}" text-anchor="middle">${T("هدف الجرافيت","graphite target")}</text>
   <line x1="${C.x}" y1="${C.y}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#fde68a" stroke-width="2.2" opacity="${b.power?0.75:0.12}"/>
   <g transform="rotate(${(-th).toFixed(1)} ${C.x} ${C.y})">
     <rect x="${C.x-58}" y="${C.y-5}" width="160" height="10" rx="5" class="b13-body"${b.sel==="arm"?" stroke=\"var(--amber)\" stroke-width=\"1.6\"":""}/>
     <rect x="${C.x-58}" y="${C.y-5}" width="160" height="4" rx="2" class="b13-shade"/>
     <circle cx="${C.x-52}" cy="${C.y}" r="10" class="b13-body"/>
     <circle cx="${C.x-52}" cy="${C.y}" r="4.5" class="ins-hub"/>
   </g>
   <g transform="translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${(-th).toFixed(1)})">
     <rect class="b13-body" x="-6" y="-12" width="34" height="24" rx="5"${b.sel==="arm"?" stroke=\"var(--amber)\" stroke-width=\"1.8\"":""}/>
     <rect class="b13-shade" x="-6" y="-12" width="34" height="8" rx="5"/>
     ${b14Screw(2,-5)}${b14Screw(20,-5)}
     <rect x="8" y="-8" width="4" height="16" fill="#a5f3fc" opacity="0.8"/>
   </g>
   <circle class="ins-hub" cx="${C.x}" cy="${C.y}" r="4"/>
   <text class="ins-num-sm" x="${ex.toFixed(1)}" y="${(ey<46?ey+30:ey-22).toFixed(1)}" text-anchor="middle">${T("الكاشف والمحلل","detector and analyzer")}</text>
   ${pad(G.padL,"−0.1°",b.sel==="padL")}${pad(G.padR,"+0.1°",b.sel==="padR")}
   <text class="ins-num-sm" x="61" y="188" text-anchor="middle">${T("وسادتا خطوة الذراع","arm step pads")}</text>
   <text class="ins-num-sm" x="180" y="186" text-anchor="middle" style="fill:var(--muted)">${b.power?T("اسحب ذراع الكاشف حول الهدف واضبطها بالوسادتين أو الأسهم","Drag the detector arm around the target, refine with the pads or arrows"):T("شغّل الطاقة بضغط جسم مصدر الأشعة السينية","Switch the power on by tapping the X-ray source body")}</text>`;
}
/* cmStageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the same
   bench state the long state paragraph used to read: the source
   in use with its stated wavelength, the power state, the
   standing arm angle, the recorded rows and their span in
   (1 minus cos theta), and the completed sources. It never
   states a scattered wavelength the analyzer panel is not
   already showing openly. */
function cmStageText(session,b){
  const names=["A","B","C"];
  const rows=cmSample(b).rows;
  const distinct=new Set(rows.map(r=>r.th)).size;
  let span=0;
  if(rows.length){const xs=rows.map(r=>r.x);span=Math.max.apply(null,xs)-Math.min.apply(null,xs);}
  const ok=distinct>=5&&span>=1.2;
  const doneSamples=b.samples.filter(ss=>{const xs=ss.rows.map(r=>r.x);return ss.rows.length>=5&&(Math.max.apply(null,xs)-Math.min.apply(null,xs))>=1.2;}).length;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط جسم مصدر الأشعة السينية في المشهد","the power is off, switch it on by tapping the body of the X-ray source in the scene")
    :ok?T("الاستخراج مكتمل والإنهاء من لوحته","the extraction is complete, finishing from its panel")
    :T("سحب ذراع الكاشف إلى زوايا التشتت وتسجيل الصفوف","dragging the detector arm to the scattering angles and recording the rows");
  const rec=T("سجّلت: مصدر ","Recorded: source ")+names[b.ix||0]
    +T(" · زوايا مختلفة "," · distinct angles ")+distinct+T(" من "," of ")+5
    +T(" · امتداد (1 ناقص cos θ) "," · span of (1 minus cos θ) ")+span.toFixed(2)+T(" من "," of ")+"1.2"
    +T(" · مصادر مكتملة "," · completed sources ")+doneSamples+T(" من 3"," of 3");
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط جسم مصدر الأشعة السينية في المشهد لتشغيل الطاقة","tap the body of the X-ray source in the scene to switch the power on")
    :ok?T("افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها","open the graph and extraction panel, read your result, and press the finish button in it")
    :T("اسحب ذراع الكاشف بيدك إلى زاوية تشتت، واضبطها بوسادتي الخطوة، واقرأ زاوية براج على المحلل ثم سجّل الزاوية","drag the detector arm by hand to a scattering angle, refine it with the step pads, read the Bragg angle on the analyzer, then record the angle");
  return T("الخطوة: ","Step: ")+step
    +"\n"+rec+T(" · زاوية الذراع الواقفة "," · standing arm angle ")+(b.arm!=null?b.arm:b.ang).toFixed(1)+"°"
      +" · λ0 = "+b.lam0.toFixed(3)+" nm"
    +"\n"+T("التالي: ","Next: ")+next;
}

function buildCmBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one drawn source wavelength and one shared
     row list) into the samples shape: the saved wavelength
     is one of the generator's own set, so its sample keeps
     the saved rows, and the other two sources start fresh,
     so every session offers three sources. */
  if(!Array.isArray(b.samples)){
    let ix=LAB_CM.L0set.indexOf(b.lam0);
    if(ix<0)ix=0;
    b.samples=cmMakeSamples();
    b.samples[ix].rows=session.rows||[];
    b.ix=ix;b.tblOpen=false;b.sel="arm";
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="arm";
  if(b.arm==null)b.arm=b.ang;
  cmMirror(session);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cmState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" data-source="0"></button>
     <button type="button" class="lab-chip" data-source="1"></button>
     <button type="button" class="lab-chip" data-source="2"></button>
     <span class="lab-chip" id="cmStat"></span>
   </div>
   <div class="lab-scene" id="cmScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منصة تشتت كومبتون: اضغط جسم مصدر الأشعة السينية لتبديل الطاقة، واسحب ذراع الكاشف بيدك حول هدف الجرافيت حتى تقف عند زاوية التشتت التي تريدها على تدريج الدرجات، واضبط الزاوية بوسادتي خطوة الذراع أسفل المشهد أو بأسهم لوحة المفاتيح عُشر درجة في كل ضغطة، واقرأ الزاوية الواقفة في نافذة القراءة","The Compton scattering workspace: tap the body of the X-ray source to switch the power, drag the detector arm by hand around the graphite target until it stands at the scattering angle you want on the degree scale, refine the angle with the two arm step pads at the bottom of the scene or with the keyboard arrows, a tenth of a degree per press, and read the standing angle in the readout window")}"><svg id="cm2Svg" viewBox="0 0 360 252" role="img" aria-label="${T("منصة تشتت كومبتون واقعية من الأعلى: مصدر أشعة سينية محمي بالرصاص وموجّه شعاع وهدف جرافيت عند مركز طاولة دوارة على تدريج درجات مطبوع وذراع كاشف فيزيائية بثقل موازنة تحمل محلل البلورة ونافذة قراءة رقمية ووسادتا خطوة","A realistic Compton scattering bench from above: a lead shielded X-ray source, a beam collimator and a graphite target at the centre of a turntable on a printed degree scale, a physical detector arm with a counterweight carrying the crystal analyzer, a digital readout window and two step pads")}"></svg></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="cmPanel"></div>
     <div id="cmData"></div>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="cmTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cmRec" style="flex:1;min-height:52px">${T("تسجيل هذه الزاوية (زاوية الذراع الواقفة والطول الموجي المشتت والانزياح)","Record this angle (the standing arm angle, the scattered wavelength and the shift)")}</button>
   </div>
   <p class="small lab-hint" id="cmHint"></p>
   <div id="cmTblPanel" style="display:none"></div>
   <div id="cmDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cmHint");
  const svg=q("#cm2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=cmSceneInner(b);};
  const paintPanels=()=>{
    const pn=q("#cmPanel");if(pn)pn.innerHTML=cmPanelSVG(b);
    const dt=q("#cmData");if(dt)dt.innerHTML=cmDataSVG(b);
  };
  const paintState=()=>{
    const tb=q("#cmTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const st=q("#cmStat");
    if(st)st.textContent=T("زوايا مسجلة لهذا المصدر: "+AR(session.rows.length),"Angles recorded for this source: "+session.rows.length);
    stage.querySelectorAll("[data-source]").forEach(ch=>{
      const ix=+ch.dataset.source,ss=b.samples[ix];
      const xs=ss.rows.map(r=>r.x);
      const dn=ss.rows.length>=5&&(Math.max.apply(null,xs)-Math.min.apply(null,xs))>=1.2;
      ch.textContent=T("المصدر ","Source ")+sampleNames[ix]+" · λ0 = "+ss.lam0.toFixed(3)+" nm"+(dn?T("، مكتمل"," , complete"):"");
      ch.classList.toggle("on",(b.ix||0)===ix);
      ch.classList.toggle("done",dn);
    });
    const stx=q("#cmState");
    if(stx)stx.textContent=cmStageText(session,b);
  };
  const paintAll=()=>{paintScene();paintPanels();paintState();paintCmData(session);};
  session._cm2Paint=paintAll;
  const fitSource=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;cmMirror(session);
    paintAll();
    const ss=cmSample(b);
    hint.textContent=T("ركّبت مصدر الأشعة السينية ","You fitted X-ray source ")+sampleNames[ix]+T(" بطوله الموجي المعلن "," with its stated wavelength ")+"λ0 = "+ss.lam0.toFixed(3)+" nm"+T(": زواياه المسجلة "," : its recorded angles are ")+ss.rows.length+T("، محفوظة كما تركتها. بيانات المصادر الأخرى محفوظة كما هي ولا تتداخل أبدًا، والانزياح عند كل زاوية لا يعتمد على المصدر بل على الزاوية وحدها."," , preserved exactly as you left them. The data of the other sources are preserved exactly as they are and never mix, and the shift at each angle does not depend on the source but on the angle alone.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cmTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cmTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  stage.querySelectorAll("[data-source]").forEach(ch=>{ch.onclick=()=>fitSource(+ch.dataset.source);});
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown
     themselves: the source body toggles the power, and each
     arm step pad tap steps the arm by exactly 0.1 degree at
     pointerdown. The arm drag carries its pointer id, ends
     at pointerup or pointercancel, and is never cancelled
     by a pointermove that reports no button held. The arm
     angle is converted through the one CM_GEOM definition
     the scene itself is drawn from, and the arm follows the
     hand directly: b.arm and b.ang are the one standing
     angle the readout window, the analyzer panel and the
     record all read. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintPanels();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/360,r.height/252);
    const ox=(r.width-360*sc)/2,oy=(r.height-252*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const ptrAng=p=>{
    let a=Math.atan2(-(p.y-CM_GEOM.cy),p.x-CM_GEOM.cx)*180/Math.PI;
    if(a<0)a=(p.x>=CM_GEOM.cx)?0:180;
    return a;
  };
  const setAng=a=>{const v=Math.max(20,Math.min(165,Math.round(a*10)/10));b.ang=v;b.arm=v;};
  const stepPad=(dir,sel)=>{
    b.sel=sel;
    setAng((b.arm!=null?b.arm:b.ang)+dir*0.1);
    const sceneBox=q("#cmScene");if(sceneBox)sceneBox.focus();
    paintAll();
    hint.textContent=T("خطوة ذراع: زاوية التشتت الواقفة الآن ","Arm step: the standing scattering angle is now ")+(b.arm).toFixed(1)+"°"+T(" في نافذة القراءة، ولوحة المحلل تتبعها بزاوية براجها وطولها الموجي. تابع بوسادتي الخطوة ±0.1° أو بأسهم لوحة المفاتيح حتى تقف الزاوية على القيمة التي تريدها بالضبط."," in the readout window, and the analyzer panel follows it with its Bragg angle and wavelength. Continue with the ±0.1° step pads or the keyboard arrows until the angle stands exactly on the value you want.");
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
    if(inRect(p,CM_GEOM.padL)){stepPad(-1,"padL");return;}
    if(inRect(p,CM_GEOM.padR)){stepPad(1,"padR");return;}
    if(inRect(p,CM_GEOM.src)){
      b.sel="src";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: نافذة القراءة ولوحة المحلل حيّتان، ويمكنك سحب الذراع والتسجيل.","The bench is on: the readout window and the analyzer panel are live, and you can drag the arm and record.")
        :T("أُطفئت المنصة: لوحة المحلل مظلمة والتسجيل مرفوض حتى تعيد تشغيلها بضغط جسم المصدر. زواياك المسجلة محفوظة كما هي.","The bench is off: the analyzer panel is dark and recording is refused until you switch it back on by tapping the source body. Your recorded angles are kept as they are.");
      paintAll();
      return;
    }
    const distC=Math.hypot(p.x-CM_GEOM.cx,p.y-CM_GEOM.cy);
    const thA=(b.arm!=null?b.arm:b.ang);
    const ex=CM_GEOM.cx+CM_GEOM.armLen*Math.cos(thA*Math.PI/180),ey=CM_GEOM.cy-CM_GEOM.armLen*Math.sin(thA*Math.PI/180);
    const distHead=Math.hypot(p.x-ex,p.y-ey);
    let dAng=ptrAng(p)-thA;if(dAng>180)dAng-=360;else if(dAng<-180)dAng+=360;
    if((distC>=26&&distC<=124&&Math.abs(dAng)<=12)||distHead<=24){
      /* The arm keeps its grab offset in angle (dAng, already
         computed above), so grabbing it off its standing angle
         never snaps it (Round 5 drag audit). */
      drag={role:"arm",pid:e.pointerId,off:dAng};
      b.sel="arm";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#cmScene");if(sceneBox)sceneBox.focus();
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
  const sceneBox=q("#cmScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    b.sel="arm";
    setAng((b.arm!=null?b.arm:b.ang)+(up?0.1:-0.1));
    paintAll();
  });
  q("#cmRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط جسم مصدر الأشعة السينية في المشهد أولًا، فمن غير طاقة لوحة المحلل مظلمة ولا تسجيل.","The power is off: switch it on by tapping the body of the X-ray source in the scene first; with no power the analyzer panel is dark and recording is disabled.");return;}
    const thA=b.arm,thB=cmBragg(b,thA),lam=cmLamFromBragg(thB);
    const row={th:thA,lam:lam,shift:lam-b.lam0,x:1-Math.cos(thA*Math.PI/180)};
    const ix=session.rows.findIndex(r=>Math.abs(r.th-row.th)<1e-9);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.th-y.th);
    paintAll();
    hint.textContent=T("سُجّلت الزاوية في جدول هذا المصدر بطولها الموجي المشتت وانزياحها. اسحب الذراع بيدك إلى الزاوية التالية وكرر.","Angle recorded in the table of this source with its scattered wavelength and shift. Drag the arm by hand to the next angle and repeat.");
  };
  paintAll();
}
function paintCmData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cmTblPanel"),pD=stage.querySelector("#cmDataBelow");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  if(!Array.isArray(b.samples))return;
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول مصدر الأشعة السينية ","Table of X-ray source ")}<b>Source ${sampleNames[b.ix||0]}</b>${T(" بطوله الموجي المعلن "," with its stated wavelength ")}<b dir="ltr">λ0 = ${b.lam0.toFixed(3)} nm</b>${T(". كل صف يُختم بزاوية الذراع الواقفة نفسها في نافذة القراءة على شبكتها من 0.1 درجة لحظة التسجيل، وطوله الموجي المشتت هو الذي حسبته لوحة المحلل من زاوية براجها المعروضة."," . Every row is stamped with the arm angle itself standing in the readout window on its 0.1 degree grid at the moment of recording, and its scattered wavelength is the one the analyzer panel computed from its own displayed Bragg angle.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذا المصدر: شغّل الطاقة بضغط جسم المصدر، واسحب ذراع الكاشف بيدك إلى زاوية التشتت، واقرأ زاوية براج على لوحة المحلل، وسجّل الصف.","No rows yet for this source: switch the power on by tapping the source body, drag the detector arm by hand to the scattering angle, read the Bragg angle on the analyzer panel, and record the row.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.th.toFixed(1)}°</td><td dir="ltr">${r.lam.toFixed(4)}</td><td dir="ltr">${(r.shift*1000).toFixed(2)}</td><td dir="ltr">${r.x.toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("زاوية التشتت θ (درجة)","Scattering angle θ (deg)")}</th><th>${T("الطول الموجي المشتت λ' (nm)","Scattered wavelength λ' (nm)")}</th><th>${T("الانزياح Δλ (pm)","Shift Δλ (pm)")}</th><th>${T("1 ناقص cos θ","1 minus cos θ")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);if(session._cm2Paint)session._cm2Paint();};});
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Source ${sampleNames[b.ix||0]}${T(" : انزياح الطول الموجي مقابل واحد ناقص جيب تمام زاوية التشتت، وخط المطابقة المار بنقطة الأصل"," : the wavelength shift against one minus the cosine of the scattering angle, and the fit line through the origin")}</h3>`;
  const distinct=new Set(rows.map(r=>r.th)).size;
  let span=0;
  if(rows.length){const xs=rows.map(r=>r.x);span=Math.max.apply(null,xs)-Math.min.apply(null,xs);}
  if(distinct<5||span<1.2){
    const miss=[];
    if(distinct<5)miss.push(T("زوايا مختلفة مسجلة: "+AR(distinct)+" من "+AR(5),"distinct recorded angles: "+distinct+" of 5"));
    if(span<1.2)miss.push(T("امتداد (1 ناقص cos θ) لا يقل عن 1.2: امتدادك الآن "+AR(span.toFixed(2))+"، فأضف زاوية كبيرة قرب 150° وزاوية صغيرة قرب 30°","a span of (1 minus cos θ) of at least 1.2: your span is now "+span.toFixed(2)+", so add a large angle near 150 degrees and a small angle near 30 degrees"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل بيانات هذا المصدر. الناقص الآن: ","The graph and extraction unlock when the data of this source is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const pts=rows.map(r=>({x:r.x,y:r.shift*1000}));
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.x*p.y;sxx+=p.x*p.x;});
  if(!(sxx>0)){
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي صف غير منطقي وقِس من جديد.","The current readings do not give a usable extraction line. Review the table, delete any row that looks wrong, and measure again.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  const slope=sxy/sxx,fit={slope:slope,inter:0};
  const err=Math.abs(slope-LAB_CM.LCpm)/LAB_CM.LCpm*100;
  const score=Math.max(0,Math.min(100,Math.round(100-err)));
  let html=labPlot12(pts,{prefix:"cmG",aria:T("رسم انزياح الطول الموجي مقابل واحد ناقص جيب تمام زاوية التشتت من قراءاتك مع خط المطابقة المار بنقطة الأصل","Graph of the wavelength shift against one minus the cosine of the scattering angle from your readings, with the fit line through the origin"),xTitle:T("1 ناقص cos θ","1 minus cos θ"),yTitle:T("الانزياح Δλ (pm)","Shift Δλ (pm)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1),fit:fit});
  html+=`<p class="lab-eq" dir="ltr">Δλ = ${slope.toFixed(3)} · (1 − cos θ) pm</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل بأرقامك: مجموع (x × Δλ) لكل صفوفك","Slope step with your numbers: the sum of (x × Δλ) over your rows")}</span><b dir="ltr">Σ x·Δλ = ${sxy.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة الميل بأرقامك: مجموع مربعات x لكل صفوفك","Slope step with your numbers: the sum of x² over your rows")}</span><b dir="ltr">Σ x² = ${sxx.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("الميل = مجموع (x × Δλ) ÷ مجموع مربعات x، لخط يمر بنقطة الأصل لأن الانزياح يختفي عند زاوية صفر","Slope = Σ (x × Δλ) ÷ Σ x², for a line through the origin because the shift vanishes at zero angle")}</span><b dir="ltr">${sxy.toFixed(3)} ÷ ${sxx.toFixed(3)} = ${slope.toFixed(3)} pm</b></div>
     <div class="lab-xrow"><span>${T("ميل خطك: طول موجة كومبتون الذي قسته","Slope of your line: your measured Compton wavelength")}</span><b dir="ltr">${slope.toFixed(3)} pm</b></div>
     <div class="lab-xrow"><span>${T("طول موجة كومبتون المقبول","Accepted Compton wavelength")}</span><b dir="ltr">2.426 pm (0.002426 nm)</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${err.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("تقاطع خطك مع المحور: صفر تمامًا، لأن خط الاستخراج يمر بنقطة الأصل فلا انزياح بلا تشتت","Intercept of your line: exactly zero, because the extraction line passes through the origin, for there is no shift without scattering")}</span><b dir="ltr">0.000 pm</b></div>
   </div>
   <button class="btn primary block" id="cmFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const xs2=ss.rows.map(r=>r.x);
    const dn2=ss.rows.length>=5&&(Math.max.apply(null,xs2)-Math.min.apply(null,xs2))>=1.2;
    return "Source "+sampleNames[i2]+": "+(dn2?T("مكتمل","complete"):T("زوايا ","angles ")+ss.rows.length+"/5");
  }).join(T(" · "," · "));
  html+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المصادر: ","Sources progress: ")}${sumLine}</p>`;
  pD.innerHTML=out+html;
  const fb=pD.querySelector("#cmFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أعدت تجربة كومبتون بنفسك على المصدر "+sampleNames[b.ix||0]+": سحبت ذراع الكاشف بيدك إلى زاوية التشتت على تدريج الدرجات عند "+AR(distinct)+" زوايا مختلفة، وعند كل زاوية قرأت زاوية براج لقمة التشتت على محلل البلورة وحسبت المنصة طولك الموجي المشتت من تباعد المحلل المعلن، فحصلت على الانزياح عند كل زاوية من أرقامك أنت. ورسم الانزياح مقابل (1 ناقص جيب تمام الزاوية) استقام على خط مار بنقطة الأصل ميله مجموع (x × الانزياح) على مجموع مربعات x من صفوفك، فجاء "+AR(slope.toFixed(3))+" بيكومتر، وهو طول موجة كومبتون الذي قسته، مقابل المقبول 2.426 بيكومتر (0.002426 نانومتر)، بنسبة خطأ "+AR(err.toFixed(1))+"٪، وتقاطعه صفر تمامًا لأن الانزياح يختفي حين لا تشتت. الدرس: الانزياح يعتمد على زاوية التشتت وحدها، لا على المادة ولا على الطول الموجي الأصلي، لأنه بصمة تصادم جسيم بجسيم: فوتون له زخم يرتد عن إلكترون شبه حر فيسلّمه جزءًا من طاقته.",
      "You repeated the Compton experiment yourself on source "+sampleNames[b.ix||0]+": you dragged the detector arm by hand to the scattering angle on the degree scale at "+distinct+" different angles, and at each angle you read the Bragg angle of the scattered peak on the crystal analyzer and the bench computed your scattered wavelength from the stated analyzer spacing, so the shift at every angle came from your own numbers. Your graph of the shift against (1 minus cos of the angle) straightened onto a line through the origin whose slope is the sum of (x times shift) over the sum of x squared from your own rows, coming out as "+slope.toFixed(3)+" picometres, your measured Compton wavelength, against the accepted 2.426 picometres (0.002426 nm), a percentage error of "+err.toFixed(1)+"%, and its intercept is exactly zero because the shift vanishes when there is no scattering. The lesson: the shift depends on the scattering angle alone, not on the material and not on the original wavelength, because it is the signature of a particle hitting a particle: a photon carrying momentum rebounds from a nearly free electron and hands it part of its energy.");
    completeExp(session.exp,score,explain);
    if(session._cm2Paint)session._cm2Paint();
  };
}

/* ---------- Exp 55 pure views (Lab System V2) ----------
   Read-only mirrors of the shipped record handler and the
   shipped extraction in paintCmData above (same rows, same
   distinct-angle and span gates, same through origin sums,
   same slope, error and score arithmetic, same gate order),
   for the workspace rail, the Orbi guidance strip, the sound
   block and tests. They name gates and state only. */
function cmExtractBench(b){
  const names=["A","B","C"];
  const smp=cmSample(b),rows=smp.rows;
  const distinct=new Set(rows.map(r=>r.th)).size;
  let span=0;
  if(rows.length){const xs=rows.map(r=>r.x);span=Math.max.apply(null,xs)-Math.min.apply(null,xs);}
  if(distinct<5||span<1.2)
    return {ok:false,done:distinct,rows:rows.length,span:span,ix:b.ix||0,sampleName:names[b.ix||0],lam0:smp.lam0};
  const pts=rows.map(r=>({x:r.x,y:r.shift*1000}));
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.x*p.y;sxx+=p.x*p.x;});
  if(!(sxx>0))
    return {ok:false,done:distinct,rows:rows.length,span:span,ix:b.ix||0,sampleName:names[b.ix||0],lam0:smp.lam0};
  const slope=sxy/sxx;
  const err=Math.abs(slope-LAB_CM.LCpm)/LAB_CM.LCpm*100;
  const score=Math.max(0,Math.min(100,Math.round(100-err)));
  return {ok:true,done:distinct,rows:rows.length,span:span,ix:b.ix||0,sampleName:names[b.ix||0],lam0:smp.lam0,
    slope:slope,err:err,score:score};
}
function cmCalcOf(b){
  const names=["A","B","C"];
  const ex=cmExtractBench(b);
  const smp=cmSample(b);
  const perSample=b.samples.map((ss,i2)=>{
    const xs=ss.rows.map(r=>r.x);
    const sp=ss.rows.length?Math.max.apply(null,xs)-Math.min.apply(null,xs):0;
    return {name:names[i2],lam0:ss.lam0,rows:ss.rows.length,span:sp,
      complete:ss.rows.length>=5&&sp>=1.2,
      current:i2===(b.ix||0)};
  });
  const ang=(b.arm!=null?b.arm:b.ang);
  const thB=b.power?cmBragg(b,ang):null;
  return {ix:b.ix||0,sampleName:names[b.ix||0],
    power:!!b.power,lam0:smp.lam0,ang:ang,
    thetaB:thB,lamPrime:thB!=null?cmLamFromBragg(thB):null,
    rows:smp.rows.length,distinct:ex.done,span:ex.span,
    minRows:5,minSpan:1.2,
    ok:ex.ok,slope:ex.ok?ex.slope:null,err:ex.ok?ex.err:null,
    doneSamples:perSample.filter(x=>x.complete).length,
    perSample:perSample};
}
/* The shipped record gate, pure: it mirrors what a press of
   the record button does at the bench's current state, and
   returns the name of the gate that would refuse it (or null
   when the press lands). */
function cmGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  return null;
}

/* ---------- Exp 55 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[55]=buildCmBench;
window.ORB_LAB_55={meta:{id:55,engine:"1.0"},
  mount:function(session){return buildCmBench(session);},
  paintData:function(session){return paintCmData(session);},
  extract:cmExtractBench,calc:cmCalcOf,gateKey:cmGateKey};
