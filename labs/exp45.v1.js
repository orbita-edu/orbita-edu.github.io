/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 45 (double slit:
   laser wavelength from the fringe spacing). This file is the
   bench code that used to live inline in index.html, MOVED here
   unchanged (same constants, generators, gates, tolerances,
   scoring and extraction) and loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 45; it is cached by the browser after that first
   load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[45] = buildSlit2Bench) and publishes
   window.ORB_LAB_45 = { meta: { id: 45, engine: "1.0" }, mount,
   paintData, extract, scene, smp, combos, SLIT }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31 and 32 splits: the
   LAB_DEFS[45] descriptor (its init runs only through
   startBenchLab, which the loader wraps, so LAB_SLIT and
   slitCombos exist by the time it runs), the theory, quiz and
   numeric content for experiment 45, and the fs45 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards, exactly as the fs83, fs62, fs40, fs86,
   fs84, fs85, fs31 and fs32 shells read their modules'
   functions. Shared-helper check: one helper this bench uses
   IS called directly by other experiments' benches, so it
   stays in index.html as a shared primitive: filmScrew, the
   screw glyph drawn by Experiment 31's film scenes,
   Experiment 32's wedge scenes and their flagship rebuilds
   (and by later benches); this module's slit scenes
   (slitSceneSVG and slit2SceneInner) likewise read it at run
   time from the monolith global, exactly as the inline code
   did. No slit helper (LAB_SLIT, slitDy, slitN, slitCombos,
   slitStops, slitSceneSVG, buildSlitBench, paintSlitData,
   slit2Smp, slitExtract, SLIT2, slit2ScrX, slit2MarkerFromX,
   slit2Tx, slit2BracketHW, slit2SetD, slit2SceneInner,
   buildSlit2Bench, paintSlit2Data) is called directly by
   any other experiment's bench; the only readers outside
   this module are Experiment 45's own LAB_DEFS[45] init
   (through the wrapped startBenchLab), its fs45 shell and
   its Orbi guidance blocks in index.html, at run time behind
   their typeof guards, so nothing else had to stay behind
   for other benches. Everything else the bench needs from
   the platform (T, AR, ri, labFit, labPlot12, feedbackBox,
   typesetInlineTex, completeExp, LAB_REPORT, b15WireTabs, the
   session object) is likewise read at run time from the same
   globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 45 constants and helpers ----------
   PERFECTION PASS (2026-12-02). Adversarial audit of the full
   generatable space: 3 wavelengths x 4 slit separations x 4
   screen distances = 48 raw triples, of which 22 survive the
   stated fringe-spacing band (2.0 to 4.2 mm). A perfect learner
   aligns the measuring marker on the centre of the target
   fringe; the marker slider moves in 0.5 mm steps, so each
   recorded end of the span can sit at most 0.25 mm from the
   true centre, and the span of at least 32 mm (the generator
   picks the smallest order N in 6, 7, 8 whose full span 2N*dy
   reaches 32 mm) caps the span error at 0.5 mm. Enumerating
   all 22 combos with the recorded positions rounded to the
   0.5 mm step gives a worst wavelength error of 1.44 percent
   (532 nm, d = 0.20 mm, D = 0.90 m: true target at 16.758 mm,
   recorded 17.0 mm), and the spacing comparison carries the
   identical percentage, so every learner-visible comparison
   sits inside the 3.5 percent calibration rule with margin;
   the theoretical bound over the space is 0.5/32.4 = 1.54
   percent. Defects found and fixed in this pass: the side
   view drew the screen from the rail origin instead of from
   the slit plate, so the drawn slit-to-screen distance was
   not the stated D on the rail scale (now the centimetre
   scale is measured from the slit plate and the screen face
   sits exactly on the D tick); the bench had no aim box, no
   tabbed table and graph panes and no graph of the learner's
   rows (now the standard tabs, with the position-against-
   order graph and the slope step shown with its numbers);
   nothing in the scene made the target order explicit, so an
   off-by-one count was possible (now the selected target
   fringe carries an amber bracket labelled with its order);
   and the wording spoke of estimating positions (now read,
   record and extract throughout). One real control added:
   the screen slides along the rail to a new stated distance
   (the slider stops are exactly the audited combos for this
   session's wavelength and slit separation), the fringe
   pattern rescales live from the same b.dy, and recorded
   positions are cleared because they belong to the old
   distance. slitDy and slitN are the single source: the
   givens, the scene, the model and the extraction all read
   b.lam, b.d, b.D and b.dy from the bench state. */
const LAB_SLIT={lams:[405,532,650],ds:[0.20,0.25,0.30,0.40],Ds:[0.90,1.00,1.10,1.20],
  cols:{405:"#a78bfa",532:"#4ade80",650:"#f87171"}};

function slitDy(lam,d,D){return lam*D/(1000*d);}
function slitN(dy){for(const cand of [6,7,8]){if(2*cand*dy>=32)return cand;}return 8;}
function slitCombos(){
  const out=[];
  LAB_SLIT.lams.forEach(lam=>{LAB_SLIT.ds.forEach(d=>{LAB_SLIT.Ds.forEach(D=>{
    const dy=slitDy(lam,d,D);
    if(dy<2.0||dy>4.2)return;
    out.push({lam:lam,d:d,D:D,dy:dy,N:slitN(dy)});
  });});});
  return out;
}
/* The screen-distance stops offered for one session: exactly
   the audited combos at this wavelength and slit separation. */
function slitStops(lam,d){
  return LAB_SLIT.Ds.filter(D=>{const dy=slitDy(lam,d,D);return dy>=2.0&&dy<=4.2;});
}
function slitSceneSVG(b){
  const col=LAB_SLIT.cols[b.lam],pxMm=3,cxS=180;
  /* Side view geometry: the centimetre scale is measured from
     the slit plate, and the screen face sits exactly on the
     tick of the stated distance D, the same b.D the model and
     the extraction use. */
  const slitX=64,pxCm=2.2,beamY=104;
  const scrX=Math.round(slitX+b.D*100*pxCm);
  let fringes="";
  for(let k=-11;k<=11;k++){
    const env=k===0?1:Math.pow(Math.sin(Math.PI*k/12)/(Math.PI*k/12),2);
    if(env<0.02)continue;
    const w=Math.max(1.6,b.dy*pxMm*0.58),x=cxS+k*b.dy*pxMm;
    fringes+=`<rect x="${(x-w/2).toFixed(1)}" y="201" width="${w.toFixed(1)}" height="68" rx="${(w/2).toFixed(1)}" fill="${col}" opacity="${(0.14+0.78*env).toFixed(2)}"/>`;
  }
  /* The selected target fringe carries an amber bracket
     labelled with its stated order, so the order the learner
     measures is the order displayed. */
  let bracket="";
  if(b.target){
    const sgn=b.target==="L"?-1:1,tx=cxS+sgn*b.N*b.dy*pxMm;
    const hw=Math.max(6,b.dy*pxMm*0.29+4),x0=tx-hw,x1=tx+hw,y0=195,y1=275;
    bracket=`<path d="M ${x0.toFixed(1)} ${(y0+8)} V ${y0} H ${(x0+8).toFixed(1)} M ${(x1-8).toFixed(1)} ${y0} H ${x1.toFixed(1)} V ${(y0+8)} M ${x1.toFixed(1)} ${(y1-8)} V ${y1} H ${(x1-8).toFixed(1)} M ${(x0+8).toFixed(1)} ${y1} H ${x0.toFixed(1)} V ${(y1-8)}" fill="none" stroke="var(--amber)" stroke-width="1.8"/>
     <text x="${tx.toFixed(1)}" y="189" text-anchor="middle" style="fill:var(--amber);font-size:11px;font-weight:700">m = ${sgn<0?"−":"+"}${b.N}</text>`;
  }
  let ruler="";
  for(let v=-45;v<=45;v++){
    const x=cxS+v*pxMm,h=v%10===0?11:(v%5===0?7.5:4.5);
    ruler+=`<line x1="${x}" y1="280" x2="${x}" y2="${280+h}" stroke="var(--muted)" stroke-width="${v%5===0?1.1:0.7}"/>`;
    if(v%10===0)ruler+=`<text class="ins-num-sm" x="${x}" y="310" text-anchor="middle">${v}</text>`;
  }
  let cm="";
  for(let c=0;c<=120;c+=5){
    const x=slitX+c*pxCm,h=c%20===0?8:(c%10===0?6:3.5);
    cm+=`<line x1="${x.toFixed(1)}" y1="142" x2="${x.toFixed(1)}" y2="${(142-h).toFixed(1)}" stroke="rgba(10,16,22,.6)" stroke-width="${c%10===0?1.1:0.8}"/>`;
    if(c%20===0)cm+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="130" text-anchor="middle">${c}</text>`;
  }
  const mx=cxS+b.marker*pxMm;
  return `<svg viewBox="0 0 360 336" role="img" aria-label="${T("سكة بصرية: ليزر وشق مزدوج وشاشة تنزلق على تدريج سنتيمتري يُقاس من لوحة الشق، وأسفلها منظر الشاشة الأمامي بنمط الأهداب وقوس حول الهدب الهدف ومسطرة مليمترية وعلامة قياس متحركة","An optical rail: a laser, a double slit and a screen sliding on a centimetre scale measured from the slit plate, and below it the front view of the screen with the fringe pattern, a bracket around the target fringe, a millimetre ruler and a movable measuring marker")}">
   <defs>
     <linearGradient id="slBodyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7b3c0"/><stop offset=".45" stop-color="#67727f"/><stop offset="1" stop-color="#39434e"/></linearGradient>
     <linearGradient id="slRailG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b99a8"/><stop offset="1" stop-color="#4a555f"/></linearGradient>
     <linearGradient id="slPlateG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#626f7c"/><stop offset=".5" stop-color="#b3bec9"/><stop offset="1" stop-color="#57626e"/></linearGradient>
     <linearGradient id="slScrG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe6ec"/><stop offset="1" stop-color="#aeb9c4"/></linearGradient>
   </defs>
   <rect class="b13-bench" x="0" y="150" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="158" width="360" height="9"/>
   <text class="ins-num-sm" x="10" y="20">${T("السكة البصرية، منظر جانبي (التدريج بالسنتيمتر من لوحة الشق)","Optical rail, side view (centimetre scale from the slit plate)")}</text>
   <rect x="29" y="${beamY-29}" width="34" height="6" rx="3" fill="url(#slBodyG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="10" y="${beamY-18}" width="38" height="36" rx="7" fill="url(#slBodyG)" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="10" y="${beamY-18}" width="38" height="11" rx="7" fill="#ffffff" opacity=".18"/>
   ${filmScrew(16,beamY-12)}${filmScrew(42,beamY-12)}
   <circle cx="17" cy="${beamY+10}" r="2.6" fill="${col}" stroke="var(--ink)" stroke-width="0.8"/>
   <rect x="48" y="${beamY-5}" width="7" height="10" class="ins-metal"/>
   <circle cx="55" cy="${beamY}" r="3" fill="${col}" stroke="var(--ink)" stroke-width="0.9"/>
   <rect class="ins-metal" x="25" y="${beamY+18}" width="8" height="24"/>
   <text class="ins-num-sm" x="29" y="${beamY-38}" text-anchor="middle">${T("ليزر","laser")}</text>
   <line x1="55" y1="${beamY}" x2="${slitX-3}" y2="${beamY}" stroke="${col}" stroke-width="2.4" opacity="0.9"/>
   <polygon points="${slitX+3},${beamY} ${scrX},${beamY-27} ${scrX},${beamY+27}" fill="${col}" opacity="0.05"/>
   <line x1="${slitX+3}" y1="${beamY}" x2="${scrX}" y2="${beamY-26}" stroke="${col}" stroke-width="1.3" opacity="0.32"/>
   <line x1="${slitX+3}" y1="${beamY}" x2="${scrX}" y2="${beamY}" stroke="${col}" stroke-width="1.3" opacity="0.48"/>
   <line x1="${slitX+3}" y1="${beamY}" x2="${scrX}" y2="${beamY+26}" stroke="${col}" stroke-width="1.3" opacity="0.32"/>
   <rect x="${slitX-3}" y="76" width="6" height="46" fill="url(#slPlateG)" stroke="var(--ink)" stroke-width="1.1"/>
   <rect x="${slitX-3}" y="${beamY-3}" width="6" height="6" fill="${col}" opacity="0.85"/>
   <rect class="ins-metal" x="${slitX-2}" y="122" width="4" height="20"/>
   <text class="ins-num-sm" x="${slitX}" y="56" text-anchor="middle">${T("الشق المزدوج","double slit")}</text>
   <text class="ins-num-sm" x="${slitX}" y="69" text-anchor="middle" dir="ltr">d = ${b.d.toFixed(2)} mm</text>
   <rect x="${scrX}" y="58" width="10" height="84" fill="url(#slScrG)" stroke="var(--ink)" stroke-width="1.3"/>
   <rect class="ins-metal" x="${scrX-2}" y="134" width="14" height="8" rx="2"/>
   <line x1="${scrX}" y1="142" x2="${scrX}" y2="150" stroke="var(--amber)" stroke-width="1.6"/>
   <text class="ins-num-sm" x="${scrX+5}" y="48" text-anchor="middle">${T("الشاشة","screen")}</text>
   <rect x="8" y="142" width="344" height="8" rx="2" fill="url(#slRailG)" stroke="var(--ink)" stroke-width="0.9"/>
   ${cm}
   <text class="ins-num-sm" x="336" y="186" text-anchor="end">${T("الشاشة من الأمام","screen, front view")}</text>
   <rect x="24" y="194" width="312" height="82" fill="#0b1a21"/>
   ${fringes}
   ${bracket}
   <rect x="24" y="194" width="312" height="82" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <rect x="24" y="278" width="312" height="18" class="b13-body"/>
   ${ruler}
   <line x1="${mx.toFixed(1)}" y1="188" x2="${mx.toFixed(1)}" y2="298" stroke="var(--amber)" stroke-width="2"/>
   <polygon points="${mx.toFixed(1)},182 ${(mx-5).toFixed(1)},192 ${(mx+5).toFixed(1)},192" fill="var(--amber)"/>
   <text class="ins-lc" x="180" y="330" text-anchor="middle">${T("مسطرة الشاشة: تدريج 1 mm، وتُقرأ المواضع لأقرب 0.5 mm","Screen ruler: 1 mm graduations, positions read to the nearest 0.5 mm")}</text>
  </svg>`;
}
function buildSlitBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!b.tab)b.tab="t";
  const stops=slitStops(b.lam,b.d);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 8px">${T("ليزر مجهول الطول الموجي يضيء شقًا مزدوجًا فصلُه المعلن ","A laser of hidden wavelength shines through a double slit of the stated separation ")}<b dir="ltr">d = ${b.d.toFixed(2)} mm</b>${T("، وشاشة على بُعد معلن تقرؤه على تدريج السكة "," , with a screen at the stated distance, read on the rail scale, of ")}<b dir="ltr">D = <span id="slDVal">${b.D.toFixed(2)}</span> m</b>${T(". قِس الامتداد الكامل عبر "," . Measure the full span across ")}<b dir="ltr">2N = <span id="slN2Val">${2*b.N}</span></b>${T(" هدبًا: من الهدب الساطع ذي الرتبة "," fringes: from the bright fringe of order ")}<b dir="ltr">−<span id="slNLVal">${b.N}</span></b>${T(" إلى الهدب ذي الرتبة "," to the bright fringe of order ")}<b dir="ltr">+<span id="slNRVal">${b.N}</span></b>${T("، على المسطرة المطبوعة عند الشاشة، واقرأ المواضع لأقرب 0.5 مليمتر. الطول الموجي نفسه يبقى مخفيًا حتى الاستخراج.", ", on the ruler printed at the screen, reading positions to the nearest 0.5 mm. The wavelength itself stays hidden until the extraction.")}</p>
   <p class="small" style="margin:0 0 8px">${T("تنبيه: تغيير مسافة الشاشة يمسح المواضع المسجلة عند المسافة القديمة.","Note: changing the screen distance clears the positions recorded at the old distance.")}</p>
   <div class="lab-matrow" style="margin-top:10px">
     <button type="button" class="lab-chip" id="slitTgtL" style="width:auto"></button>
     <button type="button" class="lab-chip" id="slitTgtR" style="width:auto"></button>
   </div>
   <div class="lab-scene" id="slitScene" dir="ltr"></div>
   <label class="fldlbl" for="slDistCtl">${T("بُعد الشاشة D على السكة (أزلق الشاشة إلى بُعد جديد؛ تُمسح المواضع المسجلة لأنها تنتمي إلى البُعد القديم)","Screen distance D on the rail (slide the screen to a new distance; recorded positions are cleared, as they belong to the old distance)")}</label>
   <input type="range" id="slDistCtl" min="${stops[0]}" max="${stops[stops.length-1]}" step="0.1" value="${b.D}">
   <label class="fldlbl" for="slitCtl">${T("علامة القياس على مسطرة الشاشة (حاذِ خطها على مركز الهدب الهدف واقرأ موضعه على المسطرة)","Measuring marker on the screen ruler (align its line on the centre of the target fringe and read its position on the ruler)")}</label>
   <input type="range" id="slitCtl" min="-45" max="45" step="0.5" value="${b.marker}">
   <button class="btn amber block" id="slitRecord" style="margin-top:10px;min-height:52px">${T("تسجيل موضع هذا الهدف","Record this target position")}</button>
   <p class="small lab-hint" id="slitHint"></p>
   ${b15TabsHTML("sl")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#slitHint");
  const paint=()=>{
    const sc=q("#slitScene"),tl=q("#slitTgtL"),tr=q("#slitTgtR");
    if(sc)sc.innerHTML=slitSceneSVG(b);
    const dv=q("#slDVal");if(dv)dv.textContent=b.D.toFixed(2);
    const n2=q("#slN2Val");if(n2)n2.textContent=2*b.N;
    const nl=q("#slNLVal");if(nl)nl.textContent=b.N;
    const nr=q("#slNRVal");if(nr)nr.textContent=b.N;
    if(tl){tl.textContent=T("الهدف الأيسر: الرتبة ","Left target: order ")+(-b.N)+(b.recL!=null?T("، سُجّل "," , recorded ")+b.recL.toFixed(1)+" mm":"");tl.classList.toggle("on",b.target==="L");tl.classList.toggle("done",b.recL!=null);}
    if(tr){tr.textContent=T("الهدف الأيمن: الرتبة +","Right target: order +")+b.N+(b.recR!=null?T("، سُجّل "," , recorded ")+b.recR.toFixed(1)+" mm":"");tr.classList.toggle("on",b.target==="R");tr.classList.toggle("done",b.recR!=null);}
  };
  paint();paintSlitData(session);b15WireTabs(stage,"sl",b);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  const ctl=q("#slitCtl");
  ctl.addEventListener("input",()=>{b.marker=+ctl.value;const sc=q("#slitScene");if(sc)sc.innerHTML=slitSceneSVG(b);});
  const dctl=q("#slDistCtl");
  dctl.addEventListener("input",()=>{
    const nd=Math.round((+dctl.value)*100)/100;
    if(nd===b.D)return;
    const had=b.recL!=null||b.recR!=null;
    b.D=nd;b.dy=slitDy(b.lam,b.d,b.D);b.N=slitN(b.dy);
    b.recL=null;b.recR=null;b.marker=0;ctl.value=0;
    paint();paintSlitData(session);
    hint.textContent=had
      ?T("أزلقت الشاشة إلى البُعد الجديد D = "+b.D.toFixed(2)+" م فأُعيد رسم الأهداب بتباعدها الجديد ومُسحت المواضع المسجلة لأنها تنتمي إلى البُعد القديم: سجّل الهدفين من جديد عند هذا البُعد.","You slid the screen to the new distance D = "+b.D.toFixed(2)+" m, so the fringes were redrawn at their new spacing and the recorded positions were cleared, because they belong to the old distance: record both targets again at this distance.")
      :T("أزلقت الشاشة إلى البُعد الجديد D = "+b.D.toFixed(2)+" م فأُعيد رسم الأهداب بتباعدها الجديد: حاذِ وسجّل الهدفين عند هذا البُعد.","You slid the screen to the new distance D = "+b.D.toFixed(2)+" m, so the fringes were redrawn at their new spacing: align and record both targets at this distance.");
  });
  q("#slitTgtL").onclick=()=>{b.target="L";paint();};
  q("#slitTgtR").onclick=()=>{b.target="R";paint();};
  q("#slitRecord").onclick=()=>{
    if(b.target==="L"){
      if(!(b.marker<0)){hint.textContent=T("الهدف الأيسر يقع يسار الهدب المركزي: حرّك العلامة إلى اليسار من الصفر.","The left target sits to the left of the central fringe: move the marker to the left of zero.");return;}
      b.recL=b.marker;
    }else{
      if(!(b.marker>0)){hint.textContent=T("الهدف الأيمن يقع يمين الهدب المركزي: حرّك العلامة إلى اليمين من الصفر.","The right target sits to the right of the central fringe: move the marker to the right of zero.");return;}
      b.recR=b.marker;
    }
    paint();paintSlitData(session);
    hint.textContent=T("سُجّل الموضع. اختر الهدف الآخر وحاذِ العلامة على مركزه وسجّله.","Position recorded. Choose the other target, align the marker on its centre, and record it.");
  };
}
function paintSlitData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#slPaneT"),pG=stage.querySelector("#slPaneG");
  if(!pT||!pG)return;
  const b=session.bench;
  const fmt=v=>v==null?"—":v.toFixed(1);
  if(b.recL==null&&b.recR==null){
    pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("لا مواضع مسجلة بعد: اختر الهدف الأيسر، وحاذِ علامة القياس على مركز هدبه المُقوَّس في المشهد، واضغط تسجيل موضع هذا الهدف، ثم كرر عند الهدف الأيمن.","No positions recorded yet: select the left target, align the measuring marker on the centre of its bracketed fringe in the scene, and press Record this target position, then repeat at the right target.")}</p>`;
  }else{
    pT.innerHTML=`<table class="tt"><thead><tr><th>${T("الهدف","Target")}</th><th>${T("رتبة الهدب m","Fringe order m")}</th><th>${T("الموضع على مسطرة الشاشة (mm)","Position on the screen ruler (mm)")}</th></tr></thead><tbody>
   <tr><td>${T("الهدب الأيسر","Left fringe")}</td><td dir="ltr">-${b.N}</td><td dir="ltr">${fmt(b.recL)}</td></tr>
   <tr><td>${T("الهدب الأيمن","Right fringe")}</td><td dir="ltr">+${b.N}</td><td dir="ltr">${fmt(b.recR)}</td></tr>
   </tbody></table>`;
  }
  const miss=[];
  if(b.recL==null)miss.push(T("موضع الهدف الأيسر (الرتبة −"+b.N+")","the position of the left target (order −"+b.N+")"));
  if(b.recR==null)miss.push(T("موضع الهدف الأيمن (الرتبة +"+b.N+")","the position of the right target (order +"+b.N+")"));
  if(miss.length){
    pG.innerHTML=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين يكتمل الامتداد. الناقص الآن: ","The graph and extraction unlock when the span is complete. Still missing: ")}${miss.join(T(" · "," · "))}${T(". الامتداد يحتاج طرفيه معًا: تباعد الأهداب هو ميل الخط المار بموضعيك على رسم الموضع مقابل الرتبة، وطرف واحد وحده لا يحدد أي ميل."," . The span needs both of its ends together: the fringe spacing is the slope of the line through your two positions on the graph of position against order, and one end alone fixes no slope.")}</p>`;
    return;
  }
  const span=b.recR-b.recL;
  const pts=[{x:-b.N,y:b.recL},{x:b.N,y:b.recR}];
  const fit=labFit(pts,"x","y");
  const spacing=fit.slope;
  const lamH=spacing*b.d/b.D*1000;
  const pctErr=Math.abs(lamH-b.lam)/b.lam*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const yLim=Math.ceil((Math.max(Math.abs(b.recL),Math.abs(b.recR))+6)/5)*5;
  let html=labPlot12(pts,{prefix:"slG",aria:T("رسم موضع الهدب على مسطرة الشاشة مقابل رتبته من موضعيك المسجلين مع خط أفضل مطابقة","Graph of fringe position on the screen ruler against its order, from your two recorded positions, with the best fit line"),xTitle:T("رتبة الهدب m","Fringe order m"),yTitle:T("الموضع على مسطرة الشاشة (mm)","Position on the screen ruler (mm)"),xMin:-(b.N+2),xMax:b.N+2,yMin:-yLim,yMax:yLim,fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("الامتداد المقاس عبر الهدفين","Measured span across the two targets")}</span><b dir="ltr">${span.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة الميل: ميل خطك = (الموضع الأيمن − الموضع الأيسر) ÷ (الرتبة اليمنى − الرتبة اليسرى) = ","Slope step: the slope of your line = (right position − left position) / (right order − left order) = ")}<span dir="ltr">(${b.recR.toFixed(1)} − (${b.recL.toFixed(1)})) / (${b.N} − (−${b.N})) = ${span.toFixed(1)} / ${2*b.N}</span></span><b dir="ltr">${fit.slope.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("تباعد أهدابك Δy (هو ميل خطك نفسه)","Your fringe spacing Δy (the slope of your line itself)")}</span><b dir="ltr">${spacing.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("طولك الموجي من λ = Δy · d / D","Your wavelength from λ = Δy · d / D")}</span><b dir="ltr">${lamH.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول لليزر","Accepted wavelength of the laser")}</span><b dir="ltr">${b.lam} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="slitFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=html;
  const fb=pG.querySelector("#slitFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست طول موجة الليزر بنفسك من امتداد واحد طويل: حاذيت علامة القياس على مركز الهدب الساطع الذي يبعد "+AR(b.N)+" رتب يسار المركز ثم مثيله يمين المركز على مسطرة الشاشة، فجاء الامتداد بينهما "+AR(span.toFixed(1))+" مليمتر عبر "+AR(2*b.N)+" تباعدًا، ورسم موضعيك مقابل الرتبة استقام على خط ميله "+AR(spacing.toFixed(3))+" مليمتر لكل هدب، وهو تباعد أهدابك نفسه. ومن العلاقة λ = Δy d / D جاء طولك الموجي "+AR(lamH.toFixed(0))+" نانومتر مقابل المقبول "+AR(b.lam)+" نانومتر، بنسبة خطأ "+AR(pctErr.toFixed(1))+"٪. الدرس: خطأ القراءة نصف المليمتر نفسه الذي كان سيفسد قياس تباعد واحد قُسم هنا على الامتداد كله، فكلما اتسع الامتداد بعدد الأهداب صغُر أثر خطأ القراءة الواحد.",
      "You measured the wavelength of the laser yourself from one long span: you aligned the measuring marker on the centre of the bright fringe of order "+(-b.N)+" and then of order +"+b.N+" on the screen ruler, and the span between them came out as "+span.toFixed(1)+" mm across "+(2*b.N)+" spacings, and the graph of your two positions against order straightened onto a line whose slope is "+spacing.toFixed(3)+" mm per fringe, which is your fringe spacing itself. From lambda = delta y d / D your wavelength came out as "+lamH.toFixed(0)+" nm against the accepted "+b.lam+" nm, a percentage error of "+pctErr.toFixed(1)+"%. The lesson: the same half millimetre reading error that would have ruined a single spacing measurement is divided here by the whole span, so the wider the span in fringes, the smaller the effect of one reading error.");
    completeExp(session.exp,score,explain);
  };
}

/* ---------- Exp 45 flagship helpers ---------- */
function slit2Smp(b){return b.samples[b.ix];}
/* The shipped extraction of Exp 45, pure: the fringe spacing
   is the slope of the line through the two recorded positions
   against their orders, the wavelength follows from
   lambda = spacing x d / D at the distance of the
   measurement, and the score is the shipped
   100 - percentage error. Every field the state line or the
   panels read is always present. */
function slitExtract(smp){
  if(smp.recL==null||smp.recR==null)return {ok:false,hasL:smp.recL!=null,hasR:smp.recR!=null,span:0,fit:null,spacing:0,lamH:0,pctErr:0,score:0};
  const span=smp.recR-smp.recL;
  const pts=[{x:-smp.N,y:smp.recL},{x:smp.N,y:smp.recR}];
  const fit=labFit(pts,"x","y");
  const spacing=fit.slope;
  const lamH=spacing*smp.d/smp.D*1000;
  const pctErr=Math.abs(lamH-smp.lam)/smp.lam*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  return {ok:true,hasL:true,hasR:true,span:span,fit:fit,spacing:spacing,lamH:lamH,pctErr:pctErr,score:score};
}
/* Scene geometry of the rebuilt Exp 45, shared by the
   drawing and the hit tests: the centimetre scale of the
   rail is measured from the slit plate at x = 170, the
   screen face sits exactly on the tick of the standing
   distance D, and the front view of the screen is centred at
   x = 360 with 500 px across 96 mm. */
const SLIT2={slitX:170,pxCm:4.25,cxS:360,pxMm:500/96};
function slit2ScrX(D){return SLIT2.slitX+D*100*SLIT2.pxCm;}
function slit2MarkerFromX(x){return Math.max(-45,Math.min(45,Math.round((x-SLIT2.cxS)/SLIT2.pxMm*2)/2));}
function slit2Tx(smp,side){return SLIT2.cxS+(side==="L"?-1:1)*smp.N*smp.dy*SLIT2.pxMm;}
function slit2BracketHW(smp){return Math.max(6,smp.dy*SLIT2.pxMm*0.29+4);}
/* The shipped distance change of Exp 45: the screen slides
   to a new audited stop of the sample, the fringe spacing
   and the span order follow from the same slitDy and slitN
   the generator uses, the pattern rescales live, and the
   recorded positions clear because they belong to the old
   distance. Returns the hint text for the move. */
function slit2SetD(smp,nd){
  if(nd===smp.D)return null;
  const had=smp.recL!=null||smp.recR!=null;
  smp.D=nd;smp.dy=slitDy(smp.lam,smp.d,nd);smp.N=slitN(smp.dy);
  smp.recL=null;smp.recR=null;smp.marker=0;
  return had
    ?T("أزلقت الشاشة إلى البُعد الجديد D = "+nd.toFixed(2)+" م فأُعيد رسم الأهداب بتباعدها الجديد ومُسحت المواضع المسجلة لأنها تنتمي إلى البُعد القديم: سجّل الهدفين من جديد عند هذا البُعد.","You slid the screen to the new distance D = "+nd.toFixed(2)+" m, so the fringes were redrawn at their new spacing and the recorded positions were cleared, because they belong to the old distance: record both targets again at this distance.")
    :T("أزلقت الشاشة إلى البُعد الجديد D = "+nd.toFixed(2)+" م فأُعيد رسم الأهداب بتباعدها الجديد: حاذِ وسجّل الهدفين عند هذا البُعد.","You slid the screen to the new distance D = "+nd.toFixed(2)+" m, so the fringes were redrawn at their new spacing: align and record both targets at this distance.");
}
/* ---------- Exp 45 flagship scene: a realistic optical
   bench in a 720 x 500 workspace. The laser, the double slit
   and the screen stand on the rail in the side view, the
   centimetre scale measured from the slit plate and the
   screen face standing exactly on the tick of the standing
   distance; the screen is dragged along the rail by hand
   between the audited stops of the sample. Below it, the
   front view of the screen carries the fringe pattern drawn
   live from the sample spacing itself, the amber brackets
   of the two stated targets, the printed millimetre ruler
   and the measuring marker, dragged by hand in 0.5 mm
   steps, with a magnified ruler strip along the bottom
   drawn at the standing marker position itself. The samples
   tray at the top left holds three double slit samples from
   the generator range, each keeping its own preserved
   positions, graph and extraction. Every value in the scene
   comes from the sample state and slitExtract, the same
   source the extraction uses, at full precision. */
function slit2SceneInner(b){
  const smp=slit2Smp(b);
  const col=LAB_SLIT.cols[smp.lam];
  const scrX=slit2ScrX(smp.D),beamY=204;
  /* ----- samples tray (top left) ----- */
  let trayRows="";
  for(let s=0;s<3;s++){
    const sm=b.samples[s],ry=48+s*28,fitted=s===b.ix;
    const exS=slitExtract(sm);
    const stat=fitted?T("قيد القياس الآن","IN USE NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):T("بُعد ","D ")+sm.D.toFixed(2)+" m";
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="40" cy="${ry+13}" r="9.5" fill="${LAB_SLIT.cols[sm.lam]}" stroke="#14171b" stroke-width="1"/>
      <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#14171b">${s+1}</text>
      <text x="60" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4" dir="ltr">d = ${sm.d.toFixed(2)} mm</text>
      <text x="196" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  /* ----- rail: centimetre scale from the slit plate ----- */
  let cm="";
  for(let c=0;c<=120;c++){
    const x=SLIT2.slitX+c*SLIT2.pxCm;if(x>684)break;
    const h=c%20===0?9:(c%10===0?6:3.5);
    cm+=`<line x1="${x.toFixed(1)}" y1="250" x2="${x.toFixed(1)}" y2="${(250-h).toFixed(1)}" stroke="rgba(10,16,22,.55)" stroke-width="${c%10===0?1.1:0.8}"/>`;
    if(c%20===0)cm+=`<text x="${x.toFixed(1)}" y="236" text-anchor="middle" font-size="9" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${c}</text>`;
  }
  /* ----- front view: fringe pattern from the sample spacing ----- */
  let fringes="";
  for(let k=-11;k<=11;k++){
    const env=k===0?1:Math.pow(Math.sin(Math.PI*k/12)/(Math.PI*k/12),2);
    if(env<0.02)continue;
    const w=Math.max(1.6,smp.dy*SLIT2.pxMm*0.58),x=SLIT2.cxS+k*smp.dy*SLIT2.pxMm;
    fringes+=`<rect x="${(x-w/2).toFixed(1)}" y="286" width="${w.toFixed(1)}" height="84" rx="${(w/2).toFixed(1)}" fill="${col}" opacity="${(0.14+0.78*env).toFixed(2)}"/>`;
  }
  const bracket=(side)=>{
    const sgn=side==="L"?-1:1,tx=slit2Tx(smp,side),hw=slit2BracketHW(smp);
    const x0=tx-hw,x1=tx+hw,y0=274,y1=382,selT=smp.target===side;
    return `<path d="M ${x0.toFixed(1)} ${y0+8} V ${y0} H ${x0+8} M ${x1-8} ${y0} H ${x1.toFixed(1)} V ${y0+8} M ${x1.toFixed(1)} ${y1-8} V ${y1} H ${x1-8} M ${x0+8} ${y1} H ${x0.toFixed(1)} V ${y1-8}" fill="none" stroke="#f0b93e" stroke-width="${selT?2:1.4}" opacity="${selT?1:0.45}"/>
     <text x="${tx.toFixed(1)}" y="266" text-anchor="middle" font-size="11" font-weight="700" fill="${selT?"#f0b93e":"#9a8a5a"}">m = ${sgn<0?"−":"+"}${smp.N}</text>`;
  };
  let ruler="";
  for(let v=-48;v<=48;v++){
    const x=SLIT2.cxS+v*SLIT2.pxMm,h=v%10===0?11:(v%5===0?7.5:4.5);
    ruler+=`<line x1="${x.toFixed(1)}" y1="382" x2="${x.toFixed(1)}" y2="${(382+h).toFixed(1)}" stroke="#5b6672" stroke-width="${v%5===0?1.1:0.7}"/>`;
    if(v%10===0)ruler+=`<text x="${x.toFixed(1)}" y="414" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
  }
  const mx=SLIT2.cxS+smp.marker*SLIT2.pxMm;
  /* ----- magnified ruler strip, drawn at the standing marker ----- */
  let magTicks="";
  for(let k=-16;k<=16;k++){
    const v=smp.marker+k*0.5;if(v<-48||v>48)continue;
    const x=360+k*20,isInt=Math.abs(v-Math.round(v))<1e-9;
    magTicks+=`<line x1="${x}" y1="478" x2="${x}" y2="${478-(isInt?14:9)}" stroke="#aeb9c4" stroke-width="${isInt?1.2:0.7}"/>`;
    if(isInt&&Math.round(v)%2===0)magTicks+=`<text x="${x}" y="462" text-anchor="middle" font-size="9" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}</text>`;
  }
  const sel=b.sel||"marker";
  const recCount=(smp.recL!=null?1:0)+(smp.recR!=null?1:0);
  return `
   <defs>
    <linearGradient id="slit2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="slit2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7b3c0"/><stop offset=".45" stop-color="#67727f"/><stop offset="1" stop-color="#39434e"/></linearGradient>
    <linearGradient id="slit2Rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b99a8"/><stop offset="1" stop-color="#4a555f"/></linearGradient>
    <linearGradient id="slit2Plate" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#626f7c"/><stop offset=".5" stop-color="#b3bec9"/><stop offset="1" stop-color="#57626e"/></linearGradient>
    <linearGradient id="slit2Scr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe6ec"/><stop offset="1" stop-color="#aeb9c4"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#slit2Bg)"/>
   <rect x="0" y="430" width="720" height="70" fill="#22262c"/>
   <rect x="0" y="430" width="720" height="4" fill="#39414b"/>
   <g>
    <rect x="20" y="18" width="308" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="21" width="302" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="174" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("عينات الشق المزدوج","DOUBLE SLIT SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="340" y="18" width="200" height="82" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="352" y="38" font-size="10" font-weight="700" fill="#9fb0bd">${T("العينة قيد القياس","SAMPLE IN USE")}</text>
    <text x="352" y="58" font-size="11" font-weight="700" fill="#e8eef4"><tspan dir="ltr">d = ${smp.d.toFixed(2)} mm</tspan></text>
    <text x="352" y="76" font-size="10.5" fill="#aeb9c4"><tspan dir="ltr">D = ${smp.D.toFixed(2)} m</tspan> · <tspan dir="ltr">N = ${smp.N}</tspan> · <tspan dir="ltr">2N = ${2*smp.N}</tspan></text>
    <text x="352" y="92" font-size="9.5" fill="#8b96a1">${T("المواضع المسجلة ","POSITIONS RECORDED ")}${recCount}/2</text>
   </g>
   <g>
    <rect x="552" y="18" width="148" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="626" y="37" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1" fill="#9fb0bd">MARKER</text>
    <rect x="566" y="46" width="120" height="46" rx="6" fill="#0b1a21" stroke="#3c454f" stroke-width="1"/>
    <text x="618" y="79" text-anchor="middle" font-size="27" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${smp.marker.toFixed(1)}</text>
    <text x="678" y="79" text-anchor="end" font-size="10" fill="#9fb0bd">mm</text>
    <text x="626" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#f0b93e">TARGET m = ${smp.target==="L"?"−":"+"}${smp.N}</text>
    <text x="626" y="130" text-anchor="middle" font-size="8.8" fill="#8b96a1">LC = 0.5 mm</text>
   </g>
   <text x="40" y="154" font-size="10" fill="#aeb9c4">${T("السكة البصرية، منظر جانبي (التدريج بالسنتيمتر من لوحة الشق): اسحب الشاشة على السكة","OPTICAL RAIL, SIDE VIEW (cm scale from the slit plate): drag the screen along the rail")}</text>
   <g>
    <rect x="44" y="186" width="38" height="36" rx="7" fill="url(#slit2Steel)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="44" y="186" width="38" height="11" rx="7" fill="#ffffff" opacity=".18"/>
    ${filmScrew(50,192)}${filmScrew(76,192)}
    <circle cx="51" cy="214" r="2.6" fill="${col}" stroke="#0e1114" stroke-width="0.8"/>
    <rect x="82" y="199" width="7" height="10" fill="url(#slit2Steel)" stroke="#0e1114" stroke-width="0.8"/>
    <circle cx="92" cy="${beamY}" r="3" fill="${col}" stroke="#0e1114" stroke-width="0.9"/>
    <rect x="59" y="222" width="8" height="20" fill="url(#slit2Steel)" stroke="#0e1114" stroke-width="0.8"/>
    <text x="63" y="176" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("ليزر","laser")}</text>
    <line x1="92" y1="${beamY}" x2="167" y2="${beamY}" stroke="${col}" stroke-width="2.4" opacity="0.9"/>
    <polygon points="173,${beamY} ${scrX},${beamY-27} ${scrX},${beamY+27}" fill="${col}" opacity="0.05"/>
    <line x1="173" y1="${beamY}" x2="${scrX}" y2="${beamY-26}" stroke="${col}" stroke-width="1.3" opacity="0.32"/>
    <line x1="173" y1="${beamY}" x2="${scrX}" y2="${beamY}" stroke="${col}" stroke-width="1.3" opacity="0.48"/>
    <line x1="173" y1="${beamY}" x2="${scrX}" y2="${beamY+26}" stroke="${col}" stroke-width="1.3" opacity="0.32"/>
    <rect x="167" y="178" width="6" height="52" fill="url(#slit2Plate)" stroke="#0e1114" stroke-width="1.1"/>
    <rect x="167" y="${beamY-3}" width="6" height="6" fill="${col}" opacity="0.85"/>
    <rect x="169" y="230" width="4" height="14" fill="url(#slit2Steel)"/>
    <text x="170" y="160" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("الشق المزدوج","double slit")}</text>
    <text x="170" y="173" text-anchor="middle" font-size="9.5" fill="#aeb9c4" dir="ltr">d = ${smp.d.toFixed(2)} mm</text>
    <rect x="40" y="250" width="648" height="8" rx="2" fill="url(#slit2Rail)" stroke="#0e1114" stroke-width="0.9"/>
    ${cm}
    ${sel==="screen"?`<rect x="${(scrX-28).toFixed(1)}" y="146" width="56" height="112" fill="none" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.9"/>`:""}
    <rect x="${(scrX-6).toFixed(1)}" y="162" width="12" height="80" fill="url(#slit2Scr)" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="${(scrX-17).toFixed(1)}" y="242" width="34" height="9" rx="2" fill="url(#slit2Steel)" stroke="#0e1114" stroke-width="0.8"/>
    <text x="${scrX.toFixed(1)}" y="152" text-anchor="middle" font-size="10" fill="#aeb9c4">${T("الشاشة","screen")}</text>
    <text x="${scrX.toFixed(1)}" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f0b93e" dir="ltr">D = ${smp.D.toFixed(2)} m</text>
   </g>
   <text x="110" y="270" font-size="10" fill="#aeb9c4">${T("الشاشة من الأمام: اسحب علامة القياس، واضغط قوسًا لتحديد هدفه","SCREEN, FRONT VIEW: drag the marker, tap a bracket to select its target")}</text>
   <g>
    <rect x="110" y="280" width="500" height="96" fill="#0b1a21"/>
    ${fringes}
    ${bracket("L")}${bracket("R")}
    <rect x="110" y="280" width="500" height="96" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
    <rect x="110" y="382" width="500" height="18" fill="#242a31"/>
    ${ruler}
    <line x1="${mx.toFixed(1)}" y1="268" x2="${mx.toFixed(1)}" y2="406" stroke="#f0b93e" stroke-width="2"/>
    <polygon points="${mx.toFixed(1)},262 ${(mx-5).toFixed(1)},272 ${(mx+5).toFixed(1)},272" fill="#f0b93e"/>
    ${sel==="marker"?`<rect x="${(mx-10).toFixed(1)}" y="406" width="20" height="7" rx="3" fill="#f0b93e" opacity="0.9"/>`:""}
   </g>
   <g>
    <text x="40" y="446" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("مسطرة الشاشة مكبرة عند موضع العلامة · أصغر قسم ","SCREEN RULER, MAGNIFIED AT THE MARKER · LC ")}<tspan dir="ltr">0.5 mm</tspan></text>
    <rect x="32" y="452" width="656" height="44" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <line x1="40" y1="478" x2="680" y2="478" stroke="#4a545f" stroke-width="1.4"/>
    ${magTicks}
    <line x1="360" y1="456" x2="360" y2="492" stroke="#57c98a" stroke-width="1.8"/>
    <text x="360" y="493" text-anchor="middle" font-size="8.5" fill="#57c98a" font-family="ui-monospace,Menlo,Consolas,monospace">${smp.marker.toFixed(1)}</text>
   </g>`;
}
function buildSlit2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one session slit sample) into the samples
     shape: the old sample becomes the first sample and keeps
     its wavelength, separation, distance, spacing, order,
     marker, target and recorded positions. */
  if(!Array.isArray(b.samples)){
    const first={lam:b.lam,d:b.d,D:b.D,dy:b.dy,N:b.N,marker:b.marker||0,target:b.target||"L",recL:b.recL!=null?b.recL:null,recR:b.recR!=null?b.recR:null};
    const cs=slitCombos().filter(c=>!(c.lam===b.lam&&c.d===b.d));
    const mk=c=>({lam:c.lam,d:c.d,D:c.D,dy:c.dy,N:c.N,marker:0,target:"L",recL:null,recR:null});
    b.samples=[first,mk(cs[ri(0,cs.length-1)]),mk(cs[ri(0,cs.length-1)])];
    b.ix=0;b.tblOpen=false;b.sel="marker";
    delete b.tab;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="slitState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="slitScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منصة الشق المزدوج: اسحب علامة القياس بيدك على منظر الشاشة الأمامي، واضغط قوسي الهدفين لتحديد الهدف، واسحب الشاشة على السكة لتغيير بُعدها، واضغط العينات على الصينية لتبديلها، واستخدم الأسهم للتحريك","The double slit bench workspace: drag the measuring marker by hand on the front view of the screen, tap the two target brackets to select the target, drag the screen along the rail to change its distance, tap the samples on the tray to switch them, and use the arrow keys to move")}"><svg id="slit2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("سكة بصرية واقعية: ليزر وشق مزدوج وشاشة تنزلق على تدريج سنتيمتري يُقاس من لوحة الشق، وأسفلها منظر الشاشة الأمامي بنمط الأهداب وقوسين حول الهدبين الهدفين ومسطرة مليمترية وعلامة قياس متحركة وشريط مسطرة مكبر عند موضع العلامة، وصينية عليها ثلاث عينات شق مزدوج","A realistic optical rail: a laser, a double slit and a screen sliding on a centimetre scale measured from the slit plate, and below it the front view of the screen with the fringe pattern, brackets around the two target fringes, a millimetre ruler, a movable measuring marker and a magnified ruler strip at the marker position, and a tray with three double slit samples")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="slitTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="slitRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="slitHint"></p>
   <div id="slitTblPanel" style="display:none"></div>
   <div id="slitData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#slitHint");
  const svg=q("#slit2Svg");
  const smp=()=>slit2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=slit2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=slitExtract(sm);
    const done=b.samples.filter(s2=>slitExtract(s2).ok).length;
    const recCount=(sm.recL!=null?1:0)+(sm.recR!=null?1:0);
    const tb=q("#slitTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+recCount+")";
    const rb=q("#slitRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل موضع هذا الهدف (موضع العلامة الواقف الآن)","Record this target position (the standing marker position)");
    const stx=q("#slitState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same slitExtract as before. The true
           wavelength of the sample stays unnamed, exactly as the
           bench keeps it. */
        let step45,rec45,nxt45;
        const id45=T("عينة شق فاصله d = ","slit sample of d = ")+sm.d.toFixed(2)+T(" mm ("," mm (")+(b.ix+1)+"/3)"+T(" عند D = "," at D = ")+sm.D.toFixed(2)+" m";
        rec45=T("اتسجل: الأيسر ","Recorded: left ")+(sm.recL==null?T("لسه","not yet"):sm.recL.toFixed(1)+" mm")+T(" · الأيمن "," · right ")+(sm.recR==null?T("لسه","not yet"):sm.recR.toFixed(1)+" mm")+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        if(ex.ok){
          step45=T("الخطوة: ","Step: ")+id45+T(": موضعا الهدفين مسجلان والامتداد مكتمل والاستخراج مفتوح.",": both target positions are recorded, the span is complete and the extraction is open.");
          nxt45=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else{
          step45=T("الخطوة: ","Step: ")+id45+T("، امتدادها من −"," , its span from −")+sm.N+T(" إلى +"," to +")+sm.N+T(": الهدف المحدد "," : the selected target is the ")+(sm.target==="L"?T("الأيسر","left one"):T("الأيمن","right one"))+T(" والعلامة عند "," and the marker stands at ")+sm.marker.toFixed(1)+" mm.";
          nxt45=recCount===0
            ?T("اسحب العلامة إلى مركز الهدب الساطع داخل قوس الهدف المحدد وسجّل موضعه.","Drag the marker to the centre of the bright fringe inside the bracket of the selected target and record its position.")
            :T("سجّل الهدف الناقص عند البُعد نفسه ليكتمل الامتداد، وتذكّر أن تغيير البُعد يمسح الموضعين.","Record the missing target at the same distance to complete the span, and remember that changing the distance clears both positions.");
        }
        stx.textContent=step45+"\n"+rec45+"\n"+T("اللي جاي: ","Next: ")+nxt45;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSlit2Data(session);};
  session._slitPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp();
    hint.textContent=T("انتقلت إلى عينة شق مزدوج فاصله "+sm.d.toFixed(2)+" mm: مواضعها ورسمها واستخراجها محفوظة كما تركتها عند بُعد "+sm.D.toFixed(2)+" m. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to the double slit sample of separation "+sm.d.toFixed(2)+" mm: its positions, graph and extraction are preserved exactly as you left them at the distance "+sm.D.toFixed(2)+" m. The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#slitTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#slitTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A tap on a tray sample or on a
     target bracket acts at pointerdown itself. Drag state is
     tracked by pointerId and cleared on that pointer's
     pointerup or pointercancel; a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const applyScreenX=(sm,x)=>{
    const stops=slitStops(sm.lam,sm.d);
    const nd=Math.max(stops[0],Math.min(stops[stops.length-1],Math.round(((x-SLIT2.slitX)/(100*SLIT2.pxCm))*10)/10));
    const msg=slit2SetD(sm,nd);
    if(msg)hint.textContent=msg;
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=20&&p.x<=328&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      if(row!==b.ix)fitSample(row);
      return;
    }
    const scrX=slit2ScrX(sm.D);
    if(p.x>=scrX-30&&p.x<=scrX+30&&p.y>=144&&p.y<=256){
      /* Both drags keep their grab offset, so grabbing away from
         the standing position never snaps the value (Round 5 drag
         audit); the marker's target pick at the press is unchanged. */
      drag={role:"screen",pid:e.pointerId,off:p.x-scrX};
      b.sel="screen";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=100&&p.x<=620&&p.y>=256&&p.y<=424){
      drag={role:"marker",pid:e.pointerId,off:p.x-(SLIT2.cxS+sm.marker*SLIT2.pxMm)};
      b.sel="marker";
      const hw=slit2BracketHW(sm)+10;
      if(Math.abs(p.x-slit2Tx(sm,"L"))<=hw)sm.target="L";
      else if(Math.abs(p.x-slit2Tx(sm,"R"))<=hw)sm.target="R";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
    }
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup. The drag is tracked by pointerId
     (SWEEP FIX ROUND 8): moves from other pointers are ignored
     and a move never cancels the drag. */
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="marker"){
      const hw=slit2BracketHW(sm)+10;
      if(Math.abs(p.x-slit2Tx(sm,"L"))<=hw)sm.target="L";
      else if(Math.abs(p.x-slit2Tx(sm,"R"))<=hw)sm.target="R";
      sm.marker=slit2MarkerFromX(p.x-drag.off);
    }
    else applyScreenX(sm,p.x-drag.off);
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#slitScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const sm=smp();
    if(b.sel==="screen"){
      const stops=slitStops(sm.lam,sm.d);
      const nd=Math.max(stops[0],Math.min(stops[stops.length-1],Math.round((sm.D+(up?0.1:-0.1))*10)/10));
      const msg=slit2SetD(sm,nd);
      if(msg)hint.textContent=msg;
    }else{
      sm.marker=Math.max(-45,Math.min(45,Math.round((sm.marker+(up?0.5:-0.5))*2)/2));
    }
    paintAll();
  });
  q("#slitRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    if(sm.target==="L"){
      if(!(sm.marker<0)){hint.textContent=T("الهدف الأيسر يقع يسار الهدب المركزي: حرّك العلامة إلى اليسار من الصفر.","The left target sits to the left of the central fringe: move the marker to the left of zero.");return;}
      sm.recL=sm.marker;
    }else{
      if(!(sm.marker>0)){hint.textContent=T("الهدف الأيمن يقع يمين الهدب المركزي: حرّك العلامة إلى اليمين من الصفر.","The right target sits to the right of the central fringe: move the marker to the right of zero.");return;}
      sm.recR=sm.marker;
    }
    paintAll();
    /* Hand keyboard focus back to the scene after the record
       click (it lands on the record button), so the arrow keys
       keep stepping the marker without a re-click (Round 6 K7). */
    const sb=q("#slitScene");if(sb)sb.focus();
    const ex=slitExtract(sm);
    hint.textContent=ex.ok?T("سُجّل الموضع واكتمل الامتداد: استخراج هذه العينة مفتوح أسفل مساحة العمل.","Position recorded and the span is complete: the extraction of this sample is open below the workspace."):T("سُجّل الموضع. اختر الهدف الآخر بضغط قوسه في المشهد وحاذِ العلامة على مركزه وسجّله.","Position recorded. Choose the other target by tapping its bracket in the scene, align the marker on its centre, and record it.");
  };
  paintAll();
}
function paintSlit2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#slitTblPanel"),pD=stage.querySelector("#slitData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=slit2Smp(b);
  const ex=slitExtract(smp);
  const fmt=v=>v==null?T("غير مسجل بعد","not recorded yet"):v.toFixed(1);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة الشق المزدوج فاصله ","Table of the double slit sample of separation ")}<b dir="ltr">d = ${smp.d.toFixed(2)} mm</b>${T(" وشاشتها عند "," and its screen at ")}<b dir="ltr">D = ${smp.D.toFixed(2)} m</b>${T(". مسطرة الشاشة أصغر قسم فيها 1 مليمتر وتُقرأ المواضع لأقرب 0.5 مليمتر. كل موضع قرأته على المسطرة عند وقوف العلامة نفسه، والمواضع تنتمي إلى بُعدها: تغيير البعد يمسحها. والاستخراج يفتح حين يكتمل الامتداد بطرفيه."," . The screen ruler has a least count of 1 mm and positions are read to the nearest 0.5 mm. Every position is one you read on the ruler at the same standing position of the marker, and positions belong to their distance: changing the distance clears them. The extraction opens when the span is complete at both ends.")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("الهدف","Target")}</th><th>${T("رتبة الهدب m","Fringe order m")}</th><th>${T("الموضع على مسطرة الشاشة (mm)","Position on the screen ruler (mm)")}</th></tr></thead><tbody>
   <tr><td>${T("الهدب الأيسر","Left fringe")}</td><td dir="ltr">-${smp.N}</td><td dir="ltr">${fmt(smp.recL)}</td></tr>
   <tr><td>${T("الهدب الأيمن","Right fringe")}</td><td dir="ltr">+${smp.N}</td><td dir="ltr">${fmt(smp.recR)}</td></tr>
   </tbody></table>`;
  if((smp.recL!=null||smp.recR!=null)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="slitClearSmp" style="margin-top:8px;min-height:44px">${T("مسح موضعي هذه العينة والبدء من جديد","Clear the positions of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  const clrS=pT.querySelector("#slitClearSmp");
  if(clrS)clrS.onclick=()=>{smp.recL=null;smp.recR=null;if(session._slitPaint)session._slitPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("شق فاصله ","slit of separation ")}<span dir="ltr">d = ${smp.d.toFixed(2)} mm</span>${T(" : موضع الهدب على مسطرة الشاشة مقابل رتبته، وميل الخط هو تباعد الأهداب"," : fringe position on the screen ruler against its order, and the slope of the line is the fringe spacing")}</h3>`;
  if(!ex.ok){
    const miss=[];
    if(!ex.hasL)miss.push(T("موضع الهدف الأيسر (الرتبة −"+smp.N+")","the position of the left target (order −"+smp.N+")"));
    if(!ex.hasR)miss.push(T("موضع الهدف الأيمن (الرتبة +"+smp.N+")","the position of the right target (order +"+smp.N+")"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين يكتمل الامتداد. الناقص الآن: ","The graph and extraction unlock when the span is complete. Still missing: ")}${miss.join(T(" · "," · "))}${T(". الامتداد يحتاج طرفيه معًا: تباعد الأهداب هو ميل الخط المار بموضعيك على رسم الموضع مقابل الرتبة، وطرف واحد وحده لا يحدد أي ميل."," . The span needs both of its ends together: the fringe spacing is the slope of the line through your two positions on the graph of position against order, and one end alone fixes no slope.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  const pts=[{x:-smp.N,y:smp.recL},{x:smp.N,y:smp.recR}];
  const yLim=Math.ceil((Math.max(Math.abs(smp.recL),Math.abs(smp.recR))+6)/5)*5;
  out+=labPlot12(pts,{prefix:"slit2G",aria:T("رسم موضع الهدب على مسطرة الشاشة مقابل رتبته من موضعيك المسجلين مع خط أفضل مطابقة","Graph of fringe position on the screen ruler against its order, from your two recorded positions, with the best fit line"),xTitle:T("رتبة الهدب m","Fringe order m"),yTitle:T("الموضع على مسطرة الشاشة (mm)","Position on the screen ruler (mm)"),xMin:-(smp.N+2),xMax:smp.N+2,yMin:-yLim,yMax:yLim,fit:ex.fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("الامتداد المقاس عبر الهدفين","Measured span across the two targets")}</span><b dir="ltr">${ex.span.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة الميل: ميل خطك = (الموضع الأيمن − الموضع الأيسر) ÷ (الرتبة اليمنى − الرتبة اليسرى) = ","Slope step: the slope of your line = (right position − left position) / (right order − left order) = ")}<span dir="ltr">(${smp.recR.toFixed(1)} − (${smp.recL.toFixed(1)})) / (${smp.N} − (−${smp.N})) = ${ex.span.toFixed(1)} / ${2*smp.N}</span></span><b dir="ltr">${ex.fit.slope.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("تباعد أهدابك Δy (هو ميل خطك نفسه)","Your fringe spacing Δy (the slope of your line itself)")}</span><b dir="ltr">${ex.spacing.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("طولك الموجي من λ = Δy · d / D","Your wavelength from λ = Δy · d / D")}</span><b dir="ltr">${ex.lamH.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول لليزر","Accepted wavelength of the laser")}</span><b dir="ltr">${smp.lam} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${ex.pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="slitFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine45=b.samples.map((s2,i2)=>{
    const e2x=slitExtract(s2);
    return T("العينة ","Sample ")+(i2+1)+" ("+T("فاصل ","separation ")+s2.d.toFixed(2)+" mm): "+(e2x.ok?T("مكتملة","complete"):T("مواضع ","positions ")+((s2.recL!=null?1:0)+(s2.recR!=null?1:0))+"/2");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine45}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#slitFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:45,rows:[[-smp.N,smp.recL],[smp.N,smp.recR]],cols:{m:["رتبة الهدب m","Fringe order m"],y:["الموضع على مسطرة الشاشة (mm)","Position on the screen ruler (mm)"]},meta:{d:smp.d,D:smp.D,N:smp.N,span:+ex.span.toFixed(1),spacing:+ex.spacing.toFixed(3),lamExt:+ex.lamH.toFixed(0),lamAcc:smp.lam},graph:{pts:[[-smp.N,smp.recL],[smp.N,smp.recR]]},result:{sym:"λ",value:+ex.lamH.toFixed(0),unit:"nm",accepted:smp.lam,errPct:ex.pctErr}};}catch(e){}
    const explain=T(
      "قست طول موجة الليزر بنفسك من امتداد واحد طويل: سحبت علامة القياس بيدك وحاذيتها على مركز الهدب الساطع الذي يبعد "+AR(smp.N)+" رتب يسار المركز ثم مثيله يمين المركز على مسطرة الشاشة، فجاء الامتداد بينهما "+AR(ex.span.toFixed(1))+" مليمتر عبر "+AR(2*smp.N)+" تباعدًا، ورسم موضعيك مقابل الرتبة استقام على خط ميله "+AR(ex.spacing.toFixed(3))+" مليمتر لكل هدب، وهو تباعد أهدابك نفسه. ومن العلاقة λ = Δy d / D جاء طولك الموجي "+AR(ex.lamH.toFixed(0))+" نانومتر مقابل المقبول "+AR(smp.lam)+" نانومتر، بنسبة خطأ "+AR(ex.pctErr.toFixed(1))+"٪. الدرس: خطأ القراءة نصف المليمتر نفسه الذي كان سيفسد قياس تباعد واحد قُسم هنا على الامتداد كله، فكلما اتسع الامتداد بعدد الأهداب صغُر أثر خطأ القراءة الواحد.",
      "You measured the wavelength of the laser yourself from one long span: you dragged the measuring marker by your hand and aligned it on the centre of the bright fringe of order "+(-smp.N)+" and then of order +"+smp.N+" on the screen ruler, and the span between them came out as "+ex.span.toFixed(1)+" mm across "+(2*smp.N)+" spacings, and the graph of your two positions against order straightened onto a line whose slope is "+ex.spacing.toFixed(3)+" mm per fringe, which is your fringe spacing itself. From lambda = delta y d / D your wavelength came out as "+ex.lamH.toFixed(0)+" nm against the accepted "+smp.lam+" nm, a percentage error of "+ex.pctErr.toFixed(1)+"%. The lesson: the same half millimetre reading error that would have ruined a single spacing measurement is divided here by the whole span, so the wider the span in fringes, the smaller the effect of one reading error.");
    completeExp(session.exp,ex.score,explain);
    if(session._slitPaint)session._slitPaint();
  };
}

/* ---------- Exp 45 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[45]=buildSlit2Bench;
window.ORB_LAB_45={meta:{id:45,engine:"1.0"},
  mount:function(session){return buildSlit2Bench(session);},
  paintData:function(session){return paintSlit2Data(session);},
  extract:slitExtract,scene:slit2SceneInner,smp:slit2Smp,
  combos:slitCombos,SLIT:LAB_SLIT};
