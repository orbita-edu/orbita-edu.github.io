
"use strict";
/* ============================================================
   PHASE 2, BATCH 19: Experiments 52, 53 and 54 (radiocarbon
   dating, single-photon interference, electron diffraction)
   as hands-on benches on the same lab engine, reusing the
   kit SCALED STOPWATCH and the Geiger counter panel family
   (Exp 52, in the counting pattern of Exps 41 and 42), the
   screen ruler and the long span method of Exp 45 (Exp 53),
   and the kit RANGED VOLTMETER of batch 15 in the reading
   pattern of Exp 51 (Exp 54). Descriptors are merged into
   LAB_DEFS and builders into LAB_BENCH_BUILDERS below, so
   the existing routing picks them up with no other system
   change.

   THE STANDING RULES of batches 15 to 18 apply in full:
   every bench and its instructions screen open with a
   one-sentence AIM; instructions follow the fixed structure
   (Aim, The idea in brief, Your steps, How you extract the
   result, Watch out) through the structured descriptor
   fields; the layout is compact, with the table, graph and
   extraction in the b15 tabbed sections; controls are real,
   with a working power switch on every bench (off means a
   dark counter panel, a needle at zero, a dark screen and
   recording disabled, and on the photon bench a frozen
   experiment clock); scenes use the approved high-detail
   style (b13 shaded bodies, screws, printed scales, bench
   surface).

   CALIBRATION (audited over the full generatable parameter
   space with perfect readings at real instrument
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent; the audit ran
   on the shipped model functions themselves):
   Exp 52: session backgrounds 24, 30 and 36 counts per
   minute, modern reference corrected rates 480, 540 and
   600 counts per minute, first unknown ages 3500, 4500,
   5500 and 6500 years and second unknown ages 9500, 11500,
   13500 and 15500 years; counts are integers, the counter
   presenting the model mean count for the learner's own
   stopwatch time (a declared idealization on the bench),
   recorded to 0.1 experiment second. (Superseded by the
   2026-12-02 perfection pass audit above LAB_RD: recording
   is now gated at the full stated interval, and the worst
   age error over the full generatable space is 1.26
   percent.)
   Exp 53: wavelength, slit separation and screen distance
   drawn from the Exp 45 combination set (fringe spacing
   2.0 to 4.2 mm, span order 6, 7 or 8 with a span of at
   least 32 mm), model visibilities 0.84, 0.88 and 0.92,
   batches of 300 photons per run. Over every
   combination and every recordable final run (4, 5 or 6
   runs), the worst visibility difference is 2.12
   percent and the worst wavelength error from the two
   span readings at 0.5 mm granularity is 1.44 percent.
   Exp 54: accelerating voltages 120 to 300 V in 10 V
   steps, tube length 55 mm, graphite spacings 0.213 and
   0.123 nm, ring diameters read to 0.5 mm on the screen
   ruler. Over every recordable row set (at least 4
   distinct voltages spanning at least 170 V, enumerated
   exhaustively over all subsets of the 19 voltages), the
   worst log-log slope difference from minus one half is
   2.12 percent and the worst mean main-ring spacing
   error is 0.37 percent.
   ============================================================ */

/* ============================================================
   EXP 52: RADIOCARBON DATING
   A counting bench in the pattern of Exp 41. Stage 1 counts
   the background alone with the lead shutter closed; stage
   2 counts a modern reference sample; stages 3 and 4 count
   two unknown ancient samples. Every count runs over the
   stated interval of 60 experiment seconds on the scaled
   stopwatch (time scale declared on the bench), counts are
   integers, and the bench subtracts the learner's own
   measured background rate from every later rate
   transparently in the table. The extraction dates each
   unknown from the ratio of its corrected rate to the
   reference corrected rate, with the stated carbon-14
   half-life of 5730 years.
   ============================================================ */
/* PERFECTION PASS AUDIT, Exp 52 (2026-12-02): the full
   generatable space is 3 backgrounds x 3 reference rates x
   4 first ages x 4 second ages = 144 sessions, the stated
   half-life 5730 years being the exact value the model
   (rdFrac) and the extraction (LAB_RD.TH) both use. BEFORE
   this pass the record gate accepted any count of 10 s or
   more although the stated interval is 60 s, the stored
   count came from the raw watch value while the stored
   time was its 0.1 s rounding (two sources), and the
   stored rates were never rounded, so displayed differed
   from used. Enumerating every recordable stop of every
   stage on the 0.1 s grid from 10 to 66 s and combining
   the extremes, a perfect learner could be shown a
   background rate 10.71 percent off, a corrected rate for
   sample B 7.22 percent off, and age errors of 6.63
   percent (sample A) and 4.48 percent (sample B): three
   breaches of the 3.5 percent rule. AFTER this pass,
   recording is gated at the full stated interval (TMIN
   59.5 s at the watch least count, resumable, refusal
   stated bilingually, in the counting discipline of Exps
   36, 41 and 44), the count, the stored time and the rate
   all come from the one rounded watch reading rdWatchT,
   and every rate is rounded once at record time to the
   displayed 0.1 counts/min (rdR1), so displayed equals
   stored equals scored. Re-enumerating the extremes over
   stops from 59.5 to 70 s: worst background rate error
   2.08 percent, worst corrected reference rate error 0.21
   percent, worst corrected sample rate errors 0.44 and
   1.37 percent, worst age errors 1.26 percent (sample A,
   B 24, R0 480, age 3500) and 0.85 percent (sample B):
   every learner-visible comparison inside the rule, and
   longer stops only shrink the errors. The bench also
   gained a physical lead-shutter lever (b.shutter, the
   single source for rdRate and for the scene plate): with
   the shutter closed no sample radiation reaches the tube,
   the counter accumulates background alone, and recording
   a sample stage is refused bilingually until it is
   opened, while the background stage is refused with it
   open. The extraction now shows the logarithm steps with
   the learner's own numbers for both samples. */
const LAB_RD={Bset:[24,30,36],R0set:[480,540,600],A1set:[3500,4500,5500,6500],A2set:[9500,11500,13500,15500],TH:5730,SCALE:10,T:60,TMIN:59.5};
function rdFrac(age){return Math.pow(2,-age/LAB_RD.TH);}
function rdRate(b){
  if(b.stage===1)return b.B;
  if(!b.shutter)return b.B;
  if(b.stage===2)return b.B+b.R0;
  if(b.stage===3)return b.B+b.R0*rdFrac(b.age1);
  return b.B+b.R0*rdFrac(b.age2);
}
function rdCountAt(b,tExp){return Math.round(rdRate(b)*tExp/60);}
function rdWatchT(session){return session.sw?Math.round(session.sw.value()*10)/10:0;}
function rdR1(v){return Math.round(v*10)/10;}
function rdRecKey(stage){return ["","bg","ref","s1","s2"][stage];}
function rdStageName(stage){
  return [T("الخلفية (الحاجز مغلق)","Background (shutter closed)"),
    T("العينة المرجعية الحديثة","Modern reference sample"),
    T("العينة أ: فحم من موقد قديم","Sample A: charcoal from an ancient hearth"),
    T("العينة ب: عظم من مدفن قديم","Sample B: bone from an ancient burial")][stage-1];
}
function rdPanelSVG(b,count){
  if(!b.power)return b15DarkPanel("GEIGER COUNTER",T("شغّل طاقة المنصة لتشغيل عدّاد جايجر","Switch the bench power on to run the Geiger counter"));
  const tag=["BACKGROUND","MODERN REFERENCE","SAMPLE A","SAMPLE B"][b.stage-1];
  const shut=b.stage===1?"SHUTTER CLOSED (BACKGROUND)":(b.shutter?"SHUTTER OPEN":"SHUTTER CLOSED — BACKGROUND ONLY");
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة عدّاد جايجر رقمية تعرض العدد الصحيح المجموع للمرحلة الحالية وحالة الحاجز الرصاصي","A digital Geiger counter panel displaying the accumulated integer count of the current stage and the state of the lead shutter")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">GEIGER COUNTER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${count}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">cts</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">${tag}</text>
    <text class="ins-num-sm" x="336" y="142" text-anchor="end">${shut}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 count</text>
  </svg>`;
}
function rdSceneSVG(b){
  /* Sample discs as the bench models them: the modern
     reference is a fresh wood disc with growth rings, sample
     A a charcoal disc with chunk facets, sample B a bone
     disc with crack lines. The loaded disc is drawn from the
     same stage source as the counter rate; the two discs not
     loaded rest on the standards rack at the right. */
  const disc=(cx,cy,stage)=>{
    if(stage===2)return `<ellipse cx="${cx}" cy="${cy}" rx="25" ry="9" fill="#b45309" stroke="var(--ink)" stroke-width="1.4"/><ellipse cx="${cx}" cy="${cy-2}" rx="17" ry="5.5" fill="none" stroke="#7c2d12" stroke-width="1" opacity="0.7"/><ellipse cx="${cx}" cy="${cy-2}" rx="9" ry="3" fill="none" stroke="#7c2d12" stroke-width="1" opacity="0.7"/>`;
    if(stage===3)return `<ellipse cx="${cx}" cy="${cy}" rx="25" ry="9" fill="#26262a" stroke="var(--ink)" stroke-width="1.4"/><path d="M${cx-16} ${cy-3} L${cx-4} ${cy-6} L${cx+2} ${cy-1} L${cx-8} ${cy+3} Z" fill="#3f3f46" opacity="0.85"/><path d="M${cx+4} ${cy-5} L${cx+17} ${cy-2} L${cx+9} ${cy+4} L${cx+1} ${cy+1} Z" fill="#17171a" opacity="0.9"/>`;
    if(stage===4)return `<ellipse cx="${cx}" cy="${cy}" rx="25" ry="9" fill="#e7e0cd" stroke="var(--ink)" stroke-width="1.4"/><path d="M${cx-15} ${cy-4} L${cx-3} ${cy-1} L${cx+6} ${cy-5} M${cx-3} ${cy-1} L${cx+2} ${cy+4}" stroke="#a89f83" stroke-width="1.1" fill="none"/>`;
    return "";
  };
  const rackDisc=(cx,cy,stage)=>{
    if(stage===b.stage)return `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="5.5" fill="none" stroke="var(--ink)" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.55"/>`;
    if(stage===2)return `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="5.5" fill="#b45309" stroke="var(--ink)" stroke-width="1.1"/><ellipse cx="${cx}" cy="${cy-1}" rx="9" ry="3" fill="none" stroke="#7c2d12" stroke-width="0.9" opacity="0.7"/>`;
    if(stage===3)return `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="5.5" fill="#26262a" stroke="var(--ink)" stroke-width="1.1"/><path d="M${cx-8} ${cy-2} L${cx+1} ${cy-3.5} L${cx+5} ${cy} L${cx-3} ${cy+2} Z" fill="#3f3f46" opacity="0.85"/>`;
    return `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="5.5" fill="#e7e0cd" stroke="var(--ink)" stroke-width="1.1"/><path d="M${cx-8} ${cy-2} L${cx} ${cy} L${cx+7} ${cy-2}" stroke="#a89f83" stroke-width="1" fill="none"/>`;
  };
  const plateX=b.shutter?64:0;
  const raysFull=(b.power&&b.stage>1&&b.shutter)?`<line x1="168" y1="128" x2="176" y2="106" stroke="#fbbf24" stroke-width="1.6" opacity="0.6" stroke-dasharray="3 4"/><line x1="184" y1="130" x2="180" y2="106" stroke="#fbbf24" stroke-width="1.6" opacity="0.6" stroke-dasharray="3 4"/><line x1="198" y1="128" x2="186" y2="106" stroke="#fbbf24" stroke-width="1.6" opacity="0.6" stroke-dasharray="3 4"/>`:"";
  const raysBlocked=(b.power&&b.stage>1&&!b.shutter)?`<line x1="170" y1="128" x2="177" y2="118" stroke="#fbbf24" stroke-width="1.6" opacity="0.6" stroke-dasharray="3 4"/><line x1="196" y1="128" x2="189" y2="118" stroke="#fbbf24" stroke-width="1.6" opacity="0.6" stroke-dasharray="3 4"/>`:"";
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("منصة تأريخ بالكربون المشع: حجرة عينات مبطنة بالرصاص تحمل العينة الحالية تحت أنبوبة جايجر مولر، ولوح حاجز رصاصي منزلق يتحرك بذراع الحاجز، ورف معايير يحمل القرصين غير المحملين","A radiocarbon dating bench: a lead-lined sample chamber holding the current sample under a Geiger-Muller tube, a sliding lead shutter plate moved by the shutter lever, and a standards rack holding the two discs not loaded")}">
   <defs>
    <linearGradient id="rdSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8ccd2"/><stop offset="0.5" stop-color="#9aa0a8"/><stop offset="1" stop-color="#767c85"/></linearGradient>
    <linearGradient id="rdLead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b939e"/><stop offset="1" stop-color="#5d646e"/></linearGradient>
    <linearGradient id="rdCham" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset="1" stop-color="#2e3238"/></linearGradient>
   </defs>
   <rect class="b13-bench" x="0" y="192" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="200" width="360" height="16"/>
   <path d="M188 34 C 226 22, 258 30, 288 22" fill="none" stroke="var(--ink)" stroke-width="2" opacity="0.65"/>
   <rect x="168" y="26" width="30" height="66" rx="9" fill="url(#rdSteel)" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="168" y="26" width="30" height="12" rx="9" fill="#ffffff" opacity="0.28"/>
   <rect x="173" y="48" width="20" height="30" rx="6" fill="#fbbf24" opacity="${b.power?0.55:0.14}"/>
   <rect x="164" y="90" width="38" height="9" rx="3" fill="url(#rdLead)" stroke="var(--ink)" stroke-width="1.2"/>
   <line x1="183" y1="99" x2="183" y2="106" stroke="var(--ink)" stroke-width="2.2"/>
   <text class="ins-num-sm" x="150" y="20" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <rect x="96" y="104" width="174" height="88" rx="10" fill="url(#rdCham)" stroke="var(--ink)" stroke-width="1.6"/>
   <rect x="104" y="112" width="158" height="72" rx="7" fill="#1d2025"/>
   ${b14Screw(108,116)}${b14Screw(258,116)}${b14Screw(108,180)}${b14Screw(258,180)}
   <rect x="126" y="158" width="114" height="9" rx="3" class="ins-metal"/>
   <rect x="176" y="148" width="14" height="11" class="ins-metal"/>
   ${b.stage>1?disc(183,146,b.stage):`<ellipse cx="183" cy="146" rx="25" ry="9" fill="none" stroke="#8a8f98" stroke-width="1.1" stroke-dasharray="4 3"/>`}
   ${raysFull}${raysBlocked}
   <g transform="translate(${plateX} 0)">
     <rect x="118" y="108" width="130" height="10" rx="2.5" fill="url(#rdLead)" stroke="var(--ink)" stroke-width="1.3"/>
     <rect x="118" y="108" width="130" height="3.5" rx="1.7" fill="#ffffff" opacity="0.25"/>
     <rect x="242" y="105" width="16" height="16" rx="3" fill="url(#rdSteel)" stroke="var(--ink)" stroke-width="1.2"/>
   </g>
   <text class="ins-num-sm" x="6" y="20">${b.shutter?T("الحاجز: مفتوح","shutter: open"):T("الحاجز: مغلق","shutter: closed")}</text>
   <text class="ins-num-sm" x="183" y="212" text-anchor="middle" style="fill:var(--muted)">${b.stage===1?T("حجرة العينات فارغة: الخلفية وحدها","sample chamber empty: background alone"):rdStageName(b.stage)}</text>
   <rect x="288" y="96" width="60" height="96" rx="8" class="b13-body"/>
   <rect x="288" y="96" width="60" height="12" rx="8" class="b13-shade"/>
   ${rackDisc(318,124,2)}${rackDisc(318,148,3)}${rackDisc(318,172,4)}
   <text class="ins-num-sm" x="318" y="88" text-anchor="middle">${T("رف العينات","sample rack")}</text>
  </svg>`;
}
function buildRdBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_RD.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center">
     <span id="rdPwr"></span>
     <button type="button" class="lab-chip" id="rdStage1"></button>
     <button type="button" class="lab-chip" id="rdStage2"></button>
     <button type="button" class="lab-chip" id="rdStage3"></button>
     <button type="button" class="lab-chip" id="rdStage4"></button>
   </div>
   <div class="lab-matrow" style="align-items:center">
     <span id="rdShutter"></span>
   </div>
   <div class="lab-scene" id="rdScene" dir="ltr"></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="rdCounter"></div>
     <div id="rdSw"></div>
   </div>
   <button class="btn amber block" id="rdRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="rdHint"></p>
   ${b15TabsHTML("rd")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#rdHint");
  if(session.sw)q("#rdSw").appendChild(session.sw.el);
  let lastCount=-1,lastPower=null,lastStage=null;
  const curCount=()=>b.power?rdCountAt(b,rdWatchT(session)):0;
  const paintCounter=()=>{
    const ct=q("#rdCounter");if(!ct)return;
    const c=curCount();
    if(c!==lastCount||b.power!==lastPower||b.stage!==lastStage){lastCount=c;lastPower=b.power;lastStage=b.stage;ct.innerHTML=rdPanelSVG(b,c);}
  };
  const paint=()=>{
    const sc=q("#rdScene");if(sc)sc.innerHTML=rdSceneSVG(b);
    const pw=q("#rdPwr");if(pw)pw.innerHTML=b15PwrHTML("rdPwrBtn",b.power);
    const pb=q("#rdPwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;lastPower=null;paint();paintCounter();};
    const sh=q("#rdShutter");if(sh)sh.innerHTML=`<button type="button" class="b15-pwr${b.shutter?" on":""}" id="rdShutterBtn" aria-pressed="${b.shutter}"><span class="b15-track"><span class="b15-knob"></span></span><span>${T("ذراع الحاجز الرصاصي: ","Lead shutter lever: ")}${b.shutter?T("مفتوح","OPEN"):T("مغلق","CLOSED")}</span></button>`;
    const sb=q("#rdShutterBtn");if(sb)sb.onclick=()=>{
      b.shutter=!b.shutter;lastCount=-1;
      if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();hint.textContent=b.shutter
        ?T("فتحت الحاجز الرصاصي فانزلق لوحه في المشهد وصُفّر العدّاد والساعة: العدّ الواحد يكون على حالة حاجز واحدة، فابدأ عدًّا جديدًا كاملًا والحاجز مفتوح.","You opened the lead shutter and its plate slid in the scene, so the counter and the watch were reset: one count belongs to one shutter state, so start a fresh full count with the shutter open.")
        :T("أغلقت الحاجز الرصاصي فانزلق لوحه فوق العينة وصُفّر العدّاد والساعة: العدّ الواحد يكون على حالة حاجز واحدة، فابدأ عدًّا جديدًا كاملًا والحاجز مغلق.","You closed the lead shutter and its plate slid over the sample, so the counter and the watch were reset: one count belongs to one shutter state, so start a fresh full count with the shutter closed.");}
      paint();
    };
    for(let s=1;s<=4;s++){
      const ch=q("#rdStage"+s);if(!ch)continue;
      const rec=b[rdRecKey(s)];
      ch.textContent=rdStageName(s)+(rec?T("، سُجّلت "," , recorded ")+AR(rec.N)+T(" عدّة"," counts"):"");
      ch.classList.toggle("on",b.stage===s);
      ch.classList.toggle("done",!!rec);
    }
    const rec=q("#rdRec");if(rec)rec.textContent=T("تسجيل عدّ هذه المرحلة (العدد والزمن)","Record the count of this stage (count and time)");
    paintCounter();
  };
  paint();paintRdData(session);b15WireTabs(stage,"rd",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const resetSwSoft=msg=>{
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();if(msg)hint.textContent=msg;}
  };
  const goStage=s=>{
    if(s===b.stage)return;
    const need=[null,null,"bg","ref","s1"][s];
    if(need&&!b[need]){hint.textContent=T("هذه المرحلة مقفلة حتى تسجّل المرحلة التي قبلها: الترتيب إلزامي، فالخلفية أولًا، ثم المرجعية، ثم العينتان بالترتيب.","This stage stays locked until you record the stage before it: the order is compulsory, background first, then the reference, then the two samples in order.");return;}
    b.stage=s;
    resetSwSoft(T("غيّرت المرحلة فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا كاملًا لهذه المرحلة.","You changed the stage, so the counter and the watch were reset: start a fresh full count for this stage."));
    paint();
    if(s>1&&!b.shutter)hint.textContent=T("المرحلة مفتوحة، لكن الحاجز الرصاصي ما زال مغلقًا: افتحه بذراع الحاجز قبل بدء العدّ، فالحاجز مغلقًا لا يصل إشعاع العينة إلى الأنبوبة ويعدّ العدّاد الخلفية وحدها.","The stage is open, but the lead shutter is still closed: open it with the shutter lever before you start counting, because with the shutter closed no sample radiation reaches the tube and the counter counts background alone.");
    if(s===1&&b.shutter)hint.textContent=T("رجعت إلى مرحلة الخلفية والحاجز الرصاصي مفتوح: أغلقه بذراع الحاجز قبل العدّ، فالخلفية تُعرَّف بالحاجز مغلقًا.","You are back at the background stage with the lead shutter open: close it with the shutter lever before counting, because the background is defined with the shutter closed.");
  };
  for(let s=1;s<=4;s++){const ch=q("#rdStage"+s);if(ch)ch.onclick=()=>goStage(s);}
  q("#rdRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on first; with no power the counter is dark and recording is disabled.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    if(b.stage===1&&b.shutter){hint.textContent=T("الحاجز الرصاصي مفتوح: عدّ الخلفية يُعرَّف بالحاجز مغلقًا والحجرة فارغة، فأغلق الحاجز بذراعه ثم أعد العدّ كاملًا من الصفر، فلا يُسجَّل عدّ خلفية والحاجز مفتوح.","The lead shutter is open: the background count is defined with the shutter closed and the chamber empty, so close the shutter with its lever and repeat the full count from zero; no background count is recorded with the shutter open.");return;}
    if(b.stage>1&&!b.shutter){hint.textContent=T("الحاجز الرصاصي مغلق: لوح الرصاص يحجب إشعاع العينة عن الأنبوبة، فما جمعته حتى الآن هو الخلفية وحدها لا نشاط العينة. افتح الحاجز بذراعه ثم أعد العدّ كاملًا من الصفر، فلا يُسجَّل عدّ عينة والحاجز مغلق.","The lead shutter is closed: the lead plate blocks the sample radiation from the tube, so what you have accumulated so far is background alone, not the sample activity. Open the shutter with its lever and repeat the full count from zero; no sample count is recorded with the shutter closed.");return;}
    const tq=rdWatchT(session);
    if(!(tq>=LAB_RD.TMIN)){
      hint.textContent=T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. عند هذه المعدّلات الصغيرة يشوّه تقريب العدد الصحيح وحده المعدّل المصحح، وفي العينة الأقدم يحرّك اللوغاريتمَ هذا التشويه إلى خطأ كبير في العمر، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. At these small rates, integer rounding alone distorts the corrected rate, and in the older sample the logarithm turns that distortion into a large error in the age, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");
      return;
    }
    const N=curCount();
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const tr=tq;
    if(b.stage===1)b.bg={N:N,t:tr,rate:rdR1(N*60/tr)};
    else b[rdRecKey(b.stage)]={N:N,t:tr,tot:rdR1(N*60/tr)};
    session.sw.reset();lastCount=-1;
    paint();paintRdData(session);
    hint.textContent=b.stage===1
      ?T("سُجّلت الخلفية: معدّلها من عدّك وزمنك، وستطرحه المنصة من كل مرحلة لاحقة. افتح الحاجز الرصاصي بذراعه، ثم افتح المرحلة الثانية من شرائح المراحل بالأعلى.","Background recorded: its rate comes from your count and your time, and the bench will subtract it from every later stage. Open the lead shutter with its lever, then open stage two from the stage chips above.")
      :T("سُجّل عدّ المرحلة في الجدول وصُفّرت الساعة. انتقل إلى المرحلة التالية من الشرائح بالأعلى وكرر العدّ الكامل بالفترة نفسها.","Stage count recorded in the table and the watch reset. Move to the next stage from the chips above and repeat the full count over the same interval.");
  };
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    paintCounter();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintRdData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#rdPaneT"),pG=stage.querySelector("#rdPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const recs=[];
  if(b.bg)recs.push({stage:1,N:b.bg.N,t:b.bg.t,tot:b.bg.rate,corr:null});
  if(b.ref)recs.push({stage:2,N:b.ref.N,t:b.ref.t,tot:b.ref.tot,corr:rdR1(b.ref.tot-b.bg.rate)});
  if(b.s1)recs.push({stage:3,N:b.s1.N,t:b.s1.t,tot:b.s1.tot,corr:rdR1(b.s1.tot-b.bg.rate)});
  if(b.s2)recs.push({stage:4,N:b.s2.N,t:b.s2.t,tot:b.s2.tot,corr:rdR1(b.s2.tot-b.bg.rate)});
  if(!recs.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا مراحل مسجلة بعد: قِس الخلفية أولًا بالحاجز مغلقًا، ثم المرجعية، ثم العينتين بالترتيب.","No stages recorded yet: measure the background first with the shutter closed, then the reference, then the two samples in order.")}</p>`;
  }else{
    const body=recs.map(r=>`<tr><td>${rdStageName(r.stage)}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.tot.toFixed(1)}</td><td dir="ltr">${r.corr==null?"-":r.corr.toFixed(1)}</td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr><th>${T("المرحلة","Stage")}</th><th>${T("العدد الكلي N","Total count N")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)")}</th><th>${T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)")}</th></tr></thead><tbody>${body}</tbody></table>
    <p class="small" style="margin:8px 0 0">${T("المعدّل المصحح هو المعدّل الكلي مطروحًا منه معدّل خلفيتك المقاس في المرحلة الأولى، وهو المعدّل الذي يدخل التأريخ.","The corrected rate is the total rate minus your background rate measured in stage one, and it is the rate that enters the dating.")}</p>`;
  }
  if(!(b.bg&&b.ref&&b.s1&&b.s2)){
    const miss=[];
    if(!b.bg)miss.push(T("عدّ الخلفية بالحاجز مغلقًا","the background count with the shutter closed"));
    if(!b.ref)miss.push(T("عدّ العينة المرجعية الحديثة","the count of the modern reference sample"));
    if(!b.s1)miss.push(T("عدّ العينة أ","the count of sample A"));
    if(!b.s2)miss.push(T("عدّ العينة ب","the count of sample B"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل المراحل الأربع. الناقص الآن: ","The graph and extraction unlock when all four stages are complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const corrRef=rdR1(b.ref.tot-b.bg.rate),corr1=rdR1(b.s1.tot-b.bg.rate),corr2=rdR1(b.s2.tot-b.bg.rate);
  const C=LAB_RD.TH/Math.LN2;
  const age1=corr1>0?C*Math.log(corrRef/corr1):NaN;
  const age2=corr2>0?C*Math.log(corrRef/corr2):NaN;
  const ratio1=corrRef/corr1,ratio2=corrRef/corr2,ln1=Math.log(ratio1),ln2=Math.log(ratio2);
  if(!(age1>0)||!(age2>0)){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("المعدّلات المصححة الحالية لا تعطي عمرين صالحين: معدّل عينة أقدم يجب أن يكون أصغر من معدّل المرجعية. راجع الجدول وأعد عدّ أي مرحلة تبدو غير منطقية.","The current corrected rates do not give two valid ages: the rate of an older sample must be smaller than the reference rate. Review the table and recount any stage that looks wrong.")}</p>`;
    return;
  }
  const err1=Math.abs(age1-b.age1)/b.age1*100;
  const err2=Math.abs(age2-b.age2)/b.age2*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(err1+err2)/2)));
  const pts=[{x:0,y:Math.log(corrRef)},{x:age1,y:Math.log(corr1)},{x:age2,y:Math.log(corr2)}];
  const fit=labFit(pts,"x","y");
  let html=labPlot12(pts,{prefix:"rdG",aria:T("رسم لوغاريتم المعدّل المصحح مقابل العمر الذي قسته لكل عينة مع خط أفضل مطابقة","Graph of the logarithm of the corrected rate against the age you measured for each sample, with a best fit line"),xTitle:T("العمر (سنة)","Age (years)"),yTitle:T("لوغاريتم المعدّل المصحح","ln corrected rate"),zeroX:true,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  html+=`<p class="lab-eq" dir="ltr">ln R = ${fit.slope.toExponential(3)} · t + ${fit.inter.toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("المعدّل المصحح للمرجعية الحديثة (نقطة صفر الساعة)","Corrected rate of the modern reference (the zero point of the clock)")}</span><b dir="ltr">${corrRef.toFixed(1)} counts/min</b></div>
     <div class="lab-xrow"><span>${T("المعدّل المصحح للعينة أ","Corrected rate of sample A")}</span><b dir="ltr">${corr1.toFixed(1)} counts/min</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر أ ١: نسبة المعدّلين R₀ على R بأرقامك أنت","Age A computation step 1: the ratio of the rates R0 over R, with your own numbers")}</span><b dir="ltr">${corrRef.toFixed(1)} ÷ ${corr1.toFixed(1)} = ${ratio1.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر أ ٢: لوغاريتم النسبة","Age A computation step 2: the logarithm of the ratio")}</span><b dir="ltr">ln ${ratio1.toFixed(3)} = ${ln1.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر أ ٣: العمر يساوي (عمر النصف على ln2) في لوغاريتم النسبة","Age A computation step 3: the age equals (half-life over ln 2) times the logarithm of the ratio")}</span><b dir="ltr">${C.toFixed(1)} × ${ln1.toFixed(3)} = ${Math.round(age1)} yr</b></div>
     <div class="lab-xrow"><span>${T("عمرك للعينة أ من نسبة المعدّلين","Your age for sample A from the ratio of the rates")}</span><b dir="ltr">${Math.round(age1)} yr</b></div>
     <div class="lab-xrow"><span>${T("العمر المقبول للعينة أ في هذه الجلسة","Accepted age of sample A in this session")}</span><b dir="ltr">${b.age1} yr</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ عمر العينة أ","Percentage error of the age of sample A")}</span><b dir="ltr">${err1.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("المعدّل المصحح للعينة ب","Corrected rate of sample B")}</span><b dir="ltr">${corr2.toFixed(1)} counts/min</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر ب ١: نسبة المعدّلين R₀ على R بأرقامك أنت","Age B computation step 1: the ratio of the rates R0 over R, with your own numbers")}</span><b dir="ltr">${corrRef.toFixed(1)} ÷ ${corr2.toFixed(1)} = ${ratio2.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر ب ٢: لوغاريتم النسبة","Age B computation step 2: the logarithm of the ratio")}</span><b dir="ltr">ln ${ratio2.toFixed(3)} = ${ln2.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("خطوة حساب عمر ب ٣: العمر يساوي (عمر النصف على ln2) في لوغاريتم النسبة","Age B computation step 3: the age equals (half-life over ln 2) times the logarithm of the ratio")}</span><b dir="ltr">${C.toFixed(1)} × ${ln2.toFixed(3)} = ${Math.round(age2)} yr</b></div>
     <div class="lab-xrow"><span>${T("عمرك للعينة ب من نسبة المعدّلين","Your age for sample B from the ratio of the rates")}</span><b dir="ltr">${Math.round(age2)} yr</b></div>
     <div class="lab-xrow"><span>${T("العمر المقبول للعينة ب في هذه الجلسة","Accepted age of sample B in this session")}</span><b dir="ltr">${b.age2} yr</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ عمر العينة ب","Percentage error of the age of sample B")}</span><b dir="ltr">${err2.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="rdFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#rdFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أرّخت عينتين أثريتين بالكربون المشع بنفسك: بدأت بالخلفية وحدها والحاجز الرصاصي مغلق فوجدت معدّلها "+AR(b.bg.rate.toFixed(1))+" عدّ/دقيقة من عدّك أنت، ثم عدّت العينة المرجعية الحديثة فجاء معدّلها المصحح "+AR(corrRef.toFixed(1))+" عدّ/دقيقة، وهو نقطة صفر الساعة. ثم عدّت العينة أ (فحم الموقد) والعينة ب (عظم المدفن) بالفترة نفسها وصححت معدّليهما بخلفيتك، فجاء عمر أ عندك "+AR(Math.round(age1))+" سنة مقابل المقبول "+AR(b.age1)+" سنة، بنسبة خطأ "+AR(err1.toFixed(1))+"٪، وعمر ب عندك "+AR(Math.round(age2))+" سنة مقابل المقبول "+AR(b.age2)+" سنة، بنسبة خطأ "+AR(err2.toFixed(1))+"٪. الدرس: الكائن الحي يبدّل كربونه مع الهواء طوال حياته فتبقى نسبة الكربون 14 فيه ثابتة، ومن لحظة موته يقف التبديل وتبدأ النسبة بالتنصيف كل 5730 سنة، فنسبة المعدّلين وحدها، لا المعدّل المطلق، هي الساعة.",
      "You dated two ancient samples by radiocarbon yourself: you began with the background alone, the lead shutter closed, and found its rate to be "+b.bg.rate.toFixed(1)+" counts per minute from your own count, then you counted the modern reference sample and its corrected rate came out as "+corrRef.toFixed(1)+" counts per minute, the zero point of the clock. Then you counted sample A (the hearth charcoal) and sample B (the burial bone) over the same interval and corrected their rates by your background, giving your age for A as "+Math.round(age1)+" years against the accepted "+b.age1+" years, a percentage error of "+err1.toFixed(1)+"%, and your age for B as "+Math.round(age2)+" years against the accepted "+b.age2+" years, a percentage error of "+err2.toFixed(1)+"%. The lesson: a living organism exchanges its carbon with the air all its life, so its carbon-14 fraction stays fixed, and from the moment of death the exchange stops and the fraction starts halving every 5730 years, so the ratio of the two rates alone, not the absolute rate, is the clock.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Exp 53 bench code (moved to labs/exp53.v1.js) ----------
   The single-photon interference bench engine (LAB_PH, PH_GEOM,
   the phMakeSample, phCombos and phIntensity helpers,
   phSceneSVG, phHistSVG, buildPhBench, paintPhData) lives in
   labs/exp53.v1.js (Lab System V2) and is loaded on demand by
   the Lab System V2 loader for experiment 53 in this file,
   exactly as Experiment 51's bench lives in labs/exp51.v1.js.
   What stays in this monolith for Experiment 53, and why: the
   LAB_DEFS[53] descriptor below with its init and instructions
   (platform registry data; its init runs only through
   startBenchLab, which the loader wraps, so phMakeSample and
   phMirror exist by then), the theory, quiz and numeric
   content for 53, and the fs53 workspace shell, prep contract
   and prediction, free play, sound and Orbi guidance blocks,
   which read the bench's functions at run time behind their
   existing typeof guards, exactly as the fs51 shell reads
   Experiment 51's. The shared primitives the bench calls stay
   in this shell: T, AR, ri, LANG, LAB_SESSION, b14Screw,
   b15DarkPanel, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, labPlot12 and
   LAB_INSTRUMENTS. */

/* ---------- Exp 54 bench code (moved to labs/exp54.v1.js) ----------
   The electron diffraction bench engine (LAB_ED, ED_GEOM, the
   edLambda, edDiam and edSpacing helpers, edSceneInner,
   buildEdBench, paintEdData) lives in labs/exp54.v1.js (Lab
   System V2) and is loaded on demand by the Lab System V2
   loader for experiment 54 in this file, exactly as
   Experiment 53's bench lives in labs/exp53.v1.js. What stays
   in this monolith for Experiment 54, and why: the
   LAB_DEFS[54] descriptor below with its init and instructions
   (platform registry data; its init runs only through
   startBenchLab, which the loader wraps, so edMakeSamples
   exists by then), the theory, quiz and numeric content for
   54, and the fs54 workspace shell, prep contract and
   prediction, free play, sound and Orbi guidance blocks,
   which read the bench's functions at run time behind their
   existing typeof guards, exactly as the fs53 shell reads
   Experiment 53's. The shared primitives the bench calls stay
   in this shell: T, AR, b14Screw, feedbackBox,
   typesetInlineTex, renderLabInstructions, completeExp,
   labPlot12, labFit and LAB_INSTRUMENTS. */


/* ---------- Batch 19 descriptors ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 52: RADIOCARBON DATING. A four stage counting
     bench in the Exp 41 pattern: background first with the
     stated shutter closed, then a modern reference sample,
     then two unknown ancient samples, each over the stated
     interval of 60 experiment seconds. The extraction dates
     each unknown from the ratio of the corrected rates with
     the stated half-life of 5730 years. */
  52:{
    n:52,kind:"bench",
    formula:"t = \\frac{T_{1/2}}{\\ln 2}\\,\\ln\\frac{R_0}{R}, \\qquad T_{1/2} = 5730\\ \\mathrm{yr}",
    init(session){
      session.bench={B:LAB_RD.Bset[ri(0,LAB_RD.Bset.length-1)],R0:LAB_RD.R0set[ri(0,LAB_RD.R0set.length-1)],age1:LAB_RD.A1set[ri(0,LAB_RD.A1set.length-1)],age2:LAB_RD.A2set[ri(0,LAB_RD.A2set.length-1)],power:false,shutter:false,stage:1,bg:null,ref:null,s1:null,s2:null,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"تأريخ عينتين أثريتين مجهولتين بقياس معدّل عدّ الكربون 14 فيهما نسبة إلى عينة حديثة مرجعية تقيسها بنفسك.",
        idea:"الكائن الحي يتبادل الكربون مع الغلاف الجوي طوال حياته، فتبقى نسبة الكربون 14 إلى الكربون 12 فيه ثابتة عند القيمة الجوية. فإذا مات توقف التبادل وبدأت الساعة: مخزون الكربون 14 يضمحل بعمر نصف 5730 سنة ولا يُعوَّض، فتهبط النسبة بلا توقف. ولأن المعدّل الذي يعدّه الجهاز يتناسب مع النسبة الباقية، فإن نسبة معدّل العينة المصحح إلى معدّل عينة حديثة هي كسر البقاء نفسه، واللوغاريتم يقلب هذا الكسر إلى زمن. ولا عدّ يخلو من الخلفية، فتُقاس أولًا بالحاجز مغلقًا وتُطرح من كل مرحلة.",
        steps:[
          "شغّل طاقة المنصة وابقَ في المرحلة الأولى وتأكد أن ذراع الحاجز الرصاصي على «مغلق»: اللوح الرصاصي فوق الحجرة الفارغة، فالعدّاد يعدّ إشعاع الخلفية وحده.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال فترة العدّ المعلنة كاملة، 60 ثانية من زمن التجربة، ثم أوقفها عند 60.0: لا يُسجَّل أي عدّ قبل اكتمال الفترة كاملة (59.5 ثانية على الأقل بدقة الساعة)، فإن أوقفتها قبل اكتمالها فأعد تشغيلها من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة، وزمنك المسجل بدقة 0.1 ثانية هو ما يُحسب به المعدّل.",
          "اضغط زر تسجيل عدّ المرحلة: تحفظ المنصة العدد والزمن ومعدّل الخلفية المحسوب منهما لتطرحه من كل مرحلة لاحقة.",
          "افتح الحاجز الرصاصي بذراع الحاجز حتى ينزلق لوحه جانبًا، ثم افتح المرحلة الثانية من شرائح المراحل: العينة المرجعية الحديثة على الصينية. عُدّ بالفترة نفسها كاملة وسجّل: معدّلها المصحح هو نقطة صفر ساعتك. والحاجز مغلقًا لا يصل إشعاع أي عينة إلى العدّاد، فلا يُسجَّل عدّ عينة والحاجز مغلق.",
          "افتح المرحلة الثالثة: العينة أ، فحم من موقد قديم. عُدّ بالفترة نفسها بالضبط وسجّل.",
          "افتح المرحلة الرابعة: العينة ب، عظم من مدفن قديم. عُدّ بالفترة نفسها بالضبط وسجّل.",
          "افتح تبويب «الرسم والاستخراج»: اقرأ عمر كل عينة من نسبة معدّلها المصحح إلى معدّل المرجعية مقابل عمرها المقبول ونسبة الخطأ، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل مرحلة من عددك وزمنك أنت وتطرح منه معدّل خلفيتك المقاس، ثم تؤرخ كل عينة بالعلاقة المعلنة: العمر يساوي عمر النصف على ln2 مضروبًا في لوغاريتم نسبة معدّل المرجعية المصحح إلى معدّل العينة المصحح. وتقارن عمرك لكل عينة بعمرها المقبول في هذه الجلسة مع نسبة الخطأ، وترسم لوغاريتم المعدّل المصحح مقابل أعمارك المقاسة مع خط أفضل مطابقة لترى الهبوط الأسي نفسه. وفي تبويب الاستخراج ترى خطوات حساب كل عمر بأرقامك أنت معروضة خطوة خطوة: نسبة المعدّلين المصححين، ثم لوغاريتمها الطبيعي، ثم ضربها في عمر النصف على ln2.",
        watch:"أخطاء شائعة: تخطي قياس الخلفية أو قياسها بعد العينات، فكل عدّ يشمل الخلفية والطرح لا يصح إلا بخلفية مقاسة في الجلسة نفسها وبالترتيب نفسه. وتغيير فترة العدّ بين المراحل: الفترة المختلفة تجعل المعدّلات غير قابلة للمقارنة في نسبة واحدة، فالفترة الواحدة المعلنة لكل عدّ. وتغيير المرحلة في منتصف العدّ: التغيير يصفّر العدّاد والساعة، فأكمل عدّ كل مرحلة حتى النهاية."
      },
      en:{
        aim:"To date two unknown ancient samples by measuring their carbon-14 count rates relative to a modern reference sample that you measure yourself.",
        idea:"A living organism exchanges carbon with the atmosphere all its life, so the ratio of carbon-14 to carbon-12 inside it stays fixed at the atmospheric value. When it dies the exchange stops and the clock starts: the carbon-14 stock decays with a half-life of 5730 years and is never replaced, so the ratio falls without pause. Because the rate the counter registers is proportional to the surviving fraction, the ratio of a sample corrected rate to the rate of a modern sample is the survival fraction itself, and the logarithm turns that fraction into a time. And no count is free of the background, so it is measured first with the shutter closed and subtracted from every stage.",
        steps:[
          "Switch the bench power on and stay in stage one, and make sure the lead shutter lever is at CLOSED: the lead plate sits over the empty chamber, so the counter counts background radiation alone.",
          "Start the stopwatch with its own button and let the counter accumulate for the full stated counting interval, 60 seconds of experiment time, then stop it at 60.0: no count is recorded before the full interval is complete (at least 59.5 seconds at the watch least count), and if you stop it early, restart it where it stopped and the counter keeps accumulating until the interval is complete; your recorded time, at 0.1 second granularity, is what the rate is computed from.",
          "Press Record the count of this stage: the bench stores the count, the time, and the background rate computed from them, to subtract from every later stage.",
          "Open the lead shutter with the shutter lever until its plate slides aside, then open stage two from the stage chips: the modern reference sample is on the tray. Count over the full same interval and record: its corrected rate is the zero point of your clock. With the shutter closed no sample radiation reaches the counter, so no sample count is recorded with the shutter closed.",
          "Open stage three: sample A, charcoal from an ancient hearth. Count over exactly the same interval and record.",
          "Open stage four: sample B, bone from an ancient burial. Count over exactly the same interval and record.",
          "Open the graph and extraction tab: read the age of each sample from the ratio of its corrected rate to the reference rate, against its accepted age and the percentage error, then press the finish button."
        ],
        extract:"The bench computes each stage rate from your own count and time and subtracts your measured background rate, then dates each sample with the stated relation: the age equals the half-life over ln 2 times the logarithm of the ratio of the reference corrected rate to the sample corrected rate. It compares your age for each sample with its accepted age in this session, with the percentage error, and plots the logarithm of the corrected rate against your measured ages with a best fit line so you can see the exponential fall itself. In the extraction tab you see the computation steps of each age with your own numbers, step by step: the ratio of the two corrected rates, then its natural logarithm, then its product with the half-life over ln 2.",
        watch:"Common mistakes: skipping the background measurement or measuring it after the samples, since every count includes the background and the subtraction is only valid with a background measured in the same session and in the same order. Changing the counting interval between stages: different intervals make the rates not comparable in a single ratio, so keep the one stated interval for every count. And changing the stage in the middle of a count: changing the stage resets the counter and the watch, so finish each stage count to the end."
      }
    }
  },
  /* Experiment 53: SINGLE-PHOTON INTERFERENCE. A build-up
     bench in the direct-manipulation paradigm: stated batch
     per run, stated run length on the experiment clock, at
     least four runs, the histogram readout of the central,
     first-order and first minimum bins, and the span
     positions of the peaks of order plus and minus N read
     by dragging the measuring marker by hand on the screen
     ruler (with 0.5 mm step pads and keyboard arrows for
     the final hunt). The extraction takes the visibility
     from the final run bin counts and the wavelength from
     the span, as in Exp 45. Three photon source samples,
     one at each of the generator's own wavelengths, each
     with its own preserved runs, positions, table, graph
     and extraction; completing one source satisfies the
     goal. */
  53:{
    n:53,kind:"bench",
    formula:"\\Delta y = \\frac{\\lambda L}{d}, \\qquad V = \\frac{N_{max} - N_{min}}{N_{max} + N_{min}}",
    init(session){
      session.bench={samples:[405,532,650].map(lam=>phMakeSample(lam)),ix:0,power:false,binSel:"c0",runState:"idle",marker:0,target:"L",tblOpen:false,sel:"marker"};
      phMirror(session);
    },
    instructions:{
      ar:{
        aim:"قياس وضوح أهداب تداخل الشق المزدوج والطول الموجي لمصدر فوتونات مفردة من قياساتك أنت: تختار مصدرًا من المصادر الثلاثة A وB وC بفصل شقين d وبعد شاشة L معلنين لكل مصدر، وتشغّل الطاقة بضغط جسم المصدر، ثم تراكم النقاط تشغيلًا بعد تشغيل، كل تشغيل 12 ثانية من زمن التجربة يضيف 300 فوتون، وتسجّل أعداد خانات المدرج حتى أربعة تشغيلات على الأقل. من أعداد تشغيلك الأخير تحسب وضوح الأهداب، ومن موضعي قمتي الرتبتين المعلنتين اللذين تقيسهما بسحب علامة القياس على مسطرة الشاشة تحسب الامتداد وتباعد الأهداب والطول الموجي، وإكمال مصدر واحد يحقق هدف التجربة.",
        idea:"الفوتون الواحد يهبط على الشاشة نقطة واحدة فقط، في موضع يبدو عشوائيًا، ولا يحمل أي أثر لهدبة. لكن حين تتراكم آلاف النقاط من فوتونات أُرسلت واحدًا واحدًا تظهر الأهداب من التراكم وحده: مواضع ممتنعة لا يهبط فيها فوتون أبدًا تقريبًا، ومواضع مزدحمة، كأن كل فوتون تداخل مع نفسه عبر الشقين معًا. ووضوح الأهداب يقيس عمق هذا التداخل: الفرق بين عدد خانة القمة المركزية وعدد خانة الحد الأدنى الأول على مجموعهما. وتعرض المنصة بصدق معلن النمط المتراكم للنموذج، فأعداد الخانات متوسطات النموذج للعدد الكلي، وهي مثالية معلنة لإحصاءات العدّ الحقيقية.",
        steps:[
          "اختر مصدر الفوتونات الأول من شرائح المصادر فوق المشهد: على المنصة ثلاثة مصادر (A وB وC) بأطوال موجية مختلفة من مولّد المنصة، ولكل مصدر فصل شقين وبعد شاشة معلنان وتشغيلاته ومواضعه وجدوله واستخراجه المحفوظة، وإكمال مصدر واحد يحقق هدف التجربة. اضغط جسم المصدر في المشهد لتشغيل الطاقة. لاحظ فصل الشقين المعلن وبعد الشاشة المعلن لهذا المصدر وعدد فوتونات الدفعة الواحدة المعلن، واترك الطول الموجي والوضوح مخفيين حتى الاستخراج.",
          "اختر خانة القمة المركزية من شرائح الخانات واقرأ عددها الحالي على قراءة المدرج: صفر قبل أي تشغيل.",
          "شغّل ساعة الإيقاف بزرها لبدء تشغيل التراكم الأول: النقاط تظهر على الشاشة نقطة نقطة طوال 12 ثانية من زمن التجربة. أوقف الساعة عند اكتمال التشغيل.",
          "اقرأ أعداد الخانات الأربع من قراءة المدرج باختيار كل خانة من شرائحها: القمة المركزية، وقمة الرتبة الأولى يسارًا ويمينًا، وخانة الحد الأدنى الأول، ثم اضغط زر تسجيل هذا التشغيل، فيظهر الصف في جدول القراءات خلف زر الجدول داخل مساحة العمل.",
          "كرر التشغيل والتسجيل حتى أربعة تشغيلات على الأقل، ولك أن تكمل حتى ستة: النمط يزداد وضوحًا مع التراكم وعدد الخانات يكبر بنفس النسب.",
          "بعد أربعة تشغيلات، اختر الهدف الأيسر من شريحتي الهدف، ثم اسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز قمة الرتبة المعلنة يسار المركز، واضبط المركز بوسادتي خطوة العلامة ±0.5 mm أسفل المشهد (كل ضغطة تحرّك العلامة نصف مليمتر وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح بعد الضغط على العلامة لتركيز مساحة العمل، واقرأ موضعها الواقف على المسطرة ثم اضغط زر تسجيل موضع هذا الهدف. كرر مع الهدف الأيمن وقمة الرتبة المقابلة يمينًا.",
          "افتح جدول القراءات بزر الجدول لمراجعة تشغيلات هذا المصدر، ثم انظر أسفل مساحة العمل: الرسم والاستخراج يظهران تلقائيًا عند اكتمال البيانات، فاقرأ وضوح أهدابك من أعداد تشغيلك الأخير مقابل وضوح النموذج، وطولك الموجي من الامتداد عبر القمتين مقابل المقبول، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من صف تشغيلك الأخير تحسب المنصة وضوحك بالعلاقة المعلنة: عدد خانة القمة المركزية ناقص عدد خانة الحد الأدنى الأول، على مجموعهما، وتقارنه بوضوح النموذج المحسوب عند الخانتين نفسيهما مع نسبة الفرق. ومن موضعي القمتين اللذين قستهما بسحب العلامة على مسطرة الشاشة تحسب الامتداد عبر الرتبتين وتقسمه على عدد التباعدات لتحصل على تباعد أهدابك، ثم طولك الموجي من العلاقة λ تساوي تباعد الأهداب في فصل الشقين على بعد الشاشة، وتقارنه بالطول الموجي المقبول للمصدر مع نسبة الخطأ.",
        watch:"أخطاء شائعة: الحكم على النمط من تشغيل واحد: بعد دفعة واحدة النقاط مبعثرة والوضوح المحسوب من أعداد صغيرة لا معنى له، فالصبر عبر التشغيلات هو التجربة نفسها. وتسجيل التشغيل قبل اكتماله على الساعة: كل تشغيل يضيف الدفعة المعلنة نفسها عند اكتمال ثوانيه الاثنتي عشرة فقط. وقراءة موضع القمة من حافة شريط النقاط لا من مركزه: القمم مراكز الشرائط المضيئة، والقراءة من الحافة خطأ حقيقي لا يصلحه أي حساب، ومركز الشريط يُصاد بوسادتي الخطوة أو بالأسهم بعد السحب الخشن."
      },
      en:{
        aim:"To measure the fringe visibility of the double-slit interference and the wavelength of a single-photon source from your own measurements: you choose one of the three sources, A, B and C, each with a stated slit separation d and screen distance L, switch the power on by tapping the body of the source, then accumulate the dots run by run, each run of 12 seconds of experiment time adding 300 photons, and record the histogram bin counts up to at least four runs. From the counts of your final run you compute the fringe visibility, and from the positions of the peaks of the two stated orders, which you measure by dragging the measuring marker on the screen ruler, you compute the span, the fringe spacing and the wavelength, and completing one source achieves the goal of the experiment.",
        idea:"A single photon lands on the screen as one dot only, at a seemingly random position, carrying no trace of a fringe. But when thousands of dots from photons sent one at a time accumulate, the fringes emerge from the accumulation alone: forbidden positions where almost no photon ever lands, and crowded positions, as if each photon had interfered with itself through both slits together. The fringe visibility measures the depth of this interference: the count of the central maximum bin minus the count of the first minimum bin, over their sum. The bench declares honestly that it presents the model's accumulated pattern, so the bin counts are the model means for the accumulated total, a declared idealization of true counting statistics.",
        steps:[
          "Select the first photon source from the source chips above the scene: the bench holds three sources (A, B and C) at different wavelengths from the bench's own generator, each with its stated slit separation and screen distance and its own runs, positions, table and extraction preserved, and completing one source achieves the goal of the experiment. Tap the body of the source in the scene to switch the power on. Note the stated slit separation, the stated screen distance for this source and the stated batch of photons per run, and leave the wavelength and the visibility hidden until the extraction.",
          "Select the central maximum bin from the bin chips and read its current count on the histogram readout: zero before any run.",
          "Start the stopwatch with its own button to begin the first accumulation run: dots appear on the screen one by one for 12 seconds of experiment time. Stop the watch when the run completes.",
          "Read the counts of the four bins on the histogram readout by selecting each bin from its chips: the central maximum, the first-order maximum on the left and on the right, and the first minimum bin, then press Record this run, and the row appears in the readings table behind the table button inside the workspace.",
          "Repeat the run and the recording up to at least four runs, and you may continue to six: the pattern grows clearer with accumulation and the bin counts grow in the same proportions.",
          "After four runs, choose the left target from the two target chips, then drag the measuring marker by hand on the screen ruler until its line stands on the centre of the peak of the stated order to the left of centre, refine the centre with the two marker step pads, ±0.5 mm, at the bottom of the scene (each tap moves the marker by half a millimetre and applies at the moment of the tap itself) or with the keyboard arrows after tapping the marker to focus the workspace, read its standing position on the ruler, then press Record this target position. Repeat with the right target and the matching order peak on the right.",
          "Open the readings table with the table button to review the runs of this source, then look below the workspace: the graph and extraction appear automatically when the data is complete, so read your fringe visibility from the counts of your final run against the model visibility, and your wavelength from the span across the two peaks against the accepted value, then press the finish button."
        ],
        extract:"From the row of your final run the bench computes your visibility with the stated relation: the count of the central maximum bin minus the count of the first minimum bin, over their sum, and compares it with the model visibility computed at the same two bins, with the percentage difference. From the two peak positions you measured by dragging the marker on the screen ruler it computes the span across the two orders and divides it by the number of spacings to get your fringe spacing, then your wavelength from lambda equals the fringe spacing times the slit separation over the screen distance, and compares it with the accepted wavelength of the source, with the percentage error.",
        watch:"Common mistakes: judging the pattern from a single run: after one batch the dots are scattered and a visibility computed from small counts means nothing, so patience across the runs is the experiment itself. Recording a run before it completes on the watch: each run adds its stated batch only when its twelve seconds complete. And reading a peak position from the edge of a dot band instead of its centre: the peaks are the centres of the bright bands, and a reading taken at an edge is a real error no later calculation can repair; the centre of the band is hunted with the step pads or the arrows after the coarse drag."
      }
    }
  },

  /* Experiment 54: ELECTRON DIFFRACTION. A diffraction tube
     bench in the direct-manipulation paradigm of Exp 51 and
     53: the learner switches the power with the rocker on
     the supply base and the gun heater by tapping the gun
     body, rotates the voltage knob by dragging it, reads
     the voltage on the ranged voltmeter, and measures the
     two ring diameters by dragging the measuring marker by
     hand on the screen ruler (step pads and keyboard arrows
     refine it by 0.125 mm of radius, so diameters stand on
     the 0.25 mm ruler grid), recording each diameter and
     then the row. Three target foils (the shipped graphite
     plus two further stated spacings), each with its own
     preserved rows; at least four voltages spanning at
     least 170 V unlock the extraction: the log-log slope
     against minus one half, and the mean main-ring spacing
     against the accepted spacing of the fitted target. */
  54:{
    n:54,kind:"bench",
    formula:"\\lambda = \\frac{h}{\\sqrt{2 m_e e V}}, \\qquad d = \\frac{2 L \\lambda}{D}",
    init(session){
      session.bench={power:false,heater:false,Vset:200,range:300,samples:edMakeSamples(),ix:0,tblOpen:false,sel:"knob",mkr:20,tgt:"in",pendD1:null,pendD2:null};
    },
    instructions:{
      ar:{
        aim:"التحقق من فرضية دي برولي من قياساتك أنت: تختار هدفًا من الأهداف الثلاثة A وB وC بتباعدين معلنين لحلقتيه وطول أنبوبة معلن L يساوي 55 mm، وتشغّل الطاقة وسخّان المدفع، ثم عند أربعة جهود تسريع على الأقل تمتد 170 V فأكثر تقرأ الجهد على فولتميتر ذي مديات وتقيس قطري حلقتي الحيود بسحب علامة القياس على مسطرة الشاشة وتسجّل الصف. من قطر الحلقة الرئيسية في كل صف يخرج طولك الموجي، وميل خط لوغاريتمه مقابل لوغاريتم الجهد يجب أن يساوي سالب نصف إن صحت فرضية دي برولي، ومتوسط تباعد الحلقة الرئيسية يقارن بمقبول الهدف، وإكمال هدف واحد يحقق هدف التجربة.",
        idea:"دي برولي اقترح أن كل جسيم متحرك يحمل طولًا موجيًا يساوي ثابت بلانك على زخمه، فإلكترون سرّعه جهد V طوله الموجي يتناسب مع واحد على جذر V. وعند جهود مئات الفولتات يكون هذا الطول بحجم التباعدات بين ذرات البلورة، فتعمل مستويات الهدف عمل محزز: لا تنعكس الحزمة بقوة إلا عند زوايا براج، ويرسم مخروط الحيود لكل عائلة مستويات حلقة متوهجة على الشاشة. والحلقتان لعائلتين: الداخلية للتباعد الأكبر والخارجية للتباعد الأصغر، وكلما زاد الجهد قصُر الطول الموجي وضاقت الحلقتان معًا بنفس نسبة الجذر. وعلى المنصة ثلاثة أهداف: الهدف A هو الجرافيت بتباعديه 0.213 و0.123 nm، والهدفان B وC هدفان آخران بتباعدين معلنين مختلفين، ولكل هدف صفوفه واستخراجه المحفوظة، وإكمال هدف واحد يحقق هدف التجربة.",
        steps:[
          "اختر الهدف الأول من شرائح الأهداف فوق المشهد، ثم شغّل الطاقة بضغط مفتاح الطاقة على قاعدة مصدر الجهد العالي في المشهد، وشغّل سخّان المدفع بضغط جسم المدفع الإلكتروني في المشهد: لا شعاع ولا حلقات إلا والطاقة والسخّان يعملان معًا. لاحظ طول الأنبوبة المعلن 55 mm من الهدف إلى الشاشة وإسناد حلقتي هدفك المعلن فوق المشهد.",
          "اختر مدى الفولتميتر المناسب لجهدك من شرائح المدى: مدى 300 V يغطي الجهود كلها، ومدى 150 V أدق قراءة تحت 150 V لكنه يثبّت الإبرة مع تحذير زيادة حمل فوقها.",
          "أدر مقبض الجهد على قاعدة المصدر بسحبه بيدك حول مركزه حتى يقف عند جهدك الأول على شبكته من 10 V، واقرأ قيمته الحقيقية على قرص الفولتميتر بالأسفل: الإبرة تقف على الجهد المضبوط بالضبط عند تدريج المدى المختار. وتغيير الجهد بعد ذلك يصفّر أي قطرين مسجلين، لأن الحلقتين تغيّرتا حجمهما.",
          "اختر الحلقة الداخلية من شريحتي الحلقات، ثم اسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها ودائرتها المتقطعة على الحافة الخارجية للحلقة الداخلية بالضبط، واضبط الحافة بوسادتي خطوة العلامة ±0.25 mm أسفل المشهد (كل ضغطة تحرّك قطر العلامة ربع مليمتر وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح بعد الضغط على العلامة أو المقبض لتركيز مساحة العمل، واقرأ قطر العلامة الواقف في نافذة قراءة قطر العلامة أسفل المشهد، ثم اضغط زر تسجيل قطر هذه الحلقة.",
          "اختر الحلقة الخارجية من شريحتها وكرر: اسحب العلامة إلى حافتها واضبطها بالوسادتين أو بالأسهم وسجّل قطرها. القطر المسجل هو دائمًا ضعف موضع العلامة الواقف، على شبكة المسطرة من 0.25 مليمتر.",
          "اضغط زر تسجيل هذا الصف: يحفظ الصف الجهد الواقف والقطرين المسجلين والتباعدين المحسوبين من هندسة الأنبوبة المعلنة، ويظهر في جدول القراءات خلف زر الجدول داخل مساحة العمل.",
          "كرر عند ثلاثة جهود أخرى مختلفة على الأقل، بحيث يمتد أعلى جهد عندك عن أدناه بمقدار 170 V على الأقل، ليمتد خطك اللوغاريتمي على مدى واسع.",
          "افتح جدول القراءات بزر الجدول لمراجعة صفوف هذا الهدف، ثم انظر أسفل مساحة العمل: الرسم والاستخراج يظهران تلقائيًا عند اكتمال البيانات، فاقرأ ميل خطك اللوغاريتمي المزدوج مقابل ميل دي برولي المتوقع سالب نصف، ومتوسط تباعدك للحلقة الرئيسية مقابل مقبول هذا الهدف، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من قطر الحلقة الداخلية في كل صف تحسب المنصة طولك الموجي بالهندسة المعلنة: الطول الموجي يساوي القطر في تباعد الهدف المقبول على ضعف طول الأنبوبة، ثم ترسم لوغاريتم طولك الموجي مقابل لوغاريتم الجهد وتُمرّر خط أفضل مطابقة بالمربعات الصغرى: ميله يجب أن يساوي سالب نصف إذا صحّت فرضية دي برولي، وتقارن المنصة ميلك بسالب نصف مع نسبة الفرق. وتحسب أيضًا متوسط تباعد الحلقة الرئيسية من صفوفك كلها بالعلاقة المعلنة وتقارنه بتباعد الهدف المقبول للحلقة الرئيسية مع نسبة الخطأ.",
        watch:"أخطاء شائعة: وضع خط العلامة على الحلقة من داخلها أو على هالة توهجها بدل حافتها الحادة الخارجية: الحافة الحادة هي القراءة، والتوهج حولها خداع بصري لا يصلحه أي حساب، ومركز الحافة يُصاد بوسادتي الخطوة أو بالأسهم بعد السحب الخشن. والتسجيل والفولتميتر في زيادة حمل: الإبرة المثبتة لا تقرأ جهدًا، فبدّل المدى أولًا. وتغيير الجهد بين تسجيل القطرين: الجهد الجديد يصفّر القطرين المسجلين لأن الحلقتين تغيّرتا، فسجّل القطرين والصف عند جهد واحد ثابت. وتكديس الجهود في مدى ضيق: ميل الخط اللوغاريتمي من جهود متقاربة يتأرجح بشدة مع خطأ قراءة ربع المليمتر، فالامتداد الواسع المعلن شرط للدقة لا ترف."
      },
      en:{
        aim:"To test the de Broglie hypothesis from your own measurements: you choose one of the three targets, A, B and C, each with two stated ring spacings and a stated tube length L of 55 mm, switch the power and the gun heater on, then at four or more accelerating voltages spanning 170 V or more you read the voltage on a ranged voltmeter, measure the diameters of the two diffraction rings by dragging the measuring marker on the screen ruler, and record the row. From the main ring diameter of each row your wavelength follows, the slope of the logarithm of your wavelength against the logarithm of the voltage must equal minus one half if the de Broglie hypothesis holds, and your mean main-ring spacing is compared with the accepted spacing of the target, and completing one target achieves the goal of the experiment.",
        idea:"De Broglie proposed that every moving particle carries a wavelength equal to Planck's constant over its momentum, so an electron accelerated through a voltage V has a wavelength proportional to one over the root of V. At voltages of a few hundred volts this wavelength is the size of the spacings between the atoms of a crystal, so the planes of the target act as a grating: the beam reflects strongly only at the Bragg angles, and the diffraction cone of each family of planes draws a glowing ring on the screen. The two rings belong to two families: the inner to the larger spacing and the outer to the smaller one, and the higher the voltage, the shorter the wavelength and the narrower both rings, by the same root ratio. The bench holds three targets: target A is graphite with its spacings of 0.213 and 0.123 nm, and targets B and C are two further foils with different stated spacings, each target keeping its own rows and extraction preserved, and completing one target achieves the goal of the experiment.",
        steps:[
          "Choose the first target from the target chips above the scene, then switch the power on by tapping the power rocker on the high-voltage supply base in the scene, and switch the gun heater on by tapping the body of the electron gun in the scene: there is no beam and no rings unless the power and the heater are both on. Note the stated tube length of 55 mm from target to screen and the stated ring assignment of your target above the scene.",
          "Choose the voltmeter range fitting your voltage from the range chips: the 300 V range covers every voltage, and the 150 V range reads more finely below 150 V but pins the needle with an overload warning above it.",
          "Rotate the voltage knob on the supply base by dragging it around its centre until it stands at your first voltage on its 10 V grid, and read its true value on the voltmeter dial below: the needle rests exactly on the set voltage at the graduation of the selected range. Changing the voltage afterwards clears any two recorded diameters, because both rings have changed size.",
          "Choose the inner ring from the two ring chips, then drag the measuring marker by hand on the screen ruler until its line and its dashed circle stand exactly on the outer edge of the inner ring, refine the edge with the two marker step pads, ±0.25 mm, at the bottom of the scene (each tap moves the marker diameter by a quarter of a millimetre and applies at the moment of the tap itself) or with the keyboard arrows after tapping the marker or the knob to focus the workspace, read the standing marker diameter in the marker diameter readout window at the bottom of the scene, then press Record this ring's diameter.",
          "Choose the outer ring from its chip and repeat: drag the marker to its edge, refine it with the pads or the arrows, and record its diameter. The recorded diameter is always twice the standing marker position, on the ruler grid of 0.25 mm.",
          "Press Record this row: the row stores the standing voltage, the two recorded diameters, and the two spacings computed from the stated tube geometry, and it appears in the readings table behind the table button inside the workspace.",
          "Repeat at at least three other different voltages, with your highest voltage extending at least 170 V above your lowest, so your log-log line stretches over a wide range.",
          "Open the readings table with the table button to review the rows of this target, then look below the workspace: the graph and extraction appear automatically when the data is complete, so read the slope of your log-log line against the expected de Broglie slope of minus one half, and your mean main-ring spacing against the accepted value of this target, then press the finish button."
        ],
        extract:"From the inner ring diameter of each row the bench computes your wavelength by the stated geometry: the wavelength equals the diameter times the accepted target spacing over twice the tube length, then it plots the logarithm of your wavelength against the logarithm of the voltage and fits a least squares line: its slope must equal minus one half if the de Broglie hypothesis holds, and the bench compares your slope with minus one half, with the percentage difference. It also computes the mean spacing of the main ring over all your rows by the stated relation and compares it with the accepted main-ring spacing of the target, with the percentage error.",
        watch:"Common mistakes: standing the marker line inside the ring or on its glow halo instead of on its sharp outer edge: the sharp edge is the reading, and the glow around it is an optical deception no later calculation can repair; the centre of the edge is hunted with the step pads or the arrows after the coarse drag. Recording while the voltmeter is overloaded: a pinned needle reads no voltage, so switch the range first. Changing the voltage between recording the two diameters: the new voltage clears the two recorded diameters because the rings have changed, so record both diameters and the row at one fixed voltage. And crowding the voltages into a narrow range: the slope of a log-log line from close voltages swings wildly with a quarter millimetre reading error, so the stated wide span is a condition for accuracy, not a luxury."
      }
    }
  }
});

/* Register the batch 19 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[52]=buildRdBench;
/* LAB_BENCH_BUILDERS[53] is registered by labs/exp53.v1.js on load (Lab System V2). */
/* LAB_BENCH_BUILDERS[54] is registered by labs/exp54.v1.js on load (Lab System V2). */

