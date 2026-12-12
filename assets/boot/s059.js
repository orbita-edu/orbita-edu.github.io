
"use strict";
/* ============================================================
   PHASE 2, BATCH 16: Experiments 35, 36 and 37 (Franck-Hertz,
   Rutherford scattering, Bohr model and line spectra) as
   hands-on benches on the same lab engine, reusing the kit
   instruments: the ranged VOLTMETER of batch 15 (Exp 35), the
   scaled STOPWATCH of the kit (Exp 36), and the spectrometer
   reading pattern of batch 14, a degree scale with a vernier
   style readout window at 0.1 degree (Exp 37). Descriptors
   are merged into LAB_DEFS and builders into
   LAB_BENCH_BUILDERS below, so the existing routing picks
   them up with no other system change.

   THE STANDING RULES of batch 15 apply in full: every bench
   and its instructions screen open with a one-sentence AIM;
   instructions follow the fixed structure (Aim, The idea in
   brief, Your steps, How you extract the result, Watch out)
   through the structured descriptor fields; the layout is
   compact, with the table, graph and extraction in the b15
   tabbed sections; controls are real, with a working power
   switch on every bench that has a supply (off means dark
   panels, needles at zero and recording disabled) and the
   voltmeter range switch on Exp 35 (an over-range voltage
   pins the needle and prints the overload warning); scenes
   use the approved high-detail style (b13 shaded bodies,
   screws, printed scales, bench surface).

   CALIBRATION (audited over the full generatable parameter
   space with perfect readings at real instrument
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 35: session peak current scales 9, 11 and 13 uA and
   contact offsets 0.2, 0.4 and 0.6 V; the current is
   displayed at 0.01 uA and the voltage control runs on a
   0.1 V grid. Peaks are marked from the learner's own rows
   by local maxima with a parabolic refinement, guarded by a
   real dip between successive peaks, no unmarked maximum
   between them and no data gap wider than 3 V.
   PERFECTION PASS RE-AUDIT (2026-12-01, on the final
   basis, heater hot): over uniform sweeps of 0.5, 0.25,
   0.2 and 0.1 V steps, phase-shifted grids, partial-scan
   windows, a mixed survey-plus-fine strategy, 60,000
   random subsets and a hill-climbing adversary, the
   worst excitation (spacing) error is 1.21 percent, the
   worst marked peak position error 0.6 percent and the
   worst per-row current rounding deviation 1.19 percent;
   the first peak sits at the contact offset plus 4.9 V
   and is never used alone (the spacing cancels the
   offset, as the bench text now states). The oven heater
   is a real control: cold, the curve collapses by the
   vapour factor 0.05 and recording is refused. The
   recorded voltage is the supply setting itself, one
   source for slider, needle and row; recording is
   refused while the voltmeter is over range.
   Exp 36: session rate constants 2.2, 2.6 and 3.0 counts
   per minute in the model rate C / sin^4(theta/2), counts
   accumulated as the rounded model count for the learner's
   own stopwatch time (experiment seconds, time scale 10),
   recorded to 0.1 s. Over stated angle sets, random angle
   sets of 6 to 11 angles including 20 and 40 degrees, and
   stopwatch stop jitter of plus or minus 2.5 experiment
   seconds, the worst fitted log-log slope difference from
   minus 4 is 0.24 percent and the worst rate ratio error
   at 20 over 40 degrees is 0.33 percent.
   Exp 37: stated gratings of 500 and 600 lines per mm, the
   three visible Balmer lines read at the readout window's
   0.1 degree granularity: the worst wavelength error is
   0.26 percent and the worst Rydberg constant error is
   0.28 percent.
   ============================================================ */

/* ---------- Exp 35 bench code (moved to labs/exp35.v1.js) ----------
   The Franck-Hertz bench engine (LAB_FH, the fhI collector
   current model, fh2SceneInner, buildFhBench, paintFhData)
   lives in labs/exp35.v1.js (Lab System V2) and is loaded on
   demand by the Lab System V2 loader for experiment 35 in this
   file, exactly as Experiment 34's bench lives in
   labs/exp34.v1.js. What stays in this monolith for Experiment
   35, and why: the LAB_DEFS[35] descriptor below with its init
   and instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so LAB_FH
   exists by then), the theory, quiz and numeric content for 35,
   and the fs35 workspace shell, prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read the
   bench's functions at run time behind their existing typeof
   guards, exactly as the fs34 shell reads Experiment 34's. The
   shared primitives the bench calls stay in this shell: peNest
   above (also called by the benches of Experiments 33, 34 and
   others), b15DarkPanel, the kit voltmeterR, T, AR, ri,
   b14Screw, feedbackBox, typesetInlineTex,
   renderLabInstructions and completeExp. */

/* ============================================================
   EXP 36: RUTHERFORD SCATTERING
   A counting bench. The model rate at angle theta is
   C / sin^4(theta/2) counts per minute, with the session
   constant C hidden. While the learner runs the scaled
   stopwatch (time scale 10, declared on the bench), the
   counter accumulates the model count for the elapsed
   experiment time, shown as an integer; the recorded row
   pairs that count with the learner's own stopwatch time,
   read at the watch's 0.1 s least count from the single
   source ruWatchT. Recording is gated to counts that
   complete the stated 60 s interval, because the exact
   integer counts at the largest angles are so small that
   a short count's rounding alone breaks the calibration
   rule. The angle control turns the detector arm for
   real: the arm swings to the set angle over a fraction
   of a second, no count can start or be recorded while
   it turns, and every row is stamped with the angle the
   arm actually reached. The extraction fits log rate
   against log sin(theta/2), whose slope should be
   minus 4, and compares the learner's rate ratio at 20
   and 40 degrees with the model's ratio.
   ============================================================ */
const LAB_RU={Cset:[2.2,2.6,3.0],T:60,SCALE:10,TMIN:59.5,ARM_MS:22,ARM_MIN:280,
  RATIO:Math.pow(Math.sin(20*Math.PI/180)/Math.sin(10*Math.PI/180),4)};
function ruRate(b,th){return b.C/Math.pow(Math.sin(th*Math.PI/360),4);}
function ruCountAt(b,tExp){return Math.round(ruRate(b,b.ang)*tExp/60);}
/* The bench clock reading, from a single source: the
   stopwatch value rounded to the watch's own least count
   of 0.1 s. The counter display, the recorded row's time,
   its count and its rate all derive from this one reading,
   so the precision displayed is the precision stored and
   scored. Recording is gated at TMIN: the bench presents
   exact integer counts, and at the largest angles a short
   count holds so few of them that integer rounding alone
   would distort the rate past the calibration rule (a
   count of 11 s at 60 degrees errs by about 8 percent),
   so only a count that completes the stated 60 s interval
   is recorded; the watch resumes, so a short count can be
   topped up rather than discarded. */
function ruWatchT(session){return session.sw?Math.round(session.sw.value()*10)/10:0;}
/* The angle the detector arm has actually reached: the
   arm state (b.armAng, b.armFrom, b.armTo, b.armT0,
   b.armDur, b.armTurn) lives in the bench state and
   survives repaints. The scene, the counter's angle
   readout and every recorded row read this one value. */
function ruArmAng(b){return (b.armAng===undefined||b.armAng===null)?b.ang:b.armAng;}
function ruCounterSVG(b,count){
  if(!b.power)return b15DarkPanel("ALPHA COUNTER",T("شغّل طاقة المنصة لتشغيل عدّاد ألفا","Switch the bench power on to run the alpha counter"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة عدّاد ألفا رقمية تعرض عدد الجسيمات المعدودة عددًا صحيحًا","A digital alpha counter panel displaying the counted particles as an integer")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    ${b14Screw(30,26)}${b14Screw(330,26)}
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">ALPHA COUNTER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${count}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">cts</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">θ = ${Math.round(ruArmAng(b))}°</text>
    ${b.armTurn?`<text class="ins-num-sm" x="330" y="142" text-anchor="end" fill="var(--amber)">${T("الذراع تدور","ARM MOVING")}</text>`:""}
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 count</text>
  </svg>`;
}
function ruSceneSVG(b){
  const F={x:186,y:104},R=104,rad=d=>d*Math.PI/180;
  const ang=ruArmAng(b);
  const dx=F.x+R*Math.cos(rad(ang)),dy=F.y-R*Math.sin(rad(ang));
  let arc="";
  for(let a=0;a<=60;a+=5){
    const c=Math.cos(rad(a)),s=Math.sin(rad(a));
    const r1=a%10===0?R-9:R-5;
    arc+=`<line x1="${(F.x+r1*c).toFixed(1)}" y1="${(F.y-r1*s).toFixed(1)}" x2="${(F.x+R*c).toFixed(1)}" y2="${(F.y-R*s).toFixed(1)}" class="${a%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(a%10===0){const nx=a===0?F.x+127:F.x+(R+13)*c,ny=a===0?F.y+16:F.y-(R+13)*s+3;arc+=`<text class="ins-num-sm" x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle">${a}</text>`;}
  }
  /* While the arm turns, a dashed amber arc on the scale
     band marks the swing between the arm's start angle and
     its target, so the motion the bench state describes is
     the motion the learner sees. */
  let mot="";
  if(b.armTurn&&b.armFrom!==undefined&&b.armTo!==undefined){
    const a0=Math.min(b.armFrom,b.armTo),a1=Math.max(b.armFrom,b.armTo);
    mot=`<path d="M ${(F.x+117*Math.cos(rad(a0))).toFixed(1)} ${(F.y-117*Math.sin(rad(a0))).toFixed(1)} A 117 117 0 0 0 ${(F.x+117*Math.cos(rad(a1))).toFixed(1)} ${(F.y-117*Math.sin(rad(a1))).toFixed(1)}" fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3" opacity="0.9"/>`;
  }
  /* the detector label rides INSIDE the scale, under the arm near
     the head: straight below the head it is struck by the dashed
     0° line at mid angles and crowds the scale numbers */
  const detLblX=F.x+(R-38)*Math.cos(rad(ang)),detLblY=F.y-(R-38)*Math.sin(rad(ang))+14;
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("جهاز رذرفورد من الأعلى: مصدر ألفا بمواسير توازٍ ورقاقة ذهب رقيقة على حامل عند المركز وكاشف على ذراع دوّارة يقف عند زاوية التشتت على تدريج درجات مطبوع","The Rutherford apparatus from above: an alpha source with a collimator, a thin gold foil on its mount at the centre and a detector on a rotating arm standing at the scattering angle on a printed degree scale")}">
   <rect class="b13-bench" x="0" y="192" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="200" width="360" height="16"/>
   <path d="M ${(F.x+103).toFixed(1)} ${F.y} A 103 103 0 0 0 ${(F.x+103*Math.cos(rad(64))).toFixed(1)} ${(F.y-103*Math.sin(rad(64))).toFixed(1)}" fill="none" stroke="var(--surface2)" stroke-width="25"/>
   ${mot}
   <path d="M ${F.x} ${F.y-104} A 104 104 0 0 1 ${(F.x+104).toFixed(1)} ${F.y}" fill="none" stroke="var(--muted)" stroke-width="1" opacity="0.6"/>
   ${arc}
   <rect class="b13-body" x="10" y="88" width="58" height="34" rx="6"/>
   <rect class="b13-shade" x="10" y="88" width="58" height="10" rx="6"/>
   ${b14Screw(19,97)}${b14Screw(59,97)}
   <rect class="ins-metal" x="66" y="95" width="86" height="18" rx="3"/>
   <rect x="66" y="100.5" width="86" height="7" fill="var(--surface2)" opacity="0.6"/>
   <rect class="ins-metal" x="97" y="89" width="4.5" height="11"/>
   <rect class="ins-metal" x="97" y="108" width="4.5" height="11"/>
   <rect class="ins-metal" x="123" y="89" width="4.5" height="11"/>
   <rect class="ins-metal" x="123" y="108" width="4.5" height="11"/>
   <rect class="ins-metal" x="148" y="98" width="10" height="12" rx="2"/>
   <circle cx="72" cy="104" r="4" fill="#fbbf24" stroke="var(--ink)" stroke-width="1.2" opacity="${b.power?1:0.3}"/>
   <text class="ins-num-sm" x="39" y="140" text-anchor="middle">${T("مصدر ألفا","alpha source")}</text>
   <text class="ins-num-sm" x="109" y="84" text-anchor="middle">${T("مواسير التوازي","collimator")}</text>
   <line x1="76" y1="104" x2="${F.x}" y2="${F.y}" stroke="#fbbf24" stroke-width="2.4" opacity="${b.power?0.8:0.15}"/>
   <line x1="${F.x}" y1="${F.y}" x2="330" y2="${F.y}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>
   <circle cx="${F.x}" cy="${F.y}" r="28" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
   <rect class="ins-metal" x="${F.x-4}" y="${F.y+26}" width="8" height="24"/>
   <rect class="b13-body" x="${F.x-17}" y="${F.y+48}" width="34" height="8" rx="3"/>
   ${b14Screw(F.x,F.y-28)}
   <rect x="${F.x-3}" y="${F.y-24}" width="6" height="48" fill="#f59e0b" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="${F.x-38}" y="${F.y+44}" text-anchor="end">${T("رقاقة الذهب","gold foil")}</text>
   <line x1="${F.x}" y1="${F.y}" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}" stroke="#fbbf24" stroke-width="2.2" opacity="${b.power?0.8:0.15}"/>
   <g transform="rotate(${(-ang).toFixed(1)} ${F.x} ${F.y})">
     <rect class="ins-metal" x="${F.x+6}" y="${F.y-4}" width="86" height="8" rx="3"/>
     <line x1="${F.x+92}" y1="${F.y}" x2="${F.x+118}" y2="${F.y}" stroke="var(--amber)" stroke-width="2.6"/>
     <rect x="${F.x+85}" y="${F.y-7}" width="5" height="14" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.8"/>
     <rect class="b13-body" x="${F.x+89}" y="${F.y-13}" width="30" height="26" rx="5"/>
     <rect class="b13-shade" x="${F.x+89}" y="${F.y-13}" width="30" height="8" rx="5"/>
     ${b14Screw(F.x+97,F.y-6)}${b14Screw(F.x+111,F.y-6)}
   </g>
   <circle class="ins-hub" cx="${F.x}" cy="${F.y}" r="5.5"/>
   <text class="ins-num-sm" x="${detLblX.toFixed(1)}" y="${detLblY.toFixed(1)}" text-anchor="middle">${T("الكاشف","detector")}</text>
   <text class="ins-lc" x="180" y="186" text-anchor="middle">${T("تدريج زاوية التشتت: خطوة 5 درجات، والزاوية مضبوطة لأقرب درجة واحدة","Scattering angle scale: 5° steps, the angle set to the nearest 1°")}</text>
  </svg>`;
}
function buildRuBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.armAng===undefined){b.armAng=b.ang;b.armFrom=b.ang;b.armTo=b.ang;b.armT0=0;b.armDur=0;b.armTurn=false;}
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_RU.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 8px">${T("مصدر ألفا نشاطه نحو ","An alpha source of activity about ")}<b dir="ltr">3.7×10⁵ Bq</b>${T(" يقذف رقاقة ذهب رقيقة، والكاشف يدور حولها على تدريج درجات مطبوع. فترة العدّ المعلنة 60 ثانية من زمن التجربة، ومقياس الزمن مضغوط ومعلن: كل ثانية حقيقية تساوي 10 ثوانٍ من زمن التجربة، وساعة الإيقاف بالأسفل تعرض زمن التجربة نفسه. عُدّ عند ست زوايا على الأقل من الصغيرة إلى الكبيرة، وبينها الزاويتان المعلنتان 20° و40° اللتان يقارن الاستخراج معدّليهما. ومنظم الزاوية يدوّر ذراع الكاشف فعليًا حتى تستقر على الزاوية المضبوطة، والتسجيل لا يُقبل إلا لعدّ أكمل فترة الستين ثانية المعلنة كاملة."," bombards a thin gold foil, and the detector turns around it on a printed degree scale. The stated counting interval is 60 seconds of experiment time, and the time scale is compressed and declared: one real second equals 10 experiment seconds, and the stopwatch below displays experiment time itself. Count at at least six angles from small to large, including the two stated angles 20 and 40 degrees whose rates the extraction compares. The angle control turns the detector arm for real until it settles at the set angle, and recording is accepted only for a count that completes the full stated sixty second interval.")}</p>
   <div class="lab-matrow" style="align-items:center">
     <span id="ruPwr"></span>
   </div>
   <div class="lab-scene" id="ruScene" dir="ltr"></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="ruCounter"></div>
     <div id="ruSw"></div>
   </div>
   <label class="fldlbl" for="ruCtl" style="margin-top:10px">${T("زاوية التشتت θ على التدريج المطبوع (درجة): ","Scattering angle θ on the printed scale (deg): ")}<b id="ruAngVal" dir="ltr">${b.ang}°</b></label>
   <input type="range" id="ruCtl" min="10" max="60" step="1" value="${b.ang}">
   <p class="small" id="ruArmState" style="margin:6px 0 0"></p>
   <button class="btn amber block" id="ruRec" style="margin-top:10px;min-height:52px">${T("تسجيل هذا العدّ (الزاوية والزمن والعدد والمعدّل)","Record this count (angle, time, count and rate)")}</button>
   <p class="small lab-hint" id="ruHint"></p>
   ${b15TabsHTML("ru")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ruHint");
  if(session.sw)q("#ruSw").appendChild(session.sw.el);
  let lastCount=-1,lastPower=null,lastTurn=null,lastCountAng=null;
  /* The counter credits nothing while the detector arm is
     turning: the detector is between angles then, so no
     honest count exists at any angle. Otherwise the count
     is the model count for the single-source clock reading
     ruWatchT, the same reading the record path stores. */
  const curCount=()=>{if(!b.power||b.armTurn)return 0;return ruCountAt(b,ruWatchT(session));};
  const paintCounter=()=>{
    const ct=q("#ruCounter");if(!ct)return;
    const c=curCount(),turn=!!b.armTurn,rnd=Math.round(ruArmAng(b));
    if(c!==lastCount||b.power!==lastPower||turn!==lastTurn||rnd!==lastCountAng){lastCount=c;lastPower=b.power;lastTurn=turn;lastCountAng=rnd;ct.innerHTML=ruCounterSVG(b,c);}
  };
  const paint=()=>{
    const sc=q("#ruScene");if(sc)sc.innerHTML=ruSceneSVG(b);
    const pw=q("#ruPwr");if(pw)pw.innerHTML=b15PwrHTML("ruPwrBtn",b.power);
    const pb=q("#ruPwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;lastPower=null;paint();paintCounter();};
    const av=q("#ruAngVal");if(av)av.textContent=b.ang+"°";
    const as=q("#ruArmState");
    if(as)as.textContent=b.armTurn
      ?T("ذراع الكاشف تدور الآن نحو "+AR(b.armTo)+"°: لا عدّ ولا تسجيل حتى تستقر على التدريج.","The detector arm is turning toward "+b.armTo+"° now: no counting and no recording until it settles on the scale.")
      :T("ذراع الكاشف مستقرة عند "+AR(Math.round(ruArmAng(b)))+"° على التدريج.","The detector arm is settled at "+Math.round(ruArmAng(b))+"° on the scale.");
    paintCounter();
  };
  paint();paintRuData(session);b15WireTabs(stage,"ru",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Turning the detector arm: the control sets the target
     b.ang, and the arm state in the bench object swings
     b.armAng from where it stands to that target over a
     duration that grows with the swing, eased like the
     filter wheel of Experiment 33. While b.armTurn holds,
     the watch cannot run and recording is refused, and
     the row, when it comes, is stamped with ruArmAng, the
     angle the arm actually reached. */
  const startTurn=na=>{
    b.ang=na;
    if(!b.armTurn&&Math.round(ruArmAng(b))===na)return;
    b.armFrom=ruArmAng(b);b.armTo=na;b.armT0=performance.now();
    b.armDur=Math.max(LAB_RU.ARM_MIN,Math.abs(na-b.armFrom)*LAB_RU.ARM_MS);
    b.armTurn=true;
  };
  q("#ruCtl").addEventListener("input",e=>{
    const na=+e.target.value;
    if(na!==b.ang){
      startTurn(na);
      if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
        session.sw.reset();
        hint.textContent=T("غيّرت الزاوية فصُفّر العدّاد والساعة، وذراع الكاشف تدور الآن إلى الزاوية الجديدة: انتظر حتى تستقر ثم ابدأ عدًّا جديدًا.","You changed the angle, so the counter and the watch were reset, and the detector arm is now turning to the new angle: wait until it settles, then start a fresh count.");
      }
      paint();
    }
  });
  q("#ruRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on first; with no power the counter is dark and recording is disabled.");return;}
    if(b.armTurn){hint.textContent=T("ذراع الكاشف ما زالت تدور نحو "+AR(b.armTo)+"°: انتظر حتى تستقر على الزاوية المضبوطة ثم سجّل.","The detector arm is still turning toward "+b.armTo+" degrees: wait until it settles at the set angle, then record.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const tq=ruWatchT(session);
    if(!(tq>=LAB_RU.TMIN)){hint.textContent=T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. عند الزوايا الكبيرة يجمع العدّاد أعدادًا صغيرة، وتقريب العدد الصحيح وحده يشوّه معدّلها، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. At large angles the counter collects only small numbers, and integer rounding alone would distort their rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");return;}
    const N=ruCountAt(b,tq);
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const row={th:Math.round(ruArmAng(b)),t:tq,N:N,rate:N/tq*60};
    const ix=session.rows.findIndex(r=>r.th===row.th);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.th-y.th);
    session.sw.reset();lastCount=-1;paintCounter();
    paintRuData(session);
    hint.textContent=T("سُجّل العدّ في الجدول وصُفّرت الساعة. انقل الكاشف إلى الزاوية التالية وكرر العدّ الكامل.","Count recorded in the table and the watch reset. Move the detector to the next angle and repeat the full count.");
  };
  /* One animation loop on the app-wide window.__raf slot: it keeps
     the stopwatch display and the accumulating counter honest to
     the same experiment clock, and it advances the detector arm
     while a turn is in progress, repainting the scene so the
     swing the bench state describes is the swing on screen. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(b.armTurn){
      const p=Math.min(1,(performance.now()-b.armT0)/Math.max(1,b.armDur||LAB_RU.ARM_MIN));
      const e=p*(2-p);
      b.armAng=b.armFrom+(b.armTo-b.armFrom)*e;
      if(p>=1){b.armAng=b.armTo;b.armTurn=false;}
      if(session.sw&&session.sw.isRunning()){
        session.sw.reset();
        hint.textContent=T("ذراع الكاشف تدور فلا يبدأ العدّ: انتظر حتى تستقر الذراع على الزاوية ثم شغّل ساعة الإيقاف.","The detector arm is turning, so counting cannot start: wait until the arm settles at the angle, then start the stopwatch.");
      }
      paint();
    }
    if(session.sw)session.sw.update();
    paintCounter();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintRuData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ruPaneT"),pG=stage.querySelector("#ruPaneG");
  if(!pT||!pG)return;
  const rows=session.rows;
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد: اضبط الزاوية، وشغّل ساعة الإيقاف طوال فترة العدّ، وأوقفها، ثم سجّل العدّ.","No rows yet: set the angle, run the stopwatch for the counting interval, stop it, then record the count.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.th}°</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.rate.toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr><th>${T("الزاوية θ (درجة)","Angle θ (deg)")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("العدد N","Count N")}</th><th>${T("المعدّل (عدّ/دقيقة)","Rate (counts/min)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintRuData(session);};});
  const distinct=new Set(rows.map(r=>r.th)).size;
  const r20=rows.find(r=>r.th===20),r40=rows.find(r=>r.th===40);
  if(distinct<6||!r20||!r40){
    const miss=[];
    if(distinct<6)miss.push(T("زوايا مختلفة مسجلة: "+AR(distinct)+" من "+AR(6),"distinct recorded angles: "+distinct+" of 6"));
    if(!r20)miss.push(T("صف عند الزاوية المُعلَنة 20°","a row at the stated angle of 20 degrees"));
    if(!r40)miss.push(T("صف عند الزاوية المُعلَنة 40°","a row at the stated angle of 40 degrees"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل البيانات. الناقص الآن: ","The graph and extraction unlock when the data is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const logRows=rows.map(r=>({x:Math.log10(Math.sin(r.th*Math.PI/360)),y:Math.log10(r.rate)}));
  const fit=labFit(logRows,"x","y");
  if(!fit){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي صف غير منطقي ثم عُدّ من جديد.","The current readings do not give a usable extraction line. Review the table, delete any row that looks wrong, and count again.")}</p>`;
    return;
  }
  const slope=fit.slope;
  const errS=Math.abs(slope+4)/4*100;
  const ratioHat=r20.rate/r40.rate;
  const errR=Math.abs(ratioHat-LAB_RU.RATIO)/LAB_RU.RATIO*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errS+errR)/2)));
  let html=labPlot12(rows.map(r=>({x:r.th,y:r.rate})),{prefix:"ruG1",aria:T("رسم معدّل العدّ مقابل زاوية التشتت من قراءاتك","Graph of count rate against scattering angle from your readings"),xTitle:T("زاوية التشتت θ (درجة)","Scattering angle θ (deg)"),yTitle:T("المعدّل (عدّ/دقيقة)","Rate (counts/min)"),xMin:0,xMax:65,yMin:0,xFmt:v=>v.toFixed(0),yFmt:v=>v>=1000?(v/1000).toFixed(0)+"k":v.toFixed(0)});
  html+=labPlot12(logRows,{prefix:"ruG2",aria:T("رسم لوغاريتم المعدّل مقابل لوغاريتم جيب نصف الزاوية من قراءاتك مع خط أفضل مطابقة","Graph of log rate against log sine of half the angle from your readings with the best fit line"),xTitle:"log sin(θ/2)",yTitle:"log rate",fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(1)});
  html+=`<p class="lab-eq" dir="ltr">log rate = ${slope.toFixed(3)} · log sin(θ/2) ${fit.inter<0?"−":"+"} ${Math.abs(fit.inter).toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط اللوغاريتمات الذي قسته","Slope of your log-log line")}</span><b dir="ltr">${slope.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("الميل الذي يتنبأ به نموذج رذرفورد","Slope predicted by the Rutherford model")}</span><b dir="ltr">-4.00</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في الميل","Percentage difference of the slope")}</span><b dir="ltr">${errS.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("نسبة معدّليك عند 20° إلى 40°","Your rate ratio at 20 degrees over 40 degrees")}</span><b dir="ltr">${ratioHat.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة النموذج عند الزاويتين نفسيهما","Model ratio at the same two angles")}</span><b dir="ltr">${LAB_RU.RATIO.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ النسبة","Percentage error of the ratio")}</span><b dir="ltr">${errR.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="ruFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#ruFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أعدت تجربة رذرفورد بنفسك: أدرت الكاشف إلى "+AR(distinct)+" زوايا تشتت مختلفة، وعند كل زاوية شغّلت ساعة الإيقاف طوال فترة العدّ المعلنة وسجّلت عدد ألفا الذي جمعه العدّاد وزمن عدّك، فحسبت المنصة معدّل كل زاوية من أرقامك أنت. ورسم لوغاريتم المعدّل مقابل لوغاريتم جيب نصف الزاوية استقام على خط ميله "+AR(slope.toFixed(2))+" مقابل ميل النموذج −4، بنسبة فرق "+AR(errS.toFixed(1))+"٪. ونسبة معدّليك عند 20° و40° جاءت "+AR(ratioHat.toFixed(2))+" مقابل نسبة النموذج "+AR(LAB_RU.RATIO.toFixed(2))+"، بنسبة خطأ "+AR(errR.toFixed(1))+"٪. الدرس: معظم جسيمات ألفا تعبر الذرة مستقيمة لأنها فراغ أغلبها، والمعدّل ينهار مع الزاوية بقانون جيب نصف الزاوية مرفوعًا للأس الرابع، وهو توقيع قوة كولوم من نواة صغيرة مركزة.",
      "You repeated the Rutherford experiment yourself: you turned the detector to "+distinct+" different scattering angles, and at each angle you ran the stopwatch for the full stated counting interval and recorded the alpha count the counter accumulated and your counting time, so the bench computed each rate from your own numbers. Your graph of log rate against log sine of half the angle straightened onto a line of slope "+slope.toFixed(2)+" against the model slope of minus 4, a percentage difference of "+errS.toFixed(1)+"%. And your rate ratio at 20 and 40 degrees came out as "+ratioHat.toFixed(2)+" against the model ratio of "+LAB_RU.RATIO.toFixed(2)+", a percentage error of "+errR.toFixed(1)+"%. The lesson: most alpha particles cross the atom straight through because it is mostly empty space, and the rate collapses with angle as sine of half the angle to the fourth power, the signature of a Coulomb force from a tiny concentrated nucleus.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Exp 37 bench code (moved to labs/exp37.v1.js) ----------
   The Bohr model and line spectra bench engine (LAB_BOHR, the
   boAng and boGlowF helpers, bo2SceneInner, buildBoBench,
   paintBoData) lives in labs/exp37.v1.js (Lab System V2) and is
   loaded on demand by the Lab System V2 loader for experiment 37
   in this file, exactly as Experiment 35's bench lives in
   labs/exp35.v1.js. What stays in this monolith for Experiment
   37, and why: the LAB_DEFS[37] descriptor below with its init
   and instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so LAB_BOHR
   exists by then), the theory, quiz and numeric content for 37,
   and the fs37 workspace shell, prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read the
   bench's functions at run time behind their existing typeof
   guards, exactly as the fs35 shell reads Experiment 35's. The
   shared primitives the bench calls stay in this shell: T, AR,
   ri, b14Screw, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, labFit and labPlot12. */

/* ---------- Batch 16 descriptors ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 35: THE FRANCK-HERTZ EXPERIMENT. A mercury
     vapour tube in its oven on a safe stylized model. The
     learner raises the accelerating voltage in fine stated
     steps of 0.1 V (the recorded voltage is the supply
     setting itself, confirmed on the kit voltmeter with
     its range switch), keeps the oven heater on (cold, the
     curve collapses and recording is refused), and records
     the collector current on the sensitive digital panel
     at each step, at least 14 points spanning two
     excitation peaks. The bench plots their I against V
     curve, marks the peak positions from their own data, and
     the extraction takes the mean spacing between successive
     peaks as the excitation energy in electron volts,
     compared with the accepted mercury value of 4.9 eV. */
  35:{
    n:35,kind:"bench",
    formula:"e\\,\\Delta V = E_{\\mathrm{exc}}",
    init(session){
      const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const samples=perm().map(k=>({I0:LAB_FH.I0set[k],Vc:LAB_FH.VcSet[k],rows:[]}));
      session.bench={ix:0,power:false,heat:true,Vset:0,range:15,tblOpen:false,sel:"knob",samples:samples,I0:samples[0].I0,Vc:samples[0].Vc};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"قياس طاقة إثارة ذرة الزئبق من قياساتك أنت: تركّب عينة أنبوبة زئبق في فرنها، وتضبط جهد التسريع بيدك على شبكة 0.1 V من صفر إلى 15 V وتسجّل تيار المجمّع عند 14 نقطة على الأقل تشمل قمّتين وهبوطًا حقيقيًا بينهما. ثم ترسم التيار مقابل الجهد فتُعلَّم قمم التيار من بياناتك نفسها، ومتوسط التباعد بين القمم المتتالية بالفولت هو طاقة الإثارة بالإلكترون فولت، وهي القيمة التي تحكم بها على قياسك.",
        idea:"تتسارع الإلكترونات في بخار الزئبق فتصطدم بالذرات مرنًا وتحتفظ بطاقتها، حتى تبلغ طاقتها طاقة إثارة الذرة بالضبط: عندها يصير التصادم غير مرن، فتسلّم الإلكترونات طاقتها دفعة واحدة لإثارة الذرات ويهبط التيار فجأة: هذا هو معنى الهبوط. وحين يزيد الجهد أكثر تستعيد الإلكترونات طاقتها وتبلغ طاقة الإثارة مرة ثانية فيتكرر الهبوط، ولهذا يثبت تباعد القمم عند جهد الإثارة نفسه مهما تكرر.",
        steps:[
          "انظر إلى صينية عينات الأنابيب أعلى يسار مساحة العمل: عليها ثلاث عينات موسومة أ وب وج، لكل عينة تيار ذروة معلن من مجموعة المنصة نفسها (9 و11 و13 ميكروأمبير) وجهد تلامس مخفي مختلف يزيح قممها كلها معًا، ولكل عينة نقاطها ورسمها واستخراجها المحفوظة وحدها. اضغط أي عينة لتصير هي قيد القياس، وإكمال أي عينة واحدة يكفي هدف التجربة. ابدأ بالعينة المركبة الآن.",
          "شغّل طاقة المنصة بضغط مفتاح مصدر التسريع المتأرجح في المشهد، وتأكد أن سخّان الفرن يعمل بضغط جسم الفرن لتبديله إن كان مطفأ: والفرن بارد يرقّ البخار فينهار المنحنى كله إلى بضعة بالمئة ويُرفض التسجيل. واضغط جسم الفولتميتر لتبديل مداه واختر مدى 15 فولت: مدى 3 فولت سيُثبّت الإبرة عند نهاية التدريج فوق 3 فولت مع تحذير زيادة الحمل، والتسجيل مرفوض والفولتميتر فوق مداه.",
          "ابدأ من صفر فولت. اضبط جهد التسريع بسحب مقبض مصدر التسريع بيدك بحركة دائرية داخل المشهد: يتحرك المقبض على شبكته المعلنة 0.1 فولت بين صفر و15 فولت، فالجهد المسجل هو هذا الضبط نفسه ويؤكده الفولتميتر بإبرته، وعدّاد تيار المجمّع الرقمي يعرض التيار عند كل إعداد بأصغر تدريج 0.01 ميكروأمبير. ويمكنك أيضًا ضغط المقبض لتحديده ثم ضبطه بأسهم لوحة المفاتيح 0.1 فولت في كل ضغطة.",
          "ارفع الجهد بخطوات 0.5 فولت واضغط زر «تسجيل هذه النقطة» عند كل خطوة: يُختم الصف بالجهد المضبوط نفسه وبالتيار الواقف على العدّاد في جدول هذه العينة. وحين يقترب التيار من قمة ثم يهبط، عُد حول القمة والهبوط وأضف نقاطًا أدق بخطوات 0.1 فولت بسحب المقبض ببطء أو بالأسهم حتى تُرسم القمة والهبوط بوضوح من نقاطك.",
          "واصل المسح حتى 15 فولت بالطريقة نفسها حتى تجمع 14 نقطة على الأقل لهذه العينة تشمل قمّتين وهبوطًا حقيقيًا بينهما، من غير فجوات في نقاطك أوسع من 3 فولت. واضغط زر جدول القراءات في شريط الأدوات، وعدد نقاط العينة مكتوب على الزر، فراجع صفوفك واحذف أي صف من زره إن احتجت.",
          "انظر أسفل مساحة العمل: رسم تيارك مقابل الجهد واستخراج هذه العينة يُحدَّثان تلقائيًا مع كل تسجيل، وتُعلّم المنصة مواضع القمم من بياناتك نفسها وتحسب متوسط التباعد بينها. اقرأ طاقة إثارتك ونسبة خطئها، وحين تكتمل أي عينة اضغط زر «إنهاء التجربة وحفظ النتيجة» أسفل مساحة العمل بعد تركيب العينة المكتملة التي تريد اعتماد نتيجتها."
        ],
        extract:"ترسم المنصة تيارك مقابل الجهد لكل عينة من قراءاتك أنت وتُعلّم قمم التيار منها، بلا أي قيمة جاهزة. متوسط التباعد بين القمم المتتالية بالفولت هو طاقة الإثارة بالإلكترون فولت، لأن إلكترونًا واحدًا يعبر فرق جهد قدره فولت واحد فيكسب إلكترون فولت واحدًا. ولاحظ أن القمة الأولى وحدها ليست طاقة الإثارة: القمم تجلس عند جهد تلامس صغير مضافًا إلى مضاعفات جهد الإثارة، فيزيح جهد التلامس كل القمم معًا بالمقدار نفسه، ولهذا يلغيه التباعد بين قمتين ولا يلغيه موضع قمة واحدة، ولهذا أيضًا لا يغيّر اختلاف جهد التلامس بين العينات الثلاث تباعد أي منها. تقارن المنصة نتيجتك بالقيمة المقبولة لطاقة إثارة الزئبق 4.9 إلكترون فولت وتُظهر نسبة الخطأ.",
        watch:"أخطاء شائعة: إطفاء سخّان الفرن أو تركه مطفأ: البخار يرقّ فينهار المنحنى كله إلى بضعة بالمئة ويُرفض التسجيل حتى يعمل السخّان، وشغّله بضغط جسم الفرن نفسه لا من أي مكان آخر. والمسح بخطوات واسعة فوق القمة فيضيع موضعها بين نقطتين متباعدتين، فالصواب خطوات 0.1 فولت حول كل قمة بسحب المقبض ببطء أو بأسهم لوحة المفاتيح بعد ضغط المقبض. وترك فجوة واسعة بلا نقاط بين القمم: المنصة لا تُعلّم قمة لا تحيط بها نقاط قريبة من الجانبين. والتسجيل والفولتميتر على مدى تجاوزته الإبرة: الإبرة المثبتة مع تحذير زيادة الحمل ليست قراءة، بدّل المدى بضغط جسم الفولتميتر. وخلط نقاط العينات: كل عينة تحتفظ بنقاطها وحدها، فأكمل مسح العينة التي بدأتها قبل أن تنتقل إلى غيرها إن أردت نتيجتها."
      },
      en:{
        aim:"To measure the excitation energy of the mercury atom from your own measurements: you fit a mercury tube sample in its oven, set the accelerating voltage by hand on its 0.1 V grid from zero to 15 V and record the collector current at at least 14 points spanning two peaks with a real dip between them. You then plot the current against the voltage, the current peaks are marked from your own data, and the mean spacing between successive peaks, in volts, is the excitation energy in electron volts, the value your measurement is judged by.",
        idea:"Electrons accelerate through mercury vapour and collide elastically with the atoms, keeping their energy, until their energy exactly reaches the excitation energy of the atom: the collision then turns inelastic, the electrons hand over their energy in one lump to excite the atoms, and the current suddenly dips: that is what a dip means. As the voltage rises further the electrons regain their energy and reach the excitation energy a second time, so the dip repeats, which is why the peak spacing stays fixed at the excitation voltage itself however often it repeats.",
        steps:[
          "Look at the tube samples tray at the top left of the workspace: it holds three samples labelled A, B and C, every sample with a stated peak current from the bench's own set (9, 11 and 13 microamperes) and a different hidden contact voltage that shifts all its peaks together, and every sample keeps its own preserved points, graph and extraction. Tap any sample to make it the one in use, and completing any one sample is enough for the goal of the experiment. Start with the sample fitted now.",
          "Switch the bench power on by tapping the rocker of the accelerating supply in the scene, and make sure the oven heater is on, tapping the oven body to switch it if it is off: with the oven cold the vapour thins, the whole curve collapses to a few percent and recording is refused. Tap the voltmeter body to switch its range and choose the 15 V range: the 3 V range will pin the needle at full scale above 3 V with the overload warning, and recording is refused while the voltmeter is over range.",
          "Start at zero volts. Set the accelerating voltage by dragging the knob of the accelerating supply by hand in a circle inside the scene: the knob moves on its stated 0.1 V grid between zero and 15 volts, the recorded voltage is this setting itself, confirmed by the needle of the voltmeter, and the digital collector current meter shows the current at each setting with a least count of 0.01 microamperes. You can also tap the knob to select it and then step it with the keyboard arrow keys, 0.1 volt per press.",
          "Raise the voltage in 0.5 V steps and press the record this point button at each step: the row is stamped with the set voltage itself and the standing current on the meter, in the table of this sample. When the current nears a peak and then dips, go back around the peak and the dip and add finer points at 0.1 V steps, dragging the knob slowly or using the arrows, until the peak and the dip are clearly drawn by your points.",
          "Continue the sweep to 15 V in the same way until you have collected at least 14 points for this sample spanning two peaks with a real dip between them, with no gap in your points wider than 3 volts. Press the readings table button in the toolbar, with the number of points of the sample written on the button, and review your rows, deleting any row from its button if you need to.",
          "Look below the workspace: the graph of your current against voltage and the extraction of this sample update automatically with every recording, and the bench marks the peak positions from your own data and computes the mean spacing between them. Read your excitation energy and its percentage error, and when any sample is complete press the finish the experiment and save my result button below the workspace, after fitting the completed sample whose result you want to adopt."
        ],
        extract:"The bench plots your current against voltage for each sample from your own readings and marks the current peaks from them, with no ready-made values. The mean spacing between successive peaks, in volts, is the excitation energy in electron volts, because one electron crossing a potential difference of one volt gains one electron volt. Note that the first peak alone is not the excitation energy: the peaks sit at a small contact voltage added to multiples of the excitation voltage, so the contact voltage shifts every peak together by the same amount, which is why the spacing between two peaks cancels it and the position of one peak does not, and why the different contact voltages of the three samples change no sample's spacing either. The bench compares your result with the accepted mercury excitation energy of 4.9 eV and shows the percentage error.",
        watch:"Common mistakes: switching the oven heater off or leaving it off: the vapour thins, the whole curve collapses to a few percent and recording is refused until the heater runs, and you switch it by tapping the oven body itself, nowhere else. Sweeping over a peak in wide steps so its position is lost between two distant points, when the right move is 0.1 V steps around each peak, dragging the knob slowly or using the keyboard arrows after tapping the knob. Leaving a wide gap with no points between the peaks: the bench cannot mark a peak that has no close points on both sides. Recording with the voltmeter on a range the needle has over-run: a pinned needle with the overload warning is not a reading, so switch the range by tapping the voltmeter body. And mixing the points of the samples: every sample keeps its own points alone, so finish the sweep of the sample you started before moving to another if you want its result."
      }
    }
  },

  /* Experiment 36: RUTHERFORD SCATTERING. A counting bench:
     the learner sets the detector angle on the printed
     degree scale, and the detector arm turns for real to
     that angle before any count can start; the learner
     runs the scaled stopwatch for the stated counting
     interval while the counter accumulates the model count
     for that angle and time, and records angle, counting
     time, count and rate. Recording is gated to counts
     that complete the stated interval. At least six angles
     from small to large, including the stated 20 and 40
     degrees. The extraction fits log rate against log
     sin(theta/2), whose slope should be minus 4, and
     compares the learner's rate ratio at 20 and 40 degrees
     with the model's ratio at the same angles. */
  36:{
    n:36,kind:"bench",
    formula:"N(\\theta) \\propto \\frac{1}{\\sin^{4}(\\theta/2)}",
    init(session){
      session.bench={C:LAB_RU.Cset[ri(0,LAB_RU.Cset.length-1)],power:false,ang:20,armAng:20,armFrom:20,armTo:20,armT0:0,armDur:0,armTurn:false,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"قياس كيف ينهار معدّل تشتت جسيمات ألفا مع زاوية التشتت، والتحقق من قانون رذرفورد بأسّه الرابع.",
        idea:"الذرة فراغ أغلبها: جسيم ألفا الذي يعبر بعيدًا عن النواة الضئيلة لا يكاد يشعر بشيء فيمضي مستقيمًا، ولهذا تعبر معظم الجسيمات الرقاقة من غير انحراف يذكر. والذي يقترب من النواة يصده تنافر كولوم بقوة، وكلما كبرت زاوية التشتت المطلوبة وجب أن يكون الاقتراب أوثق وأنذر، فينهار المعدّل مع الزاوية انهيارًا حادًا يصفه نموذج رذرفورد: المعدّل يتناسب مع واحد على جيب نصف الزاوية مرفوعًا للأس الرابع.",
        steps:[
          "شغّل طاقة المنصة. لاحظ فترة العدّ المعلنة: 60 ثانية من زمن التجربة، وأن ساعة الإيقاف تعرض زمن التجربة بمقياس مضغوط معلن، عشر ثوانٍ تجريبية لكل ثانية حقيقية.",
          "اضبط الكاشف على الزاوية الأولى الصغيرة، 15 درجة مثلًا، على التدريج المطبوع بالمنظم. المنظم يحرّك ذراع الكاشف فعليًا: تراها تدور حتى تستقر على الزاوية الجديدة، وأثناء دورانها لا يبدأ عدّ ولا يُقبل تسجيل، وكل صف يُختم بالزاوية التي وصلتها الذراع فعلًا.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال الفترة كاملة، ثم أوقفها عند 60.0 ثانية بالضبط قدر استطاعتك: العدّ الصادق هو عدّ الفترة الكاملة، وزمنك أنت هو ما يُسجَّل في الصف. والتسجيل لا يُقبل إلا لعدّ بلغ نهاية الفترة المعلنة: لو أوقفت الساعة مبكرًا أعد تشغيلها من حيث توقفت ليكمل العدّاد جمعه حتى 60.0 ثانية.",
          "اضغط «تسجيل هذا العدّ»: يحفظ الصف الزاوية وزمن عدّك والعدد الصحيح الذي جمعه العدّاد والمعدّل المحسوب منهما.",
          "كرر عند ست زوايا على الأقل موزعة من الصغيرة إلى الكبيرة حتى 60 درجة، وبينها حتمًا الزاويتان المعلنتان 20 و40 درجة اللتان يقارن الاستخراج معدّليهما.",
          "افتح تبويب «الرسم والاستخراج»: اقرأ ميل خط اللوغاريتمات مقابل ناقص 4 ونسبة معدّليك عند 20 و40 درجة مقابل نسبة النموذج، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل صف من عددك وزمنك أنت، وترسم المعدّل مقابل الزاوية، ثم ترسم لوغاريتم المعدّل مقابل لوغاريتم جيب نصف الزاوية وتُمرّر خط أفضل مطابقة: ميله يجب أن يساوي ناقص 4 في نموذج رذرفورد، وتُظهر المنصة نسبة الفرق بين ميلك وناقص 4. وتقارن أيضًا نسبة معدّليك عند 20 و40 درجة بنسبة النموذج عند الزاويتين نفسيهما مع نسبة الخطأ.",
        watch:"أخطاء شائعة: إيقاف العدّ قبل نهاية الفترة المعلنة، فالعدود القصيرة عند الزوايا الكبيرة أعداد صغيرة يتضخم فيها أثر أي تقريب، ولهذا ترفض المنصة أي عدّ لم يكمل الفترة المعلنة. وتغيير الزاوية في منتصف العدّ: تغيير الزاوية يصفّر العدّاد والساعة، فأكمل عدّ كل زاوية حتى النهاية. ومحاولة العدّ أو التسجيل وذراع الكاشف ما زالت تدور إلى زاويتها: انتظر حتى تستقر الذراع على التدريج أولًا. وتكديس زواياك كلها صغيرة: الميل اللوغاريتمي يحتاج زوايا كبيرة أيضًا، فوزّعها حتى 60 درجة."
      },
      en:{
        aim:"To measure how the scattering rate of alpha particles collapses with scattering angle, and to test Rutherford's fourth-power law.",
        idea:"The atom is mostly empty space: an alpha particle passing far from the tiny nucleus feels almost nothing and goes straight on, which is why most particles cross the foil with barely any deflection. One that comes close is repelled hard by the Coulomb force, and the larger the scattering angle demanded, the closer and rarer the approach must be, so the rate collapses steeply with angle. The Rutherford model describes that collapse: the rate is proportional to one over sine of half the angle raised to the fourth power.",
        steps:[
          "Switch the bench power on. Note the stated counting interval: 60 seconds of experiment time, and that the stopwatch displays experiment time on a declared compressed scale, ten experiment seconds for each real second.",
          "Set the detector to your first small angle, 15 degrees for example, on the printed scale with the control. The control turns the detector arm for real: you see it swing until it settles on the new angle, and while it is turning no count can start and no recording is accepted, and every row is stamped with the angle the arm actually reached.",
          "Start the stopwatch with its own button and let the counter accumulate for the whole interval, then stop it as exactly at 60.0 seconds as you can: an honest count is a full-interval count, and your own time is what the row records. And recording is accepted only for a count that reaches the end of the stated interval: if you stopped the watch early, restart it where it stopped and the counter keeps accumulating up to 60.0 seconds.",
          "Press Record this count: the row stores the angle, your counting time, the integer count the counter accumulated, and the rate computed from them.",
          "Repeat at at least six angles spread from small to large up to 60 degrees, necessarily including the two stated angles of 20 and 40 degrees whose rates the extraction compares.",
          "Open the graph and extraction tab: read the slope of your log-log line against minus 4 and your rate ratio at 20 and 40 degrees against the model ratio, then press the finish button."
        ],
        extract:"The bench computes each row's rate from your own count and time, plots rate against angle, then plots log rate against log sine of half the angle and fits a best fit line: its slope should equal minus 4 in the Rutherford model, and the bench shows the percentage difference between your slope and minus 4. It also compares your rate ratio at 20 and 40 degrees with the model ratio at the same two angles, with its percentage error.",
        watch:"Common mistakes: stopping the count before the stated interval ends, since the counts at large angles are small numbers in which any rounding looms large, which is why the bench refuses any count that has not completed the stated interval. Changing the angle in the middle of a count: changing the angle resets the counter and the watch, so finish each angle's count to the end. Trying to count or record while the detector arm is still turning to its angle: wait until the arm settles on the scale first. And crowding all your angles at the small end: the log-log slope needs large angles too, so spread them out to 60 degrees."
      }
    }
  },
  /* Experiment 37: THE BOHR MODEL AND LINE SPECTRA. A
     hydrogen discharge tube on the batch 14 spectrometer,
     whose grating is stated on the bench (500 or 600 lines
     per mm), so there is no calibration stage. The learner
     measures the first order angles of the three visible
     Balmer lines at the readout window's 0.1 degree
     granularity, the bench computes each wavelength from
     the stated grating equation, and the extraction compares
     them with the accepted Balmer wavelengths and builds
     the learner's Rydberg constant from their own
     wavelengths by the Balmer formula. Perfection pass
     2026-12-01: the scene is rebuilt in detail, the
     recorded angle is rounded at record time to the
     readout window's 0.1 degree least count, and the
     power switch is the tube's high-voltage supply switch
     with a real strike and warm-up state: while the
     discharge warms up the lines flicker and recording is
     refused, and off means a dark tube and no spectrum.
     Full audit in the comment above LAB_BOHR. */
  37:{
    n:37,kind:"bench",
    formula:"d\\,\\sin\\theta = m\\,\\lambda",
    init(session){
      const N=LAB_BOHR.Nset[ri(0,LAB_BOHR.Nset.length-1)];
      session.bench={N:N,d:1e6/N,power:false,warm:false,warmT0:0,warmF:0,ang:0,target:"a",rec:{a:null,b:null,g:null},tblOpen:false,sel:"tele"};
    },
    instructions:{
      ar:{
        aim:"قياس ثابت ريدبرغ R من قياساتك أنت: تشغّل أنبوبة تفريغ الهيدروجين من مصدر جهدها العالي وتنتظر استقرار خطوطها بعد الإحماء، ثم تحاذي خطوط بالمر المرئية الثلاثة واحدًا واحدًا على شعيرة التلسكوب في الرتبة الأولى وتسجّل زاوية كل خط لأقرب 0.1° على محزز معلن كثافته 500 أو 600 خط في المليمتر. من زواياك تحسب الطول الموجي لكل خط بمعادلة المحزز، ومن الأطوال الثلاثة تبني ثابت ريدبرغ بصيغة بالمر وتأخذ متوسطه، وهو القيمة التي تحكم بها على قياسك.",
        idea:"إلكترون الذرة لا يسكن إلا مستويات طاقة محددة، ولا يشعّ إلا حين يقفز بين مستويين، فيخرج الفوتون بطاقة تساوي فرق المستويين بالضبط: ولهذا يأتي طيف الهيدروجين خطوطًا منفصلة حادة لا شريطًا متصلًا من الألوان، فكل خط بصمة قفزة بعينها. وخطوط بالمر هي القفزات النازلة إلى المستوى الثاني، وألوانها وأطوالها الموجية تتنبأ بها صيغة بالمر بثابت واحد هو ثابت ريدبرغ.",
        steps:[
          "شغّل مفتاح مصدر الجهد العالي للأنبوبة بضغط جسم المصدر نفسه أعلى يسار المشهد وانتظر انتهاء الإحماء القصير: تومض الأنبوبة وخطوطها وهي تُشعِل التفريغ، والتسجيل مرفوض حتى تستقر الخطوط وتثبت وتقرأ لوحة المصدر «جاهز»، وإطفاء المصدر وإعادة تشغيله يعيدان الإحماء من جديد. ثم لاحظ كثافة المحزز المعلنة في اللوحة أعلى المشهد وتباعده المحسوب منها: المحزز معايَر ومعلن، فلا مرحلة معايرة هنا.",
          "اختر الخط الأحمر أولًا بضغط شريحته أعلى المشهد. اسحب ذراع التلسكوب بيدك حول طاولة المحزز ببطء حتى يجلس الخط الأحمر تمامًا على شعيرة التصويب الكهرمانية في منظر التلسكوب أسفل المشهد.",
          "اضبط المحاذاة بدقة بوسادتي خطوة الفيرنير تحت نافذة القراءة: كل ضغطة على وسادة تحرك الزاوية 0.1 درجة بالضبط، أو اضغط مساحة العمل ثم استخدم أسهم لوحة المفاتيح 0.1 درجة في كل ضغطة. واقرأ الزاوية بصدق في نافذة القراءة كما هي معروضة لأقرب 0.1 درجة، فالزاوية المسجلة هي الزاوية الواقفة في النافذة لحظة الضغط: لا تسجّل حتى يستقر الخط على الشعيرة.",
          "اضغط زر «تسجيل زاوية هذا الخط»: يحفظ الصف زاويتك ويحسب طولك الموجي من معادلة المحزز المعلنة. واضغط زر جدول القراءات في شريط الأدوات، وعدد الخطوط المسجلة مكتوب على الزر، فراجع زواياك وأطوالك الموجية.",
          "كرر مع الخط السماوي ثم الخط البنفسجي: اختر كل خط بشريحته، وحاذِه على الشعيرة بسحب الذراع وضبط الفيرنير، وسجّل زاويته.",
          "انظر أسفل مساحة العمل: رسم مقلوب طولك الموجي مقابل عامل بالمر وخط أفضل مطابقته ميله ثابت ريدبرغ من الرسم، وخطوات الاستخراج تُحدَّث تلقائيًا مع اكتمال الخطوط الثلاثة: قارن أطوالك الموجية بالمقبولة، واقرأ ثابت ريدبرغ الذي بنيته من أطوالك أنت بمتوسط الخطوط الثلاثة، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من زاويتك لكل خط تحسب المنصة الطول الموجي بمعادلة المحزز المعلنة، الطول الموجي يساوي التباعد في جيب الزاوية عند الرتبة الأولى، وتقارنه بالطول المقبول لذلك الخط من سلسلة بالمر مع نسبة خطئه. ثم تبني ثابت ريدبرغ من كل طول موجي قسته بصيغة بالمر، واحد على الطول الموجي يساوي الثابت في فرق مقلوبي المربعين، وتأخذ متوسط الخطوط الثلاثة مقابل القيمة المقبولة مع نسبة الخطأ، وترسم أسفل مساحة العمل مقلوب أطوالك الموجية مقابل عامل بالمر نفسه فتقرأ الثابت أيضًا من ميل خط أفضل مطابقة.",
        watch:"أخطاء شائعة: التسجيل أثناء إحماء الأنبوبة والخطوط ما زالت تومض، فمركز الخط الوامض ليس موضعًا يُقرأ، فانتظر استقرار التفريغ دائمًا. والتسجيل والخط لم يستقر على الشعيرة بعد، فزاوية بعيدة عن مركز الخط بعُشر درجة تزيح الطول الموجي كله، ولهذا وُضعت وسادتا خطوة الفيرنير وأسهم لوحة المفاتيح للضبط الأخير عشر درجة بعشر درجة. وخلط الخطوط: الأحمر هو أبعدها زاوية، فرتّب بخريطة الألوان على الشرائح في المشهد. والبحث عن رتبة ثانية: هذه المنصة تقيس الرتبة الأولى فقط كما هو معلن."
      },
      en:{
        aim:"To measure the Rydberg constant R from your own measurements: you switch on the hydrogen discharge tube at its high-voltage supply and wait for its lines to settle after the warm-up, then align the three visible Balmer lines one by one on the telescope crosshair in first order and record the angle of each line to the nearest 0.1 degree on a grating of stated density, 500 or 600 lines per millimetre. From your angles you compute the wavelength of each line by the grating equation, and from the three wavelengths you build the Rydberg constant by the Balmer formula and take its mean, the value your measurement is judged by.",
        idea:"An atom's electron lives only in definite energy levels, and radiates only when it jumps between two of them, so the photon comes out with exactly the energy difference of the two levels: that is why the hydrogen spectrum is a set of separate sharp lines and not a continuous band of colours, each line the fingerprint of one definite jump. The Balmer lines are the jumps down to the second level, and one constant, the Rydberg constant, predicts all their colours and wavelengths through the Balmer formula.",
        steps:[
          "Switch on the tube's high-voltage supply by tapping the body of the supply itself at the top left of the scene, and wait out the short warm-up: the tube and its lines flicker while the discharge strikes, and recording is refused until the lines settle and hold steady and the supply panel reads ready, and switching the supply off and on again restarts the warm-up. Then note the stated grating density in the panel above the scene and the spacing computed from it: the grating is calibrated and stated, so there is no calibration stage here.",
          "Select the red line first by tapping its chip above the scene. Drag the telescope arm by hand slowly around the grating table until the red line sits exactly on the amber crosshair in the telescope view below the scene.",
          "Refine the alignment with the two vernier step pads under the readout window: each tap on a pad moves the angle by exactly 0.1 degree, or tap the workspace and then use the keyboard arrow keys, 0.1 degree per press. Read the angle honestly in the readout window as displayed, to the nearest 0.1 degree: the recorded angle is the angle standing in the window at the moment you press, so do not record until the line rests on the crosshair.",
          "Press the record the angle of this line button: the row stores your angle and computes your wavelength from the stated grating equation. Press the readings table button in the toolbar, with the number of recorded lines written on the button, and review your angles and wavelengths.",
          "Repeat with the blue-green line and then the violet line: choose each line with its chip, align it on the crosshair by dragging the arm and refining with the vernier, and record its angle.",
          "Look below the workspace: the graph of the inverse of your wavelength against the Balmer factor, whose best fit line has the Rydberg constant as its slope, and the extraction steps update automatically as the three lines complete: compare your wavelengths with the accepted ones, and read the Rydberg constant you built from your own wavelengths as the mean of the three lines, then press the finish the experiment and save my result button."
        ],
        extract:"From your angle for each line the bench computes the wavelength with the stated grating equation, wavelength equals spacing times sine of the angle at first order, and compares it with the accepted wavelength of that Balmer line, with its percentage error. It then builds the Rydberg constant from each wavelength you measured with the Balmer formula, one over wavelength equals the constant times the difference of the inverse squares, and takes the mean of the three lines against the accepted value, with the percentage error, and below the workspace it also plots the inverse of your wavelengths against the same Balmer factor so you can read the constant again from the slope of the best fit line.",
        watch:"Common mistakes: recording during the tube's warm-up while the lines still flicker, since the centre of a flickering line is not a position that can be read, so always wait for the discharge to settle. Recording while the line has not settled on the crosshair, since an angle a tenth of a degree off the line's centre shifts the whole wavelength, which is why the vernier step pads and the keyboard arrows are there for the final adjustment, a tenth of a degree at a time. Mixing the lines up: the red is the one at the largest angle, so order them by the colour map on the chips in the scene. And hunting for a second order: this bench measures first order only, as stated."
      }
    }
  }

});

/* Register the batch 16 builders with the existing bench engine. */
/* LAB_BENCH_BUILDERS[35] is registered by labs/exp35.v1.js on load (Lab System V2). */
LAB_BENCH_BUILDERS[36]=buildRuBench;
/* LAB_BENCH_BUILDERS[37] is registered by labs/exp37.v1.js on load (Lab System V2). */

