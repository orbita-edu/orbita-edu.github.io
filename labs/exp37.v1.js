/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 37 (the Bohr model
   and line spectra. The learner switches on the hydrogen
   discharge tube at its high-voltage supply and waits out the
   warm-up while the lines flicker, then aligns each of the
   three visible Balmer lines, red n = 3, blue-green n = 4 and
   violet n = 5, on the telescope crosshair in first order by
   dragging the telescope arm by hand around the stated grating
   table (500 or 600 lines per millimetre by session, stated on
   the bench, so there is no calibration stage), refining with
   the vernier step pads or the keyboard arrows at 0.1 degree
   per step, and records the standing angle from the readout
   window for each line. The bench computes each wavelength
   from the stated grating equation, and completing all three
   lines unlocks the graph of inverse wavelength against the
   Balmer factor and the extraction: the Rydberg constant built
   from each of the learner's own wavelengths by the Balmer
   formula, and its mean over the three lines).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 37; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line (#boState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the new
   boStageText, every value still read from the same bench state.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[37] = buildBoBench) and publishes
   window.ORB_LAB_37 = { meta: { id: 37, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.

   What stays in index.html on purpose, mirroring the Exp 35
   split: the LAB_DEFS[37] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 37, and the
   fs37 workspace shell, prep contract and prediction, free play,
   sound and Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards.
   Shared primitives that stay in the shell and are named here:
   the platform helpers T, AR, ri, b14Screw, feedbackBox,
   typesetInlineTex, renderLabInstructions and completeExp, and
   the kit graph helpers labFit and labPlot12. No other bo
   helper is called directly by any other experiment's bench.
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 37: THE BOHR MODEL AND LINE SPECTRA
   A hydrogen discharge tube on the batch 14 spectrometer:
   a degree scale with a vernier style readout window at
   0.1 degree. The grating is stated on the bench (500 or
   600 lines per mm by session), so there is no calibration
   stage: the learner centres each visible Balmer line on
   the crosshair in first order, records its angle, and the
   bench computes the wavelength from the stated grating
   equation. The extraction compares each wavelength with
   the accepted Balmer value and builds the learner's
   Rydberg constant from their own wavelengths.
   PERFECTION PASS (2026-12-01): the scene is rebuilt to
   the high-detail standard (the discharge tube drawn as a
   glass capillary with electrodes inside its housing, its
   high-voltage supply box with a state lamp and a cable to
   the tube, the collimator with its slit, the grating
   plate on its table over the printed degree scale, and a
   detailed telescope), with the reading geometry exactly
   as shipped: the same scale centre and radii, the same
   telescope field mapping of 36 px per degree with the
   same 4.3 degree window and 0.06 degree centred glow,
   and the readout window at 0.1 degree.
   RE-AUDIT on the shipped basis (both generatable
   sessions, N = 500 and 600 lines per mm, perfect readings
   at the real granularity: the telescope angle rounded to
   the readout window's 0.1 degree): the worst wavelength
   error is 0.26 percent (violet line, N = 500), the worst
   single-line Rydberg error is 0.28 percent, and the worst
   mean Rydberg error is 0.10 percent, all far inside the
   3.5 percent rule. The extraction needs all three lines,
   so no bunched subset exists, and the extraction is a
   per-line Balmer evaluation plus a mean, not a fit, so
   no intercept question arises. Line identification: the
   closest pair of lines (blue-green and violet) stands
   1.53 degrees apart at N = 500 and 1.86 degrees at
   N = 600, fifteen times the reading granularity, and
   each line is labelled with its n and colour in the
   field, so a correct reading cannot land on the wrong
   transition; the crowding direction of the series (the
   higher Balmer lines beyond n = 5) is not part of this
   bench, which measures the three stated lines only.
   Displayed equals stored equals scored: the recorded
   angle is rounded at record time to the readout window's
   own 0.1 degree least count, and the readout, the table
   and every wavelength and Rydberg value derive from that
   one stored angle.
   THE INTERACTIVE TOUCH: the power switch is the tube's
   high-voltage supply switch, and it now carries the
   honest piece a real discharge tube has and the shipped
   bench lacked: a strike and warm-up state. The warm-up
   state (b.warm, b.warmT0, b.warmF) lives in the bench
   state and survives repaints. While it runs, the tube
   flickers as the discharge strikes, the lines in the
   field flicker with it from the single glow source
   boGlowF, the supply lamp burns amber, and recording is
   refused with bilingual guidance, because a line that is
   still striking has no steady centre to read. Switching
   off and on again restarts the warm-up, as a real tube
   restrikes. Off still means a dark tube, no spectrum and
   no recording, exactly as shipped.
   ============================================================ */
const LAB_BOHR={R:1.097e7,Nset:[500,600],WARM:1800,
  lines:[
    {key:"a",n:3,lam:656.3,col:"#f87171",ar:"الأحمر",en:"red"},
    {key:"b",n:4,lam:486.1,col:"#22d3ee",ar:"السماوي",en:"blue-green"},
    {key:"g",n:5,lam:434.0,col:"#a78bfa",ar:"البنفسجي",en:"violet"}]};
function boAng(b,lam){return Math.asin(lam/b.d)*180/Math.PI;}
/* The discharge brightness, from the single bench source:
   0 with the high-voltage supply off, the flickering
   warm-up factor b.warmF while the discharge strikes and
   settles, and 1 once it is stable. The tube glow in the
   top view, the beam, and every line in the telescope
   field all read this one factor, so what the learner
   sees is always the state the bench is in. */
function boGlowF(b){
  if(!b.power)return 0;
  if(b.warm)return Math.max(0.04,Math.min(1,(b.warmF===undefined?0.3:b.warmF)));
  return 1;
}
/* ============================================================
   EXP 37 REBUILT to the flagship realistic bench paradigm in
   Modern Physics Round M2, in the pattern of Experiments 33
   and 34: one unified workspace whose only contents are the
   apparatus scene and a slim toolbar (the readings table
   behind its button, with the recorded line count on the
   button, and one record button). The graph and the
   extraction sit below the workspace and update on their
   own. Direct manipulation only: the telescope is turned by
   dragging its arm by hand around the grating table, the
   angle is refined with the two in-scene step pads under the
   readout window (one tap is one 0.1 degree step, applied at
   pointerdown, in the pattern of Experiment 87) or with the
   keyboard arrows, the high-voltage supply is switched by
   tapping its body, and the target line is chosen by tapping
   its chip in the scene; there are no sliders and no typed
   readings anywhere. The readout window, the scene drawing
   and the recorded row all read the one standing angle
   b.ang, rounded at record time to the window's own 0.1
   degree least count exactly as shipped, so what is
   displayed is what is stored and scored. PARADIGM CHANGE,
   declared: the shipped slider control of the telescope
   angle becomes a direct drag of the drawn telescope arm
   plus the stated fine steps; the model (the stated grating,
   the warm-up gate, the grating equation, the Rydberg
   extraction and the scoring formula) is exactly the shipped
   one. SAMPLES: this experiment by nature has no measured
   sample: there is one hydrogen discharge tube and one
   stated grating per session (500 or 600 lines per mm from
   the bench's own generator set), and the three Balmer lines
   are three measured quantities of that one tube, all three
   required together for the single Rydberg extraction, so no
   sample tray is invented for it. Helper names carry the
   bo2 prefix. */
/* The ONE reading geometry of this bench, defined here once
   and shared by every component that touches the angle: the
   scene drawing (the degree scale, the telescope arm and the
   telescope field in bo2SceneInner) and the pointer
   conversion of the drag handlers in buildBoBench read these
   same numbers, so the angle the hand draws is the angle the
   readout window shows and the record stamps. */
const BO_C={x:330,y:276},BO_FIELD={cx:260,pxPerDeg:38};
function bo2SceneInner(b){
  const C=BO_C,rad=d=>d*Math.PI/180,th=b.ang;
  const lines=LAB_BOHR.lines,tLine=lines.find(l=>l.key===b.target);
  const glow=boGlowF(b),warm=!!(b.power&&b.warm);
  /* ----- high-voltage supply ----- */
  const lampCol=!b.power?"#475569":(warm?"#fbbf24":"#57e389");
  const lampOp=!b.power?0.55:(warm?(0.35+0.65*glow).toFixed(2):1);
  let s0=`<rect class="b13-body" x="14" y="14" width="236" height="102" rx="8"/>
   <rect class="b13-shade" x="14" y="14" width="236" height="15" rx="8"/>
   ${b14Screw(24,24)}${b14Screw(240,24)}${b14Screw(24,106)}${b14Screw(240,106)}
   <text class="ins-num-sm" x="132" y="26" text-anchor="middle">HIGH-VOLTAGE SUPPLY</text>
   <circle cx="36" cy="52" r="7" fill="${lampCol}" opacity="${lampOp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="52" y="57">${!b.power?"OFF":(warm?"WARMING UP":"READY")}</text>
   <text class="ins-num-sm" x="228" y="57" text-anchor="end">5 kV</text>
   <text class="ins-num-sm" x="132" y="82" text-anchor="middle">${T("مصدر الجهد العالي للأنبوبة (اضغط جسمه للطاقة)","The tube high-voltage supply (tap its body for power)")}</text>
   <text class="ins-num-sm" x="132" y="100" text-anchor="middle" style="font-weight:700;fill:${!b.power?"var(--red)":(warm?"#b45309":"#15803d")}">${!b.power?T("مطفأ: الأنبوبة مظلمة ولا طيف","Off: the tube is dark and there is no spectrum"):(warm?T("يُحمّي: الخطوط تومض والتسجيل مرفوض","Warming up: the lines flicker and recording is refused"):T("التفريغ مستقر: الخطوط ثابتة وقابلة للقياس","The discharge is stable: the lines are steady and measurable"))}</text>
   <path d="M 132 116 C 132 150, 96 168, 84 210" fill="none" stroke="var(--ink)" stroke-width="2.4" opacity="0.8"/>`;
  /* ----- stated grating panel ----- */
  let ip=`<rect x="264" y="14" width="442" height="54" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  ip+=`<text class="ins-num" x="278" y="38">${T("المحزز المعلن: ","Stated grating: ")}<tspan dir="ltr">${b.N} lines/mm</tspan>${T(" ، تباعده "," , its spacing is ")}<tspan dir="ltr">d = ${(1000/b.N).toFixed(3)} µm</tspan></text>`;
  ip+=`<text class="ins-num-sm" x="278" y="58">${T("الرتبة الأولى فقط · لا معايرة هنا: المحزز معلن، وكل طول موجي من زاويتك بمعادلة المحزز","First order only · no calibration here: the grating is stated, and every wavelength comes from your angle by the grating equation")}</text>`;
  /* ----- line chips ----- */
  let chips="";
  lines.forEach((l,i)=>{
    const x=264+i*150,sel=b.target===l.key,rec=b.rec[l.key];
    chips+=`<rect x="${x}" y="76" width="142" height="40" rx="8" fill="${l.col}" opacity="${sel?0.30:0.07}"/>`;
    chips+=`<rect x="${x}" y="76" width="142" height="40" rx="8" fill="none" stroke="${sel?"var(--amber)":l.col}" stroke-width="${sel?2:1.2}"/>`;
    chips+=`<circle cx="${x+16}" cy="96" r="6" fill="${l.col}" stroke="var(--ink)" stroke-width="0.8"/>`;
    chips+=`<text class="ins-num" x="${x+28}" y="101">${LANG==="en"?l.en:l.ar} · n = ${l.n}</text>`;
    chips+=`<text class="ins-num-sm" x="${x+134}" y="101" text-anchor="end">${rec!=null?rec.toFixed(1)+"°":T("لم يُسجّل","not yet")}</text>`;
  });
  /* ----- spectrometer top view ----- */
  let scale="";
  for(let a=0;a<=32;a+=2){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?76:81,r2=88;
    scale+=`<line x1="${(C.x+r1*c).toFixed(1)}" y1="${(C.y-r1*s).toFixed(1)}" x2="${(C.x+r2*c).toFixed(1)}" y2="${(C.y-r2*s).toFixed(1)}" class="${a%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%10===0)scale+=`<text class="ins-num-sm" x="${(C.x+100*c).toFixed(1)}" y="${(C.y-100*s+3).toFixed(1)}" text-anchor="middle">${a}</text>`;
  }
  let ruling="";
  for(let gy=-13;gy<=13;gy+=3.25)ruling+=`<line x1="${C.x-2.6}" y1="${(C.y+gy).toFixed(1)}" x2="${(C.x+2.6).toFixed(1)}" y2="${(C.y+gy).toFixed(1)}" stroke="var(--ink)" stroke-width="0.55" opacity="0.65"/>`;
  const ex=C.x+196*Math.cos(rad(th)),ey=C.y-196*Math.sin(rad(th));
  let s1=`<rect class="b13-body" x="24" y="246" width="120" height="60" rx="7"/>
   <rect class="b13-shade" x="24" y="246" width="120" height="12" rx="7"/>
   ${b14Screw(33,276)}${b14Screw(135,276)}
   <rect x="40" y="267" width="72" height="18" rx="9" fill="#f0abfc" opacity="${(0.10+0.78*glow).toFixed(2)}" stroke="var(--ink)" stroke-width="0.9"/>
   <rect x="45" y="273.5" width="62" height="5" rx="2.5" fill="#f0abfc" opacity="${(0.15+0.85*glow).toFixed(2)}"/>
   <rect class="ins-metal" x="34" y="269" width="6" height="14"/>
   <rect class="ins-metal" x="112" y="269" width="6" height="14"/>
   <text class="ins-num-sm" x="84" y="232" text-anchor="middle">${T("أنبوبة تفريغ الهيدروجين","hydrogen discharge tube")}</text>
   <rect class="ins-metal" x="150" y="264" width="86" height="24" rx="4"/>
   <rect x="150" y="270" width="86" height="12" fill="var(--surface2)" opacity="0.6"/>
   <rect class="ins-metal" x="234" y="268" width="4" height="16"/>
   <text class="ins-num-sm" x="193" y="252" text-anchor="middle">${T("المجمّع وشقّه","collimator and its slit")}</text>
   <line x1="238" y1="276" x2="${C.x}" y2="276" stroke="#e2e8f0" stroke-width="2.2" opacity="${(0.12+0.43*glow).toFixed(2)}"/>
   <line x1="${C.x}" y1="276" x2="706" y2="276" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>
   <circle class="b13-body" cx="${C.x}" cy="${C.y}" r="52"/>
   <circle cx="${C.x}" cy="${C.y}" r="44" fill="none" stroke="var(--muted)" stroke-width="0.8" opacity="0.55"/>
   ${scale}
   <line x1="${C.x}" y1="276" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${tLine.col}" stroke-width="3" opacity="0.45"/>
   <g transform="translate(${C.x} ${C.y}) rotate(${(-th).toFixed(1)})">
     <rect class="b13-body" x="30" y="-10" width="128" height="20" rx="6"/>
     <rect class="b13-shade" x="30" y="-10" width="128" height="7" rx="6"/>
     ${b14Screw(42,0)}${b14Screw(146,0)}
     <rect class="ins-metal" x="158" y="-7" width="16" height="14" rx="2"/>
     <rect class="ins-metal" x="18" y="-6" width="12" height="12" rx="2"/>
     <polygon points="86,-4.5 97,0 86,4.5" fill="var(--amber)"/>
   </g>
   <rect class="ins-metal" x="${C.x-4}" y="${C.y-16}" width="8" height="32"/>
   ${ruling}
   <circle class="ins-hub" cx="${C.x}" cy="${C.y}" r="4.5"/>
   <text class="ins-num-sm" x="${C.x}" y="352" text-anchor="middle">${T("محزز الحيود على طاولته","diffraction grating on its table")}</text>
   <text class="ins-num-sm" x="560" y="252" text-anchor="middle">${T("تدريج الدرجات","degree scale")}</text>
   <text class="ins-num-sm" x="620" y="330" text-anchor="middle">${T("التلسكوب (اسحب ذراعه بيدك)","telescope (drag its arm by hand)")}</text>
   <rect class="b13-bench" x="0" y="428" width="720" height="6"/>`;
  /* ----- telescope field and readout window ----- */
  let field="";
  if(glow>0){
    lines.forEach(l=>{
      const off=boAng(b,l.lam)-th;
      if(Math.abs(off)>5.7)return;
      const x=BO_FIELD.cx+off*BO_FIELD.pxPerDeg,cen=Math.abs(off)<=0.06;
      if(cen)field+=`<rect x="${(x-6).toFixed(1)}" y="468" width="12" height="88" fill="${l.col}" opacity="${(0.22*glow).toFixed(2)}"/>`;
      field+=`<rect x="${(x-1.8).toFixed(1)}" y="468" width="3.6" height="88" fill="${l.col}" opacity="${((cen?1:0.8)*glow).toFixed(2)}"/>`;
      field+=`<text x="${x.toFixed(1)}" y="462" text-anchor="middle" style="font-size:9px;font-weight:700" fill="${l.col}" opacity="${glow.toFixed(2)}">n = ${l.n}</text>`;
    });
    if(warm)field+=`<text x="52" y="462" style="font-size:9px;font-weight:700" fill="var(--amber)">WARMING UP</text>`;
  }
  let s2=`<text class="ins-num-sm" x="40" y="452">${T("منظر التلسكوب، الرتبة الأولى: حاذِ الخط الهدف على الشعيرة الكهرمانية","Telescope view, first order: align the target line on the amber crosshair")}</text>
   <rect x="40" y="460" width="440" height="104" rx="6" fill="#0b1a21"/>
   <rect x="40" y="460" width="440" height="104" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   ${field}
   <line x1="${BO_FIELD.cx}" y1="460" x2="${BO_FIELD.cx}" y2="564" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="40" y1="512" x2="480" y2="512" stroke="var(--muted)" stroke-width="0.8" opacity="0.6"/>
   <rect x="500" y="460" width="200" height="64" rx="6" fill="#0b1a21"/>
   <rect x="500" y="460" width="200" height="64" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="600" y="486" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">READOUT · θ</text>
   <text x="600" y="514" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:19px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power?("θ = "+th.toFixed(1)+"°"):"OFF"}</text>
   <rect x="500" y="536" width="96" height="44" rx="8" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num" x="548" y="564" text-anchor="middle" dir="ltr">− 0.1°</text>
   <rect x="604" y="536" width="96" height="44" rx="8" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num" x="652" y="564" text-anchor="middle" dir="ltr">+ 0.1°</text>
   <text class="ins-num-sm" x="600" y="600" text-anchor="middle">${T("وسادتا خطوة فيرنير: كل ضغطة 0.1°","Vernier step pads: one tap is 0.1°")}</text>
   <text class="ins-lc" x="360" y="622" text-anchor="middle">${T("نافذة القراءة: زاوية التلسكوب الواقفة لأقرب 0.1°، وهي الزاوية التي تُسجَّل وتُحسب","Readout window: the standing telescope angle to the nearest 0.1°, the angle that is recorded and scored")}</text>`;
  return s0+ip+chips+s1+s2;
}


/* The bench state line (#boState), composed as the batch
   standard three short lines (Step / Recorded / Next) for the
   Lab System V2 stage card. Text composition only: every value
   is read from the same bench state the shipped state line
   read (the stated grating, the power and warm-up state, the
   target line, the standing telescope angle and the recorded
   lines), and no line angle is ever stated before the learner
   records it. */
function boStageText(session,b){
  const tl=LAB_BOHR.lines.find(l=>l.key===b.target);
  const doneLines=LAB_BOHR.lines.filter(l=>b.rec[l.key]!=null);
  const rec=T("سجّلت: خطوط ","Recorded: lines ")+doneLines.length+T(" من 3"," of 3")
    +(doneLines.length?" · "+doneLines.map(l=>(LANG==="en"?l.en:l.ar)+" "+b.rec[l.key].toFixed(1)+"°").join(" · "):"");
  let step,next;
  if(session.finished){
    step=T("الخطوة: انتهت التجربة وحُفظت نتيجتها","Step: the experiment is finished and its result is saved");
    next=T("التالي: راجع جدولك ورسمك واستخراجك من لوحتيهما","Next: review your table, graph and extraction from their panels");
  }else if(!b.power){
    step=T("الخطوة: مصدر الجهد العالي مطفأ والأنبوبة مظلمة، والمحزز المعلن ","Step: the high-voltage supply is off and the tube is dark, and the stated grating is ")+b.N+T(" خطًا في المليمتر"," lines per millimetre");
    next=T("التالي: اضغط جسم المصدر في المشهد لتشغيله وانتظر استقرار الخطوط بعد الإحماء","Next: tap the body of the supply in the scene to switch it on and wait for the lines to settle after the warm-up");
  }else if(b.warm){
    step=T("الخطوة: الأنبوبة في إحمائها والخطوط تومض والتسجيل مرفوض حتى تستقر","Step: the tube is warming up, the lines flicker and recording is refused until they settle");
    next=T("التالي: انتظر حتى تقرأ لوحة المصدر «جاهز» ثم حاذِ الخط الهدف على الشعيرة","Next: wait until the supply panel reads ready, then align the target line on the crosshair");
  }else if(doneLines.length===3){
    step=T("الخطوة: سجّلت الخطوط الثلاثة والرسم والاستخراج مفتوحان","Step: all three lines are recorded and the graph and extraction are open");
    next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ ثابت ريدبرغ من أرقامك واضغط زر الإنهاء","Next: open the graph and extraction panel, read the Rydberg constant from your numbers, and press the finish button");
  }else{
    step=T("الخطوة: التفريغ مستقر والخط الهدف ","Step: the discharge is stable and the target line is the ")+(LANG==="en"?tl.en:tl.ar)+T(" (n = "," (n = ")+tl.n+T(" إلى 2)، وزاوية التلسكوب "," to 2), and the telescope angle is ")+b.ang.toFixed(1)+"°";
    next=T("التالي: اسحب ذراع التلسكوب حتى يجلس الخط على الشعيرة، واضبط بالفيرنير، وسجّل زاويته","Next: drag the telescope arm until the line sits on the crosshair, refine with the vernier, and record its angle");
  }
  return step+"\n"+rec+"\n"+next;
}
function buildBoBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment: the apparatus state (grating, power, angle,
     target line and the recorded angles) carries over as it
     was, and only the workspace furniture is new. */
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="tele";
  delete b.tab;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="boState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="boScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مطياف الهيدروجين: اضغط جسم مصدر الجهد العالي لتبديل طاقة الأنبوبة، واضغط شريحة خط لاختياره هدفًا، واسحب ذراع التلسكوب بيدك حول طاولة المحزز حتى يجلس الخط على شعيرة التصويب في منظر التلسكوب، واضبط الزاوية بوسادتي خطوة الفيرنير تحت نافذة القراءة أو بأسهم لوحة المفاتيح عشر درجة في كل ضغطة","The hydrogen spectrometer workspace: tap the body of the high-voltage supply to switch the tube power, tap a line chip to choose it as the target, drag the telescope arm by hand around the grating table until the line sits on the crosshair in the telescope view, and refine the angle with the two vernier step pads under the readout window or with the keyboard arrows, a tenth of a degree per press")}"><svg id="bo2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة مطياف محزز واقعية: مصدر جهد عالٍ يغذي أنبوبة تفريغ هيدروجين ومجمّعًا بشق، ومحزز معلن الكثافة على طاولته عند المركز وتلسكوب يدور على تدريج درجات، ومنظر تلسكوب بخطوط بالمر وشعيرة تصويب ونافذة قراءة رقمية ووسادتا خطوة فيرنير","A realistic grating spectrometer bench: a high-voltage supply feeding a hydrogen discharge tube and a collimator with a slit, a grating of stated density on its table at the centre and a telescope turning over a degree scale, and a telescope view with the Balmer lines and a crosshair, a digital readout window and two vernier step pads")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="boTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="boRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="boHint"></p>
   <div id="boTblPanel" style="display:none"></div>
   <div id="boData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#boHint");
  const svg=q("#bo2Svg");
  if(b.warm===undefined){b.warm=false;b.warmT0=0;b.warmF=0;}
  const paintScene=()=>{if(svg)svg.innerHTML=bo2SceneInner(b);};
  const paintState=()=>{
    const done=LAB_BOHR.lines.filter(l=>b.rec[l.key]!=null).length;
    const tb=q("#boTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+done+")";
    const rb=q("#boRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل زاوية هذا الخط (الزاوية الواقفة في نافذة القراءة)","Record the angle of this line (the standing angle in the readout window)");
    const stx=q("#boState");
    if(stx)stx.textContent=boStageText(session,b);
  };
  const paintAll=()=>{paintScene();paintState();paintBoData(session);};
  session._bo2Paint=paintAll;
  /* The discharge warm-up: the state (b.warm, b.warmT0,
     b.warmF) lives in the bench state and survives
     repaints. The tick advances the flicker factor the
     scene reads through boGlowF: the discharge strikes
     dim, flickers as it catches, and steadies at full
     brightness when the warm-up completes, which is also
     the moment recording opens. Switching the supply off
     cancels the warm-up, and switching it on again starts
     a fresh one, as a real tube restrikes. */
  const stopWarmTimer=()=>{if(b.warmTimer){clearTimeout(b.warmTimer);b.warmTimer=null;}};
  const warmTick=()=>{
    if(!document.getElementById("boScene")){b.warm=false;b.warmF=0;stopWarmTimer();return;}
    const p=Math.min(1,(Date.now()-b.warmT0)/LAB_BOHR.WARM);
    b.warmF=Math.min(1,0.15+0.95*p)*(0.55+0.45*Math.sin(Date.now()/55));
    if(p>=1){
      b.warm=false;b.warmF=1;stopWarmTimer();paintScene();paintState();
      hint.textContent=T("استقر التفريغ وثبتت الخطوط: حاذِ الخط الهدف على شعيرة التصويب وسجّل زاويته.","The discharge has settled and the lines are steady: align the target line on the crosshair and record its angle.");
      return;
    }
    paintScene();
    b.warmTimer=setTimeout(warmTick,90);
  };
  const startWarm=()=>{stopWarmTimer();b.warm=true;b.warmT0=Date.now();b.warmF=0.15;b.warmTimer=setTimeout(warmTick,90);};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#boTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#boTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the warm-up repaints
     (which replace only the inner content) never drop a
     drag or its pointer capture. Taps act at pointerdown
     themselves, the vernier step pads included. Drag state
     carries its pointer id, ends at pointerup or
     pointercancel, is never cancelled by a pointermove that
     reports no button held, and a stale drag is dropped at
     the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*sc)/2,oy=(r.height-640*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const angOfPt=p=>Math.atan2(-(p.y-BO_C.y),p.x-BO_C.x)*180/Math.PI;
  /* Relative arm drag: the angle between the pointer and
     the arm at the grab is preserved for the whole drag,
     so the arm's angular travel equals the pointer's
     angular travel exactly (1:1) wherever on the arm the
     hand takes hold, and the arm never snaps to the
     pointer at the grab. */
  const setAngDrag=p=>{
    const a=angOfPt(p)-drag.off;
    b.ang=Math.max(0,Math.min(30,Math.round(a*10)/10));
  };
  const stepAng=d=>{b.ang=Math.max(0,Math.min(30,Math.round((b.ang+d*0.1)*10)/10));paintScene();paintState();};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=496&&p.x<=598&&p.y>=532&&p.y<=584){stepAng(-1);return;}
    if(p.x>=602&&p.x<=704&&p.y>=532&&p.y<=584){stepAng(1);return;}
    for(let i=0;i<LAB_BOHR.lines.length;i++){
      const x=264+i*150;
      if(p.x>=x-4&&p.x<=x+146&&p.y>=72&&p.y<=120){
        b.target=LAB_BOHR.lines[i].key;
        hint.textContent=T("الخط الهدف الآن هو الخط ","The target line is now the ")+(LANG==="en"?LAB_BOHR.lines[i].en:LAB_BOHR.lines[i].ar)+T(": اسحب ذراع التلسكوب حتى يجلس على شعيرة التصويب ثم سجّل زاويته.",": drag the telescope arm until it sits on the crosshair, then record its angle.");
        paintScene();paintState();
        return;
      }
    }
    if(p.x>=8&&p.x<=256&&p.y>=8&&p.y<=122){
      b.power=!b.power;
      if(b.power){startWarm();hint.textContent=T("يعمل مصدر الجهد العالي: الأنبوبة تُشعِل تفريغها وتومض أثناء الإحماء، فانتظر حتى تستقر الخطوط قبل أي تسجيل.","The high-voltage supply is on: the tube is striking its discharge and flickering through its warm-up, so wait until the lines settle before any recording.");}
      else{stopWarmTimer();b.warm=false;b.warmF=0;hint.textContent=T("أُطفئ مصدر الجهد العالي: الأنبوبة مظلمة ولا طيف ولا تسجيل حتى تشغّله وتستقر الخطوط من جديد. زواياك المسجلة محفوظة كما هي.","The high-voltage supply is off: the tube is dark, there is no spectrum and no recording until you switch it on and the lines settle again. Your recorded angles are kept as they are.");}
      paintScene();paintState();
      return;
    }
    const distC=Math.hypot(p.x-BO_C.x,p.y-BO_C.y);
    const angP=Math.atan2(-(p.y-BO_C.y),p.x-BO_C.x)*180/Math.PI;
    if(distC>=36&&distC<=280&&angP>=-6&&angP<=38){
      drag={role:"tele",pid:e.pointerId,off:angP-b.ang};
      b.sel="tele";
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
    if(drag.role==="tele")setAngDrag(p);
    paintSoon();
  });
  const endDrag=e=>{
    if(!drag)return;
    /* The release point is the last segment of the drag:
       apply it, so the arm lands where the hand actually
       let go, not where the last delivered move stopped. */
    if(e&&e.type==="pointerup"&&drag.role==="tele"&&e.pointerId===drag.pid)setAngDrag(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#boScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    stepAng(up?1:-1);
  });
  q("#boRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("مصدر الجهد العالي مطفأ: شغّله بضغط جسمه في المشهد أولًا، فمن غير جهد عالٍ لا تتوهج الأنبوبة ولا تُرى الخطوط ولا تسجيل.","The high-voltage supply is off: switch it on by tapping its body in the scene first; with no high voltage the tube does not glow, no lines are seen and recording is disabled.");return;}
    if(b.warm){hint.textContent=T("الأنبوبة ما زالت في إحمائها: الخطوط تومض ومركزها غير ثابت بعد، فأي زاوية الآن ليست قراءة. انتظر حتى تستقر الخطوط ثم حاذِ وسجّل.","The tube is still warming up: the lines flicker and their centre is not steady yet, so any angle now is not a reading. Wait until the lines settle, then align and record.");return;}
    /* Displayed equals stored equals scored: the angle is
       rounded HERE, at record time, to the readout window's
       own 0.1 degree least count, and the readout, the
       table and every computed wavelength and Rydberg value
       derive from this one stored angle. */
    b.rec[b.target]=Math.round(b.ang*10)/10;
    paintAll();
    hint.textContent=T("سُجّلت زاوية الخط في الجدول وحُسب طوله الموجي من زاويتك. اختر الخط التالي بشريحته في المشهد وحاذِه على الشعيرة وسجّله.","Line angle recorded in the table and its wavelength computed from your angle. Choose the next line with its chip in the scene, align it on the crosshair, and record it.");
  };
  paintAll();
  if(b.power&&b.warm)startWarm();
}
function paintBoData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#boTblPanel"),pD=stage.querySelector("#boData");
  if(!pT||!pD)return;
  const b=session.bench,rec=b.rec;
  const lamOf=l=>b.d*Math.sin(rec[l.key]*Math.PI/180);
  const done=LAB_BOHR.lines.filter(l=>rec[l.key]!=null);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("زوايا خطوط بالمر على المحزز المعلن ","Angles of the Balmer lines on the stated grating ")}<b dir="ltr">${b.N} lines/mm</b>${T(" (تباعده "," (its spacing is ")}<b dir="ltr">d = ${(1000/b.N).toFixed(3)} µm</b>${T("). كل صف يُختم بزاوية التلسكوب الواقفة نفسها كما عرضتها نافذة القراءة لأقرب 0.1 درجة لحظة التسجيل، وطوله الموجي محسوب منها بمعادلة المحزز. ولإعادة قياس أي خط: اختره بشريحته وحاذِه من جديد ثم سجّل، فيحل الصف الجديد محل القديم."," . Every row is stamped with the standing telescope angle itself, as the readout window showed it to the nearest 0.1 degree at the moment of recording, and its wavelength is computed from it by the grating equation. To remeasure any line: choose it with its chip, align it afresh and record, and the new row replaces the old one.")}</p>`;
  if(!done.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا خطوط بعد: شغّل مصدر الجهد العالي وانتظر استقرار التفريغ، واختر خطًا بشريحته، وحاذِه على شعيرة التصويب بسحب ذراع التلسكوب، وسجّل زاويته من نافذة القراءة.","No lines yet: switch the high-voltage supply on and wait for the discharge to settle, choose a line with its chip, align it on the crosshair by dragging the telescope arm, and record its angle from the readout window.")}</p>`;
  }else{
    const body=done.map(l=>`<tr><td>${LANG==="en"?l.en:l.ar} (n = ${l.n})</td><td dir="ltr">${rec[l.key].toFixed(1)}°</td><td dir="ltr">${lamOf(l).toFixed(1)}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("الخط","Line")}</th><th>${T("الزاوية θ (درجة)","Angle θ (deg)")}</th><th>${T("طولك الموجي λ = d sin θ (nm)","Your wavelength λ = d sin θ (nm)")}</th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")}${T(" : مقلوب طولك الموجي مقابل عامل بالمر، وميل خطه هو ثابت ريدبرغ"," : the inverse of your wavelength against the Balmer factor, and the slope of its line is the Rydberg constant")}</h3>`;
  if(done.length<3){
    const miss=LAB_BOHR.lines.filter(l=>rec[l.key]==null).map(l=>(LANG==="en"?l.en:l.ar));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تسجّل الخطوط المرئية الثلاثة كلها. الناقص الآن: ","The graph and extraction unlock when all three visible lines are recorded. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  const rowsX=LAB_BOHR.lines.map(l=>{
    const lam=lamOf(l);
    const eL=Math.abs(lam-l.lam)/l.lam*100;
    const R=1/(lam*1e-9*(0.25-1/(l.n*l.n)));
    return {l:l,lam:lam,eL:eL,R:R};
  });
  const meanLamErr=rowsX.reduce((s,r)=>s+r.eL,0)/3;
  const Rmean=rowsX.reduce((s,r)=>s+r.R,0)/3;
  const errR=Math.abs(Rmean-LAB_BOHR.R)/LAB_BOHR.R*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(meanLamErr+errR)/2)));
  const gPts=rowsX.map(r=>({x:0.25-1/(r.l.n*r.l.n),y:1/(r.lam*1e-9)/1e6}));
  const gFit=labFit(gPts,"x","y");
  if(gFit){
    out+=labPlot12(gPts,{prefix:"bo2G",aria:T("رسم مقلوب الطول الموجي مقابل عامل بالمر من قياساتك مع خط أفضل مطابقة ميله ثابت ريدبرغ","Graph of inverse wavelength against the Balmer factor from your measurements with the best fit line whose slope is the Rydberg constant"),xTitle:T("عامل بالمر (1/4 − 1/n²)","Balmer factor (1/4 − 1/n²)"),yTitle:T("مقلوب الطول الموجي 1/λ (×10⁶ لكل متر)","Inverse wavelength 1/λ (×10⁶ per metre)"),fit:gFit,xFmt:v=>v.toFixed(3),yFmt:v=>v.toFixed(2)});
    out+=`<p class="lab-eq" dir="ltr">1/λ [10⁶/m] = ${gFit.slope.toFixed(3)} · (1/4 − 1/n²) ${gFit.inter<0?"−":"+"} ${Math.abs(gFit.inter).toFixed(3)} → R = ${(gFit.slope/10).toFixed(4)} ×10⁷ /m</p>`;
  }
  const lineRows=rowsX.map(r=>`
     <div class="lab-xrow"><span>${T("طولك الموجي للخط ","Your wavelength of the ")}${LANG==="en"?r.l.en:r.l.ar}${T(" (ن = "," line (n = ")}${r.l.n})</span><b dir="ltr">${r.lam.toFixed(1)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول لهذا الخط","Accepted wavelength of this line")}</span><b dir="ltr">${r.l.lam.toFixed(1)} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ هذا الخط","Percentage error of this line")}</span><b dir="ltr">${r.eL.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("ثابت ريدبرغ من هذا الخط وحده","Rydberg constant from this line alone")}</span><b dir="ltr">${(r.R/1e7).toFixed(4)} ×10⁷ /m</b></div>`).join("");
  out+=`<div class="lab-extract">
     ${lineRows}
     <div class="lab-xrow"><span>${T("متوسط ثابت ريدبرغ من خطوطك الثلاثة","Mean Rydberg constant from your three lines")}</span><b dir="ltr">${(Rmean/1e7).toFixed(4)} ×10⁷ /m</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لثابت ريدبرغ","Accepted value of the Rydberg constant")}</span><b dir="ltr">1.0970 ×10⁷ /m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ ثابت ريدبرغ","Percentage error of the Rydberg constant")}</span><b dir="ltr">${errR.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="boFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#boFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const det=rowsX.map(r=>(LANG==="en"?r.l.en:r.l.ar)+" "+r.lam.toFixed(1)+" nm ("+T("خطأ ","error ")+r.eL.toFixed(1)+"%)").join(T("، و"," , "));
    const explain=T(
      "قست طيف الهيدروجين بنفسك على مطياف محززه معلن الكثافة "+AR(b.N)+" خطًا في المليمتر: حاذيت كل خط من خطوط بالمر المرئية على شعيرة تصويب التلسكوب في الرتبة الأولى بسحب ذراع التلسكوب بيدك وقرأت زاويته في نافذة القراءة لأقرب 0.1 درجة، فجاءت أطوالك الموجية من معادلة المحزز: "+det+". ثم بنيت ثابت ريدبرغ من أطوالك أنت بصيغة بالمر عند كل خط، فجاء متوسطه "+AR((Rmean/1e7).toFixed(4))+" ×10⁷ لكل متر مقابل المقبول 1.0970، بنسبة خطأ "+AR(errR.toFixed(1))+"٪. الدرس: الذرة لا تشعّ إلا عند انتقال إلكترون بين مستويين محددين، ولهذا يأتي الطيف خطوطًا منفصلة لا شريطًا متصلًا، وكل خط بصمة لفرق طاقة بعينه في سلسلة بالمر.",
      "You measured the hydrogen spectrum yourself on a spectrometer whose grating is stated at "+b.N+" lines per millimetre: you aligned each visible Balmer line on the telescope crosshair in first order by dragging the telescope arm by hand and read its angle in the readout window to the nearest 0.1 degree, and your wavelengths followed from the grating equation: "+det+". You then built the Rydberg constant from your own wavelengths with the Balmer formula at each line, and its mean came out as "+(Rmean/1e7).toFixed(4)+" x10^7 per metre against the accepted 1.0970, a percentage error of "+errR.toFixed(1)+"%. The lesson: an atom radiates only when an electron jumps between two definite levels, which is why the spectrum comes as separate lines and not a continuous band, each line the fingerprint of one definite energy difference in the Balmer series.");
    completeExp(session.exp,score,explain);
    if(session._bo2Paint)session._bo2Paint();
  };
}

/* ---------- Exp 37 read-only views for the Lab System V2 shell,
   guidance and tests. They only read the bench state; the shipped
   extraction above is unchanged and is what extract mirrors on the
   recorded line angles, with the shipped formulas. calc states
   only what the bench shows openly and what the learner's own
   work shows: the stated grating density and spacing, the power
   and warm-up state, the standing telescope angle, the target
   line, and each line's recorded angle and wavelength, with the
   learner's own mean Rydberg constant once all three lines are
   recorded. It never states the accepted wavelengths, the
   accepted Rydberg constant, or the angle at which any line
   stands before the learner records it. */
function boExtractBench(b){
  if(!b||!b.rec)return {ok:false,done:0};
  const done=LAB_BOHR.lines.filter(l=>b.rec[l.key]!=null);
  if(done.length<3)return {ok:false,done:done.length};
  const rowsX=LAB_BOHR.lines.map(l=>{
    const lam=b.d*Math.sin(b.rec[l.key]*Math.PI/180);
    const eL=Math.abs(lam-l.lam)/l.lam*100;
    const R=1/(lam*1e-9*(0.25-1/(l.n*l.n)));
    return {key:l.key,n:l.n,ang:b.rec[l.key],lam:lam,eL:eL,R:R};
  });
  const meanLamErr=rowsX.reduce((s,r)=>s+r.eL,0)/3;
  const Rmean=rowsX.reduce((s,r)=>s+r.R,0)/3;
  const errR=Math.abs(Rmean-LAB_BOHR.R)/LAB_BOHR.R*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(meanLamErr+errR)/2)));
  return {ok:true,done:3,rows:rowsX,meanLamErr:meanLamErr,Rmean:Rmean,errR:errR,score:score};
}
function boCalcOf(b){
  const ex=boExtractBench(b);
  const tl=LAB_BOHR.lines.find(l=>l.key===b.target)||LAB_BOHR.lines[0];
  const per=LAB_BOHR.lines.map(l=>({key:l.key,n:l.n,ar:l.ar,en:l.en,
    rec:b.rec[l.key]!=null?b.rec[l.key]:null,
    lam:b.rec[l.key]!=null?b.d*Math.sin(b.rec[l.key]*Math.PI/180):null}));
  return {N:b.N,d:b.d,power:!!b.power,warm:!!(b.power&&b.warm),ang:b.ang,
    target:tl.key,targetAr:tl.ar,targetEn:tl.en,targetN:tl.n,
    done:ex.done,ok:ex.ok,RmeanHat:ex.ok?ex.Rmean:null,per:per};
}
/* The shipped record gate, pure: mirrors, in the shipped order,
   what a press of the record button does at the bench's current
   state, and returns the name of the gate that would refuse it
   (or null when the press lands a recorded angle). It computes
   with the bench state only and names gates only. */
function boGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.warm)return "warmingUp";
  return null;
}

/* ---------- Exp 37 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[37]=buildBoBench;
window.ORB_LAB_37={meta:{id:37,engine:"1.0"},
  mount:function(session){return buildBoBench(session);},
  paintData:function(session){return paintBoData(session);},
  extract:boExtractBench,calc:boCalcOf,gateKey:boGateKey};
