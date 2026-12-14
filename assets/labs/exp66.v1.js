/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 66 (the compound
   pendulum: the acceleration of gravity g extracted from the
   slope of the learner's own T squared h against h squared line
   and the radius of gyration k of the one uniform bar from its
   intercept over its slope, each row stamped from the learner's
   own hand stopwatch stopped at exactly ten complete
   oscillations, the bar re-seated by tapping a hole in the scene
   and pulled and released by the learner's own drag). This file
   is the bench code that used to live inline in index.html,
   MOVED here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand by
   the small loader in index.html the first time a learner enters
   Experiment 66; it is cached by the browser after that first
   load. The single deliberate difference from the inline
   original is text composition only: the bench state line is
   composed as the batch standard three short lines (Step /
   Recorded / Next), every value still read from the same bench
   state and the same session rows.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[66] = buildCp2Bench) and publishes
   window.ORB_LAB_66 = { meta: { id: 66, engine: "1.0" }, mount,
   paintData, extract, scene, CPD }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the Exp 21,
   22, 23 and 65 splits: the LAB_DEFS[66] descriptor in the
   Mechanics Round EC3 block, with its init and instructions
   (platform registry data; its init is self-contained, carrying
   no LAB_CPD reference, and runs only through startBenchLab,
   which the loader wraps, so this module's functions exist by
   the time the bench is built), the theory, quiz and numeric
   content for experiment 66, and the fs66 workspace shell, the
   accordion prep contract and prediction, free play, sound and
   the Orbi guidance blocks, which read this module's functions
   at run time behind their existing typeof guards, exactly as
   the fs65 shell reads its module's functions. Shared pieces
   that stay in the monolith: labPlot12, the shared bench
   plotting helper called directly by other experiments'
   benches as well as by this bench's graph pane, so it remains
   a monolith global and this module's paint path reads it at
   run time; and the shared bench plumbing the builder calls at
   run time (feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, T, AR, LANG,
   LAB_SESSION). No compound pendulum helper (LAB_CPD, cpT,
   cpWatchDisp, cpXY, cpFit, cpGates, cpTick, CP2, cp2SceneSVG,
   buildCp2Bench, paintCp2Data) is called directly by any other
   experiment's bench (grep-proven across index.html and
   labs/*.js before the move: the only outside mentions are
   historical registration-prose comments, which call nothing);
   the only readers outside this module are Experiment 66's own
   fs66 shell and its Orbi guidance blocks in index.html, at run
   time behind their existing typeof guards, so nothing else had
   to stay behind for other benches. The pure cpExtract below
   mirrors, formula for formula, the gate and the fit the bench
   itself applies inside paintCp2Data (at least six distinct
   hole positions, at least two below 25 cm and at least two
   above 33 cm, the least squares slope and intercept of
   T squared h against h squared, g = 4 pi squared / slope,
   k = sqrt(intercept / slope), the percentage errors against
   the accepted g and the true k of the uniform bar, and the
   bench's score by the orbGrade deviation bands on the larger
   of the two percentage errors), so tests can drive
   the extraction without a DOM; the bench's own paint path
   remains the one that runs for the learner.
   ===================================================================== */
"use strict";
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
/* Typed readings (keypad campaign, final batch): Record opens
   the Orbita keypad; the student reads the ruler, stopwatch or
   counter display and types the values, recorded exactly as
   typed into table, graph, extraction and the score out of
   100. Only impossible entries outside the instrument range
   are rejected, named by the pad. Text never discloses the
   value before entry; the instrument is the reading source. */
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};
/* ---------- Exp 66 constants and the compound pendulum physics ---------- */
const LAB_CPD={
  L:1.00,                 /* bar length, m */
  K:Math.sqrt(1/12),      /* true radius of gyration of the uniform bar about its centre: L / sqrt(12) = 0.288675 m */
  G:9.81,                 /* accepted acceleration of gravity, m/s^2 */
  N:10,                   /* oscillations timed at every row */
  HOLES:[0.05,0.10,0.15,0.20,0.25,0.30,0.35,0.40,0.45],  /* pivot distances h from the centre mark, m */
  TAU:45,                 /* amplitude decay time of the swing, s: visible damping, period untouched */
  PX:190                  /* scene scale, px per metre of bar */
};
/* The exact period at a pivot distance h, from the one live
   model of the bench at every hole: T = 2 pi sqrt((k^2+h^2)/(g h)). */
function cpT(h){
  var sc=(typeof orbScatter==="function")?orbScatter("cp66:"+h.toFixed(2),0.002):0;
  return 2*Math.PI*Math.sqrt((LAB_CPD.K*LAB_CPD.K+h*h)/(LAB_CPD.G*h))*(1+sc);
}
function cpWatchDisp(b){
  const w=b.watch;
  if(w.state==="idle")return 0;
  if(w.state==="done")return w.total;
  return Math.floor((Date.now()-w.t0)/10)/100;
}
function cpXY(row){return {x:row.h*row.h,y:row.T*row.T*row.h};}
/* Least squares line y = slope * x + inter through the learner's
   own rows, with every sum kept for the explicit steps. */
function cpFit(rows){
  let sx=0,sy=0,sxy=0,sxx=0;const n=rows.length;
  rows.forEach(r=>{const z=cpXY(r);sx+=z.x;sy+=z.y;sxy+=z.x*z.y;sxx+=z.x*z.x;});
  const den=n*sxx-sx*sx;
  const slope=den>1e-12?(n*sxy-sx*sy)/den:0;
  const inter=n>0?(sy-slope*sx)/n:0;
  return {n:n,sx:sx,sy:sy,sxy:sxy,sxx:sxx,slope:slope,inter:inter,
    g:slope>0?4*Math.PI*Math.PI/slope:0,
    k:(slope>0&&inter>0)?Math.sqrt(inter/slope):0};
}
/* The spanning gates, stated honestly: at least six different
   pivot distances, at least two of them below the minimum
   region (h < 25 cm) and at least two above it (h > 33 cm),
   so the line is fixed by points on both sides of the minimum. */
function cpGates(rows){
  const hs=new Set(rows.map(r=>r.h));
  let below=0,above=0;
  hs.forEach(h=>{if(h<0.25)below++;if(h>0.33)above++;});
  return {distinct:hs.size,below:below,above:above,ok:hs.size>=6&&below>=2&&above>=2};
}
function cpTick(session){
  const b=session.bench;
  if(b.phase==="swinging"||b.phase==="stopped"){
    const el=(Date.now()-b.swingT0)/1000;
    b.theta=b.th0*Math.exp(-el/LAB_CPD.TAU)*Math.cos(2*Math.PI*el/b.Tcur);
    if(b.phase==="swinging")b.count=Math.floor(el/b.Tcur);
  }else if(b.phase==="pulled"){
    b.theta=b.pull;
  }else{
    b.theta=0;
  }
}
const CP2={W:360,H:308,PXv:180,PY:100};
function cp2SceneSVG(b){
  const PX=LAB_CPD.PX,PXv=CP2.PXv,PY=CP2.PY;
  const topOff=-(0.5-b.hole)*PX,botOff=(0.5+b.hole)*PX;
  let holes="";
  for(let i=-9;i<=9;i++){
    if(i===0)continue;
    const s=i*0.05,y=(b.hole+s)*PX;
    const cand=s<0;
    holes+=`<circle cx="${PXv}" cy="${(PY+y).toFixed(1)}" r="${cand?4:3}" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.1"/>`;
    if(cand)holes+=`<circle class="cp2-holehit" data-hole="${(-s).toFixed(2)}" cx="${PXv}" cy="${(PY+y).toFixed(1)}" r="11" fill="#ffffff" opacity="0" style="cursor:pointer"/>`;
  }
  const cY=b.hole*PX;
  const curHole=LAB_CPD.HOLES[b.holeIx];
  const curY=(b.hole-curHole)*PX;
  return `<svg viewBox="0 0 360 308" role="img" aria-label="${T("منصة البندول المركب: قضيب معدني منتظم طوله متر فيه صف ثقوب على مسافات خمسة سنتيمترات، معلق من ثقب تختاره بلمسه على حافة سكين في حامل، وعلامة مركز حمراء على القضيب، ومسطرة تعرض بعد الثقب عن المركز h، وعدّاد ذبذبات، والقضيب يتأرجح بسعة تخمد تدريجيًا","The compound pendulum bench: a uniform metal bar one metre long with a row of holes at five centimetre spacings, hung from a hole you choose by tapping it on a knife edge in a stand, a red centre mark on the bar, a ruler showing the distance h of the hole from the centre, an oscillation counter, and the bar swinging with a gradually decaying amplitude")}">
   <rect x="30" y="40" width="300" height="13" class="ins-metal"/>
   <rect x="30" y="53" width="11" height="231" class="ins-metal"/>
   <rect x="319" y="53" width="11" height="231" class="ins-metal"/>
   <rect x="172" y="53" width="16" height="37" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
   <polygon points="168,${PY} 192,${PY} 180,86" fill="var(--ink)"/>
   <g>
     <rect x="238" y="14" width="110" height="46" rx="7" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.1"/>
     <rect x="246" y="22" width="62" height="22" rx="4" fill="#0f1b24"/>
     <text x="277" y="38" text-anchor="middle" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;font-weight:700" fill="#7dd3fc">${b.phase==="swinging"?b.count:(b.stopCount!=null?b.stopCount:0)} / ${LAB_CPD.N}</text>
     <text class="ins-num-sm" x="328" y="38" text-anchor="middle">osc.</text>
     <text class="ins-num-sm" x="293" y="54" text-anchor="middle">Oscillation counter</text>
   </g>
   <g id="cp2BarG" transform="rotate(${b.theta.toFixed(2)} ${PXv} ${PY})" style="cursor:grab">
     <rect class="cp2-barhit" x="${PXv-30}" y="${(PY+topOff-8).toFixed(1)}" width="60" height="${(botOff-topOff+16).toFixed(1)}" fill="#ffffff" opacity="0"/>
     <rect x="${PXv-13}" y="${(PY+topOff).toFixed(1)}" width="26" height="${PX}" rx="6" class="ins-metal" stroke="var(--ink)" stroke-width="1.6"/>
     ${holes}
     ${b.sel==="hole"?`<circle cx="${PXv}" cy="${(PY+curY).toFixed(1)}" r="8.5" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="4 3"/>`:""}
     <rect x="${PXv-13}" y="${(PY+cY-3).toFixed(1)}" width="26" height="6" fill="#dc2626"/>
     <text class="ins-num-sm" x="${PXv+20}" y="${(PY+cY+3).toFixed(1)}" fill="#dc2626" font-weight="700">G</text>
     <circle cx="${PXv}" cy="${PY}" r="5" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.2"/>
   </g>
   <line x1="336" y1="${PY}" x2="336" y2="${(PY+cY).toFixed(1)}" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="330" y1="${PY}" x2="342" y2="${PY}" stroke="var(--amber)" stroke-width="1.6"/>
   <line x1="330" y1="${(PY+cY).toFixed(1)}" x2="342" y2="${(PY+cY).toFixed(1)}" stroke="var(--amber)" stroke-width="1.6"/>
   <text class="ins-num-sm" x="330" y="${(PY+cY/2+3).toFixed(1)}" text-anchor="end" dir="ltr">h</text>
   <rect class="b13-bench" x="0" y="284" width="360" height="7"/>
   <rect class="b13-benchfront" x="0" y="291" width="360" height="9"/>
  </svg>`;
}
function buildCp2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.sel===undefined)b.sel="bar";
  if(b.holeIx===undefined)b.holeIx=Math.max(0,LAB_CPD.HOLES.indexOf(b.hole));
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.watch)b.watch={state:"idle",t0:0,total:null};
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-scene" id="cp2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل البندول المركب: المس ثقبًا فوق المركز في القضيب لإعادة تركيبه على حافة السكين، واسحب القضيب جانبًا للفّه إلى زاوية بداية ثم أفلته ليبدأ التأرجح والتوقيت معًا، والأسهم تنقّل الاختيار بين القضيب والثقوب وEnter يفعّل المختار","The compound pendulum workspace: tap a hole above the centre in the bar to re-seat it on the knife edge, drag the bar sideways to pull it to a starting angle then release it to start the swing and the timing together, and the arrow keys move the selection between the bar and the holes, with Enter activating the selected one")}"></div>
   <div id="cp2Read" style="margin-top:6px"></div>
   <div class="lab-matrow" style="align-items:center;margin-top:8px">
     <div id="cp2Watch" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:24px;font-weight:700;background:#0f1b24;color:#7dd3fc;border-radius:8px;padding:5px 16px;min-width:118px;text-align:center">0.00</div>
     <button type="button" class="btn ghost sm" id="cp2StopW" style="min-height:44px">${T("إيقاف الساعة","Stop the watch")}</button>
     <button type="button" class="btn ghost sm" id="cp2Reset" style="min-height:44px">${T("تصفير التشغيل","Reset the run")}</button>
     <span class="small" id="cp2WatchInfo"></span>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="cp2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cp2RecBtn" style="flex:1;min-height:52px;min-width:150px"></button>
     <span class="lab-chip" id="cp2Stat"></span>
   </div>
   <p class="small lab-hint" id="cp2Hint"></p>
   <div id="cp2TblPanel" style="display:none"></div>
   <div id="cp2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cp2Hint");
  const resetRunSilent=()=>{
    b.phase="ready";b.pull=0;b.theta=0;b.count=0;b.stopCount=null;b.Tcur=0;
    b.watch={state:"idle",t0:0,total:null};
  };
  const markSel=()=>{
    const sc=q("#cp2Scene");if(!sc)return;
    const bar=sc.querySelector("#cp2BarG");if(!bar)return;
    const hit=bar.querySelector(".cp2-barhit");if(!hit)return;
    if(b.sel==="bar"){hit.setAttribute("opacity","1");hit.setAttribute("fill","var(--teal)");hit.setAttribute("fill-opacity","0.07");hit.setAttribute("stroke","var(--teal)");hit.setAttribute("stroke-width","2");hit.setAttribute("stroke-dasharray","6 4");}
    else{hit.setAttribute("opacity","0");hit.removeAttribute("fill-opacity");hit.removeAttribute("stroke");hit.removeAttribute("stroke-dasharray");}
  };
  let sceneKey="",watchKey="",readKey="";
  const paintScene=()=>{
    const key=[b.phase,Math.round(b.theta*3),b.hole,b.count,b.stopCount,b.sel,b.holeIx].join("|");
    if(key!==sceneKey){sceneKey=key;const sc=q("#cp2Scene");if(sc){sc.innerHTML=cp2SceneSVG(b);markSel();}}
    const wv=cpWatchDisp(b);
    const wkey=wv.toFixed(2)+"|"+b.watch.state;
    if(wkey!==watchKey){
      watchKey=wkey;
      const wd=q("#cp2Watch");if(wd)wd.textContent=wv.toFixed(2);
      const wi=q("#cp2WatchInfo");
      if(wi){
        if(b.watch.state==="idle")wi.textContent=T("ساعة الإيقاف مصفّرة: تبدأ من نفسها لحظة إفلاتك القضيب.","The stopwatch is zeroed: it starts by itself the instant you release the bar.");
        else if(b.watch.state==="run")wi.textContent=T("الساعة تعمل: راقب عدّاد الذبذبات في المشهد وأوقفها لحظة إتمامه عشر ذبذبات كاملة.","The watch is running: watch the oscillation counter in the scene and stop it at the instant it completes ten full oscillations.");
        else wi.textContent=T("الساعة واقفة وعدد الذبذبات عند الإيقاف ","The watch is stopped and the oscillation count at the stop was ")+(b.stopCount!=null?b.stopCount:0)+T(". اقرأ الزمن على شاشتها عند التسجيل.",". Read the time on its display when recording.");
      }
      const sb=q("#cp2StopW");if(sb)sb.disabled=b.watch.state!=="run";
    }
    const rd=q("#cp2Read");
    if(rd){
      let txt="";
      if(b.phase==="ready")txt=T("القضيب معلق من ثقب فوق المركز: عدّ الثقوب من علامة المركز لتعرف h. المس ثقبًا آخر لإعادة تركيبه، أو اسحب القضيب إلى زاوية (8 درجات على الأقل) وأفلته.","The bar hangs from a hole above the centre: count the holes from the centre mark to know h. Tap another hole to re-seat it, or drag the bar to an angle (at least 8 degrees) and release it.");
      else if(b.phase==="pulled")txt=T("أنت تمسك القضيب عند زاوية ","You are holding the bar at an angle of ")+Math.abs(b.pull).toFixed(0)+T(" درجة: أفلت المؤشر ليبدأ التأرجح والتوقيت معًا."," degrees: release the pointer to start the swing and the timing together.");
      else if(b.phase==="swinging")txt=T("القضيب يتأرجح وسعته تخمد تدريجيًا: أتمّ العدّاد ","The bar is swinging and its amplitude is decaying gradually: the counter has completed ")+b.count+T(" من عشر ذبذبات. أوقف الساعة لحظة بلوغه العاشرة."," of ten oscillations. Stop the watch at the instant it reaches the tenth.");
      else if(b.phase==="stopped")txt=T("أوقفت الساعة عند ","You stopped the watch at ")+(b.stopCount!=null?b.stopCount:0)+T(" ذبذبات: سجّل الصف واكتب h والزمن كما قرأتهما إن كان العدّ عشرًا تامًا، وإلا صفّر التشغيل وكرر."," oscillations: record the row and type h and the time as you read them if the count was exactly ten, otherwise reset the run and repeat.");
      const g66=cpGates(session.rows);
      const rec66=T("المسجل: ","Recorded: ")+g66.distinct+T(" من 6 مواضع ("," of 6 positions (")+g66.below+T(" تحت الأدنى، "," below the minimum, ")+g66.above+T(" فوقه)"," above it)");
      const nxt66=session.finished?T("التالي: انتهت التجربة وحفظت نتيجتها.","Next: the experiment is finished and its result is saved.")
        :b.phase==="ready"?T("التالي: اسحب القضيب إلى زاوية (8 درجات على الأقل) وأفلته.","Next: pull the bar to an angle (at least 8 degrees) and release it.")
        :b.phase==="pulled"?T("التالي: أفلت المؤشر ليبدأ التأرجح والتوقيت معا.","Next: release the pointer to start the swing and the timing together.")
        :b.phase==="swinging"?T("التالي: أوقف الساعة لحظة إتمام العداد عشر ذبذبات كاملة.","Next: stop the watch at the instant the counter completes ten full oscillations.")
        :(b.stopCount===LAB_CPD.N?T("التالي: سجل الصف من زر التسجيل.","Next: record the row from the record button."):T("التالي: صفر التشغيل وكرر التوقيت.","Next: reset the run and repeat the timing."));
      const full66=T("الخطوة: ","Step: ")+txt+"\n"+rec66+"\n"+nxt66;
      if(full66!==readKey){readKey=full66;rd.innerHTML=`<p class="small" style="text-align:center;margin:0;white-space:pre-line">${full66}</p>`;}
    }
  };
  const paint=()=>{
    const rc=q("#cp2RecBtn");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :b.phase==="swinging"?T("أوقف الساعة عند عشر ذبذبات كاملة أولًا","Stop the watch at ten complete oscillations first")
      :b.phase==="pulled"?T("أفلت القضيب ليبدأ التوقيت أولًا","Release the bar to start the timing first")
      :b.phase==="stopped"?(b.stopCount===LAB_CPD.N?T("تسجيل الصف (h وزمن عشر ذبذبات من ساعتك)","Record the row (h and the time of ten oscillations from your watch)"):T("هذا التشغيل لا يصلح صفًا: صفّر التشغيل وكرر التوقيت","This run cannot be a row: reset the run and repeat the timing"))
      :T("اسحب القضيب وأفلته ووقّت عشر ذبذبات أولًا","Pull the bar, release it and time ten oscillations first");
    const rs=q("#cp2Reset");if(rs)rs.disabled=b.phase==="ready"||session.finished;
    const tb=q("#cp2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const gates=cpGates(session.rows);
    const sc2=q("#cp2Stat");
    if(sc2)sc2.textContent=T("مواضع مسجّلة: ","Recorded positions: ")+gates.distinct+T(" من 6 على الأقل ("," of at least 6 (")+gates.below+T(" تحت الأدنى، "," below the minimum, ")+gates.above+T(" فوقه)"," above it)");
    paintScene();
    paintCp2Data(session);
  };
  const paintAll=()=>{sceneKey="";watchKey="";paint();};
  session._cp2Paint=paintAll;
  const reseat=h=>{
    if(session.finished)return;
    if(b.phase==="swinging"||b.phase==="pulled"){hint.textContent=T("لا إعادة تركيب في وسط تشغيل: أوقف الساعة أو صفّر التشغيل أولًا.","No re-seating in the middle of a run: stop the watch or reset the run first.");return;}
    b.hole=h;b.holeIx=LAB_CPD.HOLES.indexOf(h);resetRunSilent();
    sceneKey="";watchKey="";
    hint.textContent=T("أعدت تركيب القضيب على ثقب آخر: عدّ الثقوب من علامة المركز لتعرف h. اسحب القضيب وأفلته لبدء توقيت هذا الموضع.","You re-seated the bar on another hole: count the holes from the centre mark to know h. Pull the bar and release it to start timing this position.");
    paint();
  };
  session._cp2Reseat=reseat;
  session._orbMenuControls=function(){
    return [
      {title:"Pivot hole h",options:LAB_CPD.HOLES.map(function(h){
        return {label:"h = "+(h*100).toFixed(0)+" cm",on:b.hole===h,
          disabled:session.finished||b.phase==="swinging"||b.phase==="pulled"};}),
       pick:function(i){reseat(LAB_CPD.HOLES[i]);}},
      {title:"Oscillation counter",lines:["10 oscillations · Stopwatch LC = 0.01 s","Bar L = 1.00 m"]}
    ];
  };
  const startSwing=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase!=="pulled")return;
    const ang=b.pull;
    if(Math.abs(ang)<8){b.pull=0;b.phase="ready";hint.textContent=T("زاوية السحب أصغر من 8 درجات: اسحب القضيب أبعد من ذلك حتى يكون التأرجح واضحًا وقابلًا للعدّ.","The pull angle is smaller than 8 degrees: pull the bar farther than that so the swing is clear and countable.");paint();return;}
    b.th0=ang;b.Tcur=cpT(b.hole);b.swingT0=Date.now();b.count=0;b.stopCount=null;
    b.watch={state:"run",t0:b.swingT0,total:null};
    b.phase="swinging";sceneKey="";watchKey="";
    hint.textContent=T("أُفلت القضيب وبدأت الساعة معه من اللحظة نفسها: راقب عدّاد الذبذبات وأوقف الساعة بيدك لحظة إتمامه عشر ذبذبات كاملة.","The bar is released and the watch started with it from the same instant: watch the oscillation counter and stop the watch by hand at the instant it completes ten full oscillations.");
    paint();
  };
  session._cp2Start=startSwing;
  const stopWatch=()=>{
    if(b.watch.state!=="run")return;
    b.watch.total=cpWatchDisp(b);b.watch.state="done";
    b.stopCount=Math.floor((Date.now()-b.swingT0)/1000/b.Tcur);
    b.phase="stopped";watchKey="";sceneKey="";
    hint.textContent=b.stopCount===LAB_CPD.N
      ?T("أوقفت الساعة عند عشر ذبذبات كاملة تمامًا: اقرأ زمنها على شاشتها وسجّل الصف واكتب قراءتيك.","You stopped the watch at exactly ten complete oscillations: read its time on the display, record the row and type both readings.")
      :b.stopCount<LAB_CPD.N
        ?T("أوقفت الساعة مبكرًا عند ","You stopped the watch early, at ")+b.stopCount+T(" ذبذبات فقط: الصف يحتاج عشر ذبذبات كاملة. صفّر التشغيل وكرر، وأوقف لحظة بلوغ العدّاد العاشرة."," oscillations only: the row needs ten complete oscillations. Reset the run and repeat, stopping at the instant the counter reaches the tenth.")
        :T("أوقفت الساعة متأخرًا عند ","You stopped the watch late, at ")+b.stopCount+T(" ذبذبات: الصف يحتاج عشر ذبذبات كاملة بالضبط. صفّر التشغيل وكرر، وأوقف لحظة بلوغ العدّاد العاشرة."," oscillations: the row needs exactly ten complete oscillations. Reset the run and repeat, stopping at the instant the counter reaches the tenth.");
    paint();
  };
  session._cp2Stop=stopWatch;
  const resetRun=()=>{
    if(b.phase==="ready")return;
    resetRunSilent();
    hint.textContent=T("صُفّر التشغيل والساعة والعدّاد: القضيب ساكن على الثقب نفسه، اسحبه وأفلته من جديد.","The run, the watch and the counter are zeroed: the bar rests on the same hole; pull it and release it again.");
    paint();
  };
  const record=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.phase==="ready"){hint.textContent=T("لا تشغيل لتسجيله بعد: اسحب القضيب وأفلته، ووقّت عشر ذبذبات كاملة بساعة الإيقاف، ثم سجّل.","There is no run to record yet: pull the bar and release it, time ten complete oscillations with the stopwatch, then record.");return;}
    if(b.phase==="pulled"||b.phase==="swinging"){hint.textContent=T("التوقيت لم يكتمل: أوقف ساعة الإيقاف لحظة إتمام عشر ذبذبات كاملة أولًا، ثم سجّل الصف.","The timing is not complete: stop the stopwatch at the instant ten complete oscillations finish first, then record the row.");return;}
    if(b.stopCount!==LAB_CPD.N){hint.textContent=T("هذا التشغيل لا يصلح صفًا: أُوقفت الساعة عند ","This run cannot be a row: the watch was stopped at ")+(b.stopCount!=null?b.stopCount:0)+T(" ذبذبات لا عشرًا كاملة. صفّر التشغيل وكرر التوقيت."," oscillations, not ten complete ones. Reset the run and repeat the timing.");return;}
    typeRec([
      {title:"Pivot distance h",unit:"cm",min:5,max:45,_true:+(b.hole*100).toFixed(0),
       hint:T("عدّ الثقوب من علامة المركز (كل ثقب 5 cm) واكتب بعد الثقب h بنفسك؛ يتسجل كما كتبته.","Count the holes from the centre mark (each hole 5 cm) and type the pivot distance h yourself; recorded as typed.")},
      {title:"Time of 10 oscillations",unit:"s",min:0.01,max:120,_true:b.watch.total,
       hint:T("اقرأ زمن عشر ذبذبات على ساعة الإيقاف لأقرب 0.01 s واكتبه بنفسك؛ يتسجل كما كتبته.","Read the ten-oscillation time on the stopwatch to the nearest 0.01 s and type it yourself; recorded as typed.")}],
    function(vals){
    const row={h:vals[0]/100,t:vals[1],T:vals[1]/LAB_CPD.N};
    const ex=session.rows.find(r=>r.h===row.h);
    if(ex){Object.assign(ex,row);hint.textContent=T("حُدّث صف الثقب h = ","The row of the hole at h = ")+(row.h*100).toFixed(0)+T(" cm بقياسك الجديد: T = "," cm has been updated with your new measurement: T = ")+row.T.toFixed(3)+T(" s. انتقل إلى ثقب مختلف لم تسجّله بعد."," s. Move on to a different hole you have not recorded yet.");}
    else{session.rows.push(row);hint.textContent=T("سُجّل صف الثقب h = ","The row of the hole at h = ")+(row.h*100).toFixed(0)+T(" cm: زمن عشر ذبذبات "," cm is recorded: a time of ten oscillations of ")+row.t.toFixed(2)+T(" s كما تجمد على ساعتك، فالزمن الدوري T = "," s, exactly as it froze on your watch, so the period T = ")+row.T.toFixed(3)+T(" s. أعد تركيب القضيب على ثقب آخر بلمسه وكرر."," s. Re-seat the bar on another hole by tapping it and repeat.");}
    resetRunSilent();
    paint();
    });
  };
  session._cp2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cp2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cp2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#cp2RecBtn").onclick=()=>{record();};
  q("#cp2StopW").onclick=stopWatch;
  q("#cp2Reset").onclick=resetRun;
  /* Direct manipulation only: pointer handlers live on the
     persistent scene container and hit test by walking to the
     scene's own groups (the bar group cp2BarG, whose hit
     shape covers the whole bar drawing, and the enlarged
     hole hit circles, which cover each hole and a margin
     around it). Hole taps re-seat the bar at pointerdown
     themselves. The bar is dragged by hand to the pull
     angle in both directions and starts the swing at its
     release; the drag conversion is letterbox aware through
     CP2 (the scene view box the drawing itself uses), the
     drag carries its pointer id, ends at pointerup or
     pointercancel (a cancel aborts the pull and starts
     nothing), and is never cancelled by a pointermove that
     reports no button held. The selected control is
     highlighted in the scene and named to the keyboard
     layer. */
  const sceneBox=q("#cp2Scene");
  const svgPt=e=>{
    const svg=sceneBox.querySelector("svg");if(!svg)return {x:0,y:0};
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/CP2.W,r.height/CP2.H);
    const ox=(r.width-CP2.W*sc)/2,oy=(r.height-CP2.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const angleFromPt=p=>{
    let a=Math.atan2(p.x-CP2.PXv,p.y-CP2.PY)*180/Math.PI;
    return Math.max(-32,Math.min(32,a));
  };
  let drag=null;
  if(sceneBox){
    sceneBox.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      if(drag){
        let cap=false;
        try{cap=drag.pid!=null&&!!sceneBox.hasPointerCapture(drag.pid);}catch(err){}
        if(cap)return;
        drag=null;
        if(b.phase==="pulled"){b.phase="ready";b.pull=0;}
      }
      /* ROUND 10 P3 FIX (hole hit areas): the enlarged hole hit
         circles (r = 11) are wider than the hole spacing
         (0.05 m x 190 px/m = 9.5 px), so each candidate's hit
         circle is partly covered by the NEXT candidate's hit
         circle drawn after it: a tap at the exact centre of a
         hole landed on its neighbour's circle and re-seated the
         bar on the wrong hole (measured: every candidate except
         the last-drawn one selected the adjacent hole toward the
         centre). Hit testing is therefore done by coordinates
         here: the tap is matched to the NEAREST candidate hole
         centre (through the bar's standing rotation), within
         the same 12 px reach the hit circles offered, so every
         drawn pivot hole re-seats to ITSELF. The data-hole walk
         below stays as a fallback. */
      if(b.phase==="ready"||b.phase==="stopped"){
        const p0=svgPt(e),a0=b.theta*Math.PI/180;
        let bestH=null,bestD=12;
        LAB_CPD.HOLES.forEach(h=>{
          const dy=(b.hole-h)*LAB_CPD.PX;
          const hx=CP2.PXv-dy*Math.sin(a0),hy=CP2.PY+dy*Math.cos(a0);
          const d=Math.hypot(p0.x-hx,p0.y-hy);
          if(d<bestD){bestD=d;bestH=h;}
        });
        if(bestH!=null){b.sel="hole";reseat(bestH);e.preventDefault();return;}
      }
      let t=e.target,hole=null,onBar=false;
      while(t&&t!==sceneBox){
        if(t.dataset&&t.dataset.hole!=null){hole=+t.dataset.hole;break;}
        if(t.id==="cp2BarG"){onBar=true;break;}
        t=t.parentNode;
      }
      if(hole!=null){b.sel="hole";reseat(hole);e.preventDefault();return;}
      if(!onBar)return;
      b.sel="bar";
      if(b.phase==="swinging"||b.phase==="pulled"){paintScene();return;}
      if(b.phase==="stopped")resetRunSilent();
      b.phase="pulled";b.pull=angleFromPt(svgPt(e));
      drag={pid:e.pointerId};
      try{sceneBox.setPointerCapture(e.pointerId);}catch(err){}
      paint();e.preventDefault();
    });
    sceneBox.addEventListener("pointermove",e=>{
      if(!drag)return;
      if(drag.pid!=null&&e.pointerId!==drag.pid)return;
      /* The drag ends at pointerup or pointercancel, never at
         a move: a held move is not trusted to carry the
         buttons bitfield, because some input pipelines
         deliver held moves with buttons unset. A stale drag
         is cleared at the next pointerdown instead. */
      if(b.phase!=="pulled")return;
      b.pull=angleFromPt(svgPt(e));b.theta=b.pull;
      paintScene();
    });
    const endDrag=e=>{
      if(!drag||e.pointerId!==drag.pid)return;
      /* The release point sets the pull the swing starts from
         (Round 5 drag audit): the bar is a straight rod rotating
         about the pivot, so every point of the grab region lies at
         the standing angle and the absolute mapping cannot snap —
         but the final segment was dropped, and startSwing used
         the last move's angle. Pointercancel keeps its own reset
         path below and applies nothing. */
      if(e.type==="pointerup"&&b.phase==="pulled"){b.pull=angleFromPt(svgPt(e));b.theta=b.pull;}
      drag=null;
      if(b.phase==="pulled")startSwing();
    };
    sceneBox.addEventListener("pointerup",endDrag);
    sceneBox.addEventListener("pointercancel",e=>{
      if(!drag||e.pointerId!==drag.pid)return;
      drag=null;
      if(b.phase==="pulled"){b.phase="ready";b.pull=0;b.theta=0;sceneKey="";paint();}
    });
    sceneBox.addEventListener("keydown",e=>{
      if(session.finished)return;
      if(b.phase==="swinging"&&(e.key===" "||e.key==="Enter")){e.preventDefault();stopWatch();return;}
      if(e.key==="ArrowUp"||e.key==="ArrowDown"){
        e.preventDefault();
        b.sel=b.sel==="bar"?"hole":"bar";
        hint.textContent=T("التحكم المختار: ","Selected control: ")+(b.sel==="bar"?T("القضيب (Enter يسحبه إلى 20 درجة ويفلته)","the bar (Enter pulls it to 20 degrees and releases it)"):T("الثقوب (السهمان الأيمن والأيسر ينقّلان المؤشر بين الثقوب وEnter يعيد التركيب على الثقب المؤشّر)","the holes (the right and left arrows move the cursor between the holes and Enter re-seats on the marked hole)"));
        sceneKey="";paintScene();return;
      }
      if((e.key==="ArrowRight"||e.key==="ArrowLeft")&&b.sel==="hole"){
        e.preventDefault();
        const d=e.key==="ArrowRight"?1:-1;
        b.holeIx=Math.max(0,Math.min(LAB_CPD.HOLES.length-1,b.holeIx+d));
        hint.textContent=T("مؤشر الثقوب على ثقب آخر: اضغط Enter لإعادة تركيب القضيب عليه.","The hole cursor is on another hole: press Enter to re-seat the bar on it.");
        sceneKey="";paintScene();return;
      }
      if(e.key==="Enter"||e.key===" "){
        e.preventDefault();
        if(b.sel==="hole"){reseat(LAB_CPD.HOLES[b.holeIx]);}
        else if(b.phase==="ready"||b.phase==="stopped"){
          if(b.phase==="stopped")resetRunSilent();
          b.phase="pulled";b.pull=20;startSwing();
        }
      }
    });
  }
  paint();
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    cpTick(session);
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintCp2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cp2TblPanel"),pG=stage.querySelector("#cp2Data");
  if(!pT||!pG)return;
  const rows=session.rows;
  const gates=cpGates(rows);
  const fit=gates.ok?cpFit(rows):null;
  const fitOk=fit&&fit.slope>0&&fit.inter>0&&fit.k>0;
  const errG=fitOk?Math.abs(fit.g-LAB_CPD.G)/LAB_CPD.G*100:null;
  const errK=fitOk?Math.abs(fit.k-LAB_CPD.K)/LAB_CPD.K*100:null;
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("قضيب منتظم طوله ","A uniform bar of length ")}<b dir="ltr">L = 1.00 m</b>${T("، ولكل صف يُحسب الزمن الدوري T = زمن عشر ذبذبات ÷ 10، وكمية الرسم T²h وإحداثيها h².","; for each row the period T = time of ten oscillations / 10 is computed, together with the graph quantity T squared h and its coordinate h squared.")}</p>`;
  if(!rows.length){
    th+=`<h4 style="margin:10px 0 6px">${T("صفوفك المقاسة","Your measured rows")}</h4><table class="tt"><thead><tr><th>h (cm)</th><th>${T("زمن 10 ذبذبات t (s)","Time of 10 oscillations t (s)")}</th><th>T (s)</th><th>h² (m²)</th><th>T²h (s²·m)</th><th></th></tr></thead><tbody></tbody></table>`;
  }else{
    const body=rows.map(r=>{const i=rows.indexOf(r);const z=cpXY(r);return `<tr><td dir="ltr">${(r.h*100).toFixed(0)}</td><td dir="ltr">${r.t.toFixed(2)}</td><td dir="ltr">${r.T.toFixed(3)}</td><td dir="ltr">${z.y.toFixed(4)}</td><td dir="ltr">${z.x.toFixed(4)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("صفوفك المقاسة","Your measured rows")}</h4><table class="tt"><thead><tr><th>${T("h (cm)","h (cm)")}</th><th>${T("زمن 10 ذبذبات (s)","Time of 10 osc. (s)")}</th><th>${T("T (s)","T (s)")}</th><th>${T("T²h (s²·m)","T²h (s²·m)")}</th><th>${T("h² (m²)","h² (m²)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: سجّلت ","Extraction gate status: you have recorded ")}${AR(gates.distinct)}${T(" مواضع ثقوب مختلفة من ستة مطلوبة، منها "," different hole positions of the six required, of which ")}${AR(gates.below)}${T(" تحت منطقة الأدنى (h أصغر من 25 cm) من اثنين مطلوبين، و"," below the minimum region (h smaller than 25 cm) of the two required, and ")}${AR(gates.above)}${T(" فوقها (h أكبر من 33 cm) من اثنين مطلوبين."," above it (h larger than 33 cm) of the two required.")}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.del,1);if(session._cp2Paint)session._cp2Paint();else paintCp2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("الجاذبية ونصف قطر الدوران من خط T²h مقابل h²","Gravity and the radius of gyration from the line of T squared h against h squared")}</h3>`;
  {
    const pts=rows.map(r=>cpXY(r)).sort((a,z)=>a.x-z.x);
    out+=labPlot12(pts,{prefix:"cp2G",aria:T("رسم T²h مقابل h² من صفوفك، مع خط الاستقامة عند اكتمال بوابات الاستخراج","Graph of T squared h against h squared from your rows, with the straight line once the extraction gates are complete"),xTitle:T("h² (m²)","h² (m²)"),yTitle:T("T²h (s²·m)","T²h (s²·m)"),xMin:0,yMin:0,xMax:0.25,yMax:1.2,fit:fitOk?{slope:fit.slope,inter:fit.inter}:null,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(2)});
  }
  if(!gates.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تسجّل صفوفًا عند ستة مواضع ثقوب مختلفة على الأقل، اثنان منها على الأقل تحت منطقة الأدنى (h أصغر من 25 cm) واثنان فوقها (h أكبر من 33 cm)، لأن خط T²h مقابل h² لا يثبت ميله ومقطعه إلا بنقاط على جانبي الأدنى متباعدة في h². صفوف على جانب واحد فقط قد تعطي خطًا شبه رأسي أو مقطعًا سالبًا لا يخرج منه k حقيقي، ولهذا ترفض المنصة الاستخراج قبل اكتمال التوزيع.","The extraction unlocks when you record rows at at least six different hole positions, at least two of them below the minimum region (h smaller than 25 cm) and at least two above it (h larger than 33 cm), because the line of T squared h against h squared fixes its slope and intercept only with points on both sides of the minimum, spread in h squared. Rows on one side only can give a nearly vertical line or a negative intercept from which no real k comes, so the bench refuses the extraction before the spread is complete.")}</p>`;
    pG.innerHTML=out;return;
  }
  if(!fitOk){
    out+=`<p class="small" style="margin:8px 0 0">${T("خط صفوفك الحالي لا يعطي مقطعًا موجبًا: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا توقيت أُوقف قبل العاشرة أو بعدها، واحذفه أو أعد قياسه بتوقيت أدق عند إتمام الذبذبة العاشرة.","The line of your current rows does not give a positive intercept: review your rows, for the row off the line is most likely a timing stopped before or after the tenth oscillation; delete it or remeasure it with a more accurate stop at the completion of the tenth oscillation.")}</p>`;
    pG.innerHTML=out;return;
  }
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: البسط (عدد الصفوف × مجموع h²·T²h ناقص مجموع h² × مجموع T²h)","Slope step from your numbers: the numerator (number of rows x sum of h squared times T squared h, minus sum of h squared x sum of T squared h)")}</span><b dir="ltr">${(fit.n*fit.sxy-fit.sx*fit.sy).toFixed(4)}</b></div>
     <div class="lab-xrow"><span>${T("ومقام الميل (عدد الصفوف × مجموع h⁴ ناقص مربع مجموع h²)","And the slope denominator (number of rows x sum of h to the fourth, minus the square of the sum of h squared)")}</span><b dir="ltr">${(fit.n*fit.sxx-fit.sx*fit.sx).toFixed(5)}</b></div>
     <div class="lab-xrow"><span>${T("الميل = البسط ÷ المقام","Slope = numerator / denominator")}</span><b dir="ltr">slope = ${fit.slope.toFixed(4)} s²</b></div>
     <div class="lab-xrow"><span>${T("المقطع = (مجموع T²h ناقص الميل × مجموع h²) ÷ عدد الصفوف","Intercept = (sum of T squared h minus slope x sum of h squared) / number of rows")}</span><b dir="ltr">${fit.inter.toFixed(4)} s²·m</b></div>
     <div class="lab-xrow"><span>${T("عجلة الجاذبية من الميل: g = 4π² ÷ الميل","The acceleration of gravity from the slope: g = 4 pi squared / slope")}</span><b dir="ltr">${fit.g.toFixed(3)} m/s²</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لعجلة الجاذبية","The accepted value of the acceleration of gravity")}</span><b dir="ltr">${LAB_CPD.G.toFixed(2)} m/s²</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في g","Your percentage error in g")}</span><b dir="ltr">${errG.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("مربع نصف قطر الدوران من المقطع: k² = المقطع ÷ الميل","The square of the radius of gyration from the intercept: k squared = intercept / slope")}</span><b dir="ltr">${(fit.inter/fit.slope).toFixed(5)} m²</b></div>
     <div class="lab-xrow"><span>${T("نصف قطر الدوران k هو جذر هذه القيمة","The radius of gyration k is the square root of this value")}</span><b dir="ltr">${fit.k.toFixed(4)} m</b></div>
     <div class="lab-xrow"><span>${T("القضيب الحقيقي يُكشف الآن: قضيب منتظم طوله 1.00 m، فنصف قطر دورانه k = L ÷ جذر 12","The true bar is revealed now: a uniform bar of length 1.00 m, so its radius of gyration is k = L / sqrt(12)")}</span><b dir="ltr">${LAB_CPD.K.toFixed(4)} m</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في k","Your percentage error in k")}</span><b dir="ltr">${errK.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errG<=3.5&&errK<=3.5?T("حكم الاستخراج: قيمتا g وk المستخرجتان من خطك تطابقان القيمة المقبولة ونصف قطر الدوران الحقيقي ضمن حد الدقة المطلوب (3.5٪)، وصفوفك على جانبي الأدنى متسقة على خط واحد.","Extraction verdict: the values of g and k extracted from your line match the accepted value and the true radius of gyration within the required accuracy bound (3.5%), and your rows on both sides of the minimum are consistent on one line."):T("حكم الاستخراج: إحدى القيمتين المستخرجتين أبعد من حد الدقة المطلوب (3.5٪) عن مرجعها: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا توقيت أُوقف متأخرًا أو مبكرًا عن إتمام الذبذبة العاشرة.","Extraction verdict: one of the two extracted values is farther than the required accuracy bound (3.5%) from its reference: review your rows, for the row off the line is most likely a timing stopped late or early relative to the completion of the tenth oscillation.")}</p>`;
  const errScore=Math.max(errG,errK);
  const score=orbGradeB(errScore);
  out+=`<button class="btn primary block" id="cp2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#cp2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست الزمن الدوري لبندول مركب بيدك عند "+AR(gates.distinct)+" مواضع ثقوب مختلفة على جانبي الأدنى: أعدت تركيب القضيب على كل ثقب بلمسه بنفسك، وسحبته إلى زاوية وأفلته، ووقّتّ عشر ذبذبات كاملة بساعة الإيقاف بدقة 0.01 ثانية عند كل موضع. ومن رسمك T²h مقابل h² جاء ميل خطك بخطوته الصريحة من أرقامك "+AR(fit.slope.toFixed(4))+" s² ومقطعه "+AR(fit.inter.toFixed(4))+" s²·m، فخرجت g = "+AR(fit.g.toFixed(3))+" m/s² بنسبة خطأ "+AR(errG.toFixed(2))+"٪ عن المقبولة 9.81، وخرج k = "+AR(fit.k.toFixed(4))+" m بنسبة خطأ "+AR(errK.toFixed(2))+"٪ عن القيمة الحقيقية للقضيب المنتظم 0.2887 m التي كُشفت عند الاستخراج. الدرس: إعادة ترتيب واحدة لعلاقة الزمن الدوري حولت قياسات ساعة ومسطرة إلى خط مستقيم واحد يخفي ثابتتين، ميله الجاذبية ومقطعه هندسة توزيع الكتلة.",
      "You measured the period of a compound pendulum by hand at "+gates.distinct+" different hole positions on both sides of the minimum: you re-seated the bar on each hole by tapping it yourself, pulled it to an angle and released it, and timed ten complete oscillations with the stopwatch to 0.01 s at every position. From your plot of T squared h against h squared, the slope of your line came out, by its explicit step from your own numbers, as "+fit.slope.toFixed(4)+" s squared and its intercept as "+fit.inter.toFixed(4)+" s squared metre, giving g = "+fit.g.toFixed(3)+" m/s squared with a percentage error of "+errG.toFixed(2)+"% against the accepted 9.81, and k = "+fit.k.toFixed(4)+" m with a percentage error of "+errK.toFixed(2)+"% against the true value for the uniform bar, 0.2887 m, revealed at extraction. The lesson: a single rearrangement of the period relation turned watch and ruler measurements into one straight line hiding two constants, its slope the gravity and its intercept the geometry of the mass distribution.");
    completeExp(session.exp,score,explain);
    if(session._cp2Paint)session._cp2Paint();
  };
}

/* The shipped extraction, pure: from the learner's own rows it
   applies exactly the gate and the fit paintCp2Data applies
   (at least six distinct hole positions spanning both sides of
   the period minimum, the least squares line of T squared h
   against h squared, g from its slope and k from its intercept
   over its slope, the percentage errors against the accepted g
   and the true k, and the score by the orbGrade deviation
   bands on the larger error). */
function cpExtract(rows){
  rows=rows||[];
  var gates=cpGates(rows);
  if(!gates.ok)return {ok:false,distinct:gates.distinct,below:gates.below,above:gates.above,need:6};
  var fit=cpFit(rows);
  if(!(fit.slope>0&&fit.inter>0&&fit.k>0))return {ok:false,distinct:gates.distinct,below:gates.below,above:gates.above,need:6,fitBad:true};
  var errG=Math.abs(fit.g-LAB_CPD.G)/LAB_CPD.G*100;
  var errK=Math.abs(fit.k-LAB_CPD.K)/LAB_CPD.K*100;
  var score=orbGradeB(Math.max(errG,errK));
  return {ok:true,distinct:gates.distinct,below:gates.below,above:gates.above,
    slope:fit.slope,inter:fit.inter,g:fit.g,k:fit.k,errG:errG,errK:errK,score:score};
}

/* ---------- Exp 66 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[66]=buildCp2Bench;
window.ORB_LAB_66={meta:{id:66,engine:"1.0"},
  mount:function(session){return buildCp2Bench(session);},
  paintData:function(session){return paintCp2Data(session);},
  extract:cpExtract,scene:cp2SceneSVG,CPD:LAB_CPD};
