/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 21 (the simple
   pendulum: the gravitational acceleration g extracted from the
   slope of the best fit line of the period squared T squared
   against the string length L, the length set by dragging the
   bob itself along the ruler, ten complete oscillations timed
   per reading with the kit stopwatch by the learner's own
   taps). This file is the bench code that used to live inline
   in index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 21; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line is composed as the batch standard
   three short lines (Step / Recorded / Next), every value still
   read from the same bench state and the same session rows.
   With this module the mechanics specialty split opens:
   Experiment 21 is the first mechanics bench to live as an
   on-demand module, after the fourteen optics modules.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[21] = buildPendBench) and publishes
   window.ORB_LAB_21 = { meta: { id: 21, engine: "1.0" }, mount,
   paintData, extract, scene, pos, period, PEND }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the optics
   splits: the LAB_DEFS[21] descriptor (its init is
   self-contained, carrying no LAB_PEND reference, and runs
   only through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built),
   the theory, quiz and numeric content for experiment 21, and
   the fs21 workspace shell, the accordion prep contract and
   prediction, free play, sound and the Orbi guidance blocks,
   which read this module's functions at run time behind their
   existing typeof guards, exactly as the optics shells read
   their modules' functions. Shared pieces that stay in the
   monolith: ppScrew, the shared screw glyph defined in the
   monolith and called directly by other experiments' benches
   (Experiment 22's drop tower among them) as well as by this
   bench's own pendulum scene, so it remains a monolith global
   and this module's scene reads it at run time; and
   LAB_INSTRUMENTS, the platform instrument registry (its
   stopwatch and ruler among it), likewise stays in the
   monolith as registry data, together with the shared bench
   plumbing the builder calls at run time (b15TabsHTML,
   b15WireTabs, feedbackBox, labFit, typesetInlineTex,
   renderLabInstructions, completeExp, T, AR, LAB_SESSION).
   No pendulum helper (LAB_PEND, pendT, pendPos, pendSceneSVG,
   buildPendBench, paintPendData) is called directly by any
   other experiment's bench; the only readers outside this
   module are Experiment 21's own fs21 shell and its Orbi
   guidance blocks in index.html, at run time behind their
   typeof guards, so nothing else had to stay behind for other
   benches. The pure pendExtract below mirrors, formula for
   formula, the gate and the fit the bench itself applies
   inside paintPendData (five distinct lengths, the shared
   least squares line of T squared against L, g = 4 pi squared
   / slope, score = round(100 - percentage error)), so tests
   can drive the extraction without a DOM; the bench's own
   paint path remains the one that runs for the learner.
   ===================================================================== */
"use strict";
/* ============================================================
   Exp 21: SIMPLE PENDULUM BENCH (Mechanics round EC1 rebuild).
   One unified workspace: a portal-frame stand with the string
   and bob beside a graduated ruler, an amber release clamp on
   the right post, and the kit stopwatch under the scene. DIRECT
   MANIPULATION ONLY: the length is set by dragging the bob
   itself up or down along the ruler (both directions, snapped
   to the 0.05 m step), the clamp is tapped to release or
   re-grip, and the stopwatch is started and stopped by the
   learner's own taps. There are NO sliders and NO typed inputs
   anywhere on this bench, by design: the record captures the
   stopwatch's standing displayed value exactly as it stands
   (floor(t x 100)/100, the shipped record path), so the table,
   the graph and the extraction all work on the number the
   learner read off the display.
   ONE CLOCK: the swing phase is a pure function of
   performance.now() elapsed since the release instant, at the
   period of the length at release, and the kit stopwatch reads
   the same performance.now() clock. No frame delta, clamped or
   otherwise, accumulates anywhere (the Experiment 20 lesson:
   the old generic loop advanced the phase by a delta clamped
   at 0.05 s against the watch's wall clock, so the swing and
   the watch could drift apart under frame jank).
   SINGLE SOURCE OF TRUTH: LAB_PEND holds g, the oscillation
   count, the release angle, the length range and step, and
   every measurement-geometry value (pivot, pixels per metre);
   the scene drawing, the drag conversion, the panel displays,
   the row stamps and the extraction all read them.
   SAMPLES: none by nature (see LAB_DEFS 21): the unknown is
   the universal constant g itself.
   ============================================================ */
const LAB_PEND={G:9.81,OSC:10,THETA:0.21,LMIN:0.20,LMAX:2.00,LSTEP:0.05,PIV:{x:196,y:36},PXM:118,W:360,H:330};
function pendT(L){return 2*Math.PI*Math.sqrt(L/LAB_PEND.G);}
function pendPos(b){
  const Lpx=b.L*LAB_PEND.PXM,th=LAB_PEND.THETA*Math.cos(b.phase||0);
  return {Lpx:Lpx,th:th,bx:LAB_PEND.PIV.x+Math.sin(th)*Lpx,by:LAB_PEND.PIV.y+Math.cos(th)*Lpx};
}
function pendSceneSVG(b){
  const P=LAB_PEND.PIV,PXM=LAB_PEND.PXM;
  const pos=pendPos(b),Lpx=pos.Lpx;
  const sx=P.x+Math.sin(LAB_PEND.THETA)*Lpx,sy=P.y+Math.cos(LAB_PEND.THETA)*Lpx;
  const ax=b.held?sx:b.ax,ay=b.held?sy:b.ay;
  const x1=P.x+Math.sin(-LAB_PEND.THETA)*Lpx,y1=P.y+Math.cos(-LAB_PEND.THETA)*Lpx;
  const tx=ax+24;
  const jawT=b.held?-10:26,jawB=b.held?10:-26;
  return `<svg viewBox="0 0 360 330" role="img" aria-label="${T("بندول بسيط على حامل: خيط وكرة بجانب مسطرة مدرجة وماسك إفلات أصفر على العمود الأيمن","A simple pendulum on a stand: a string and bob beside a graduated ruler, with an amber release clamp on the right post")}">
   <rect class="pp-bench" x="0" y="314" width="360" height="7"/>
   <rect class="pp-benchfront" x="0" y="321" width="360" height="9"/>
   <rect class="lab-stand" x="40" y="300" width="54" height="14" rx="3"/>
   <rect class="lab-stand" x="266" y="300" width="54" height="14" rx="3"/>
   <rect class="lab-stand" x="60" y="34" width="13" height="268" rx="3"/>
   <rect class="lab-stand" x="287" y="34" width="13" height="268" rx="3"/>
   <rect class="lab-stand" x="52" y="21" width="256" height="14" rx="3"/>
   <line class="lab-stand" x1="73" y1="88" x2="106" y2="35"/>
   <line class="lab-stand" x1="287" y1="88" x2="254" y2="35"/>
   ${ppScrew(66,28)}${ppScrew(294,28)}
   <rect class="ins-metal" x="183" y="23" width="26" height="26" rx="4"/>
   ${ppScrew(188,28)}${ppScrew(204,44)}
   ${LAB_INSTRUMENTS.ruler({x:104,y0:P.y,pxPerM:PXM,maxM:2,minorM:0.05})}
   <line class="lab-setmark" x1="98" y1="${(P.y+Lpx).toFixed(1)}" x2="126" y2="${(P.y+Lpx).toFixed(1)}"/>
   <text class="ins-num-sm" x="14" y="18" dir="ltr">L = ${b.L.toFixed(2)} m</text>
   <line class="lab-rest" x1="${P.x}" y1="${P.y}" x2="${P.x}" y2="${P.y+2*PXM}"/>
   <path class="lab-arc" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${Lpx.toFixed(1)} ${Lpx.toFixed(1)} 0 0 1 ${sx.toFixed(1)} ${sy.toFixed(1)}"/>
   <circle class="lab-lowpt" cx="${P.x}" cy="${(P.y+Lpx).toFixed(1)}" r="4.5"/>
   <g id="pdClampG">
     <rect class="lab-clampblock" x="286" y="${(ay-9.5).toFixed(1)}" width="15" height="19" rx="2"/>
     <rect class="lab-clamparm" x="${tx.toFixed(1)}" y="${(ay-3).toFixed(1)}" width="${Math.max(4,288-tx).toFixed(1)}" height="6" rx="2"/>
     <g transform="translate(${tx.toFixed(1)} ${ay.toFixed(1)}) rotate(${jawT})"><rect class="lab-clampjaw" x="-30" y="-14" width="30" height="6" rx="3"/></g>
     <g transform="translate(${tx.toFixed(1)} ${ay.toFixed(1)}) rotate(${jawB})"><rect class="lab-clampjaw" x="-30" y="8" width="30" height="6" rx="3"/></g>
     <circle cx="${tx.toFixed(1)}" cy="${ay.toFixed(1)}" r="4" class="lab-clampjaw"/>
   </g>
   <line id="pdString" class="lab-string" x1="${P.x}" y1="${P.y}" x2="${pos.bx.toFixed(1)}" y2="${pos.by.toFixed(1)}"/>
   <circle class="lab-pivot" cx="${P.x}" cy="${P.y}" r="5"/>
   <g id="pdBob" transform="translate(${pos.bx.toFixed(1)} ${pos.by.toFixed(1)})">
     ${b.dragBob?`<circle r="21" fill="none" stroke="var(--amber)" stroke-width="2.6"/>`:""}
     <circle class="lab-bobhit" r="27"/>
     <rect class="lab-bobstem" x="-2.5" y="-22" width="5" height="8"/>
     <circle class="lab-bobring" cx="0" cy="-19" r="3.6"/>
     <circle class="lab-bob" r="15"/>
     <circle class="lab-bobshine" r="5" cx="-5" cy="-5"/>
   </g>
   <text class="ins-lc" x="180" y="308" text-anchor="middle">${b.held?T("اسحب الكرة إلى أعلى أو أسفل لضبط الطول، والمس الماسك الأصفر لإفلاتها","Drag the bob up or down to set the length, and tap the amber clamp to release it"):T("الكرة تتأرجح: المس الماسك الأصفر لإعادة إمساكها وتصفير هذا التشغيل","The bob is swinging: tap the amber clamp to re-grip it and reset this run")}</text>
  </svg>`;
}
function buildPendBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.tab===undefined)b.tab="t";
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatch();
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-scene" id="pdScene" dir="ltr"></div>
   <p class="small" id="pdState" style="margin-top:8px"></p>
   <div id="pdSw" style="margin-top:8px"></div>
   <button class="btn primary block" id="pdRelease" style="margin-top:6px;min-height:52px"></button>
   <button class="btn amber block" id="pdRecord" style="margin-top:6px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="pdHint"></p>
   ${b15TabsHTML("pd")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#pdHint");
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  if(session.sw)q("#pdSw").appendChild(session.sw.el);
  /* Release-clamp gate: while the clamp grips the bob, the
     stopwatch cannot be started. The watch itself is the shared
     kit instrument, so the gate lives here on the pendulum
     bench only: a capture-phase listener refuses a Start tap
     and says why, in the bench hint. */
  if(session.sw&&!session._pdGate){
    session._pdGate=true;
    session.sw.el.addEventListener("click",e=>{
      if(!session.bench||!session.bench.held)return;
      if(e.target.closest&&e.target.closest(".lab-sw-main")&&!session.sw.isRunning()){
        e.preventDefault();e.stopPropagation();
        const h=document.querySelector("#pdHint");
        if(h)h.textContent=T("ساعة الإيقاف لا تبدأ والكرة ممسوكة بالماسك: أفلت الكرة أولًا، ثم شغّل الساعة عند مرورها بأدنى نقطة.","The stopwatch cannot start while the clamp holds the bob: release the bob first, then start the watch as it passes the lowest point.");
      }
    },true);
  }
  const paintScene=()=>{
    const sc=q("#pdScene");if(!sc)return;
    if(b.held){const p0=pendPos(b);b.ax=p0.bx;b.ay=p0.by;}
    sc.innerHTML=pendSceneSVG(b);
    const pos=pendPos(b);b.bobX=pos.bx;b.bobY=pos.by;
  };
  const paintState=()=>{
    const st=q("#pdState"),rb=q("#pdRelease");if(!st||!rb)return;
    rb.textContent=b.held?T("إفلات البندول","Release the pendulum"):T("إعادة إمساك الكرة وتصفير هذا التشغيل","Re-grip the bob and reset this run");
    if(session.finished){st.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    /* Stage card, three short lines (Step / Recorded / Next),
       the batch standard of the Lab System V2 conversions: text
       composition only, every value still read from the same
       bench state and the same session rows as before. */
    const distinct=new Set(session.rows.map(r=>r.L)).size;
    const step21=T("الخطوة: ","Step: ")+("L = "+b.L.toFixed(2)+" m")+T(" · "," · ")+(b.held
      ?T("الماسك ممسك بالكرة عند وضع البداية.","the clamp grips the bob at its start position.")
      :T("الكرة تتأرجح والماسك مفتوح.","the bob is swinging and the clamp is open."));
    const rec21=T("اتسجل: قراءات ","Recorded: readings ")+session.rows.length+T(" · أطوال مختلفة "," · distinct lengths ")+distinct+"/5.";
    const nxt21=b.held
      ?T("أفلت الكرة من الماسك، وشغّل الساعة عند مرورها بأدنى نقطة ووقّت ١٠ ذبذبات كاملة.","Release the bob from the clamp, start the watch as it passes the lowest point and time 10 complete oscillations.")
      :T("أوقف الساعة بعد ١٠ ذبذبات كاملة عند أدنى نقطة، ثم اضغط «تسجيل القراءة».","Stop the watch after 10 complete oscillations at the lowest point, then press Record reading.");
    st.textContent=step21+"\n"+rec21+"\n"+T("اللي جاي: ","Next: ")+nxt21;
  };
  const paintAll=()=>{paintScene();paintState();paintPendData(session);};
  const toggleClamp=()=>{
    if(session.finished)return;
    if(b.held){
      const p0=pendPos(b);b.ax=p0.bx;b.ay=p0.by;
      b.held=false;b.phase=0;b.relT0=performance.now();
      hint.textContent=T("أُفلتت الكرة وهي تتأرجح الآن: شغّل ساعة الإيقاف عند مرورها بأدنى نقطة، وعُدّ ١٠ ذبذبات كاملة ثم أوقفها عند المرور نفسه.","The bob is released and swinging now: start the stopwatch as it passes the lowest point, count 10 full oscillations, then stop it at the same passing.");
    }else{
      b.held=true;b.phase=0;
      if(session.sw)session.sw.reset();
      hint.textContent=T("أُعيد إمساك الكرة عند وضع البداية وتصفّرت ساعة الإيقاف، فانتهى هذا التشغيل دون تسجيل. عدّل الطول بسحب الكرة إن أردت، ثم أفلتها من جديد.","The bob is gripped again at its start position and the stopwatch is reset, so this run ended without recording. Adjust the length by dragging the bob if you wish, then release it again.");
    }
    paintScene();paintState();
  };
  q("#pdRelease").onclick=toggleClamp;
  q("#pdRecord").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا، ثم سجّل القراءة.","Stop the stopwatch first, then record the reading.");return;}
    const t=session.sw.value();
    if(!(t>0)){hint.textContent=T("لا توجد قراءة زمن بعد: أفلت الكرة وشغّل ساعة الإيقاف وقِس زمن الذبذبات أولًا.","No time measured yet: release the bob, run the stopwatch and time the oscillations first.");return;}
    /* The stored time is the stopwatch's own displayed value: the kit
       watch truncates its display to centiseconds, so the record takes
       floor(t x 100)/100 and the table, the fit and the extraction all
       work on exactly the number the learner read off the display. */
    const tRec=Math.floor(t*100)/100;
    const Tp=tRec/LAB_PEND.OSC;
    session.rows.push({L:b.L,t:tRec,T:Tp,T2:Tp*Tp});
    session.sw.reset();
    /* Recording ends the run: the clamp grips the bob again at its
       displaced start position, ready for the next length. */
    b.held=true;b.phase=0;
    hint.textContent=T("سُجّلت القراءة في الجدول، وأعاد الماسك إمساك الكرة عند وضع البداية. غيّر الطول بسحب الكرة وأفلتها لقياس جديد.","Reading recorded in the table, and the clamp has gripped the bob again at its start position. Change the length by dragging the bob and release it for a new measurement.");
    paintAll();
  };
  /* Direct manipulation on the scene: handlers live on the
     persistent scene container and hit-test by coordinates
     converted through the letterbox-aware svgPt (meet scale
     plus centred offsets), so taps and drags land on the drawn
     controls at every workspace fit. The clamp tap applies at
     pointerdown itself. The bob drag is tracked by pointer id
     and ends only at pointerup or pointercancel: a move that
     reports buttons = 0 never cancels it. */
  const sceneBox=q("#pdScene");
  let drag=null;
  if(sceneBox){
    const svgPt=e=>{
      const svg=sceneBox.querySelector("svg");if(!svg)return null;
      const r=svg.getBoundingClientRect();if(!r.width||!r.height)return null;
      const s=Math.min(r.width/LAB_PEND.W,r.height/LAB_PEND.H),ox=(r.width-LAB_PEND.W*s)/2,oy=(r.height-LAB_PEND.H*s)/2;
      return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
    };
    const setLFromY=y=>{
      let L=(y-LAB_PEND.PIV.y)/LAB_PEND.PXM;
      L=Math.round(L/LAB_PEND.LSTEP)*LAB_PEND.LSTEP;
      L=Math.max(LAB_PEND.LMIN,Math.min(LAB_PEND.LMAX,+L.toFixed(2)));
      if(L!==b.L){b.L=L;paintScene();paintState();}
    };
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);if(!p)return;
      /* the clamp assembly (jaws, arm and post block) beside the bob */
      if(p.x>=b.ax+4&&p.x<=312&&Math.abs(p.y-b.ay)<=27){toggleClamp();return;}
      /* the bob itself: drag it up or down to set the length,
         but only while the clamp grips it */
      if(b.held&&Math.hypot(p.x-b.bobX,p.y-b.bobY)<=30){
        /* The grab offset from the bob's standing centre is kept, so
           grabbing the bob off-centre never snaps the length: only
           the pointer's travel moves it (Round 5 drag audit). */
        drag={id:e.pointerId,off:p.y-(LAB_PEND.PIV.y+b.L*LAB_PEND.PXM)};b.dragBob=true;
        try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
        paintScene();
        e.preventDefault();
      }
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const p=svgPt(e);if(!p)return;
      setLFromY(p.y-drag.off);
    });
    const endDrag=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      /* The release point is applied before the drag ends, so the
         final segment of a drag (or a short drag whose whole motion
         arrives with the pointerup itself) is never swallowed. */
      if(e.type==="pointerup"){const p=svgPt(e);if(p)setLFromY(p.y-drag.off);}
      drag=null;b.dragBob=false;paintScene();
    };
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",endDrag);
  }
  paintAll();
  b15WireTabs(stage,"pd",b);
  /* One animation loop on the app-wide window.__raf slot: the
     swing phase is read off the same performance.now() clock
     the stopwatch runs on, and the watch display is kept fresh. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(!b.held)b.phase=2*Math.PI*(performance.now()-b.relT0)/1000/pendT(b.L);
    const pos=pendPos(b);b.bobX=pos.bx;b.bobY=pos.by;
    const sc=q("#pdScene");
    if(sc){
      const str=sc.querySelector("#pdString"),bob=sc.querySelector("#pdBob");
      if(str){str.setAttribute("x2",pos.bx.toFixed(1));str.setAttribute("y2",pos.by.toFixed(1));}
      if(bob)bob.setAttribute("transform","translate("+pos.bx.toFixed(1)+" "+pos.by.toFixed(1)+")");
    }
    if(session.sw)session.sw.update();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintPendData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#pdPaneT"),pG=stage.querySelector("#pdPaneG");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){
    pT.innerHTML=`<p class="small" style="margin:0">${T("لا قراءات بعد: اضبط الطول بسحب الكرة، وأفلتها من الماسك، ووقّت عشر ذبذبات بساعة الإيقاف، ثم اضغط «تسجيل القراءة».","No readings yet: set the length by dragging the bob, release it from the clamp, time ten oscillations with the stopwatch, then press «Record reading».")}</p>`;
  }else{
    const head=`<th>${T("الطول L (م)","Length L (m)")}</th><th>${T("زمن ١٠ ذبذبات t (ث)","Time for 10 oscillations t (s)")}</th><th>${T("الزمن الدوري T (ث)","Period T (s)")}</th><th>${T("مربع الزمن T² (ث²)","Period squared T² (s²)")}</th><th></th>`;
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.L).toFixed(2)}</td><td dir="ltr">${(+r.t).toFixed(2)}</td><td dir="ltr">${(+r.T).toFixed(3)}</td><td dir="ltr">${(+r.T2).toFixed(3)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
    pT.innerHTML=`<table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
    pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintPendData(session);};});
  }
  const distinct=new Set(rows.map(r=>r.L)).size;
  if(distinct<5){
    pG.innerHTML=`<p class="small" style="margin:0">${T("سجّل قراءات عند "+AR(5)+" أطوال مختلفة على الأقل لفتح الرسم والاستخراج. عندك الآن "+AR(distinct)+" من "+AR(5)+".","Record readings at at least 5 different lengths to unlock the graph and extraction. You currently have "+distinct+" of 5.")}</p>`;
    return;
  }
  const fit=labFit(rows,"L","T2");
  if(!fit||!(fit.slope>0)){
    pG.innerHTML=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    return;
  }
  const slope=fit.slope,inter=fit.inter;
  const gVal=4*Math.PI*Math.PI/slope,acc=LAB_PEND.G;
  const pctErr=Math.abs(gVal-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r.L);my=Math.max(my,r.T2);});
  const xMax=Math.max(0.5,Math.ceil(mx*1.15*2)/2),yMax=Math.max(0.5,Math.ceil(my*1.15*10)/10);
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(1)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(1)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.L).toFixed(1)}" cy="${Y(r.T2).toFixed(1)}" r="4.5"/>`).join("");
  const eq=`T² = ${slope.toFixed(3)} · L ${inter<0?"−":"+"} ${Math.abs(inter).toFixed(3)}`;
  /* The slope step made explicit: the change of the fitted T
     squared across the learner's own length span, divided by
     that span, is the slope. */
  let lMin=Infinity,lMax=0;rows.forEach(r=>{lMin=Math.min(lMin,r.L);lMax=Math.max(lMax,r.L);});
  const lSpan=lMax-lMin,dT2=slope*lSpan;
  pG.innerHTML=`
   <p class="small" style="margin:0 0 6px">${T("رسمك من قراءاتك أنت: مربع الزمن الدوري T² مقابل الطول L، مع خط أفضل مطابقة بالمربعات الصغرى.","Your graph, from your own readings: the period squared T² against the length L, with the least squares best fit line.")}</p>
   <div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم مربع الزمن الدوري مقابل الطول مع خط أفضل مطابقة","Scatter graph of period squared against length with the best fit line")}">
     <defs><clipPath id="pdClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#pdClip)">
       <line class="lab-fit" x1="${X(0)}" y1="${Y(inter).toFixed(1)}" x2="${X(xMax)}" y2="${Y(inter+slope*xMax).toFixed(1)}"/>
       ${pts}
     </g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("الطول L (م)","Length L (m)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("مربع الزمن الدوري T² (ث²)","Period squared T² (s²)")}</text>
   </svg></div>
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تغيّر مربع الزمن على خطك عبر مدى أطوالك ΔT²","Change of period squared along your line across your lengths, ΔT²")}</span><b dir="ltr">${dT2.toFixed(3)} s²</b></div>
     <div class="lab-xrow"><span>${T("مدى الطول لقراءاتك ΔL","Length span of your readings, ΔL")}</span><b dir="ltr">${lSpan.toFixed(2)} m</b></div>
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = ΔT² ÷ ΔL","Slope of the best fit line = ΔT² ÷ ΔL")}</span><b dir="ltr">${dT2.toFixed(3)} ÷ ${lSpan.toFixed(2)} = ${slope.toFixed(3)} s²/m</b></div>
     <div class="lab-xrow"><span>${T("عجلة الجاذبية g التي استخرجتها","Your extracted gravitational acceleration g")}</span><b dir="ltr">${gVal.toFixed(2)} m/s²</b></div>
     <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">g = 4π² / slope</p>
     <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc.toFixed(2)} m/s²</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="pdFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const fb=pG.querySelector("#pdFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "رسمت مربع الزمن الدوري T² مقابل الطول L من قراءاتك أنت، فجاء ميل خط أفضل مطابقة "+slope.toFixed(3)+" ث²/م. ومن العلاقة g = 4π² / الميل استخرجت g = "+gVal.toFixed(2)+" م/ث²، مقابل القيمة المقبولة "+acc.toFixed(2)+" م/ث²، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. مصدر الخطأ الأكبر هنا هو زمن رد فعلك عند تشغيل الساعة وإيقافها، وقياس ١٠ ذبذبات دفعة واحدة يقسم أثر هذا الخطأ على عشرة، ولهذا جاءت نتيجتك بهذه الدقة.",
      "You plotted period squared T² against length L from your own readings, and the slope of the best fit line came out as "+slope.toFixed(3)+" s²/m. From g = 4π² / slope you extracted g = "+gVal.toFixed(2)+" m/s², against the accepted value of "+acc.toFixed(2)+" m/s², a percentage error of "+pctErr.toFixed(1)+"%. The largest error source here is your reaction time when starting and stopping the watch, and timing 10 oscillations at once divides the effect of that error by ten, which is why your result reached this accuracy.");
    completeExp(session.exp,score,explain);
  };
}

/* Register the EC1 pendulum builder with the existing bench engine. */
LAB_BENCH_BUILDERS[21]=buildPendBench;
/* The shipped extraction, pure: from the learner's own rows it
   applies exactly the gate and the fit paintPendData applies
   (at least five distinct lengths, the least squares line of
   T squared against L with the same sums labFit computes, a
   positive slope, g = 4 pi squared / slope against the
   accepted LAB_PEND.G, and the same score rule). */
function pendExtract(rows){
  rows=rows||[];
  var seen={},distinct=0;
  rows.forEach(function(r){if(!seen[r.L]){seen[r.L]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct,need:5};
  var n=rows.length,sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(function(r){var x=r.L,y=r.T2;sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;});
  var den=n*sxx-sx*sx;
  if(!den)return {ok:false,distinct:distinct,need:5};
  var slope=(n*sxy-sx*sy)/den,inter=(sy-slope*sx)/n;
  if(!(slope>0))return {ok:false,distinct:distinct,need:5};
  var g=4*Math.PI*Math.PI/slope,acc=LAB_PEND.G;
  var pctErr=Math.abs(g-acc)/acc*100;
  var score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  return {ok:true,distinct:distinct,slope:slope,inter:inter,g:g,acc:acc,pctErr:pctErr,score:score};
}

/* ---------- Exp 21 registration glue (was inline in index.html) ---------- */
window.ORB_LAB_21={meta:{id:21,engine:"1.0"},
  mount:function(session){return buildPendBench(session);},
  paintData:function(session){return paintPendData(session);},
  extract:pendExtract,scene:pendSceneSVG,pos:pendPos,period:pendT,PEND:LAB_PEND};
