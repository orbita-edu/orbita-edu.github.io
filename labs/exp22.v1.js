/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 22 (free fall: the
   gravitational acceleration g extracted from the slope of the
   best fit line through the origin of the height h against the
   square of the fall time t squared, the height set by dragging
   the magnet carriage and the ball themselves along the tower
   scale, every fall timed with the scaled kit stopwatch by the
   learner's own taps on the stated slow experiment time). This
   file is the bench code that used to live inline in index.html,
   MOVED here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand by
   the small loader in index.html the first time a learner enters
   Experiment 22; it is cached by the browser after that first
   load. The single deliberate difference from the inline
   original is text composition only: the bench state line is
   composed as the batch standard three short lines (Step /
   Recorded / Next), every value still read from the same bench
   state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[22] = buildFFBench) and publishes
   window.ORB_LAB_22 = { meta: { id: 22, engine: "1.0" }, mount,
   paintData, extract, scene, FF }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 21
   split: the LAB_DEFS[22] descriptor (its init is
   self-contained, carrying no LAB_FF reference, and runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built),
   the theory, quiz and numeric content for experiment 22, and
   the fs22 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind their
   existing typeof guards, exactly as the Exp 21 shell reads its
   module's functions. Shared pieces that stay in the monolith:
   ppScrew, the shared screw glyph defined in the monolith and
   called directly by other experiments' benches (Experiment
   21's pendulum scene among them) as well as by this bench's
   own drop tower scene, so it remains a monolith global and
   this module's scene reads it at run time; and
   LAB_INSTRUMENTS, the platform instrument registry (its scaled
   stopwatch among it), likewise stays in the monolith as
   registry data, together with the shared bench plumbing the
   builder calls at run time (b15TabsHTML, b15WireTabs,
   feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, T, AR, LAB_SESSION). No free fall helper
   (LAB_FF, ffSceneSVG, buildFFBench, paintFFData) is called
   directly by any other experiment's bench; the only readers
   outside this module are Experiment 22's own fs22 shell and
   its Orbi guidance blocks in index.html, at run time behind
   their typeof guards, so nothing else had to stay behind for
   other benches. The pure ffExtract below mirrors, formula for
   formula, the gate and the fit the bench itself applies
   inside paintFFData (five distinct heights, the through-origin
   least squares slope sum(t2 h)/sum(t2 squared), g = twice the
   slope, score = round(100 - percentage error)), so tests can
   drive the extraction without a DOM; the bench's own paint
   path remains the one that runs for the learner.
   ===================================================================== */
"use strict";
/* ============================================================
   Exp 22: FREE FALL BENCH (Mechanics round EC1 rebuild). The
   drop tower runs on experiment time at one quarter of real
   time: the ball's motion and the scaled stopwatch share the
   one performance.now() clock, so what the learner sees is
   exactly what the watch measures. The stopwatch is operated
   only by the learner's own taps; nothing starts or stops it
   automatically, so reaction time is real error.
   DIRECT MANIPULATION ONLY: the drop height is set by dragging
   the magnet carriage and the ball themselves up or down the
   tower (both directions, snapped to the 0.05 m step of the
   tower scale); the EC1 rebuild removed the shipped HTML
   height slider. The magnet is tapped in the scene to cut or
   re-arm it. There are no sliders and no typed inputs on this
   bench: the record captures the stopwatch's standing
   displayed value, rounded once to 0.01 s exactly as the table
   displays it.
   SINGLE SOURCE OF TRUTH: LAB_FF holds g, the time scale, the
   height range and step, and every measurement-geometry value
   (ground line, pixels per metre, ball radius and column); the
   scene drawing, the drag conversion, the panel displays, the
   row stamps and the extraction all read them.
   SAMPLES: none by nature (see LAB_DEFS 22): the unknown is
   the universal constant g itself. The scene is a real tower
   (steel columns, top beam, braced feet, a mounted scale plate
   and a landing recess in the base). An electromagnet on a
   sliding carriage holds the ball at the release height; its
   state is session.bench state, and the extraction fits h
   against t squared through the origin (audit at LAB_DEFS 22).
   ============================================================ */
const LAB_FF={G:9.81,TS:0.25,GY:292,PPM:128,HMIN:0.40,HMAX:2.00,HSTEP:0.05,BALLX:180,R:13};
function ffSceneSVG(b){
  const GY=LAB_FF.GY,PPM=LAB_FF.PPM;
  const ballY=GY-LAB_FF.R-(b.h-b.pos)*PPM;
  const relCY=GY-LAB_FF.R-b.h*PPM;
  const magX=b.magnet?140:133;
  let scale="";
  for(let i=0;i<=40;i++){
    const v=i*0.05,y=GY-v*PPM,len=i%10===0?14:(i%5===0?10:6);
    scale+=`<line class="${i%10===0?"ins-tick-l":"ins-tick"}" x1="298" y1="${y.toFixed(1)}" x2="${(298+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(i%10===0)scale+=`<text class="ins-num-sm" x="324" y="${(y+3).toFixed(1)}" text-anchor="middle">${v.toFixed(1)}</text>`;
  }
  return `<svg viewBox="0 0 360 330" role="img" aria-label="${T("برج إسقاط فيه كرة يمسكها مغناطيس كهربائي على عربة تنزلق على ارتفاع يقاس بتدريج بجانب البرج","A drop tower with a ball held by an electromagnet on a sliding carriage at a height read on a scale beside the tower")}">
   <defs>
    <linearGradient id="ffSteelG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
    <linearGradient id="ffMagG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a6167"/><stop offset="1" stop-color="#33383c"/>
    </linearGradient>
    <radialGradient id="ffBallG" cx="0.35" cy="0.3" r="0.9">
      <stop offset="0" stop-color="#eef2f5"/><stop offset=".55" stop-color="#aeb6bd"/><stop offset="1" stop-color="#6e767e"/>
    </radialGradient>
   </defs>
   <ellipse cx="180" cy="306" rx="150" ry="5" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="302" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="309" width="344" height="7"/>
   <rect x="20" y="${GY}" width="320" height="10" rx="3" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect class="pp-shade-d" x="148" y="${GY+2}" width="64" height="6" rx="2"/>
   <path d="M120 250 L84 ${GY}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
   <path d="M240 250 L276 ${GY}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
   <path d="M120 250 L84 ${GY}" stroke="#c7d0d8" stroke-width="2.4" stroke-linecap="round"/>
   <path d="M240 250 L276 ${GY}" stroke="#c7d0d8" stroke-width="2.4" stroke-linecap="round"/>
   <rect x="113" y="18" width="14" height="${GY-18}" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="233" y="18" width="14" height="${GY-18}" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect class="pp-shade" x="115" y="20" width="4" height="${GY-22}"/>
   <rect class="pp-shade" x="235" y="20" width="4" height="${GY-22}"/>
   <rect x="100" y="10" width="160" height="12" rx="3" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect class="pp-shade" x="102" y="12" width="156" height="4" rx="2"/>
   ${ppScrew(109,16)}${ppScrew(251,16)}
   <rect x="106" y="${GY-14}" width="28" height="14" rx="2" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="226" y="${GY-14}" width="28" height="14" rx="2" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1.2"/>
   <line class="ins-datum" x1="180" y1="24" x2="180" y2="${GY}" opacity=".30"/>
   <rect class="ins-plate" x="288" y="26" width="66" height="${GY-20}" rx="3"/>
   <rect class="pp-shade" x="290.5" y="29" width="6" height="${GY-26}" rx="3"/>
   <rect class="pp-shade-d" x="345.5" y="29" width="6" height="${GY-26}" rx="3"/>
   <line class="ins-datum" x1="298" y1="36" x2="298" y2="${GY}" opacity=".4"/>
   ${scale}
   <text class="ins-num-sm" x="324" y="24" text-anchor="middle">m</text>
   ${ppScrew(338,36)}${ppScrew(338,286)}
   <line class="lab-setmark" x1="150" y1="${(GY-b.h*PPM).toFixed(1)}" x2="298" y2="${(GY-b.h*PPM).toFixed(1)}"/>
   <rect x="124" y="${(relCY-3).toFixed(1)}" width="17" height="6" fill="url(#ffSteelG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="109" y="${(relCY-9).toFixed(1)}" width="22" height="18" rx="2" fill="url(#ffSteelG)" stroke="${b.dragH?"var(--amber)":"var(--ink)"}" stroke-width="${b.dragH?2.4:1.2}"/>
   <line x1="114" y1="${(relCY-4).toFixed(1)}" x2="126" y2="${(relCY-4).toFixed(1)}" stroke="var(--ink)" stroke-width="1.4"/>
   <line x1="114" y1="${relCY.toFixed(1)}" x2="126" y2="${relCY.toFixed(1)}" stroke="var(--ink)" stroke-width="1.4"/>
   <line x1="114" y1="${(relCY+4).toFixed(1)}" x2="126" y2="${(relCY+4).toFixed(1)}" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="${magX}" y="${(relCY-12).toFixed(1)}" width="24" height="24" rx="3" fill="url(#ffMagG)" stroke="${b.dragH?"var(--amber)":"var(--ink)"}" stroke-width="${b.dragH?2.4:1.2}"/>
   <line x1="${magX+6}" y1="${(relCY-12).toFixed(1)}" x2="${magX+6}" y2="${(relCY+12).toFixed(1)}" stroke="#c7d0d8" stroke-width="1.6" opacity=".7"/>
   <line x1="${magX+12}" y1="${(relCY-12).toFixed(1)}" x2="${magX+12}" y2="${(relCY+12).toFixed(1)}" stroke="#c7d0d8" stroke-width="1.6" opacity=".7"/>
   <rect x="${magX+24}" y="${(relCY-8).toFixed(1)}" width="3" height="16" fill="#79828a" stroke="var(--ink)" stroke-width=".8"/>
   <circle cx="${magX+18}" cy="${(relCY-7).toFixed(1)}" r="2.6" style="fill:${b.magnet?"var(--amber)":"var(--muted)"};opacity:${b.magnet?"1":".45"}"/>
   <text class="ins-num-sm" x="104" y="${(relCY+26).toFixed(1)}" text-anchor="end">${T("مغناطيس كهربائي","Electromagnet")}</text>
   <g id="ffBall" transform="translate(180 ${ballY.toFixed(1)})">${b.dragH?`<circle r="19" fill="none" stroke="var(--amber)" stroke-width="2.6"/>`:""}<circle r="13" fill="url(#ffBallG)" stroke="var(--ink)" stroke-width="1.2"/><circle cx="-5" cy="-5" r="4" fill="rgba(255,255,255,.45)"/></g>
   <text class="ins-lc" x="180" y="326" text-anchor="middle">${b.falling?T("الكرة تهبط بزمن التجربة: أوقف الساعة لحظة ملامستها الأرض","The ball is falling in experiment time: stop the watch at the instant it touches the ground"):T("اسحب العربة والكرة إلى أعلى أو أسفل لضبط الارتفاع، والمس المغناطيس لقطعه أو إعادة تفعيله","Drag the carriage and ball up or down to set the height, and tap the magnet to cut or re-arm it")}</text>
  </svg>`;
}
function buildFFBench(session){
  session.view="bench";
  const def=session.def,b=session.bench,TS=LAB_FF.TS;
  if(b.magnet===undefined)b.magnet=true;
  if(b.tab===undefined)b.tab="t";
  if(b.dragH===undefined)b.dragH=false;
  if(!session.sw){
    session.sw=LAB_INSTRUMENTS.stopwatchScaled(TS);
    /* Experiment 22 only: the shared kit's scaled watch face
       renders one decimal place, but this bench's record path
       stores the time rounded once to 0.01 s, so the learner
       would read one value while another is tabled, graphed
       and scored. The kit instrument itself is NOT changed
       (other benches keep its one-decimal face); on this bench
       only, the watch's display is repainted from its own
       value() at hundredths: the value on the face is the
       value rounded once to 0.01 s, exactly the value Record
       stores. The repaint rides the bench loop's update()
       calls and a bubble-phase click listener that runs after
       the watch's own button handlers, so the face never rests
       on the kit's one-decimal rendering. */
    const sw=session.sw,disp=sw.el.querySelector(".lab-sw-disp");
    const paintCs=()=>{if(!disp)return;const cs=Math.max(0,Math.round(sw.value()*100));const m=Math.floor(cs/6000),s=Math.floor(cs/100)%60,c=cs%100;disp.textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(c).padStart(2,"0");};
    const upd=sw.update;sw.update=()=>{upd();paintCs();};
    sw.el.addEventListener("click",()=>paintCs());
    paintCs();
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 10px">${T("مقياس الزمن: زمن التجربة يجري ببطء، فكل ثانية من زمن التجربة تستغرق "+AR(4)+" ثوانٍ حقيقية، وساعة الإيقاف بالأسفل تعرض زمن التجربة الذي تتحرك به الكرة نفسها.","Time scale: experiment time runs slowly, so one experiment second takes 4 real seconds, and the stopwatch below displays the experiment time in which the ball itself moves.")}</p>
   <div class="lab-scene" id="ffScene" dir="ltr"></div>
   <p class="small" id="ffHLine" style="margin:8px 0 0"></p>
   <p class="small" style="margin:4px 0 0">${T("أصغر تدريج لساعة الإيقاف 0.01 ثانية: اقرأ الزمن المعروض لأقرب جزء من مئة من الثانية، فالقيمة المعروضة هي نفسها التي تُسجَّل في الجدول.","Stopwatch least count 0.01 s: read the displayed time to the nearest hundredth of a second; the displayed value is exactly the value recorded in the table.")}</p>
   <div id="ffSw" style="margin-top:8px"></div>
   <button class="btn primary block" id="ffRelease" style="margin-top:6px;min-height:52px">${T("قطع المغناطيس وإفلات الكرة","Cut the magnet and release the ball")}</button>
   <p class="small" id="ffState" style="margin-top:8px"></p>
   <p class="small" id="ffMagNote" style="margin-top:8px"></p>
   <button class="btn amber block" id="ffRecord" style="margin-top:6px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="ffHint"></p>
   ${b15TabsHTML("ff")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ffHint");
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  if(session.sw)q("#ffSw").appendChild(session.sw.el);
  /* Electromagnet gate: while the magnet holds the ball, the
     stopwatch cannot be started. The watch itself is the shared
     kit instrument, so the gate lives here on the free fall
     bench only: a capture-phase listener refuses a Start tap
     and says why, in the bench hint (the Experiment 21 clamp
     pattern). */
  if(session.sw&&!session._ffGate){
    session._ffGate=true;
    session.sw.el.addEventListener("click",e=>{
      if(!session.bench||!session.bench.magnet)return;
      if(e.target.closest&&e.target.closest(".lab-sw-main")&&!session.sw.isRunning()){
        e.preventDefault();e.stopPropagation();
        const h=document.querySelector("#ffHint");
        if(h)h.textContent=T("ساعة الإيقاف لا تبدأ والكرة ممسوكة بالمغناطيس: اقطع المغناطيس أولًا لإفلاتها، ثم شغّل الساعة عند الإفلات.","The stopwatch cannot start while the magnet holds the ball: cut the magnet first to release it, then start the watch at the release.");
      }
    },true);
  }
  const toggleMagnet=()=>{
    if(session.finished)return;
    if(b.magnet){
      b.magnet=false;b.pos=0;b.landed=false;b.falling=true;b.fallT0=performance.now();
      paintScene();paintState();
      hint.textContent=T("قُطع المغناطيس وأُفلتت الكرة: راقب ملامستها الأرض وأوقف الساعة بضغطتك.","The magnet is cut and the ball is released: watch for it touching the ground and stop the watch with your tap.");
    }else{
      b.magnet=true;b.falling=false;b.pos=0;b.landed=false;
      if(session.sw)session.sw.reset();
      paintScene();paintState();
      hint.textContent=T("أُعيد تفعيل المغناطيس فأمسك الكرة عند الارتفاع المختار، وتصفّرت ساعة الإيقاف، فانتهى هذا التشغيل دون تسجيل.","The magnet is re-armed and holds the ball at the chosen height, and the stopwatch is reset, so this run ended without recording.");
    }
  };
  const paintScene=()=>{
    const sc=q("#ffScene");if(!sc)return;
    sc.innerHTML=ffSceneSVG(b);
    const hl=q("#ffHLine");
    if(hl)hl.textContent=T("ارتفاع الإسقاط المضبوط ","Set drop height ")+("h = "+b.h.toFixed(2)+" m")+T(" — اسحب العربة والكرة في المشهد إلى أعلى أو أسفل لضبطه على تدريج البرج."," — drag the carriage and the ball in the scene up or down to set it on the tower scale.");
  };
  const paintState=()=>{
    const st=q("#ffState"),rb=q("#ffRelease"),nt=q("#ffMagNote");if(!st||!rb)return;
    if(b.falling){rb.textContent=T("إعادة تفعيل المغناطيس وتصفير هذا التشغيل","Re-arm the magnet and reset this run");rb.disabled=false;}
    else if(b.landed){rb.textContent=T("إعادة تفعيل المغناطيس وإمساك الكرة","Re-arm the magnet and hold the ball");rb.disabled=false;}
    else{rb.textContent=T("قطع المغناطيس وإفلات الكرة","Cut the magnet and release the ball");rb.disabled=false;}
    if(session.finished){st.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");}
    else{
      /* Stage card, three short lines (Step / Recorded / Next),
         the batch standard of the Lab System V2 conversions: text
         composition only, every value still read from the same
         bench state and the same session rows as before. */
      const distinct=new Set(session.rows.map(r=>r.h)).size;
      const step22=T("الخطوة: ","Step: ")+("h = "+b.h.toFixed(2)+" m")+T(" · "," · ")+(b.falling
        ?T("الكرة تهبط بزمن التجربة.","the ball is falling in experiment time.")
        :b.landed
        ?T("الكرة لامست الأرض.","the ball has touched the ground.")
        :T("الكرة ممسوكة بالمغناطيس عند الارتفاع المختار.","the ball is held by the magnet at the chosen height."));
      const rec22=T("اتسجل: قراءات ","Recorded: readings ")+session.rows.length+T(" · ارتفاعات مختلفة "," · distinct heights ")+distinct+"/5.";
      const nxt22=b.falling
        ?T("أوقف ساعة الإيقاف بضغطتك لحظة ملامسة الكرة الأرض.","Stop the stopwatch with your tap at the instant the ball touches the ground.")
        :b.landed
        ?T("أوقف الساعة إن لم توقفها بعد، ثم اضغط «تسجيل القراءة».","Stop the watch if you have not yet, then press Record reading.")
        :T("صفّر الساعة إن احتجت، واقطع المغناطيس لإفلات الكرة وشغّل الساعة في لحظة الإفلات نفسها.","Reset the watch if you need to, cut the magnet to release the ball and start the watch at the very instant of release.");
      st.textContent=step22+"\n"+rec22+"\n"+T("اللي جاي: ","Next: ")+nxt22;
    }
    if(nt)nt.textContent=b.magnet
      ?T("المغناطيس الكهربائي مفعّل ويمسك الكرة أعلى البرج: الكرة لا تسقط، وساعة الإيقاف لا تبدأ وهي ممسوكة. المس المغناطيس في المشهد، أو اضغط زر قطع المغناطيس، لإفلاتها.","The electromagnet is on and holds the ball at the top of the tower: the ball cannot fall, and the stopwatch cannot start while it is held. Tap the magnet in the scene, or press the magnet cut button, to release it.")
      :T("المغناطيس مقطوع والكرة حرة: المس المغناطيس في المشهد، أو اضغط زر إعادة التفعيل، فيمسك الكرة عند الارتفاع المختار ويتصفّر هذا التشغيل وساعة الإيقاف معًا.","The magnet is cut and the ball is free: tap the magnet in the scene, or press the re-arm button, and it holds the ball at the chosen height and this run and the stopwatch reset together.");
  };
  const paintAll=()=>{paintScene();paintState();paintFFData(session);};
  /* Setting the height by hand: the shipped slider handler's
     rules, carried over exactly. A change of height re-arms the
     magnet at the new height; if a timed fall stands unrecorded
     (the ball landed, or the watch is running or holds a value),
     that run is voided and the watch reset, so a stored time
     can only ever pair with the height of the fall it timed. */
  const setH=h=>{
    if(b.falling||h===b.h)return;
    const voided=b.landed||(session.sw&&(session.sw.isRunning()||session.sw.value()>0));
    b.h=h;b.pos=0;b.landed=false;b.magnet=true;
    if(voided){
      if(session.sw)session.sw.reset();
      hint.textContent=T("غُيّر الارتفاع فأُعيد تفعيل المغناطيس عند الارتفاع الجديد وتصفّرت ساعة الإيقاف: التشغيل السابق انتهى دون تسجيل، فأفلت الكرة وقِس من جديد.","The height changed, so the magnet re-armed at the new height and the stopwatch was reset: the previous run ended without recording, so release the ball and measure again.");
    }
    paintScene();paintState();
  };
  q("#ffRelease").onclick=()=>toggleMagnet();
  q("#ffRecord").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!session.sw)return;
    if(b.falling){hint.textContent=T("انتظر حتى تلامس الكرة الأرض ويكتمل السقوط.","Wait until the ball touches the ground and the fall is complete.");return;}
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا، ثم سجّل القراءة.","Stop the stopwatch first, then record the reading.");return;}
    const t=session.sw.value();
    if(!(t>0.05)){hint.textContent=T("لا توجد قراءة زمن بعد: أفلت الكرة ووقّت سقوطها بساعة الإيقاف أولًا.","No time measured yet: release the ball and time its fall with the stopwatch first.");return;}
    /* The stored time is the watch value rounded once to 0.01 s,
       the precision the table displays, and t squared is derived
       from that stored time alone: the table, the graph and the
       extraction all work on exactly the numbers shown. */
    const tr=Math.round(t*100)/100;
    const row={h:b.h,t:tr,t2:Math.round(tr*tr*1000)/1000};
    const ix=session.rows.findIndex(rw=>rw.h===row.h);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.sw.reset();
    b.pos=0;b.landed=false;b.magnet=true;
    paintAll();
    hint.textContent=T("سُجلت القراءة في الجدول. غيّر الارتفاع بسحب العربة وكرر القياس.","Reading recorded in the table. Change the height by dragging the carriage and measure again.");
  };
  /* Direct manipulation on the scene: handlers live on the
     persistent scene container and hit-test by coordinates
     converted through the letterbox-aware svgPt (meet scale
     plus centred offsets), so taps and drags land on the drawn
     controls at every workspace fit. The magnet tap applies at
     pointerdown itself. The carriage drag is tracked by
     pointer id and ends only at pointerup or pointercancel: a
     move that reports buttons = 0 never cancels it. */
  const sceneBox=q("#ffScene");
  let drag=null;
  if(sceneBox){
    const svgPt=e=>{
      const svg=sceneBox.querySelector("svg");if(!svg)return null;
      const r=svg.getBoundingClientRect();if(!r.width||!r.height)return null;
      const s=Math.min(r.width/360,r.height/330),ox=(r.width-360*s)/2,oy=(r.height-330*s)/2;
      return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
    };
    const zones=()=>{
      const relCY=LAB_FF.GY-LAB_FF.R-b.h*LAB_FF.PPM;
      const ballY=LAB_FF.GY-LAB_FF.R-(b.h-b.pos)*LAB_FF.PPM;
      return {relCY:relCY,ballY:ballY,magX:b.magnet?140:133};
    };
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);if(!p)return;
      const z=zones();
      /* the electromagnet body itself: a tap cuts or re-arms it */
      if(p.x>=z.magX-4&&p.x<=z.magX+30&&Math.abs(p.y-z.relCY)<=17){toggleMagnet();return;}
      /* the ball or its carriage bracket: drag them up or down
         the tower to set the height; never mid-fall */
      const onBall=Math.hypot(p.x-LAB_FF.BALLX,p.y-z.ballY)<=27;
      const onCarr=p.x>=100&&p.x<=150&&Math.abs(p.y-z.relCY)<=21;
      if((onBall||onCarr)&&!b.falling){
        drag={id:e.pointerId,y0:p.y,h0:b.h};b.dragH=true;
        try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
        paintScene();
        e.preventDefault();
      }
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const p=svgPt(e);if(!p)return;
      let h=drag.h0+(drag.y0-p.y)/LAB_FF.PPM;
      h=Math.round(h/LAB_FF.HSTEP)*LAB_FF.HSTEP;
      h=Math.max(LAB_FF.HMIN,Math.min(LAB_FF.HMAX,+h.toFixed(2)));
      setH(h);
    });
    const endDrag=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      /* The drag is relative already; apply the release point through
         the same math so the final segment is not swallowed. */
      if(e.type==="pointerup"){const p=svgPt(e);if(p){
        let h=drag.h0+(drag.y0-p.y)/LAB_FF.PPM;
        h=Math.round(h/LAB_FF.HSTEP)*LAB_FF.HSTEP;
        h=Math.max(LAB_FF.HMIN,Math.min(LAB_FF.HMAX,+h.toFixed(2)));
        setH(h);
      }}
      drag=null;b.dragH=false;paintScene();
    };
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
  }
  paintAll();
  b15WireTabs(stage,"ff",b);
  /* One animation loop on the app-wide window.__raf slot: it
     advances the ball on experiment time (real elapsed times
     the stated scale, read off the same performance.now()
     clock the stopwatch runs on) and keeps the stopwatch
     display fresh. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._ffLoop=false;return;}
    if(session.sw)session.sw.update();
    if(b.falling){
      const tExp=(performance.now()-b.fallT0)*TS/1000;
      b.pos=Math.min(b.h,0.5*LAB_FF.G*tExp*tExp);
      if(b.pos>=b.h){b.falling=false;b.landed=true;paintState();}
      const sc=q("#ffScene");
      if(sc){
        const ball=sc.querySelector("#ffBall");
        if(ball)ball.setAttribute("transform","translate("+LAB_FF.BALLX+" "+(LAB_FF.GY-LAB_FF.R-(b.h-b.pos)*LAB_FF.PPM).toFixed(1)+")");
        else paintScene();
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._ffLoop){session._ffLoop=true;window.__raf=requestAnimationFrame(loop);}
}
function paintFFData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ffPaneT"),pG=stage.querySelector("#ffPaneG");
  if(!pT||!pG)return;
  const rows=session.rows;
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:0">${T("لا قراءات بعد: اضبط الارتفاع بسحب العربة، واقطع المغناطيس، ووقّت السقوط بساعة الإيقاف، ثم اضغط «تسجيل القراءة».","No readings yet: set the height by dragging the carriage, cut the magnet, time the fall with the stopwatch, then press «Record reading».")}</p>`;
  }else{
    const head=`<th>${T("الارتفاع h (م)","Height h (m)")}</th><th>${T("الزمن t (ث)","Time t (s)")}</th><th>${T("مربع الزمن t² (ث²)","Time squared t² (s²)")}</th><th></th>`;
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.h).toFixed(2)}</td><td dir="ltr">${(+r.t).toFixed(2)}</td><td dir="ltr">${(+r.t2).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
    pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintFFData(session);};});
  }
  const distinct=new Set(rows.map(r=>r.h)).size;
  if(distinct<5){
    pG.innerHTML=`<p class="small" style="margin:0">${T("سجّل قراءات عند "+AR(5)+" ارتفاعات مختلفة على الأقل لفتح الرسم والاستخراج. عندك الآن "+AR(distinct)+" من "+AR(5)+".","Record readings at at least 5 different heights to unlock the graph and extraction. You currently have "+distinct+" of 5.")}</p>`;
    return;
  }
  /* Through-origin least squares, as in Experiment 3: the law
     h = (g/2) t^2 passes through the origin (zero time, zero
     height fallen), and a free intercept lets the 0.01 s timing
     granularity lever clustered heights into a tilted slope
     (audit at LAB_DEFS 22). */
  let sxy=0,sxx=0;rows.forEach(r=>{sxy+=r.t2*r.h;sxx+=r.t2*r.t2;});
  const slopeO=sxx?sxy/sxx:0;
  if(!(slopeO>0)){
    pG.innerHTML=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    return;
  }
  const slope=slopeO,inter=0;
  const gVal=2*slope,acc=LAB_FF.G;
  const pctErr=Math.abs(gVal-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r.t2);my=Math.max(my,r.h);});
  const xMax=Math.max(0.2,Math.ceil(mx*1.15*10)/10),yMax=Math.max(0.5,Math.ceil(my*1.15*10)/10);
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(2)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(1)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.t2).toFixed(1)}" cy="${Y(r.h).toFixed(1)}" r="4.5"/>`).join("");
  const eq="h = "+slope.toFixed(3)+" · t²";
  /* The slope step made explicit, as in Experiments 2 to 4:
     the change of the fitted height across the learner's own
     squared-time span, divided by that span, is the slope. */
  let t2Min=Infinity,t2Max=0;rows.forEach(r=>{t2Min=Math.min(t2Min,r.t2);t2Max=Math.max(t2Max,r.t2);});
  const t2Span=t2Max-t2Min,dH=slope*t2Span;
  pG.innerHTML=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: الارتفاع h مقابل مربع الزمن t²، مع خط أفضل مطابقة يمر بنقطة الأصل، لأن زمنًا صفريًا يعني ارتفاع سقوط صفريًا.","Your graph, from your own readings: the height h against the square of the time, t squared, with a best fit line through the origin, because a zero time means a zero height fallen.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم الارتفاع مقابل مربع الزمن مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of height against time squared with a best fit line through the origin")}">
     <defs><clipPath id="ffClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#ffClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("مربع الزمن t² (ث²)","Time squared t² (s²)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("الارتفاع h (م)","Height h (m)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر الارتفاع على خطك عبر مدى مربعات أزمنتك Δh","Change of height along your line across your squared times, Δh")}</span><b dir="ltr">${dH.toFixed(3)} m</b></div>
     <div class="lab-xrow"><span>${T("مدى مربع الزمن لقراءاتك Δt²","Squared-time span of your readings, Δt²")}</span><b dir="ltr">${t2Span.toFixed(3)} s²</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δh ÷ Δt²","Slope of the best fit line = Δh ÷ Δt²")}</span><b dir="ltr">${dH.toFixed(3)} ÷ ${t2Span.toFixed(3)} = ${slope.toFixed(3)} m/s²</b></div>
     <div class="lab-xrow"><span>${T("عجلة الجاذبية g التي استخرجتها","Your extracted gravitational acceleration g")}</span><b dir="ltr">${gVal.toFixed(2)} m/s²</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">g = 2 × slope</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc.toFixed(2)} m/s²</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="ffFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const fb=pG.querySelector("#ffFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "رسمت الارتفاع h مقابل مربع الزمن t² من أزمنة قستها أنت بساعة الإيقاف وبضغطاتك على زمن تجربة بطيء معلن، فجاء ميل خط أفضل مطابقة المار بنقطة الأصل "+slope.toFixed(3)+" م/ث². ولأن الميل يساوي نصف g، استخرجت عجلة الجاذبية مساوية "+gVal.toFixed(2)+" م/ث²، مقابل القيمة المقبولة "+acc.toFixed(2)+" م/ث²، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. مصدر الخطأ الأكبر هنا هو زمن رد فعلك عند الإفلات وعند الملامسة، وبطء زمن التجربة هو ما جعل هذا الخطأ صغيرًا بما يكفي لقياس صادق.",
      "You plotted the height h against the square of the time, t squared, from times you measured yourself with the stopwatch and your own taps on a stated slow experiment time, and the slope of the best fit line through the origin came out as "+slope.toFixed(3)+" m/s2. Because the slope equals one half of g, you extracted the gravitational acceleration as "+gVal.toFixed(2)+" m/s2, against the accepted value of "+acc.toFixed(2)+" m/s2, a percentage error of "+pctErr.toFixed(1)+"%. The largest error source here is your reaction time at the release and at the landing, and the slowness of experiment time is what kept that error small enough for an honest measurement.");
    completeExp(session.exp,score,explain);
  };
}
/* Register the EC1 free fall builder with the existing bench engine. */
LAB_BENCH_BUILDERS[22]=buildFFBench;
/* The shipped extraction, pure: from the learner's own rows it
   applies exactly the gate and the fit paintFFData applies
   (at least five distinct heights, the through-origin least
   squares slope sum(t2 h) / sum(t2 squared), a positive slope,
   g = twice the slope against the accepted LAB_FF.G, and the
   same score rule). */
function ffExtract(rows){
  rows=rows||[];
  var seen={},distinct=0;
  rows.forEach(function(r){if(!seen[r.h]){seen[r.h]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct,need:5};
  var sxy=0,sxx=0;
  rows.forEach(function(r){sxy+=r.t2*r.h;sxx+=r.t2*r.t2;});
  var slope=sxx?sxy/sxx:0;
  if(!(slope>0))return {ok:false,distinct:distinct,need:5};
  var g=2*slope,acc=LAB_FF.G;
  var pctErr=Math.abs(g-acc)/acc*100;
  var score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  return {ok:true,distinct:distinct,slope:slope,g:g,acc:acc,pctErr:pctErr,score:score};
}

/* ---------- Exp 22 registration glue (was inline in index.html) ---------- */
window.ORB_LAB_22={meta:{id:22,engine:"1.0"},
  mount:function(session){return buildFFBench(session);},
  paintData:function(session){return paintFFData(session);},
  extract:ffExtract,scene:ffSceneSVG,FF:LAB_FF};
