
"use strict";
/* ============================================================
   PHASE 2, BATCH 17: Experiments 41, 42 and 43 (the Geiger
   counter and the inverse square law, half-life and
   radioactive decay, nuclear binding energy) as hands-on
   benches on the same lab engine, reusing the kit SCALED
   STOPWATCH (Exps 41 and 42, with the time scale declared on
   each bench) and a precision digital mass panel in the kit
   panel family (Exp 43). Descriptors are merged into
   LAB_DEFS and builders into LAB_BENCH_BUILDERS below, so
   the existing routing picks them up with no other system
   change.

   THE STANDING RULES of batches 15 and 16 apply in full:
   every bench and its instructions screen open with a
   one-sentence AIM; instructions follow the fixed structure
   (Aim, The idea in brief, Your steps, How you extract the
   result, Watch out) through the structured descriptor
   fields; the layout is compact, with the table, graph and
   extraction in the b15 tabbed sections; controls are real,
   with a working power switch on every bench (off means a
   dark counter panel and recording disabled); scenes use
   the approved high-detail style (b13 shaded bodies,
   screws, printed scales, bench surface).

   CALIBRATION (audited over the full generatable parameter
   space with perfect readings at real instrument
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 41: session backgrounds 24, 30 and 36 counts per
   minute and source constants K of 72000, 84000 and 96000
   counts per minute times cm squared; counts are integers,
   the counter presenting the model mean count for the
   learner's own stopwatch time (a declared idealization on
   the bench), recorded to 0.1 experiment second. Over
   270,000 random sessions (every background and K, distance
   sets of 5 to 8 including the stated 15 and 30 cm and one
   distance of 35 cm or more, stopwatch jitter of plus or
   minus 3 experiment seconds on the background run and on
   every row) plus adversarial clustered distance sets at
   the jitter extremes, the worst slope error is 0.33
   percent and the worst rate ratio error at 15 over 30 cm
   is 1.15 percent. PERFECTION PASS CORRECTION (2026-12-01):
   that audit assumed full interval counts, but the shipped
   record gate accepted any count of 10 experiment seconds
   or more, where the worst background rate error is 9.09
   percent and the worst far row corrected rate error is
   8.33 percent. The gate now requires the full stated
   interval (watch reading at least 59.5 s, resumable to
   top up, refusal stated bilingually), and the watch
   reading is quantized to its 0.1 s least count from a
   single source for the display, the stored row and the
   score. Re-audited exhaustively under the gate: worst
   background rate error 1.96 percent, worst single
   corrected row rate error 3.38 percent, worst slope
   error 0.34 percent, worst rate ratio error 1.11
   percent, all inside the 3.5 percent rule; see the
   LAB_GM note below.
   Exp 42: session half-lives 120, 150 and 180 experiment
   seconds, initial activities 48, 55 and 62 counts per
   second, backgrounds 0.4, 0.5 and 0.6 counts per second,
   equal stated intervals of 15 experiment seconds. Over
   every session combination, background runs stopped
   anywhere from 45 to 75 experiment seconds, and every
   recordable run of 7 to 20 consecutive intervals from the
   start, the worst half-life error is 0.27 percent.
   Exp 43: atomic masses are the accepted values rendered
   on the panel at its stated 0.0001 u granularity, so a
   perfect reading is exact at that granularity; the
   accepted binding energy per nucleon of iron-56 computed
   from the displayed mass is 8.791 MeV against the
   accepted 8.790 MeV (0.01 percent), and the peak of the
   stated list is iron-56 by a margin of more than 0.23 MeV
   per nucleon over the next nucleus, so the peak check is
   decided by reading, never by rounding.
   ============================================================ */

/* ============================================================
   EXP 41: THE GEIGER COUNTER AND THE INVERSE SQUARE LAW
   A two stage counting bench. Stage 1: the source shutter
   is closed (stated on the bench) and the learner counts
   the background alone for the stated interval. Stage 2:
   the shutter opens, the learner sets the source distance
   on a rail (read on the rail centimetre scale) and counts
   again at each distance; every row stores the distance,
   the total count, and the rate corrected by the learner's
   own measured background. The bench plots corrected rate
   against 1000/d squared with a least squares line; the
   extraction takes the slope (their source constant) and
   the ratio of the corrected rates at the two stated
   distances 15 and 30 cm against the inverse square
   prediction of exactly 4.
   PERFECTION PASS (2026-12-01): the scene is rebuilt to
   the high-detail standard (a horizontal GM tube in a
   holder with its mica window at the rail's zero plane,
   the source capsule on a wheeled carriage, the counter
   panel with screws and a shutter state lamp), with the
   reading geometry exactly as shipped: the same rail
   ticks and numbers, the same source mapping of
   84 + 4.6 px per cm, and the counter's integer counts at
   LC = 1 count. THE INTERACTIVE TOUCH: the lead shutter
   is now a real sliding cover over the source, worked by
   its lever button or by pressing the cover in the scene.
   It travels for 650 ms in the bench state (b.shutTo,
   b.shutFrom, b.shutT0, b.shutDur, b.shutMove) and
   survives repaints; while it travels the watch cannot
   run and recording is refused. The count rate follows
   the physical shutter from the single gmRate source:
   closed means background alone in either stage, open
   means source plus background. Recording the background
   with the shutter open, or a source row with it closed,
   is refused bilingually, and every row (and the
   background record) is stamped with its shutter state,
   shown in the table's shutter column.
   ============================================================ */
const LAB_GM={Bset:[24,30,36],Kset:[72000,84000,96000],SCALE:10,RATIO:4,T:60,TMIN:59.5,SHUT:650};
/* The bench clock reading, from a single source: the
   stopwatch value rounded to the watch's own least count
   of 0.1 s. The counter display, the recorded row's time,
   its count and its rate all derive from this one reading,
   so the precision displayed is the precision stored and
   scored. Recording is gated at TMIN: the bench presents
   exact integer counts, and at the far distances a short
   count holds so few of them, with the background a large
   share, that integer rounding alone would distort the
   corrected rate past the calibration rule (a background
   count stopped at 11 s errs by about 9 percent, and a
   far row stopped at 12.5 s by about 8 percent), so only
   a count that completes the stated 60 s interval is
   recorded; the watch resumes, so a short count can be
   topped up rather than discarded. */
/* PERFECTION PASS (2026-12-01), RE-AUDIT on the shipped
   basis with the gate in force: over 352,215 sessions
   (every background and K, exhaustive 5-distance subsets
   of an 11-distance pool plus adversarial clustered sets
   and 270,000 random sessions of 5 to 8 distances, every
   counting time an adversarial grid point at or above the
   gate) plus a dense supremum search over the far
   distances, the worst background rate error is 1.96
   percent, the worst single corrected row rate error is
   3.38 percent (background 30, K 72000, a row at 50 cm:
   the background rounding of half a count is the floor of
   this bench), the worst slope error is 0.34 percent and
   the worst rate ratio error at 15 over 30 cm is 1.11
   percent, all inside the 3.5 percent rule. */
function gmWatchT(session){return session.sw?Math.round(session.sw.value()*10)/10:0;}
/* The lead shutter state: b.shutTo is the settled target
   (0 closed over the source, 1 lifted clear), and during
   a slide b.shutFrom, b.shutT0, b.shutDur and b.shutMove
   describe the travel. The state lives in the bench state
   and survives repaints. The count rate is physical, not
   staged: shutter closed means only the background reaches
   the tube wherever the learner is working, shutter open
   means source plus background, from the one gmRate
   source. While the shutter travels the watch cannot run
   and recording is refused, and every recorded row is
   stamped with the shutter state it was counted under. */
function gmShutTarget(b){
  if(b.shutTo===undefined||b.shutTo===null)return b.stage===1?0:1;
  return b.shutTo;
}
function gmShutPos(b){
  if(b.shutMove){
    const p=Math.min(1,(performance.now()-b.shutT0)/Math.max(1,b.shutDur||LAB_GM.SHUT));
    const e=p*(2-p);
    return b.shutFrom+(b.shutTo-b.shutFrom)*e;
  }
  return gmShutTarget(b);
}
function gmRate(b){
  if(gmShutTarget(b)<1)return b.B;
  return b.B+b.K/(b.d*b.d);
}
function gmCountAt(b,tExp){return Math.round(gmRate(b)*tExp/60);}
function gmPanelSVG(b,count){
  if(!b.power)return b15DarkPanel("GEIGER COUNTER",T("شغّل طاقة المنصة لتشغيل عدّاد جايجر","Switch the bench power on to run the Geiger counter"));
  const shutTxt=b.shutMove?T("المصراع يتحرك","SHUTTER MOVING"):(gmShutTarget(b)<1?T("المصراع مغلق","SHUTTER CLOSED"):T("المصراع مفتوح","SHUTTER OPEN"));
  const lamp=b.shutMove?"#f59e0b":(gmShutTarget(b)<1?"#ef4444":"#22c55e");
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة عدّاد جايجر رقمية تعرض العدد الصحيح المجموع وحالة مصراع الرصاص","A digital Geiger counter panel displaying the accumulated integer count and the lead shutter state")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    ${b14Screw(30,26)}${b14Screw(330,26)}${b14Screw(30,144)}${b14Screw(330,144)}
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">GEIGER COUNTER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${count}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">cts</text>
    <circle cx="68" cy="138" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
    <text class="ins-num-sm" x="84" y="142">${shutTxt}</text>
    <text class="ins-num-sm" x="330" y="142" text-anchor="end">${gmShutTarget(b)<1?"":("d = "+b.d+" cm")}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 count</text>
  </svg>`;
}
function gmSceneSVG(b){
  const sx=84+b.d*4.6,railY=150,pos=gmShutPos(b);
  let ticks="";
  for(let cm=0;cm<=50;cm+=5){
    const x=84+cm*4.6;
    ticks+=`<line x1="${x.toFixed(1)}" y1="${railY}" x2="${x.toFixed(1)}" y2="${railY+(cm%10===0?11:7)}" class="${cm%10===0?"ins-tick-l":"ins-tick"}"/>`;
    if(cm%10===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="${railY+26}" text-anchor="middle">${cm}</text>`;
  }
  let rays="";
  if(b.power&&pos>0.03){
    for(let i=0;i<5;i++){
      const y=99+i*5.5;
      rays+=`<line x1="${(sx-12).toFixed(1)}" y1="${y.toFixed(1)}" x2="85" y2="${(104+i*3).toFixed(1)}" stroke="#fbbf24" stroke-width="1.6" opacity="${(0.55*pos).toFixed(2)}" stroke-dasharray="3 4"/>`;
    }
  }
  const covTop=88-44*pos;
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("منصة عدّاد جايجر: أنبوبة جايجر مولر أفقية في حامل ونافذتها عند صفر قضيب مدرج بالسنتيمتر، ومصدر كوبالت 60 على عربة تنزلق على القضيب، ومصراع رصاصي منزلق فوق المصدر يرتفع وينخفض بذراعه","A Geiger counter bench: a horizontal Geiger-Muller tube in a holder with its window at the zero of a centimetre graduated rail, a cobalt-60 source on a carriage sliding on the rail, and a lead shutter sliding over the source that rises and falls on its lever")}">
   <rect class="b13-bench" x="0" y="192" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="200" width="360" height="16"/>
   <rect class="ins-metal" x="18" y="184" width="80" height="7" rx="2"/>
   <rect class="ins-metal" x="38" y="126" width="5" height="58"/>
   <rect class="ins-metal" x="64" y="126" width="5" height="58"/>
   ${b14Screw(26,187)}${b14Screw(90,187)}
   <rect class="b13-body" x="26" y="94" width="54" height="32" rx="14"/>
   <rect class="b13-shade" x="26" y="94" width="54" height="10" rx="5"/>
   <line x1="33" y1="110" x2="76" y2="110" stroke="var(--ink)" stroke-width="1" opacity="0.55"/>
   <rect class="ins-metal" x="20" y="100" width="7" height="20" rx="2"/>
   <rect class="ins-metal" x="79" y="96" width="5" height="28" rx="2"/>
   <rect x="80" y="98" width="4" height="24" rx="2" fill="#fbbf24" opacity="${b.power?(0.25+0.45*pos).toFixed(2):0.12}"/>
   <path d="M50 126 C 50 158, 96 148, 128 172 C 152 189, 196 192, 238 192" fill="none" stroke="var(--ink)" stroke-width="1.8" opacity="0.45"/>
   <text class="ins-num-sm" x="47" y="86" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <text class="ins-num-sm" x="88" y="136" text-anchor="middle">${T("النافذة","window")}</text>
   <rect class="ins-metal" x="80" y="${railY}" width="262" height="7" rx="2"/>
   ${ticks}
   <text class="ins-num-sm" x="213" y="${railY+42}" text-anchor="middle">${T("قضيب مدرج (سم) من نافذة الأنبوبة","Graduated rail (cm) from the tube window")}</text>
   ${rays}
   <rect class="ins-metal" x="${(sx-24).toFixed(1)}" y="40" width="3.5" height="106"/>
   <rect class="ins-metal" x="${(sx+20.5).toFixed(1)}" y="40" width="3.5" height="106"/>
   <rect class="ins-metal" x="${(sx-27).toFixed(1)}" y="36" width="54" height="5" rx="2"/>
   <rect class="ins-metal" x="${(sx-22).toFixed(1)}" y="140" width="44" height="9" rx="3"/>
   <circle cx="${(sx-14).toFixed(1)}" cy="153" r="3.6" class="ins-hub"/>
   <circle cx="${(sx+14).toFixed(1)}" cy="153" r="3.6" class="ins-hub"/>
   <rect class="ins-metal" x="${(sx-3).toFixed(1)}" y="114" width="6" height="27"/>
   <rect x="${(sx-9).toFixed(1)}" y="95" width="18" height="21" rx="4" fill="#f59e0b" stroke="var(--ink)" stroke-width="1.4"/>
   <circle cx="${sx.toFixed(1)}" cy="105.5" r="4.2" fill="#b45309"/>
   <text x="${sx.toFixed(1)}" y="166" text-anchor="middle" font-size="8.5" fill="var(--ink)">Co-60</text>
   <g class="gm-shut-cover" style="cursor:pointer">
     <title>${T("مصراع الرصاص: اضغط لفتحه أو إغلاقه","Lead shutter: press to open or close it")}</title>
     <rect x="${(sx-8).toFixed(1)}" y="${(covTop-7).toFixed(1)}" width="16" height="7" rx="3" class="ins-metal"/>
     <rect x="${(sx-20).toFixed(1)}" y="${covTop.toFixed(1)}" width="40" height="50" rx="3" fill="#6b7280" stroke="var(--ink)" stroke-width="1.4"/>
     <rect x="${(sx-20).toFixed(1)}" y="${covTop.toFixed(1)}" width="40" height="9" rx="3" fill="#4b5563" opacity="0.65"/>
     <text x="${sx.toFixed(1)}" y="${(covTop+31).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#f3f4f6">Pb</text>
   </g>
   <text class="ins-num" x="${sx.toFixed(1)}" y="26" text-anchor="middle" dir="ltr">d = ${b.d} cm</text>
  </svg>`;
}
function buildGmBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_GM.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center">
     <span id="gmPwr"></span>
     <button type="button" class="lab-chip" id="gmStage1"></button>
     <button type="button" class="lab-chip" id="gmStage2"></button>
     <button type="button" class="lab-chip" id="gmShutBtn"></button>
   </div>
   <div class="lab-scene" id="gmScene" dir="ltr"></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="gmCounter"></div>
     <div id="gmSw"></div>
   </div>
   <label class="fldlbl" for="gmCtl" style="margin-top:10px">${T("مسافة المصدر على القضيب (اقرأها على تدريج السنتيمتر): ","Source distance on the rail (read it on the centimetre scale): ")}<b id="gmDVal" dir="ltr">${b.d} cm</b></label>
   <input type="range" id="gmCtl" min="10" max="50" step="1" value="${b.d}">
   <button class="btn amber block" id="gmRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="gmHint"></p>
   ${b15TabsHTML("gm")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#gmHint");
  if(session.sw)q("#gmSw").appendChild(session.sw.el);
  let lastCount=-1,lastPower=null,lastShut=null;
  const curCount=()=>{if(!b.power||b.shutMove)return 0;return gmCountAt(b,gmWatchT(session));};
  const paintCounter=()=>{
    const ct=q("#gmCounter");if(!ct)return;
    const c=curCount(),sk=gmShutTarget(b)+(b.shutMove?"m":"")+":"+b.d;
    if(c!==lastCount||b.power!==lastPower||sk!==lastShut){lastCount=c;lastPower=b.power;lastShut=sk;ct.innerHTML=gmPanelSVG(b,c);}
  };
  const toggleShut=()=>{
    if(b.shutMove)return;
    const cur=gmShutTarget(b);
    b.shutFrom=gmShutPos(b);b.shutTo=cur===1?0:1;b.shutT0=performance.now();b.shutDur=LAB_GM.SHUT;b.shutMove=true;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
      session.sw.reset();
      hint.textContent=b.shutTo===1
        ?T("فتحت المصراع فصُفّر العدّاد والساعة: انتظر حتى يستقر مفتوحًا فوق المصدر ثم ابدأ عدًّا جديدًا.","You opened the shutter, so the counter and the watch were reset: wait until it settles open above the source, then start a fresh count.")
        :T("أغلقت المصراع فصُفّر العدّاد والساعة: انتظر حتى يستقر مغلقًا على المصدر ثم ابدأ عدًّا جديدًا.","You closed the shutter, so the counter and the watch were reset: wait until it settles closed over the source, then start a fresh count.");
    }
    paint();
  };
  const paint=()=>{
    const sc=q("#gmScene");if(sc){sc.innerHTML=gmSceneSVG(b);const cov=sc.querySelector(".gm-shut-cover");if(cov)cov.addEventListener("click",toggleShut);}
    const pw=q("#gmPwr");if(pw)pw.innerHTML=b15PwrHTML("gmPwrBtn",b.power);
    const pb=q("#gmPwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;lastPower=null;paint();paintCounter();};
    const s1=q("#gmStage1"),s2=q("#gmStage2");
    if(s1){s1.textContent=T("المرحلة ١: الخلفية (المصراع مغلق)","Stage 1: background (shutter closed)")+(b.bg?T("، سُجّلت "," , recorded ")+AR(b.bg.rate.toFixed(1))+T(" عدّ/دقيقة"," counts/min"):"");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",!!b.bg);}
    if(s2){s2.textContent=T("المرحلة ٢: قانون التربيع العكسي (المصراع مفتوح)","Stage 2: the inverse square law (shutter open)");s2.classList.toggle("on",b.stage===2);}
    const sb=q("#gmShutBtn");
    if(sb){
      sb.textContent=b.shutMove?T("مصراع الرصاص يتحرك الآن","The lead shutter is moving now")
        :(gmShutTarget(b)===1?T("مصراع الرصاص مفتوح: اسحبه للإغلاق على المصدر","Lead shutter open: slide it down to close over the source")
        :T("مصراع الرصاص مغلق على المصدر: اسحبه للفتح","Lead shutter closed over the source: slide it up to open"));
      sb.classList.toggle("on",gmShutTarget(b)===1);
      sb.onclick=toggleShut;
    }
    const ctl=q("#gmCtl");if(ctl){ctl.disabled=(b.stage===1);ctl.value=b.d;}
    const dv=q("#gmDVal");if(dv)dv.textContent=b.d+" cm";
    const rec=q("#gmRec");if(rec)rec.textContent=b.stage===1?T("تسجيل عدّ الخلفية (العدد والزمن)","Record the background count (count and time)"):T("تسجيل هذا العدّ (المسافة والعدد الكلي والمعدّل المصحح)","Record this count (distance, total count and corrected rate)");
    paintCounter();
  };
  paint();paintGmData(session);b15WireTabs(stage,"gm",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const resetSwSoft=msg=>{
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();if(msg)hint.textContent=msg;}
  };
  q("#gmStage1").onclick=()=>{
    if(b.stage===1)return;
    b.stage=1;resetSwSoft(gmShutTarget(b)===1
      ?T("رجعت إلى مرحلة الخلفية فصُفّر العدّاد والساعة: المصراع مفتوح على المصدر، فاسحبه بذراعه حتى يغلق عليه قبل أن تعدّ الخلفية.","You returned to the background stage, so the counter and the watch were reset: the shutter is open over the source, so slide it down over the source with its lever before you count the background.")
      :T("رجعت إلى مرحلة الخلفية فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا بالمصراع مغلقًا.","You returned to the background stage, so the counter and the watch were reset: start a fresh count with the shutter closed."));
    paint();
  };
  q("#gmStage2").onclick=()=>{
    if(!b.bg){hint.textContent=T("المرحلة الثانية مقفلة حتى تقيس الخلفية: الخلفية تُقاس أولًا دائمًا، لأن كل عدّ لاحق يشملها ويجب طرحها منه.","Stage two stays locked until you measure the background: the background is always measured first, because every later count includes it and it must be subtracted.");return;}
    if(b.stage===2)return;
    b.stage=2;resetSwSoft(gmShutTarget(b)===1
      ?T("انتقلت إلى المرحلة الثانية والمصراع مفتوح فصُفّر العدّاد والساعة: ابدأ عدّ المسافة الأولى.","You moved to stage two with the shutter open, so the counter and the watch were reset: start the count at your first distance.")
      :T("انتقلت إلى المرحلة الثانية فصُفّر العدّاد والساعة، والمصراع ما زال مغلقًا على المصدر: اسحبه بذراعه حتى يرتفع عنه تمامًا ويستقر، ثم ابدأ عدّ المسافة الأولى.","You moved to stage two, so the counter and the watch were reset, and the shutter is still closed over the source: slide it up clear of the source with its lever until it settles, then start the count at your first distance."));
    paint();
  };
  q("#gmCtl").addEventListener("input",e=>{
    const nd=+e.target.value;
    if(nd!==b.d){
      b.d=nd;
      if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){
        session.sw.reset();
        hint.textContent=T("غيّرت المسافة فصُفّر العدّاد والساعة: ابدأ عدًّا جديدًا عند المسافة الجديدة.","You changed the distance, so the counter and the watch were reset: start a fresh count at the new distance.");
      }
      paint();
    }
  });
  q("#gmRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل.","The power is off: switch it on first; with no power the counter is dark and recording is disabled.");return;}
    if(b.shutMove){hint.textContent=T("المصراع ما زال يتحرك: انتظر حتى يستقر مغلقًا على المصدر أو مفتوحًا فوقه تمامًا، ثم سجّل.","The shutter is still moving: wait until it settles fully closed over the source or fully open above it, then record.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة العدّ، ثم سجّل.","Stop the stopwatch first at the end of the counting interval, then record.");return;}
    const tq=gmWatchT(session);
    if(!(tq>=LAB_GM.TMIN)){hint.textContent=T("العدّ لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(tq.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. عند المسافات البعيدة يجمع العدّاد أعدادًا صغيرة والخلفية جزء كبير منها، وتقريب العدد الصحيح وحده يشوّه المعدّل المصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The count has not completed the stated counting interval: the stopwatch reads "+tq.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. At large distances the counter collects only small numbers and the background is a large share of them, and integer rounding alone would distort the corrected rate, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");return;}
    if(b.stage===1&&gmShutTarget(b)!==0){hint.textContent=T("المصراع مفتوح على المصدر، فالعدّاد الآن يعدّ المصدر والخلفية معًا، وقياس الخلفية يشترط مصدرًا محجوبًا تمامًا: اسحب المصراع بذراعه حتى يغلق على المصدر ويستقر، ثم عُدّ الفترة الكاملة وسجّل.","The shutter is open over the source, so the counter is now counting the source and the background together, and a background measurement needs the source fully shielded: slide the shutter down over the source with its lever until it settles, then count the full interval and record.");return;}
    if(b.stage===2&&gmShutTarget(b)!==1){hint.textContent=T("المصراع مغلق على المصدر، فلا يبلغ الأنبوبة إلا إشعاع الخلفية، وصف المرحلة الثانية يجب أن يقيس المصدر عند هذه المسافة: اسحب المصراع بذراعه حتى يرتفع عن المصدر تمامًا ويستقر، ثم عُدّ الفترة الكاملة وسجّل.","The shutter is closed over the source, so only background radiation reaches the tube, and a stage two row must measure the source at this distance: slide the shutter up clear of the source with its lever until it settles, then count the full interval and record.");return;}
    const N=curCount();
    if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
    const tr=tq;
    if(b.stage===1){
      b.bg={N:N,t:tr,rate:N*60/tr,shut:"closed"};
      session.sw.reset();lastCount=-1;
      paint();paintGmData(session);
      hint.textContent=T("سُجّلت الخلفية: معدّلها من عدّك وزمنك، وستطرحه المنصة من كل عدّ في المرحلة الثانية. افتح المرحلة الثانية من شريحة المرحلة بالأعلى.","Background recorded: its rate comes from your count and your time, and the bench will subtract it from every stage two count. Open stage two from the stage chip above.");
      return;
    }
    const tot=N*60/tr;
    const row={d:b.d,N:N,t:tr,tot:tot,rate:tot-b.bg.rate,shut:"open"};
    const ix=session.rows.findIndex(r=>r.d===row.d);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.d-y.d);
    session.sw.reset();lastCount=-1;paintCounter();
    paintGmData(session);
    hint.textContent=T("سُجّل العدّ في الجدول وصُفّرت الساعة. انقل المصدر إلى المسافة التالية وكرر العدّ الكامل بالفترة نفسها.","Count recorded in the table and the watch reset. Move the source to the next distance and repeat the full count over the same interval.");
  };
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, and it advances the
     lead shutter while a slide is in progress, repainting the
     scene so the travel the bench state describes is the
     travel on screen. While the shutter travels the watch
     cannot run: a count belongs to one settled shutter
     state, never to a moving cover. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(b.shutMove){
      const p=Math.min(1,(performance.now()-b.shutT0)/Math.max(1,b.shutDur||LAB_GM.SHUT));
      if(session.sw&&session.sw.isRunning()){
        session.sw.reset();
        hint.textContent=T("المصراع يتحرك فلا يبدأ العدّ: انتظر حتى يستقر المصراع ثم شغّل ساعة الإيقاف.","The shutter is moving, so counting cannot start: wait until the shutter settles, then start the stopwatch.");
      }
      if(p>=1)b.shutMove=false;
      paint();
    }
    if(session.sw)session.sw.update();
    paintCounter();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintGmData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#gmPaneT"),pG=stage.querySelector("#gmPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const bgLine=b.bg?`<p class="small" style="margin:8px 0 0">${T("الخلفية التي قستها: ","Your measured background: ")}<b dir="ltr">${b.bg.N} cts / ${b.bg.t.toFixed(1)} s = ${b.bg.rate.toFixed(1)} counts/min</b>${T("، سُجّلت والمصراع مغلق على المصدر، ومطروحة من كل صف بالأسفل."," , recorded with the shutter closed over the source, and subtracted from every row below.")}</p>`:"";
  if(!rows.length){
    pT.innerHTML=bgLine+`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد في المرحلة الثانية: قِس الخلفية أولًا، ثم افتح المصراع وعدّ عند مسافة وسجّلها.","No stage two rows yet: measure the background first, then open the shutter, count at a distance, and record it.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.d}</td><td dir="ltr">${r.N}</td><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.tot.toFixed(1)}</td><td dir="ltr">${r.rate.toFixed(1)}</td><td>${r.shut==="closed"?T("مغلق","Closed"):T("مفتوح","Open")}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=bgLine+`<table class="tt"><thead><tr><th>${T("المسافة d (سم)","Distance d (cm)")}</th><th>${T("العدد الكلي N","Total count N")}</th><th>${T("زمن العدّ t (ث)","Counting time t (s)")}</th><th>${T("المعدّل الكلي (عدّ/دقيقة)","Total rate (counts/min)")}</th><th>${T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)")}</th><th>${T("المصراع","Shutter")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintGmData(session);};});
  const distinct=new Set(rows.map(r=>r.d)).size;
  const r15=rows.find(r=>r.d===15),r30=rows.find(r=>r.d===30);
  const hasFar=rows.some(r=>r.d>=35);
  if(!b.bg||distinct<5||!r15||!r30||!hasFar){
    const miss=[];
    if(!b.bg)miss.push(T("قياس الخلفية في المرحلة الأولى","the background measurement of stage one"));
    if(distinct<5)miss.push(T("مسافات مختلفة مسجلة: "+AR(distinct)+" من "+AR(5),"distinct recorded distances: "+distinct+" of 5"));
    if(!r15)miss.push(T("صف عند المسافة المعلنة 15 سم","a row at the stated distance of 15 cm"));
    if(!r30)miss.push(T("صف عند المسافة المعلنة 30 سم","a row at the stated distance of 30 cm"));
    if(!hasFar)miss.push(T("صف عند مسافة 35 سم أو أبعد","a row at a distance of 35 cm or more"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل البيانات. الناقص الآن: ","The graph and extraction unlock when the data is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const pts=rows.map(r=>({x:1000/(r.d*r.d),y:r.rate}));
  const fit=labFit(pts,"x","y");
  if(!fit){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي صف غير منطقي ثم عُدّ من جديد.","The current readings do not give a usable extraction line. Review the table, delete any row that looks wrong, and count again.")}</p>`;
    return;
  }
  const kHat=fit.slope*1000;
  const errS=Math.abs(kHat-b.K)/b.K*100;
  const ratioHat=r15.rate/r30.rate;
  const errR=Math.abs(ratioHat-LAB_GM.RATIO)/LAB_GM.RATIO*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(errS+errR)/2)));
  let html=labPlot12(pts,{prefix:"gmG",aria:T("رسم المعدّل المصحح مقابل 1000 على مربع المسافة من قراءاتك مع خط أفضل مطابقة","Graph of corrected rate against 1000 over distance squared from your readings with the best fit line"),xTitle:"1000/d² (cm⁻²)",yTitle:T("المعدّل المصحح (عدّ/دقيقة)","Corrected rate (counts/min)"),zeroX:true,zeroY:true,fit:fit,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  html+=`<p class="lab-eq" dir="ltr">rate = ${fit.slope.toFixed(1)} · (1000/d²) ${fit.inter<0?"-":"+"} ${Math.abs(fit.inter).toFixed(1)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خطك (عدّ/دقيقة لكل وحدة من 1000/d²)","Slope of your line (counts/min per unit of 1000/d²)")}</span><b dir="ltr">${fit.slope.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("ثابت مصدرك K يساوي الميل في 1000","Your source constant K, the slope times 1000")}</span><b dir="ltr">${Math.round(kHat)} counts/min·cm²</b></div>
     <div class="lab-xrow"><span>${T("ثابت المصدر الحقيقي لهذه الجلسة","True source constant of this session")}</span><b dir="ltr">${b.K} counts/min·cm²</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في الثابت","Percentage difference of the constant")}</span><b dir="ltr">${errS.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("نسبة معدّليك المصححين عند 15 سم إلى 30 سم","Ratio of your corrected rates at 15 cm over 30 cm")}</span><b dir="ltr">${ratioHat.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("تنبؤ التربيع العكسي عند مضاعفة المسافة","Inverse square prediction when the distance doubles")}</span><b dir="ltr">4.00</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق في النسبة","Percentage difference of the ratio")}</span><b dir="ltr">${errR.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="gmFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#gmFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست إشعاع مصدر كوبالت 60 بعدّاد جايجر بنفسك: بدأت بالخلفية وحدها والمصراع مغلق فوجدت معدّلها "+AR(b.bg.rate.toFixed(1))+" عدّ/دقيقة من عدّك أنت، ثم فتحت المصراع وعدّت عند "+AR(distinct)+" مسافات مختلفة، مصححًا كل معدّل بخلفيتك المقاسة. ورسم المعدّل المصحح مقابل 1000 على مربع المسافة استقام على خط ميله يعطي ثابت مصدر "+AR(Math.round(kHat))+" مقابل الثابت الحقيقي "+AR(b.K)+"، بنسبة فرق "+AR(errS.toFixed(1))+"٪. ونسبة معدّليك عند 15 و30 سم جاءت "+AR(ratioHat.toFixed(2))+" مقابل تنبؤ التربيع العكسي 4.00، بنسبة فرق "+AR(errR.toFixed(1))+"٪. الدرس: شدة إشعاع مصدر نقطي تنتشر على سطح كرة يكبر بمربع المسافة، فمضاعفة المسافة تربّع المقام وتُربّع المعدّل، ولا يصح أي عدّ من غير طرح الخلفية أولًا.",
      "You measured the radiation of a cobalt-60 source with a Geiger counter yourself: you began with the background alone, shutter closed, and found its rate to be "+b.bg.rate.toFixed(1)+" counts per minute from your own count, then you opened the shutter and counted at "+distinct+" different distances, correcting every rate by your measured background. Your graph of corrected rate against 1000 over distance squared straightened onto a line whose slope gives a source constant of "+Math.round(kHat)+" against the true constant of "+b.K+", a percentage difference of "+errS.toFixed(1)+"%. And your rate ratio at 15 and 30 cm came out as "+ratioHat.toFixed(2)+" against the inverse square prediction of 4.00, a percentage difference of "+errR.toFixed(1)+"%. The lesson: the intensity of a point source spreads over a sphere whose area grows with the square of the distance, so doubling the distance quarters the rate, and no count means anything until the background is subtracted first.");
    completeExp(session.exp,score,explain);
  };
}

/* ============================================================
   EXP 42: HALF-LIFE AND RADIOACTIVE DECAY
   A decay sampling bench. A stated preliminary step measures
   the background with the sample shielded; then the sample
   runs on the experiment clock (the scaled stopwatch, time
   scale declared on the bench) and the counter collects the
   count in equal stated intervals of 15 experiment seconds.
   The learner records each completed interval; every row
   stores the interval midpoint time, the raw count, the
   count corrected by their own measured background, and the
   natural logarithm of the corrected count. The bench plots
   ln corrected count against t with a least squares line;
   the extraction takes the magnitude of the slope as the
   decay constant and ln 2 over it as the half-life, against
   the accepted half-life of the session sample.
   ============================================================ */
/* Perfection audit (2026-12-01): the full generatable space is
   27 sessions (3 half-lives x 3 initial activities x 3
   backgrounds). An exhaustive pass over every recordable
   subset of the 20 interval windows (every subset of 7 or
   more windows, about 988000 subsets per session) with
   perfect readings at the counter granularity of 1 count
   gives a worst extracted half-life error of 0.88 percent,
   far inside the 3.5 percent rule: the counts stay high
   (the smallest corrected count in any window is 132.5), so
   the late time tail does not fail and no generator
   constraint or tail gate is needed. The fit is the honest
   form for an exponential: a least squares line on ln N with
   a FREE intercept (labFit), because the interval integral
   factor is absorbed by the intercept and the initial
   activity is a model constant, not a learner reading.
   Two discipline fixes were forced. First, the background
   step stated 60 seconds but the shipped gate accepted 30:
   recording is now gated at the full stated interval
   (TMIN 59.5, resumable, refusal stated bilingually), the
   Exp 36 and 41 pattern. Second, displayed versus used: the
   background rate is now computed from the stored time
   rounded to the watch least count of 0.1 s and from the
   very count the counter panel displays, and every recorded
   row stores its corrected count rounded to the displayed
   0.1 count and its logarithm rounded to the displayed
   0.001, so the fit runs on exactly the numbers in the
   table. Part C adds a real fresh sample swap: a new sample
   is drawn from the same generator sets, the recorded rows
   are cleared by the swap itself, the bench returns to the
   preliminary background step, and the swap is animated in
   the scene with the sample number stamped on the tray. */
const LAB_HL={THset:[120,150,180],A0set:[48,55,62],BGset:[0.4,0.5,0.6],DT:15,SCALE:6,MAXW:20,T:60,TMIN:59.5,SWAP:950};
function hlWinRaw(b,k){
  const t1=LAB_HL.DT*k,t2=t1+LAB_HL.DT;
  return Math.round(b.A0/b.lam*(Math.exp(-b.lam*t1)-Math.exp(-b.lam*t2))+b.bg*LAB_HL.DT);
}
function hlCurRaw(b,t){
  const k=Math.floor(t/LAB_HL.DT),t1=LAB_HL.DT*k;
  return Math.round(b.A0/b.lam*(Math.exp(-b.lam*t1)-Math.exp(-b.lam*t))+b.bg*(t-t1));
}
function hlPanelSVG(b,count,winIdx){
  if(!b.power)return b15DarkPanel("GEIGER COUNTER",T("شغّل طاقة المنصة لتشغيل عدّاد جايجر","Switch the bench power on to run the Geiger counter"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة عدّاد جايجر رقمية تعرض عدد الفترة الحالية عددًا صحيحًا","A digital Geiger counter panel displaying the current interval count as an integer")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    ${b14Screw(30,26)}${b14Screw(330,26)}${b14Screw(30,144)}${b14Screw(330,144)}
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">GEIGER COUNTER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${count}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">cts</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">${b.phase==="bg"?"BACKGROUND":("INTERVAL "+(winIdx+1))}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 count</text>
  </svg>`;
}
function hlSceneSVG(b){
  const shield=b.phase==="bg";
  /* Fresh sample swap travel: the tray group slides its vial
     out to the right and fades during the first half of the
     swap, then the fresh vial slides back in during the
     second half. The progress comes from the bench state, so
     the scene the learner sees is the swap the state
     describes, on every repaint. */
  let trayTx=0,trayOp=1;
  if(b.swapping){
    const p=Math.min(1,Math.max(0,(performance.now()-(b.swapT0||0))/LAB_HL.SWAP));
    if(p<0.5){const u=p*2;trayTx=110*u;trayOp=1-0.75*u;}
    else{const u=(p-0.5)*2;trayTx=110*(1-u);trayOp=0.25+0.75*u;}
  }
  let rays="";
  if(!shield&&!b.swapping){
    for(let i=0;i<4;i++){
      const y1=118+i*13,y2=100+i*11;
      rays+=`<line x1="164" y1="${y1}" x2="72" y2="${y2}" stroke="#fbbf24" stroke-width="1.6" opacity="${b.power?0.55:0.12}" stroke-dasharray="3 4"/>`;
    }
  }
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("منصة اضمحلال: أنبوبة جايجر مولر عمودية في حامل على اليسار، وقارورة عينة مشعة على صينية منزلقة على قضيب أمامها، وحول القارورة قلعة رصاصية تحجبها في خطوة الخلفية التمهيدية، والضغط على القارورة يستبدل العينة بعينة جديدة","A decay bench: a vertical Geiger-Muller tube in a stand on the left, a vial of radioactive sample on a sliding tray on a rail in front of it, a lead castle shielding the vial during the preliminary background step, and pressing the vial swaps in a fresh sample")}">
   <rect class="b13-bench" x="0" y="192" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="200" width="360" height="16"/>
   <rect class="ins-metal" x="16" y="184" width="72" height="7" rx="2"/>
   ${b14Screw(24,187)}${b14Screw(80,187)}
   <rect class="b13-body" x="26" y="56" width="42" height="104" rx="9"/>
   <rect class="b13-shade" x="26" y="56" width="42" height="14" rx="7"/>
   ${b14Screw(35,65)}${b14Screw(59,65)}${b14Screw(35,151)}${b14Screw(59,151)}
   <rect class="ins-metal" x="39" y="80" width="16" height="58" rx="7"/>
   <rect x="41" y="84" width="12" height="50" rx="6" fill="#fbbf24" opacity="${b.power?0.55:0.15}"/>
   <line x1="47" y1="88" x2="47" y2="130" stroke="var(--ink)" stroke-width="1" opacity="0.5"/>
   <rect class="ins-metal" x="66" y="98" width="5" height="26" rx="2"/>
   <rect x="70" y="100" width="4" height="22" rx="2" fill="#fbbf24" opacity="${b.power?0.6:0.12}"/>
   <line x1="47" y1="160" x2="47" y2="184" stroke="var(--ink)" stroke-width="2.4"/>
   <path d="M55 138 C 90 168, 150 186, 226 190 C 268 192, 310 192, 344 192" fill="none" stroke="var(--ink)" stroke-width="1.8" opacity="0.45"/>
   <text class="ins-num-sm" x="47" y="46" text-anchor="middle">${T("أنبوبة جايجر مولر","GM tube")}</text>
   <text class="ins-num-sm" x="86" y="92">${T("النافذة","window")}</text>
   <rect class="ins-metal" x="112" y="176" width="156" height="6" rx="3"/>
   <line x1="120" y1="182" x2="120" y2="186" class="ins-tick"/><line x1="152" y1="182" x2="152" y2="186" class="ins-tick"/><line x1="184" y1="182" x2="184" y2="186" class="ins-tick"/><line x1="216" y1="182" x2="216" y2="186" class="ins-tick"/><line x1="248" y1="182" x2="248" y2="186" class="ins-tick"/>
   <text class="ins-num-sm" x="190" y="198" text-anchor="middle">${T("قضيب الصينية","tray rail")}</text>
   ${rays}
   <g class="hl-tray" transform="translate(${trayTx.toFixed(1)} 0)" opacity="${trayOp.toFixed(2)}">
     <rect class="ins-metal" x="140" y="166" width="84" height="9" rx="3"/>
     <circle cx="156" cy="179" r="3.4" class="ins-hub"/><circle cx="208" cy="179" r="3.4" class="ins-hub"/>
     <rect class="ins-metal" x="176" y="156" width="12" height="10"/>
     <g class="hl-vial" style="cursor:pointer">
       <title>${T("قارورة العينة: اضغط لاستبدال العينة بعينة جديدة","Sample vial: press to swap in a fresh sample")}</title>
       <path d="M168 156 L168 112 Q168 102 178 102 L186 102 Q196 102 196 112 L196 156 Z" class="ins-glass"/>
       <path d="M170.5 156 L170.5 128 Q182 121 193.5 128 L193.5 156 Z" fill="#f59e0b" opacity="${shield?0.3:0.8}"/>
       <line x1="170.5" y1="140" x2="193.5" y2="140" stroke="#b45309" stroke-width="0.8" opacity="0.6"/>
       <rect class="ins-metal" x="173" y="92" width="18" height="11" rx="2"/>
       ${b14Screw(182,97)}
       <circle cx="182" cy="118" r="6.5" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.9" opacity="0.92"/>
       <path d="M182 113.5 L182 118 L178.8 120.8 M182 118 L185.6 116.2 M182 118 L179.4 121.6" stroke="#111827" stroke-width="1.3" stroke-linecap="round"/>
     </g>
     <text class="ins-num-sm" x="182" y="86" text-anchor="middle">${T("قارورة العينة ","sample vial ")}${b.sampleNo||1}</text>
   </g>
   ${shield?`<g>
     <rect x="138" y="112" width="11" height="56" fill="#6b7280" stroke="var(--ink)" stroke-width="1.2"/>
     <rect x="138" y="112" width="11" height="9" fill="#4b5563" opacity="0.65"/>
     <rect x="215" y="112" width="11" height="56" fill="#6b7280" stroke="var(--ink)" stroke-width="1.2"/>
     <rect x="215" y="112" width="11" height="9" fill="#4b5563" opacity="0.65"/>
     <rect x="138" y="100" width="88" height="12" fill="#6b7280" stroke="var(--ink)" stroke-width="1.2"/>
     <rect x="138" y="100" width="88" height="4" fill="#4b5563" opacity="0.65"/>
     <text x="182" y="109.5" text-anchor="middle" font-size="8" font-weight="700" fill="#f3f4f6">Pb</text>
     <text class="ins-num-sm" x="288" y="128" text-anchor="middle">${T("قلعة الرصاص:","lead castle:")}</text>
     <text class="ins-num-sm" x="288" y="142" text-anchor="middle">${T("العينة محجوبة","sample shielded")}</text>
   </g>`:
   `<text class="ins-num-sm" x="288" y="128" text-anchor="middle">${b.swapping?T("يُستبدل بالعينة:","swapping:"):T("العينة مكشوفة","sample exposed")}</text>
    <text class="ins-num-sm" x="288" y="142" text-anchor="middle">${b.swapping?T("عينة جديدة في الطريق","a fresh sample is coming"):T("وتضمحل على الساعة","decaying on the clock")}</text>`}
  </svg>`;
}
function buildHlBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_HL.SCALE);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center">
     <span id="hlPwr"></span>
     <span class="lab-chip" id="hlPhaseChip"></span>
     <button type="button" class="lab-chip" id="hlSwapBtn"></button>
   </div>
   <div class="lab-scene" id="hlScene" dir="ltr"></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="hlCounter"></div>
     <div id="hlSw"></div>
   </div>
   <p class="small" id="hlStat" style="margin:10px 0 0"></p>
   <button class="btn amber block" id="hlRec" style="margin-top:10px;min-height:52px"></button>
   <button class="btn primary block" id="hlStart" style="margin-top:8px;min-height:52px;display:none">${T("اكشف العينة وابدأ تشغيل الاضمحلال (تصفير الساعة وبدء الفترات)","Expose the sample and start the decay run (reset the clock and start the intervals)")}</button>
   <p class="small lab-hint" id="hlHint"></p>
   ${b15TabsHTML("hl")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#hlHint");
  if(session.sw)q("#hlSw").appendChild(session.sw.el);
  let lastCount=-1,lastWin=-1,lastPower=null,lastPhase=null;
  const swT=()=>session.sw?session.sw.value():0;
  const curWin=()=>Math.min(LAB_HL.MAXW-1,Math.floor(swT()/LAB_HL.DT));
  const curCount=()=>{
    if(!b.power)return 0;
    if(b.phase==="bg")return Math.round(b.bg*swT());
    return hlCurRaw(b,swT());
  };
  const paintCounter=()=>{
    const ct=q("#hlCounter");if(!ct)return;
    const c=curCount(),w=b.phase==="bg"?0:curWin();
    if(c!==lastCount||w!==lastWin||b.power!==lastPower||b.phase!==lastPhase){
      lastCount=c;lastWin=w;lastPower=b.power;lastPhase=b.phase;
      ct.innerHTML=hlPanelSVG(b,c,w);
      const st=q("#hlStat");
      if(st){
        if(b.phase==="bg")st.textContent=b.bgRate==null
          ?T("الخطوة التمهيدية: العينة محجوبة. شغّل ساعة الإيقاف 60 ثانية من زمن التجربة، أوقفها، ثم سجّل عدّ الخلفية.","Preliminary step: the sample is shielded. Run the stopwatch for 60 seconds of experiment time, stop it, then record the background count.")
          :T("سُجّلت الخلفية: معدّلها "+AR((b.bgRate*LAB_HL.DT).toFixed(1))+" عدّ في الفترة الواحدة، وستُطرح من كل فترة. اكشف العينة وابدأ التشغيل من الزر بالأسفل.","Background recorded: its rate is "+(b.bgRate*LAB_HL.DT).toFixed(1)+" counts per interval, and it will be subtracted from every interval. Expose the sample and start the run from the button below.");
        else st.textContent=T("فترات مسجلة: "+AR(session.rows.length)+" · الفترة الجارية رقم "+AR(curWin()+1)+" من "+AR(LAB_HL.MAXW)+" · التالية تكتمل عند زمن "+AR((b.nextWin+1)*LAB_HL.DT)+" ثانية.","Recorded intervals: "+session.rows.length+" · current interval number "+(curWin()+1)+" of "+LAB_HL.MAXW+" · the next recordable one completes at "+((b.nextWin+1)*LAB_HL.DT)+" s.");
      }
    }
  };
  /* Part C: the fresh sample swap. One press, by the chip or
     by the vial in the scene, draws a genuinely new sample
     from the same generator sets, clears every recorded row
     by the swap itself, resets the decay clock, and returns
     the bench to the preliminary background step, while the
     tray animation in the scene shows the old vial leaving
     and the fresh one arriving under its new sample number.
     The swap state lives in the bench state, so it survives
     every repaint. */
  const doSwap=()=>{
    if(b.swapping)return;
    const TH=LAB_HL.THset[ri(0,LAB_HL.THset.length-1)];
    b.TH=TH;b.A0=LAB_HL.A0set[ri(0,LAB_HL.A0set.length-1)];b.bg=LAB_HL.BGset[ri(0,LAB_HL.BGset.length-1)];b.lam=Math.LN2/TH;
    b.sampleNo=(b.sampleNo||1)+1;
    b.phase="bg";b.bgRate=null;b.bgN=0;b.bgT=0;b.nextWin=0;
    session.rows=[];
    if(session.sw)session.sw.reset();
    b.swapping=true;b.swapT0=performance.now();
    lastCount=-1;lastWin=-1;lastPhase=null;
    paint();paintHlData(session);
    hint.textContent=T("استُبدلت العينة: انزلقت العينة القديمة خارجًا ودخلت العينة رقم "+AR(b.sampleNo)+" جديدة بنشاطها الابتدائي الكامل، ومُسحت كل الفترات المسجلة وصُفّرت الساعة. ابدأ من جديد بالخطوة التمهيدية: قِس خلفية العينة الجديدة وهي محجوبة، ثم اكشفها وابدأ تشغيلها.","Sample swapped: the old sample slid out and fresh sample number "+b.sampleNo+" came in at its full initial activity, every recorded interval was cleared, and the clock was reset. Start again from the preliminary step: measure the background of the fresh sample while it is shielded, then expose it and start its run.");
  };
  const paint=()=>{
    const sc=q("#hlScene");if(sc){sc.innerHTML=hlSceneSVG(b);const v=sc.querySelector(".hl-vial");if(v)v.addEventListener("click",doSwap);}
    const pw=q("#hlPwr");if(pw)pw.innerHTML=b15PwrHTML("hlPwrBtn",b.power);
    const pb=q("#hlPwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;lastPower=null;paint();paintCounter();};
    const pc=q("#hlPhaseChip");
    if(pc)pc.textContent=b.phase==="bg"?T("الخطوة التمهيدية: قياس الخلفية","Preliminary step: background measurement"):T("تشغيل الاضمحلال: فترات 15 ثانية متساوية","Decay run: equal 15 second intervals");
    const swb=q("#hlSwapBtn");
    if(swb){
      swb.textContent=b.swapping?T("جارٍ استبدال العينة على الصينية","Swapping the sample on its tray"):T("استبدال العينة بعينة جديدة (رقم "+AR(b.sampleNo||1)+" الحالية)","Swap in a fresh sample (current is number "+(b.sampleNo||1)+")");
      swb.classList.toggle("on",!!b.swapping);
      swb.onclick=doSwap;
    }
    const rec=q("#hlRec");
    if(rec)rec.textContent=b.phase==="bg"?T("تسجيل عدّ الخلفية (العدد والزمن)","Record the background count (count and time)"):T("تسجيل الفترة المكتملة التالية","Record the next completed interval");
    const st=q("#hlStart");
    if(st)st.style.display=(b.phase==="bg"&&b.bgRate!=null)?"":"none";
    paintCounter();
  };
  paint();paintHlData(session);b15WireTabs(stage,"hl",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#hlStart").onclick=()=>{
    if(b.phase!=="bg"||b.bgRate==null)return;
    b.phase="main";b.nextWin=0;session.rows=[];
    if(session.sw)session.sw.reset();
    lastCount=-1;lastWin=-1;lastPhase=null;
    paint();paintHlData(session);
    hint.textContent=T("بدأ التشغيل: شغّل ساعة الإيقاف الآن واتركها تعمل، فهي ساعة الاضمحلال. كل 15 ثانية من زمن التجربة تكتمل فترة، وسجّل كل فترة مكتملة بالترتيب.","The run has started: start the stopwatch now and leave it running, because it is the decay clock. Every 15 seconds of experiment time completes one interval, and you record each completed interval in order.");
  };
  q("#hlRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة العدّاد مظلم ولا تسجيل، وزمن التجربة متجمد حتى لا تضيع فترات من غير عدّ.","The power is off: switch it on first; with no power the counter is dark, recording is disabled, and experiment time is frozen so no interval passes uncounted.");return;}
    if(b.swapping){hint.textContent=T("العينة تُستبدل الآن على صينيتها: انتظر حتى تستقر العينة الجديدة في مكانها، ثم سجّل.","The sample is being swapped on its tray now: wait until the fresh sample settles into place, then record.");return;}
    if(!session.sw)return;
    if(b.phase==="bg"){
      if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند نهاية فترة الخلفية، ثم سجّل.","Stop the stopwatch first at the end of the background interval, then record.");return;}
      const t=session.sw.value();
      if(!(t>=LAB_HL.TMIN)){hint.textContent=T("عدّ الخلفية لم يكمل فترة العدّ المعلنة: ساعة الإيقاف عند "+AR(t.toFixed(1))+" ثانية من زمن التجربة، والفترة المعلنة 60 ثانية كاملة. الخلفية تُطرح من كل فترة لاحقة، ومعدّلها من عدّ قصير يتأرجح بتقريب العدد الصحيح وحده فيشوّه كل عدد مصحح، فلا يُسجَّل إلا عدّ كامل الفترة. أعد تشغيل ساعة الإيقاف من حيث توقفت وسيواصل العدّاد الجمع حتى تكمل الفترة.","The background count has not completed the stated counting interval: the stopwatch reads "+t.toFixed(1)+" experiment seconds, and the stated interval is a full 60 seconds. The background is subtracted from every later interval, and its rate from a short count swings on integer rounding alone and would distort every corrected count, so only a full interval count is recorded. Restart the stopwatch where it stopped and the counter will keep accumulating until the interval is complete.");return;}
      /* Single source: the recorded count is the very number
         the counter panel displays, and the rate is computed
         from the stored time at the watch least count of
         0.1 s, the same time the bench displays. */
      const N=curCount();
      if(!(N>0)){hint.textContent=T("العدّاد لم يجمع شيئًا بعد: ابدأ العدّ بساعة الإيقاف أولًا.","The counter has accumulated nothing yet: start the count with the stopwatch first.");return;}
      b.bgN=N;b.bgT=+t.toFixed(1);b.bgRate=N/b.bgT;
      session.sw.reset();lastCount=-1;
      paint();
      hint.textContent=T("سُجّلت الخلفية من عدّك وزمنك. الآن اكشف العينة وابدأ تشغيل الاضمحلال من الزر الأخضر.","Background recorded from your count and your time. Now expose the sample and start the decay run from the green button.");
      return;
    }
    const k=b.nextWin;
    if(k>=LAB_HL.MAXW){hint.textContent=T("اكتملت الفترات العشرون كلها: افتح تبويب الرسم والاستخراج.","All twenty intervals are complete: open the graph and extraction tab.");return;}
    if(Math.floor(swT()/LAB_HL.DT)<=k){hint.textContent=T("الفترة رقم "+AR(k+1)+" لم تكتمل بعد: اكتمالها عند زمن "+AR((k+1)*LAB_HL.DT)+" ثانية من زمن التجربة، فانتظر اكتمالها على ساعة الإيقاف ثم سجّل.","Interval number "+(k+1)+" has not completed yet: it completes at "+((k+1)*LAB_HL.DT)+" seconds of experiment time, so wait for it to complete on the stopwatch, then record.");return;}
    const raw=hlWinRaw(b,k);
    /* Stored at exactly the displayed precision (corrected
       count to 0.1, its logarithm to 0.001), so the fit in
       the extraction runs on the very numbers in the table. */
    const corr=+(raw-b.bgRate*LAB_HL.DT).toFixed(1);
    session.rows.push({k:k,t:+(LAB_HL.DT*k+LAB_HL.DT/2).toFixed(1),raw:raw,corr:corr,ln:+Math.log(corr).toFixed(3)});
    b.nextWin++;
    lastWin=-1;paintCounter();
    paintHlData(session);
    hint.textContent=T("سُجّلت الفترة في الجدول بعددها الخام والمصحح ولوغاريتمه. اترك الساعة تعمل وسجّل الفترة التالية حين تكتمل.","Interval recorded in the table with its raw count, corrected count and logarithm. Leave the watch running and record the next interval when it completes.");
  };
  /* One animation loop on the app-wide window.__raf slot: it
     keeps the stopwatch display and the accumulating counter
     honest to the same experiment clock, and it advances the
     fresh sample swap while a slide is in progress,
     repainting the scene so the travel the bench state
     describes is the travel on screen. While the tray travels
     the watch cannot run: a count belongs to one settled
     sample, never to a moving tray. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(b.swapping){
      if(session.sw&&session.sw.isRunning()){
        session.sw.reset();
        hint.textContent=T("الصينية تتحرك فلا يبدأ العدّ: انتظر حتى تستقر العينة الجديدة ثم شغّل ساعة الإيقاف.","The tray is moving, so counting cannot start: wait until the fresh sample settles, then start the stopwatch.");
      }
      if(performance.now()-(b.swapT0||0)>=LAB_HL.SWAP)b.swapping=false;
      paint();
    }
    if(session.sw){
      if(!b.power&&session.sw.isRunning()&&typeof session.sw.stop==="function")session.sw.stop();
      session.sw.update();
    }
    paintCounter();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintHlData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#hlPaneT"),pG=stage.querySelector("#hlPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const bgLine=b.bgRate!=null?`<p class="small" style="margin:8px 0 0">${T("الخلفية التي قستها في الخطوة التمهيدية: ","Your background from the preliminary step: ")}<b dir="ltr">${b.bgN} cts / ${b.bgT.toFixed(1)} s</b>${T("، أي "," , that is ")}<b dir="ltr">${(b.bgRate*LAB_HL.DT).toFixed(1)} counts</b>${T(" في الفترة الواحدة، مطروحة من كل صف بالأسفل."," per interval, subtracted from every row below.")}</p>`:"";
  if(!rows.length){
    pT.innerHTML=bgLine+`<p class="small" style="margin:8px 0 0">${T("لا فترات بعد: أكمل الخطوة التمهيدية، واكشف العينة، وشغّل ساعة الإيقاف، وسجّل كل فترة مكتملة.","No intervals yet: complete the preliminary step, expose the sample, run the stopwatch, and record each completed interval.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.t.toFixed(1)}</td><td dir="ltr">${r.raw}</td><td dir="ltr">${r.corr.toFixed(1)}</td><td dir="ltr">${r.ln.toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=bgLine+`<table class="tt"><thead><tr><th>${T("زمن منتصف الفترة t (ث)","Interval midpoint time t (s)")}</th><th>${T("العدد الخام","Raw count")}</th><th>${T("العدد المصحح","Corrected count")}</th><th>${T("لوغاريتم العدد المصحح ln N","ln of corrected count, ln N")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{
    const ix=+x.dataset.i;
    session.rows.splice(ix,1);
    session.rows.forEach((r,j)=>{r.k=j;});
    b.nextWin=session.rows.length;
    paintHlData(session);
  };});
  if(rows.length<7){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل البيانات. الناقص الآن: ","The graph and extraction unlock when the data is complete. Still missing: ")}${T("فترات مسجلة من البداية: "+AR(rows.length)+" من "+AR(7),"recorded intervals from the start: "+rows.length+" of 7")}.</p>`;
    return;
  }
  const fit=labFit(rows,"t","ln");
  if(!fit||!(fit.slope<0)){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي صف غير منطقي ثم سجّل من جديد.","The current readings do not give a usable extraction line. Review the table, delete any row that looks wrong, and record again.")}</p>`;
    return;
  }
  const lamHat=Math.abs(fit.slope);
  const thHat=Math.LN2/lamHat;
  const lamAcc=Math.LN2/b.TH;
  const err=Math.abs(thHat-b.TH)/b.TH*100;
  const score=Math.max(0,Math.min(100,Math.round(100-err)));
  let html=labPlot12(rows.map(r=>({x:r.t,y:r.ln})),{prefix:"hlG",aria:T("رسم لوغاريتم العدد المصحح مقابل زمن التجربة من قراءاتك مع خط أفضل مطابقة","Graph of ln corrected count against experiment time from your readings with the best fit line"),xTitle:T("زمن التجربة t (ث)","Experiment time t (s)"),yTitle:"ln N",zeroX:true,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  html+=`<p class="lab-eq" dir="ltr">ln N = ${fit.slope.toFixed(4)} · t ${fit.inter<0?"-":"+"} ${Math.abs(fit.inter).toFixed(3)}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط اللوغاريتم الذي قسته","Slope of your logarithm line")}</span><b dir="ltr">${fit.slope.toFixed(4)} /s</b></div>
     <div class="lab-xrow"><span>${T("ثابت الاضمحلال الذي قسته λ يساوي مقدار الميل","Your decay constant λ, the magnitude of the slope")}</span><b dir="ltr">${lamHat.toFixed(4)} /s</b></div>
     <div class="lab-xrow"><span>${T("ثابت الاضمحلال المقبول لهذه العينة","Accepted decay constant of this sample")}</span><b dir="ltr">${lamAcc.toFixed(4)} /s</b></div>
     <div class="lab-xrow"><span>${T("عمر النصف الذي قسته: ln2 على λ","Your half-life: ln 2 over λ")}</span><b dir="ltr">${thHat.toFixed(1)} s</b></div>
     <div class="lab-xrow"><span>${T("عمر النصف المقبول لهذه العينة","Accepted half-life of this sample")}</span><b dir="ltr">${b.TH} s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ عمر النصف","Percentage error of the half-life")}</span><b dir="ltr">${err.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="hlFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#hlFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "تابعت اضمحلال عينة مشعة بنفسك: قست الخلفية أولًا في خطوة تمهيدية والعينة محجوبة فوجدتها "+AR((b.bgRate*LAB_HL.DT).toFixed(1))+" عدّ في الفترة، ثم كشفت العينة وسجّلت عدد "+AR(rows.length)+" فترات متساوية من 15 ثانية على ساعة التجربة، كل فترة بعددها الخام والمصحح بخلفيتك. ورسم لوغاريتم العدد المصحح مقابل الزمن استقام على خط ميله "+AR(fit.slope.toFixed(4))+" في الثانية، فجاء ثابت اضمحلالك "+AR(lamHat.toFixed(4))+" وعمر نصفك "+AR(thHat.toFixed(1))+" ثانية مقابل المقبول "+AR(b.TH)+" ثانية، بنسبة خطأ "+AR(err.toFixed(1))+"٪. الدرس: الاضمحلال الأسي ينصّف الباقي كل عمر نصف مهما كان الباقي، واللوغاريتم هو ما يحوّل هذا التنصيف المتكرر إلى خط مستقيم ميله ثابت الاضمحلال نفسه.",
      "You followed the decay of a radioactive sample yourself: you measured the background first in a preliminary step with the sample shielded and found "+(b.bgRate*LAB_HL.DT).toFixed(1)+" counts per interval, then you exposed the sample and recorded the counts of "+rows.length+" equal intervals of 15 seconds on the experiment clock, each with its raw count and its count corrected by your background. Your graph of ln corrected count against time straightened onto a line of slope "+fit.slope.toFixed(4)+" per second, giving your decay constant as "+lamHat.toFixed(4)+" and your half-life as "+thHat.toFixed(1)+" seconds against the accepted "+b.TH+" seconds, a percentage error of "+err.toFixed(1)+"%. The lesson: exponential decay halves whatever remains every half-life, however much remains, and the logarithm is what turns that repeated halving into a straight line whose slope is the decay constant itself.");
    completeExp(session.exp,score,explain);
  };
}

/* ============================================================
   EXP 43: NUCLEAR BINDING ENERGY
   A precision mass readout bench. The learner selects a
   nucleus from the stated session list and reads its atomic
   mass on the precision mass panel, rendered at the stated
   0.0001 u granularity, with the hydrogen atom mass and the
   neutron mass stated on the same bench. For each nucleus
   they record the mass they read; the bench computes the
   mass defect and the binding energy per nucleon from their
   own reading, with the stated conversion of 931.5 MeV per
   u. Six or more nuclei spanning light to heavy unlock the
   graph of binding energy per nucleon against A from their
   own values; the extraction compares their iron-56 value
   with the accepted value and asks them to identify the
   peak nucleus of their own curve, checked against the
   accepted peak region.

   CALIBRATION (perfection pass, audited over the full
   generatable parameter space): the session offer is two
   choices of heavy nucleus times fifteen choices of four
   mid nuclei from six, thirty offers of seven nuclei, each
   necessarily holding deuterium, iron-56 and the heavy one.
   Every stated atomic mass is the exact four-decimal
   rounding of the real neutral atomic mass, and with the
   stated constants (hydrogen atom 1.007825 u, neutron
   1.008665 u, 931.5 MeV per u) the bench value of binding
   energy per nucleon departs from the real accepted value
   by at most 0.103 percent (deuterium; every other nucleus
   is within 0.08 percent). A perfect learner who types the
   panel mass exactly gets an iron-56 error of exactly zero,
   because the accepted value is computed by the same
   beCalc from the same stated mass and constants, and
   iron-56 is the highest of their own values in all thirty
   offers, so the peak identification is always attainable.
   The typed reading is rounded once at record time to the
   panel least count of 0.0001 u, so the displayed mass is
   the stored mass is the scored mass. A peak pick counts
   only while its row is still in the table. The scene
   carries a real sample changer: pressing the vial or its
   rotary dial loads the next sample of the session list,
   the dial pointer, the vial, the panel and the chips all
   reading the one selection state.
   ============================================================ */
const LAB_BE={MH:1.007825,MN:1.008665,CONV:931.5,
  nucs:[
   {key:"h2",sym:"²H",nameAr:"الديوتيريوم (هيدروجين 2)",nameEn:"Deuterium (hydrogen-2)",A:2,Z:1,M:2.0141},
   {key:"he4",sym:"⁴He",nameAr:"هيليوم 4",nameEn:"Helium-4",A:4,Z:2,M:4.0026},
   {key:"li6",sym:"⁶Li",nameAr:"ليثيوم 6",nameEn:"Lithium-6",A:6,Z:3,M:6.0151},
   {key:"c12",sym:"¹²C",nameAr:"كربون 12",nameEn:"Carbon-12",A:12,Z:6,M:12.0000},
   {key:"o16",sym:"¹⁶O",nameAr:"أكسجين 16",nameEn:"Oxygen-16",A:16,Z:8,M:15.9949},
   {key:"si28",sym:"²⁸Si",nameAr:"سيليكون 28",nameEn:"Silicon-28",A:28,Z:14,M:27.9769},
   {key:"ca40",sym:"⁴⁰Ca",nameAr:"كالسيوم 40",nameEn:"Calcium-40",A:40,Z:20,M:39.9626},
   {key:"fe56",sym:"⁵⁶Fe",nameAr:"حديد 56",nameEn:"Iron-56",A:56,Z:26,M:55.9349},
   {key:"sn120",sym:"¹²⁰Sn",nameAr:"قصدير 120",nameEn:"Tin-120",A:120,Z:50,M:119.9022},
   {key:"u238",sym:"²³⁸U",nameAr:"يورانيوم 238",nameEn:"Uranium-238",A:238,Z:92,M:238.0508}
  ]};
function beNuc(key){return LAB_BE.nucs.find(n=>n.key===key);}
function beCalc(nuc,M){
  const dm=nuc.Z*LAB_BE.MH+(nuc.A-nuc.Z)*LAB_BE.MN-M;
  return {dm:dm,B:dm*LAB_BE.CONV,ba:dm*LAB_BE.CONV/nuc.A};
}
function beOffer(){
  const heavy=ri(0,1)?beNuc("sn120"):beNuc("u238");
  const rest=LAB_BE.nucs.filter(n=>["he4","li6","c12","o16","si28","ca40"].indexOf(n.key)>=0);
  for(let i=rest.length-1;i>0;i--){const j=ri(0,i);const t=rest[i];rest[i]=rest[j];rest[j]=t;}
  const pick=[beNuc("h2"),beNuc("fe56"),heavy].concat(rest.slice(0,4));
  pick.sort((a,b)=>a.A-b.A);
  return pick;
}
function bePanelSVG(b){
  const nuc=beNuc(b.sel);
  if(!b.power)return b15DarkPanel("ATOMIC MASS",T("شغّل طاقة المنصة لتشغيل لوحة الكتلة الدقيقة","Switch the bench power on to run the precision mass panel"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة كتلة ذرية دقيقة تعرض كتلة النواة المختارة بوحدة الكتل الذرية حتى أربعة أرقام عشرية","A precision atomic mass panel displaying the selected nuclide mass in atomic mass units to four decimal places")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    ${b14Screw(30,26)}${b14Screw(330,26)}${b14Screw(30,144)}${b14Screw(330,144)}
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">ATOMIC MASS · ${nuc.sym}</text>
    <circle cx="322" cy="33" r="4" fill="#4ade80"/>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <rect x="58" y="52" width="244" height="12" rx="6" fill="#ffffff" opacity="0.06"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${nuc.M.toFixed(4)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">u</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142" style="direction:ltr;unicode-bidi:embed">A = ${nuc.A} · Z = ${nuc.Z} · N = ${nuc.A-nuc.Z}</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.0001 u</text>
  </svg>`;
}
function beSceneSVG(b){
  const nuc=beNuc(b.sel);
  /* The rotary sample changer: its dial pointer angle, the
     vial in the source window, the panel readout and the
     selector chips all read the one source, b.sel, so the
     sample the scene shows loaded is the sample the panel
     measures and the record uses. Pressing the vial or the
     dial loads the next sample of the session list. */
  const ix=b.offer.findIndex(n=>n.key===b.sel);
  const span=b.offer.length>1?140/(b.offer.length-1):0;
  const dialAng=-70+ix*span;
  const rad=dialAng*Math.PI/180;
  let ticks="";
  for(let i=0;i<b.offer.length;i++){
    const a=(-70+i*span)*Math.PI/180;
    ticks+=`<line x1="${(63+13.5*Math.sin(a)).toFixed(1)}" y1="${(38-13.5*Math.cos(a)).toFixed(1)}" x2="${(63+15.5*Math.sin(a)).toFixed(1)}" y2="${(38-15.5*Math.cos(a)).toFixed(1)}" stroke="var(--muted)" stroke-width="1.1"/>`;
  }
  const glow=b.power?0.88:0.22,beam=b.power?0.75:0.12;
  return `<svg viewBox="0 0 360 216" role="img" aria-label="${T("مطياف كتلة: حجرة مصدر تأين فيها قارورة عينة النواة المختارة وفوقها قرص مبدّل عينات دوّار يشير إلى موضع العينة في قائمة الجلسة، وأنبوب طيران مفرّغ، وقطاع مغناطيسي يثني الأيونات بحسب كتلتها، وكاشف. الضغط على القارورة أو على القرص يحمّل العينة التالية من قائمة الجلسة","A mass spectrometer: an ion source chamber holding the sample vial of the selected nucleus, a rotary sample changer dial above it pointing at the sample position in the session list, an evacuated flight tube, a magnetic sector that bends the ions by mass, and a detector. Pressing the vial or the dial loads the next sample of the session list")}">
   <rect x="6" y="24" width="348" height="144" rx="12" fill="var(--surface2)" opacity="0.4"/>
   <rect class="b13-bench" x="0" y="192" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="200" width="360" height="16"/>
   <ellipse cx="63" cy="190" rx="54" ry="4" fill="var(--ink)" opacity="0.10"/>
   <ellipse cx="267" cy="190" rx="38" ry="3.5" fill="var(--ink)" opacity="0.10"/>
   <text class="ins-num-sm" x="63" y="16" text-anchor="middle">${T("مصدر التأين والعينة","ion source and sample")}</text>
   ${ticks}
   <g data-beswap="1" style="cursor:pointer">
     <title>${T("مبدّل العينات: اضغط لتحميل العينة التالية","Sample changer: press to load the next sample")}</title>
     <circle cx="63" cy="38" r="11" class="ins-metal"/>
     <line x1="63" y1="38" x2="${(63+8.5*Math.sin(rad)).toFixed(1)}" y2="${(38-8.5*Math.cos(rad)).toFixed(1)}" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round"/>
     <circle cx="63" cy="38" r="2.2" class="ins-hub"/>
   </g>
   <rect class="b13-body" x="16" y="52" width="94" height="118" rx="9"/>
   <rect class="b13-shade" x="16" y="52" width="94" height="14" rx="8"/>
   ${b14Screw(26,62)}${b14Screw(100,62)}${b14Screw(26,160)}${b14Screw(100,160)}
   <rect x="34" y="74" width="58" height="66" rx="5" class="ins-glass"/>
   <g data-beswap="1" style="cursor:pointer">
     <title>${T("قارورة العينة: اضغط لتحميل العينة التالية من قائمة الجلسة","Sample vial: press to load the next sample of the session list")}</title>
     <rect x="30" y="70" width="66" height="74" fill="transparent"/>
     <path d="M52 140 L52 98 Q52 90 60 90 L66 90 Q74 90 74 98 L74 140 Z" fill="#f59e0b" opacity="${glow}"/>
     <path d="M54.5 140 L54.5 114 Q63 108 71.5 114 L71.5 140 Z" fill="#b45309" opacity="${b.power?0.35:0.15}"/>
     <line x1="54.5" y1="126" x2="71.5" y2="126" stroke="#92400e" stroke-width="0.8" opacity="0.55"/>
     <rect class="ins-metal" x="55" y="81" width="16" height="9" rx="2"/>
     ${b14Screw(63,85)}
   </g>
   <text class="ins-num" x="63" y="156" text-anchor="middle">${nuc.sym}</text>
   <text class="ins-num-sm" x="63" y="167" text-anchor="middle">A = ${nuc.A} · Z = ${nuc.Z}</text>
   <rect class="ins-metal" x="28" y="170" width="12" height="22" rx="2"/>
   <rect class="ins-metal" x="86" y="170" width="12" height="22" rx="2"/>
   <rect class="ins-metal" x="110" y="93" width="86" height="13" rx="6"/>
   <rect x="118" y="90" width="7" height="19" rx="2" class="b13-body"/>
   <rect x="181" y="90" width="7" height="19" rx="2" class="b13-body"/>
   <path d="M110 99.5 L196 99.5" stroke="#fbbf24" stroke-width="2.2" opacity="${beam}"/>
   <text class="ins-num-sm" x="153" y="124" text-anchor="middle">${T("أنبوب الطيران","flight tube")}</text>
   <path d="M150 58 A86 86 0 0 1 262 128 L236 154 A60 60 0 0 0 168 84 Z" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.2" opacity="0.9"/>
   <path d="M158 66 A78 78 0 0 1 254 126 L234 146 A54 54 0 0 0 174 88 Z" fill="var(--ink)" opacity="0.07"/>
   <circle cx="209" cy="82" r="3" fill="none" stroke="var(--muted)" stroke-width="1.1"/><circle cx="209" cy="82" r="0.9" fill="var(--muted)"/>
   <circle cx="228" cy="97" r="3" fill="none" stroke="var(--muted)" stroke-width="1.1"/><circle cx="228" cy="97" r="0.9" fill="var(--muted)"/>
   <circle cx="219" cy="118" r="3" fill="none" stroke="var(--muted)" stroke-width="1.1"/><circle cx="219" cy="118" r="0.9" fill="var(--muted)"/>
   <path d="M196 99.5 A52 52 0 0 1 248 151.5" fill="none" stroke="#fbbf24" stroke-width="2.2" opacity="${beam}"/>
   <text class="ins-num-sm" x="216" y="48" text-anchor="middle">${T("المغناطيس: يثني الأيونات بحسب كتلتها","magnet: bends the ions by mass")}</text>
   <rect class="ins-metal" x="250" y="180" width="10" height="12" rx="2"/>
   <rect class="ins-metal" x="274" y="180" width="10" height="12" rx="2"/>
   <rect class="b13-body" x="238" y="146" width="58" height="34" rx="6"/>
   <rect class="b13-shade" x="238" y="146" width="58" height="9" rx="6"/>
   ${b14Screw(247,155)}${b14Screw(287,155)}
   <rect x="250" y="159" width="34" height="12" rx="2" class="dig-screen"/>
   <rect x="254" y="165" width="4" height="4" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="261" y="162" width="4" height="7" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="268" y="164" width="4" height="5" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="275" y="161" width="4" height="8" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <text class="ins-num-sm" x="267" y="140" text-anchor="middle">${T("الكاشف","detector")}</text>
  </svg>`;
}
function buildBeBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 8px">${T("لوحة كتلة ذرية دقيقة تعرض كتلة الذرة المحايدة لكل نواة من قائمة هذه الجلسة المعلنة حتى 0.0001 وحدة كتل ذرية. الثوابت المعلنة على المنصة نفسها: كتلة ذرة الهيدروجين ","A precision atomic mass panel displaying the neutral atomic mass of each nucleus of this session stated list to 0.0001 atomic mass units. The constants stated on the bench itself: the hydrogen atom mass ")}<b dir="ltr">mH = 1.007825 u</b>${T("، وكتلة النيوترون "," , the neutron mass ")}<b dir="ltr">mn = 1.008665 u</b>${T("، وتحويل الكتلة إلى طاقة "," , and the mass to energy conversion ")}<b dir="ltr">1 u = 931.5 MeV</b>${T(". اختر نواة، واقرأ كتلتها على اللوحة كما هي معروضة، واكتبها في خانة الكتلة وسجّلها: تحسب المنصة من قراءتك أنت عيب الكتلة وطاقة الربط وطاقة الربط لكل نيوكليون. ست نوويات على الأقل منتشرة من الخفيف إلى الثقيل، وبينها الحديد 56 حتمًا، تفتح الرسم والاستخراج.",". Choose a nucleus, read its mass on the panel exactly as displayed, type it into the mass box and record it: the bench computes the mass defect, the binding energy and the binding energy per nucleon from your own reading. At least six nuclei spread from light to heavy, necessarily including iron-56, unlock the graph and the extraction.")}</p>
   <div class="lab-matrow" style="align-items:center">
     <span id="bePwr"></span>
     <span id="beChips" style="display:contents"></span>
   </div>
   <div class="lab-scene" id="beScene" dir="ltr"></div>
   <div style="margin-top:10px" id="bePanel"></div>
   <div class="lab-read-row" style="margin-top:10px">
     <input class="lab-read-input" id="beMassIn" type="text" inputmode="decimal" dir="ltr" autocomplete="off" placeholder="${T("الكتلة كما قرأتها على اللوحة (u)","The mass as you read it on the panel (u)")}">
     <span class="lab-unit">u</span>
     <button class="btn amber" id="beRec">${T("تسجيل النواة","Record nucleus")}</button>
   </div>
   <p class="small lab-hint" id="beHint"></p>
   ${b15TabsHTML("be")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#beHint");
  const paint=()=>{
    const sc=q("#beScene");
    if(sc){
      sc.innerHTML=beSceneSVG(b);
      /* The in-scene sample changer: pressing the vial or the
         rotary dial loads the next sample of the session list
         into the source. The swap changes b.sel, the single
         source the panel, the chips and the record all read,
         and clears any half-typed mass of the previous sample
         so it can never be recorded against the new nucleus. */
      sc.querySelectorAll("[data-beswap]").forEach(el=>{el.onclick=()=>{
        const ix=b.offer.findIndex(n=>n.key===b.sel);
        b.sel=b.offer[(ix+1)%b.offer.length].key;
        const inp=q("#beMassIn");if(inp)inp.value="";
        paint();
      };});
    }
    const pn=q("#bePanel");if(pn)pn.innerHTML=bePanelSVG(b);
    const pw=q("#bePwr");if(pw)pw.innerHTML=b15PwrHTML("bePwrBtn",b.power);
    const pb=q("#bePwrBtn");if(pb)pb.onclick=()=>{b.power=!b.power;paint();};
    const ch=q("#beChips");
    if(ch){
      ch.innerHTML=b.offer.map(n=>{
        const done=session.rows.some(r=>r.key===n.key);
        return `<button type="button" class="lab-chip${n.key===b.sel?" on":""}${done?" done":""}" data-nuc="${n.key}">${n.sym} · ${LANG==="en"?n.nameEn:n.nameAr}</button>`;
      }).join("");
      ch.querySelectorAll("button[data-nuc]").forEach(x=>{x.onclick=()=>{b.sel=x.dataset.nuc;const inp=q("#beMassIn");if(inp)inp.value="";paint();};});
    }
  };
  paint();paintBeData(session);b15WireTabs(stage,"be",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#beRec").onclick=()=>{
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها أولًا، فمن غير طاقة اللوحة مظلمة ولا قراءة ولا تسجيل.","The power is off: switch it on first; with no power the panel is dark, there is no reading and no recording.");return;}
    /* The panel least count is 0.0001 u: the typed reading is
       rounded once, here at record time, to that least count,
       so the mass the table displays is the mass stored is the
       mass the defect, the binding energies and the score are
       all computed from. */
    const rawV=parseReading(q("#beMassIn").value);
    const v=isNaN(rawV)?NaN:Math.round(rawV*10000)/10000;
    if(isNaN(v)||!(v>0)){hint.textContent=T("اكتب الكتلة التي قرأتها على اللوحة كرقم أولًا، بأرقامها العشرية الأربعة كما هي معروضة.","Type the mass you read on the panel as a number first, with its four decimal places exactly as displayed.");return;}
    const nuc=beNuc(b.sel);
    const c=beCalc(nuc,v);
    const row={key:nuc.key,A:nuc.A,Z:nuc.Z,M:v,dm:c.dm,B:c.B,ba:c.ba};
    const ix=session.rows.findIndex(r=>r.key===row.key);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((x,y)=>x.A-y.A);
    paint();paintBeData(session);
    hint.textContent=T("سُجّلت النواة في الجدول بعيب كتلتها وطاقة ربطها من قراءتك أنت. اختر النواة التالية واقرأ كتلتها وسجّلها.","Nucleus recorded in the table with its mass defect and binding energy from your own reading. Choose the next nucleus, read its mass, and record it.");
  };
}
function paintBeData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#bePaneT"),pG=stage.querySelector("#bePaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا نوويات بعد: اختر نواة من القائمة، واقرأ كتلتها على اللوحة، واكتبها وسجّلها.","No nuclei yet: choose a nucleus from the list, read its mass on the panel, type it, and record it.")}</p>`;
  }else{
    const body=rows.map((r,i)=>{
      const nuc=beNuc(r.key);
      return `<tr><td>${nuc.sym}</td><td dir="ltr">${r.A}</td><td dir="ltr">${r.Z}</td><td dir="ltr">${r.M.toFixed(4)}</td><td dir="ltr">${r.dm.toFixed(4)}</td><td dir="ltr">${r.B.toFixed(1)}</td><td dir="ltr">${r.ba.toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;
    }).join("");
    pT.innerHTML=`<table class="tt"><thead><tr><th>${T("النواة","Nucleus")}</th><th>${T("عدد الكتلة A","Mass number A")}</th><th>${T("عدد البروتونات Z","Proton number Z")}</th><th>${T("كتلتك المقروءة M (u)","Your read mass M (u)")}</th><th>${T("عيب الكتلة Δm (u)","Mass defect Δm (u)")}</th><th>${T("طاقة الربط B (MeV)","Binding energy B (MeV)")}</th><th>${T("طاقة الربط لكل نيوكليون (MeV)","Binding energy per nucleon (MeV)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintBeData(session);};});
  const fe=rows.find(r=>r.key==="fe56");
  const hasLight=rows.some(r=>r.A<=16),hasHeavy=rows.some(r=>r.A>=120);
  if(rows.length<6||!fe||!hasLight||!hasHeavy){
    const miss=[];
    if(rows.length<6)miss.push(T("نوويات مسجلة: "+AR(rows.length)+" من "+AR(6),"recorded nuclei: "+rows.length+" of 6"));
    if(!fe)miss.push(T("صف للحديد 56، فهو نواة المقارنة في الاستخراج","a row for iron-56, the comparison nucleus of the extraction"));
    if(!hasLight)miss.push(T("نواة خفيفة بعدد كتلة 16 أو أقل","a light nucleus of mass number 16 or less"));
    if(!hasHeavy)miss.push(T("نواة ثقيلة بعدد كتلة 120 أو أكثر","a heavy nucleus of mass number 120 or more"));
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل البيانات. الناقص الآن: ","The graph and extraction unlock when the data is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    return;
  }
  const feAcc=beCalc(beNuc("fe56"),beNuc("fe56").M);
  const feErr=Math.abs(fe.ba-feAcc.ba)/feAcc.ba*100;
  /* A peak pick counts only while its row is still in the
     learner's own table: a pick whose row was deleted is no
     pick at all, so the finish button and the score can never
     rest on a nucleus that is not in their curve. */
  const pick=(b.peakPick&&rows.some(r=>r.key===b.peakPick))?beNuc(b.peakPick):null;
  const pickOK=pick?(pick.A>=50&&pick.A<=65):false;
  const score=Math.max(0,Math.min(100,Math.round(100-feErr-(pick&&!pickOK?25:0))));
  let html=labPlot12(rows.map(r=>({x:r.A,y:r.ba})),{prefix:"beG",aria:T("رسم طاقة الربط لكل نيوكليون مقابل عدد الكتلة من قيمك المحسوبة","Graph of binding energy per nucleon against mass number from your computed values"),xTitle:T("عدد الكتلة A","Mass number A"),yTitle:T("طاقة الربط لكل نيوكليون (MeV)","Binding energy per nucleon (MeV)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("طاقة ربطك لكل نيوكليون للحديد 56","Your binding energy per nucleon for iron-56")}</span><b dir="ltr">${fe.ba.toFixed(3)} MeV</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة للحديد 56","Accepted value for iron-56")}</span><b dir="ltr">${feAcc.ba.toFixed(3)} MeV</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الحديد 56","Percentage error of iron-56")}</span><b dir="ltr">${feErr.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 6px">${T("حدّد نواة القمة في منحنىك أنت: النواة صاحبة أعلى طاقة ربط لكل نيوكليون بين صفوفك.","Identify the peak nucleus of your own curve: the nucleus holding the highest binding energy per nucleon among your rows.")}</p>
   <div class="lab-matrow">${rows.map(r=>{const nuc=beNuc(r.key);return `<button type="button" class="lab-chip${b.peakPick===r.key?" on":""}" data-peak="${r.key}">${nuc.sym}</button>`;}).join("")}</div>`;
  if(pick){
    html+=`<p class="small" style="margin:6px 0 0">${pickOK
      ?T("اختيارك "+pick.sym+" يقع داخل منطقة القمة المقبولة (عدد الكتلة من 50 إلى 65): قمة المنحنى عند الحديد 56 فعلًا.","Your pick "+pick.sym+" lies inside the accepted peak region (mass number 50 to 65): the peak of the curve is indeed at iron-56.")
      :T("اختيارك "+pick.sym+" يقع خارج منطقة القمة المقبولة (عدد الكتلة من 50 إلى 65): قمة المنحنى المقبولة عند الحديد 56. راجع قيمك في الجدول: أعلى قيمة عندك يجب أن تكون عنده.","Your pick "+pick.sym+" lies outside the accepted peak region (mass number 50 to 65): the accepted peak of the curve is at iron-56. Review your values in the table: your highest value should sit there.")}</p>
   <button class="btn primary block" id="beFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  }else{
    html+=`<p class="small" style="margin:6px 0 0">${T("اختر نواة القمة من الشرائح بالأعلى ليظهر زر الإنهاء.","Choose the peak nucleus from the chips above for the finish button to appear.")}</p>`;
  }
  pG.innerHTML=html;
  pG.querySelectorAll("button[data-peak]").forEach(x=>{x.onclick=()=>{b.peakPick=x.dataset.peak;paintBeData(session);};});
  const fb=pG.querySelector("#beFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "بنيت منحنى طاقة الربط بنفسك من كتل قرأتها على لوحة دقيقة: اخترت "+AR(rows.length)+" نوويات من قائمة الجلسة، وقرأت كتلة كل ذرة حتى 0.0001 وحدة كتل، فحسبت من قراءاتك عيب الكتلة وطاقة الربط لكل نيوكليون بتحويل 931.5 MeV لكل وحدة. وجاءت قيمة الحديد 56 عندك "+AR(fe.ba.toFixed(3))+" MeV لكل نيوكليون مقابل المقبولة "+AR(feAcc.ba.toFixed(3))+"، بنسبة خطأ "+AR(feErr.toFixed(2))+"٪. وحدّدت نواة القمة في منحنىك "+pick.sym+"، وهي "+(pickOK?"داخل":"خارج")+" منطقة القمة المقبولة حول الحديد 56. الدرس: الكتلة الناقصة لم تختف، بل تحوّلت إلى طاقة الربط التي تمسك النواة، والمقارنة العادلة بين النوويات تكون لكل نيوكليون، لأن طاقة الربط الكلية تكبر مع الحجم وحده.",
      "You built the binding energy curve yourself from masses you read on a precision panel: you chose "+rows.length+" nuclei from the session list and read each atomic mass to 0.0001 u, and from your readings you computed the mass defect and the binding energy per nucleon with the conversion of 931.5 MeV per unit. Your iron-56 value came out as "+fe.ba.toFixed(3)+" MeV per nucleon against the accepted "+feAcc.ba.toFixed(3)+", a percentage error of "+feErr.toFixed(2)+"%. And you identified the peak nucleus of your curve as "+pick.sym+", which lies "+(pickOK?"inside":"outside")+" the accepted peak region around iron-56. The lesson: the missing mass did not vanish, it became the binding energy that holds the nucleus together, and the fair comparison between nuclei is per nucleon, because the total binding energy grows with size alone.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Batch 17 descriptors ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 41: THE GEIGER COUNTER. A two stage counting
     bench: background first with the stated shutter closed,
     then the inverse square law on a centimetre rail at five
     or more distances including the stated 15 and 30 cm. */
  41:{
    n:41,kind:"bench",
    formula:"R(d) = R_b + \\frac{K}{d^2}",
    init(session){
      session.bench={B:LAB_GM.Bset[ri(0,LAB_GM.Bset.length-1)],K:LAB_GM.Kset[ri(0,LAB_GM.Kset.length-1)],power:false,stage:1,d:20,bg:null,tab:"t",shutTo:0,shutFrom:0,shutT0:0,shutDur:LAB_GM.SHUT,shutMove:false};
    },
    instructions:{
      ar:{
        aim:"قياس معدّل عدّ مصدر مشع عند مسافات مختلفة بعد طرح الخلفية، والتحقق من قانون التربيع العكسي للإشعاع.",
        idea:"المصدر النقطي يشعّ في كل الاتجاهات، فتنتشر طاقته على سطح كرة يكبر بمربع المسافة، ولهذا يهبط المعدّل الذي يبلغ العدّاد بمربع المسافة لا بمقدارها. لكن العدّاد لا يعدّ المصدر وحده أبدًا: إشعاع الخلفية من الصخور والكون يضيف عدّاته في كل قياس، فأي عدّ بلا طرح للخلفية يقيس المصدر والبيئة معًا. ولهذا الترتيب إلزامي: الخلفية أولًا بالمصراع مغلقًا، ثم المصدر بالمصراع مفتوحًا، والطرح من كل صف.",
        steps:[
          "شغّل طاقة المنصة وابقَ في المرحلة الأولى: مصراع الرصاص منزلق مغلق على المصدر فوق عربته، فالعدّاد الآن يعدّ إشعاع الخلفية وحده. المصراع يعمل بذراعه في شريط التحكم أو بالضغط على غطائه الرصاصي في المشهد، وينزلق فعلًا حتى يستقر، وحركته تصفّر أي عدّ جارٍ.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال فترة العدّ المعلنة كاملة، 60 ثانية من زمن التجربة، ثم أوقفها قرب 60.0 قدر استطاعتك: زمنك أنت هو ما يُسجَّل ويُحسب به المعدّل. والتسجيل لا يُقبل إلا لعدّ أكمل الفترة المعلنة كاملة: لو أوقفت الساعة مبكرًا أعد تشغيلها من حيث توقفت ليكمل العدّاد جمعه حتى 60.0 ثانية.",
          "اضغط زر تسجيل عدّ الخلفية: تحفظ المنصة العدد والزمن ومعدّل الخلفية المحسوب منهما مختومًا بالمصراع مغلقًا، وهو ما ستطرحه من كل صف لاحق.",
          "افتح المرحلة الثانية من شريحة المرحلة، ثم اسحب مصراع الرصاص بذراعه حتى يرتفع عن المصدر تمامًا ويستقر مفتوحًا: ما دام المصراع مغلقًا أو يتحرك لا يُسجَّل أي صف في هذه المرحلة. اضبط المسافة الأولى على القضيب بالمنظم واقرأها على تدريج السنتيمتر في المشهد.",
          "عُدّ بالطريقة نفسها وبالفترة نفسها بالضبط، 60 ثانية من زمن التجربة، ثم سجّل العدّ: يحفظ الصف المسافة والعدد الكلي والمعدّل المصحح بخلفيتك مختومًا بالمصراع مفتوحًا.",
          "كرر عند خمس مسافات مختلفة على الأقل منتشرة على القضيب، وبينها حتمًا المسافتان المعلنتان 15 و30 سم، ومسافة عند 35 سم أو أبعد.",
          "افتح تبويب «الرسم والاستخراج»: اقرأ ثابت مصدرك من الميل، ونسبة معدّليك عند 15 و30 سم مقابل تنبؤ التربيع العكسي 4، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل صف من عددك وزمنك أنت، وتطرح منه معدّل خلفيتك المقاس، ثم ترسم المعدّل المصحح مقابل 1000 على مربع المسافة وتُمرّر خط أفضل مطابقة بالمربعات الصغرى: ميله مضروبًا في 1000 هو ثابت مصدرك K، وتقارنه المنصة بثابت الجلسة الحقيقي مع نسبة الفرق. وتقارن أيضًا نسبة معدّليك المصححين عند 15 و30 سم بالتنبؤ الدقيق لقانون التربيع العكسي: مضاعفة المسافة تجعل المعدّل الربع، فالنسبة 4 بالضبط، مع نسبة الفرق.",
        watch:"أخطاء شائعة: تخطي قياس الخلفية أو قياسها بعد المصدر، فكل عدّ يشمل الخلفية والطرح لا يصح إلا بخلفية مقاسة في الجلسة نفسها. وتسجيل الخلفية والمصراع مفتوح أو صف مصدر والمصراع مغلق: المنصة ترفض الاثنين، فحالة المصراع جزء من القياس نفسه وتُختم على كل صف. وتغيير فترة العدّ بين الصفوف أو الاكتفاء بعدّ قصير: الفترة المختلفة تجعل الأعداد غير قابلة للمقارنة، والعدّ القصير عند المسافات البعيدة أعداده صغيرة والخلفية جزء كبير منها فتتشوه معدّلاته، ولهذا لا يُسجَّل إلا عدّ الفترة الكاملة. وتغيير المسافة أو تحريك المصراع في منتصف العدّ: كلاهما يصفّر العدّاد والساعة، فأكمل عدّ كل مسافة حتى النهاية والمصراع مستقر."
      },
      en:{
        aim:"To measure the count rate of a radioactive source at several distances after subtracting the background, and to test the inverse square law for radiation.",
        idea:"A point source radiates in every direction, so its energy spreads over the surface of a sphere that grows with the square of the distance, and the rate reaching the counter falls with the square of the distance, not with the distance itself. But the counter never counts the source alone: background radiation from rocks and the cosmos adds its counts to every measurement, so any count without a background subtraction measures the source and the environment together. That is why the order is compulsory: background first with the shutter closed, then the source with the shutter open, and the subtraction applied to every row.",
        steps:[
          "Switch the bench power on and stay in stage one: the lead shutter is slid closed over the source on its carriage, so the counter now counts background radiation alone. The shutter is worked by its lever button in the control row or by pressing its lead cover in the scene, and it really slides until it settles; moving it resets any count in progress.",
          "Start the stopwatch with its own button and let the counter accumulate for the full stated counting interval, 60 seconds of experiment time, then stop it as close to 60.0 as you can: your own time is what is recorded and what the rate is computed from. Recording is accepted only for a count that completes the full stated interval: if you stop the watch early, restart it where it stopped and the counter will keep accumulating until 60.0 seconds.",
          "Press Record the background count: the bench stores the count, the time, and the background rate computed from them, stamped with the shutter closed, which it will subtract from every later row.",
          "Open stage two from the stage chip, then slide the lead shutter up with its lever until it sits fully clear of the source and settles open: while the shutter is closed or still moving, no row of this stage is recorded. Set your first distance on the rail with the control and read it on the centimetre scale in the scene.",
          "Count in exactly the same way over exactly the same interval, 60 seconds of experiment time, then record the count: the row stores the distance, the total count, and the rate corrected by your background, stamped with the shutter open.",
          "Repeat at at least five different distances spread along the rail, necessarily including the two stated distances of 15 and 30 cm, and one distance at 35 cm or further.",
          "Open the graph and extraction tab: read your source constant from the slope, and your rate ratio at 15 and 30 cm against the inverse square prediction of 4, then press the finish button."
        ],
        extract:"The bench computes each row rate from your own count and time, subtracts your measured background rate, then plots the corrected rate against 1000 over distance squared and fits a least squares line: its slope times 1000 is your source constant K, which the bench compares with the true session constant, with the percentage difference. It also compares your corrected rate ratio at 15 and 30 cm with the exact prediction of the inverse square law: doubling the distance quarters the rate, so the ratio is exactly 4, with the percentage difference.",
        watch:"Common mistakes: skipping the background measurement or measuring it after the source, since every count includes the background and the subtraction is only valid with a background measured in the same session. Recording the background with the shutter open, or a source row with the shutter closed: the bench refuses both, because the shutter state is part of the measurement itself and is stamped on every row. Changing the counting interval between rows, or settling for a short count: different intervals make the counts not directly comparable, and a short count at the far distances holds few counts with the background a large share of them, so its rates distort, which is why only a full interval count is recorded. And changing the distance or moving the shutter in the middle of a count: both reset the counter and the watch, so finish each distance count to the end with the shutter settled."
      }
    }
  },
  /* Experiment 42: HALF-LIFE AND RADIOACTIVE DECAY. A stated
     preliminary background step with the sample shielded,
     gated at the full stated 60 second interval, then equal
     stated intervals of 15 experiment seconds on the
     experiment clock, at least seven intervals from the
     start, each row showing the raw and the corrected count
     and the logarithm of the corrected count, with a real
     fresh sample swap that clears the run and returns the
     bench to the preliminary step. */
  42:{
    n:42,kind:"bench",
    formula:"N(t) = N_0\\,e^{-\\lambda t}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}",
    init(session){
      const TH=LAB_HL.THset[ri(0,LAB_HL.THset.length-1)];
      session.bench={TH:TH,A0:LAB_HL.A0set[ri(0,LAB_HL.A0set.length-1)],bg:LAB_HL.BGset[ri(0,LAB_HL.BGset.length-1)],lam:Math.LN2/TH,power:false,phase:"bg",bgRate:null,bgN:0,bgT:0,nextWin:0,tab:"t",sampleNo:1,swapping:false,swapT0:0};
    },
    instructions:{
      ar:{
        aim:"قياس عمر النصف لنظير مشع قصير العمر من أعداد فترات متساوية على ساعة التجربة، عبر رسم لوغاريتم العدد مقابل الزمن.",
        idea:"عمر النصف هو الزمن الذي يتنصّف فيه نشاط العينة مهما كان النشاط الحالي: من 800 إلى 400 في عمر نصف، ثم إلى 200 في التالي، فالتنصيف يتكرر ولا يصل الباقي إلى الصفر أبدًا، وهذا هو معنى الاضمحلال الأسي. ولأن كل فترة زمنية ثابتة تضرب النشاط في العامل نفسه، فإن أخذ اللوغاريتم الطبيعي للعدد يحوّل هذا الضرب المتكرر إلى طرح ثابت، فيستقيم المنحنى الأسي على خط ميله يساوي سالب ثابت الاضمحلال. وكل فترة تحمل في عددها نصيب الخلفية أيضًا، ولهذا تُقاس الخلفية أولًا في خطوة تمهيدية والعينة محجوبة، وتطرحها المنصة من كل فترة بشفافية في حساب الصف.",
        steps:[
          "شغّل طاقة المنصة وابقَ في الخطوة التمهيدية: العينة محجوبة بالرصاص، فالعدّاد يعدّ الخلفية وحدها.",
          "شغّل ساعة الإيقاف واترك العدّاد يجمع 60 ثانية من زمن التجربة، ثم أوقفها وسجّل عدّ الخلفية من زر التسجيل: تحفظ المنصة معدّل الخلفية في الفترة الواحدة لتطرحه من كل فترة لاحقة.",
          "اضغط زر كشف العينة وبدء التشغيل: تُصفّر الساعة ويبدأ زمن الاضمحلال من الصفر والعينة مكشوفة.",
          "في أي لحظة تستطيع استبدال العينة بعينة جديدة من زر استبدال العينة في شريط التحكم أو بالضغط على القارورة نفسها في المشهد: تنزلق العينة الحالية خارجًا على صينيتها وتدخل عينة جديدة برقم جديد ونشاط ابتدائي كامل، ويُمسح كل ما سجّلته بفعل الاستبدال نفسه وتعود المنصة إلى الخطوة التمهيدية، فتقيس الخلفية من جديد قبل كشف العينة الجديدة. ولا يبدأ أي عدّ والصينية تتحرك.",
          "شغّل ساعة الإيقاف فورًا واتركها تعمل طوال التشغيل كله، فهي ساعة الاضمحلال نفسها، وإيقاف الطاقة يجمد زمن التجربة فلا تضيع فترة من غير عدّ.",
          "حين تكتمل الفترة الأولى عند 15 ثانية اضغط زر تسجيل الفترة المكتملة: يحفظ الصف زمن منتصف الفترة وعددها الخام وعددها المصحح بخلفيتك ولوغاريتم العدد المصحح.",
          "كرر التسجيل مع اكتمال كل فترة تالية بالترتيب حتى تسجّل سبع فترات على الأقل من البداية، وتستطيع المتابعة حتى عشرين فترة ما دامت الأعداد واضحة.",
          "افتح تبويب «الرسم والاستخراج»: اقرأ ثابت الاضمحلال من مقدار الميل، وعمر نصفك من ln2 عليه، وقارنه بعمر النصف المقبول للعينة، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"ترسم المنصة لوغاريتم العدد المصحح لكل فترة من فتراتك مقابل زمن منتصفها وتُمرّر خط أفضل مطابقة بالمربعات الصغرى. مقدار ميل الخط هو ثابت الاضمحلال λ الذي قسته، وعمر نصفك هو ln2 مقسومًا على λ، وتقارنه المنصة بعمر النصف المقبول لعينة هذه الجلسة وبثابت الاضمحلال المقبول، مع نسبة خطأ عمر النصف. الخلفية التي قستها في الخطوة التمهيدية مطروحة سلفًا من كل عدد مصحح، ويعرض الجدول العدد الخام والمصحح معًا لترى الطرح بنفسك.",
        watch:"أخطاء شائعة: تخطي الخطوة التمهيدية أو نسيان أن الخلفية جزء من كل عدد خام، فالأعداد المتأخرة الصغيرة أكثرها حساسية لطرح خاطئ. وكسر تساوي الفترات: الاستقامة اللوغاريتمية تبنى على فترات متساوية قدرها 15 ثانية من البداية، فلا تبدأ التسجيل من منتصف التشغيل. وإيقاف ساعة الإيقاف في منتصف التشغيل ثم استئنافها ونسيان أن زمن الاضمحلال هو زمن الساعة نفسه: ما تراه على الساعة هو عمر العينة، فحافظ على تشغيلها."
      },
      en:{
        aim:"To measure the half-life of a short-lived radioactive isotope from the counts of equal intervals on the experiment clock, by plotting the logarithm of the count against time.",
        idea:"The half-life is the time in which the activity of the sample halves, whatever the current activity is: from 800 to 400 in one half-life, then to 200 in the next, so the halving repeats and the remainder never reaches zero, and that is what exponential decay means. Because every fixed time interval multiplies the activity by the same factor, taking the natural logarithm of the count turns that repeated multiplication into a constant subtraction, and the exponential curve straightens onto a line whose slope equals minus the decay constant. Every interval also carries the background share in its count, which is why the background is measured first in a preliminary step with the sample shielded, and the bench subtracts it from every interval transparently in the row computation.",
        steps:[
          "Switch the bench power on and stay in the preliminary step: the sample is shielded in lead, so the counter counts the background alone.",
          "Start the stopwatch and let the counter accumulate for 60 seconds of experiment time, then stop it and record the background count with the record button: the bench stores the background rate per interval, to subtract from every later interval.",
          "Press the button to expose the sample and start the run: the clock resets and the decay time starts from zero with the sample exposed.",
          "At any moment you can swap the sample for a fresh one, from the swap sample button in the control row or by pressing the vial itself in the scene: the current sample slides out on its tray and a fresh sample with a new number and full initial activity slides in, everything you recorded is cleared by the swap itself, and the bench returns to the preliminary step, so you measure the background again before exposing the fresh sample. No count starts while the tray is moving.",
          "Start the stopwatch at once and leave it running for the whole run, because it is the decay clock itself, and switching the power off freezes experiment time so no interval passes uncounted.",
          "When the first interval completes at 15 seconds, press Record the next completed interval: the row stores the interval midpoint time, its raw count, its count corrected by your background, and the logarithm of the corrected count.",
          "Repeat the recording as each following interval completes, in order, until you have recorded at least seven intervals from the start; you may continue up to twenty intervals while the counts stay clear.",
          "Open the graph and extraction tab: read the decay constant from the magnitude of the slope, and your half-life as ln 2 over it, and compare it with the accepted half-life of the sample, then press the finish button."
        ],
        extract:"The bench plots the logarithm of the corrected count of each of your intervals against its midpoint time and fits a least squares line. The magnitude of the slope is your measured decay constant λ, and your half-life is ln 2 divided by λ, which the bench compares with the accepted half-life of this session sample and with the accepted decay constant, with the percentage error of the half-life. The background you measured in the preliminary step is already subtracted from every corrected count, and the table shows the raw and corrected counts together so you can see the subtraction yourself.",
        watch:"Common mistakes: skipping the preliminary step or forgetting that the background is part of every raw count, since the small late counts are the most sensitive to a wrong subtraction. Breaking the equality of the intervals: the logarithmic straight line is built on equal intervals of 15 seconds from the start, so do not begin recording in the middle of the run. And stopping the stopwatch in the middle of the run and forgetting that the decay time is the stopwatch time itself: what you see on the watch is the age of the sample, so keep it running."
      }
    }
  },
  /* Experiment 43: NUCLEAR BINDING ENERGY. A precision mass
     readout bench: the learner reads each stated nucleus
     atomic mass on the panel at 0.0001 u granularity and
     records it; the bench computes the mass defect and the
     binding energy per nucleon from their own reading with
     the stated constants. Six or more nuclei spanning light
     to heavy unlock the curve; the extraction compares their
     iron-56 value with the accepted value and checks their
     identified peak nucleus against the accepted peak
     region. */
  43:{
    n:43,kind:"bench",
    formula:"B = [Z\\,m_H + (A - Z)\\,m_n - M] \\times 931.5",
    init(session){
      const offer=beOffer();
      session.bench={offer:offer,power:false,sel:offer[0].key,peakPick:null,tab:"t"};
    },
    instructions:{
      ar:{
        aim:"بناء منحنى طاقة الربط لكل نيوكليون من كتل ذرية تقرؤها بنفسك على لوحة كتلة دقيقة، وتحديد أكثر النوويات استقرارًا.",
        idea:"حين تتجمع البروتونات والنيوترونات في نواة تكون كتلة النواة أقل من مجموع كتل مكوناتها منفصلة، والكتلة الناقصة لم تختف: تحوّلت إلى طاقة الربط التي تمسك النواة، بمكافئ أينشتاين بين الكتلة والطاقة، فكل وحدة كتل ذرية ناقصة تساوي 931.5 MeV من الطاقة. والمقارنة العادلة بين النوويات ليست بطاقة الربط الكلية، فهي تكبر مع حجم النواة وحده، بل بطاقة الربط لكل نيوكليون: نصيب النيوكليون الواحد، وهو ما يقرر استقرار النواة حقًا. والمنحنى يصعد من النوويات الخفيفة إلى قمة عند الحديد ثم يهبط ببطء نحو الثقيلة، ولهذا تكسب الخفيفة طاقة بالاندماج والثقيلة بالانشطار، وكلاهما يتحرك نحو القمة.",
        steps:[
          "شغّل طاقة المنصة فتضيء لوحة الكتلة الدقيقة. لاحظ الثوابت المعلنة: كتلة ذرة الهيدروجين 1.007825 u وكتلة النيوترون 1.008665 u وتحويل 931.5 MeV لكل وحدة كتل.",
          "اختر النواة الأولى من شرائح القائمة بالأعلى: تعرض اللوحة رمزها وعدد كتلتها A وعدد بروتوناتها Z وكتلتها الذرية حتى أربعة أرقام عشرية.",
          "اقرأ الكتلة على اللوحة كما هي معروضة بالضبط واكتبها في خانة الكتلة، ثم اضغط زر «تسجيل النواة»: يحسب الصف من قراءتك أنت عيب الكتلة وطاقة الربط وطاقة الربط لكل نيوكليون.",
          "كرر مع نوويات أخرى حتى تسجّل ست نوويات على الأقل منتشرة من الخفيف إلى الثقيل، وبينها حتمًا الحديد 56 ونواة خفيفة (عدد كتلة 16 أو أقل) ونواة ثقيلة (عدد كتلة 120 أو أكثر).",
          "افتح تبويب «الرسم والاستخراج»: انظر إلى منحنى قيمك أنت، طاقة الربط لكل نيوكليون مقابل عدد الكتلة، وقارن قيمة الحديد 56 عندك بالمقبولة.",
          "حدّد نواة القمة في منحنىك من الشرائح في لوحة الاستخراج: النواة صاحبة أعلى قيمة عندك، وتتحقق المنصة من وقوعها في منطقة القمة المقبولة، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من كتلتك المقروءة لكل نواة تحسب المنصة عيب الكتلة: كتلة Z من ذرات الهيدروجين زائد كتلة باقي النيوترونات ناقص كتلة الذرة التي قرأتها، ثم طاقة الربط بضرب العيب في 931.5، ثم طاقة الربط لكل نيوكليون بقسمة الطاقة على عدد الكتلة A، وكلها من أرقامك أنت. وترسم المنصة طاقة الربط لكل نيوكليون مقابل A من قيمك، وتقارن قيمة الحديد 56 عندك بالقيمة المقبولة 8.791 MeV مع نسبة الخطأ، وتتحقق من أن نواة القمة التي حددتها تقع في منطقة القمة المقبولة، عدد الكتلة من 50 إلى 65.",
        watch:"أخطاء شائعة: كتابة الكتلة بأرقام عشرية أقل مما تعرضه اللوحة، فالرقم الرابع العشري جزء من القياس وعيب الكتلة نفسه صغير من مرتبته. واستخدام كتلة البروتون بدل كتلة ذرة الهيدروجين المعلنة: اللوحة تعرض كتل ذرات محايدة كاملة بإلكتروناتها، والمقابل الصحيح لها هو ذرة الهيدروجين بإلكترونها. والحكم على الاستقرار من طاقة الربط الكلية: اليورانيوم طاقته الكلية أضخم من الحديد بكثير لكن نصيب نيوكليونه أقل، والمقارنة العادلة لكل نيوكليون فقط."
      },
      en:{
        aim:"To build the binding energy per nucleon curve from atomic masses you read yourself on a precision mass panel, and to identify the most stable nucleus.",
        idea:"When protons and neutrons bind into a nucleus, the mass of the nucleus is less than the sum of the masses of its separate parts, and the missing mass has not vanished: it became the binding energy that holds the nucleus together, by Einstein equivalence between mass and energy, so each missing atomic mass unit equals 931.5 MeV of energy. The fair comparison between nuclei is not the total binding energy, which grows with the size of the nucleus alone, but the binding energy per nucleon: the share of one nucleon, which is what truly decides the stability of a nucleus. The curve climbs from the light nuclei to a peak at iron and then falls slowly toward the heavy ones, which is why light nuclei gain energy by fusion and heavy ones by fission, both moving toward the peak.",
        steps:[
          "Switch the bench power on so the precision mass panel lights. Note the stated constants: the hydrogen atom mass 1.007825 u, the neutron mass 1.008665 u, and the conversion of 931.5 MeV per mass unit.",
          "Choose the first nucleus from the list chips above: the panel shows its symbol, its mass number A, its proton number Z, and its atomic mass to four decimal places.",
          "Read the mass on the panel exactly as displayed, type it into the mass box, then press «Record nucleus»: the row computes, from your own reading, the mass defect, the binding energy, and the binding energy per nucleon.",
          "Repeat with other nuclei until you have recorded at least six nuclei spread from light to heavy, necessarily including iron-56, one light nucleus (mass number 16 or less), and one heavy nucleus (mass number 120 or more).",
          "Open the graph and extraction tab: look at the curve of your own values, binding energy per nucleon against mass number, and compare your iron-56 value with the accepted one.",
          "Identify the peak nucleus of your curve from the chips in the extraction panel: the nucleus holding your highest value, and the bench checks that it lies in the accepted peak region, then press the finish button."
        ],
        extract:"From the mass you read for each nucleus, the bench computes the mass defect: the mass of Z hydrogen atoms plus the mass of the remaining neutrons minus the atomic mass you read, then the binding energy by multiplying the defect by 931.5, then the binding energy per nucleon by dividing the energy by the mass number A, all from your own numbers. The bench plots binding energy per nucleon against A from your values, compares your iron-56 value with the accepted 8.791 MeV with its percentage error, and checks that the peak nucleus you identified lies in the accepted peak region, mass number 50 to 65.",
        watch:"Common mistakes: typing the mass with fewer decimal places than the panel shows, since the fourth decimal place is part of the measurement and the mass defect itself is of that order. Using the proton mass instead of the stated hydrogen atom mass: the panel shows the masses of complete neutral atoms with their electrons, and their correct counterpart is the hydrogen atom with its electron. And judging stability from the total binding energy: uranium has a far larger total than iron, but its share per nucleon is smaller, and the fair comparison is per nucleon only."
      }
    }
  }
});

/* Register the batch 17 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[41]=buildGmBench;
LAB_BENCH_BUILDERS[42]=buildHlBench;
LAB_BENCH_BUILDERS[43]=buildBeBench;
