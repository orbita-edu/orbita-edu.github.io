/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 32 (wedge film:
   thickness from interference fringes). This file is the bench
   code that used to live inline in index.html, MOVED here
   unchanged (same constants, generators, gates, tolerances,
   scoring and extraction) and loaded on demand by the small
   loader in index.html the first time a learner enters
   Experiment 32; it is cached by the browser after that first
   load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[32] = buildWedge2Bench) and publishes
   window.ORB_LAB_32 = { meta: { id: 32, engine: "1.0" }, mount,
   paintData, extract, scene, smp, combos, WEDGE }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85 and 31 splits: the
   LAB_DEFS[32] descriptor (its init runs only through
   startBenchLab, which the loader wraps, so LAB_WEDGE and
   wedgeCombos exist by the time it runs), the theory, quiz and
   numeric content for experiment 32, and the fs32 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards, exactly as the fs83, fs62, fs40, fs86,
   fs84, fs85 and fs31 shells read their modules' functions.
   The micrometer registry entry (LAB_INSTRUMENTS.micrometer)
   also stays in index.html: it is platform registry data the
   bench reads at run time, not bench code. Shared-helper
   check: one helper this bench uses IS called directly by
   other experiments' benches, so it stays in index.html as a
   shared primitive: filmScrew, the screw glyph drawn by
   Experiment 31's film scenes, Experiment 45's slit scenes
   and their flagship rebuilds (and by later benches); this
   module's wedge scenes (wedgeSceneSVG and wedge2SceneInner)
   likewise read it at run time from the monolith global,
   exactly as the inline code did. No wedge helper (LAB_WEDGE,
   wedgeCombos, wedgeSceneSVG, wedgeSideSVG, buildWedgeBench,
   paintWedgeData, wedge2Smp, wedgeExtract, WEDGE2,
   wedge2HairX, wedge2PosFromX, wedge2MicroX, wedge2MicroFromX,
   WEDGE2KNOB, WEDGE2LIQCOL, wedge2SceneInner,
   buildWedge2Bench, paintWedge2Data) is called directly by
   any other experiment's bench; the only readers outside
   this module are Experiment 32's own LAB_DEFS[32] init
   (through the wrapped startBenchLab), its fs32 shell and
   its Orbi guidance blocks in index.html, at run time behind
   their typeof guards, so nothing else had to stay behind
   for other benches. Everything else the bench needs from
   the platform (T, AR, ri, labFit, labPlot12, feedbackBox,
   typesetInlineTex, completeExp, LAB_REPORT,
   LAB_INSTRUMENTS, the session object) is likewise read at
   run time from the same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 32 constants and helpers ---------- */
const LAB_WEDGE={lam:550,
  liquids:[{ar:"ماء",en:"Water",n:1.33},{ar:"محلول سكري",en:"Sugar solution",n:1.40},{ar:"جليسرول",en:"Glycerol",n:1.47}],
  Ls:[80,90,100],tEnds:[0.02,0.03]};
function wedgeCombos(){
  const out=[];
  LAB_WEDGE.liquids.forEach((lq,li)=>{LAB_WEDGE.Ls.forEach(L=>{LAB_WEDGE.tEnds.forEach(te=>{
    const beta=5.5e-4*L/(2*lq.n*te);
    if(beta>=0.55)out.push({liq:li,L:L,tEnd:te,beta:beta});
  });});});
  return out;
}
function wedgeSceneSVG(b){
  const pxMm=320/30,x0=20,shut=!!b.shut;
  let fringes="";
  if(!shut)for(let j=0;j*b.beta<=30;j++){
    const x=x0+j*b.beta*pxMm;
    fringes+=`<rect x="${x.toFixed(1)}" y="64" width="${(b.beta*pxMm).toFixed(1)}" height="92" fill="hsl(${(j*53)%360} 70% 55%)" opacity="0.10"/>`;
    fringes+=`<rect x="${(x-0.9).toFixed(1)}" y="64" width="1.8" height="92" fill="#000" opacity="0.30"/>`;
  }
  let ticks="";
  for(let v=0;v<=300;v++){
    const x=x0+v*pxMm/10;
    const h=v%50===0?13:(v%10===0?9:(v%5===0?6:3.5));
    ticks+=`<line x1="${x.toFixed(1)}" y1="198" x2="${x.toFixed(1)}" y2="${198+h}" stroke="var(--muted)" stroke-width="${v%10===0?1:0.6}" opacity="${v%10===0?0.9:0.5}"/>`;
    if(v%50===0)ticks+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="226" text-anchor="middle">${v/10}</text>`;
  }
  const cx=x0+b.pos*pxMm;
  const blade=shut?{x:86,y:38}:{x:97,y:24};
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${T("منصة غشاء إسفيني من الأعلى: مصباح ضوء أبيض بمصراع، ولوحان زجاجيان بينهما الغشاء وأهدابه الداكنة، ومسطرة متنقلة بعربة وشعيرة تصويب وتدريج مليمتري أسفلها","A wedge film bench from above: a white light lamp with a shutter, two glass plates holding the film with its dark fringes, and a travelling scale with a carriage, a crosshair and a millimetre scale beneath it")}">
   <rect class="b13-bench" x="0" y="252" width="360" height="9"/>
   <rect class="b13-benchfront" x="0" y="261" width="360" height="39"/>
   <g>
     <rect class="b13-body" x="14" y="10" width="118" height="36" rx="7"/>
     <rect class="b13-shade" x="14" y="10" width="118" height="11" rx="7"/>
     ${filmScrew(23,17)}${filmScrew(123,17)}
     <rect x="30" y="26" width="52" height="13" rx="3" fill="#0b1a21" stroke="var(--ink)" stroke-width="1"/>
     <rect x="33" y="29" width="46" height="7" rx="2" fill="${shut?"#3a3f45":"#fff7d6"}" opacity="${shut?0.5:0.95}"/>
     <circle cx="93" cy="32" r="3" fill="${shut?"#d64545":"#2fbf71"}" stroke="var(--ink)" stroke-width="0.8"/>
     <line x1="86" y1="24" x2="${blade.x}" y2="${blade.y}" stroke="var(--ink)" stroke-width="2"/>
     <circle cx="${blade.x}" cy="${blade.y}" r="5.5" fill="#2b3138" stroke="var(--ink)" stroke-width="1.1"/>
     <text class="ins-num-sm" x="73" y="58" text-anchor="middle">${T("مصباح ضوء أبيض بمصراع","white light lamp with shutter")}</text>
   </g>
   <rect x="188" y="12" width="158" height="36" rx="6" fill="#0b1a21"/>
   <text x="267" y="28" text-anchor="middle" style="fill:#9fd8bb;font-size:9px;font-weight:700">CROSSHAIR</text>
   <text x="267" y="43" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:15px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.pos.toFixed(1)} mm</text>
   ${shut?"":`<polygon points="36,48 150,48 168,64 24,64" fill="#fff7d6" opacity="0.20"/><polygon points="60,48 126,48 138,64 52,64" fill="#fff7d6" opacity="0.22"/>`}
   <rect class="b13-body" x="13" y="59" width="334" height="102" rx="5"/>
   <rect x="${x0}" y="64" width="320" height="92" fill="rgba(125,211,252,.14)" stroke="var(--ink)" stroke-width="1.4"/>
   ${fringes}
   ${shut?`<rect x="${x0}" y="64" width="320" height="92" fill="#0b1a21" opacity="0.34"/>`:`<polygon points="20,64 150,64 96,156 20,156" fill="#ffffff" opacity="0.07"/>`}
   <line x1="${x0}" y1="60" x2="${x0}" y2="160" stroke="var(--ink)" stroke-width="3"/>
   <text class="ins-num-sm" x="${x0+4}" y="56">${T("حافة الإسفين: السماكة صفر","wedge edge: zero thickness")}</text>
   ${filmScrew(340,66)}${filmScrew(340,152)}
   <text class="ins-num-sm" x="336" y="56" text-anchor="end">${shut?T("المصراع مغلق: لا أهداب","shutter closed: no fringes"):T("منظر علوي: أهداب داكنة","Top view: dark fringes")}</text>
   <line x1="14" y1="184" x2="346" y2="184" stroke="var(--muted)" stroke-width="2" opacity="0.55"/>
   <line x1="14" y1="188" x2="346" y2="188" stroke="var(--muted)" stroke-width="1" opacity="0.35"/>
   <rect class="b13-body" x="14" y="192" width="332" height="30" rx="4"/>
   ${ticks}
   <rect x="${(cx-13).toFixed(1)}" y="188" width="26" height="40" rx="4" fill="none" stroke="var(--amber)" stroke-width="1.4" opacity="0.85"/>
   <line x1="${cx.toFixed(1)}" y1="60" x2="${cx.toFixed(1)}" y2="196" stroke="var(--amber)" stroke-width="2"/>
   <circle cx="${cx.toFixed(1)}" cy="110" r="10" fill="none" stroke="var(--amber)" stroke-width="1.6"/>
   <polygon points="${cx.toFixed(1)},232 ${(cx-5).toFixed(1)},222 ${(cx+5).toFixed(1)},222" fill="var(--amber)"/>
   <line x1="${cx.toFixed(1)}" y1="228" x2="${cx.toFixed(1)}" y2="233" stroke="var(--amber)" stroke-width="2"/>
   <circle cx="${cx.toFixed(1)}" cy="240" r="7.5" class="ins-metal"/>
   <line x1="${(cx-4.5).toFixed(1)}" y1="240" x2="${(cx+4.5).toFixed(1)}" y2="240" stroke="var(--ink)" stroke-width="1.2"/>
   <text class="ins-lc" x="180" y="284" text-anchor="middle">${T("المسطرة المتنقلة: تدريج مليمتري، وتُقدَّر المواضع لأقرب 0.1 mm","Travelling scale: millimetre graduations, positions estimated to 0.1 mm")}</text>
  </svg>`;
}
function wedgeSideSVG(b){
  return `<svg viewBox="0 0 360 200" role="img" aria-label="${T("منظر جانبي للوحين الزجاجيين: يلتقيان عند الحافة ويفصل بينهما عند الطرف الفاصل الذي يقيسه الميكرومتر","A side view of the two glass plates: they meet at the edge and are held apart at the end by the spacer the micrometer measures")}">
   <text class="ins-num-sm" x="30" y="26">${T("منظر جانبي (زاوية الإسفين مكبّرة جدًا للتوضيح)","Side view (the wedge angle is greatly exaggerated for clarity)")}</text>
   <polygon points="30,52 330,52 330,62 30,62" class="ins-glass"/>
   <polygon points="30,62 330,54 330,66 30,74" class="ins-glass"/>
   <polygon points="30,63 330,58 330,64 30,72" fill="var(--amber)" opacity="0.38"/>
   <line x1="36" y1="56" x2="322" y2="56" stroke="#ffffff" stroke-width="1.6" opacity="0.35"/>
   <rect class="ins-obj" x="319" y="53" width="9" height="11"/>
   <line x1="321.5" y1="54" x2="321.5" y2="63" stroke="var(--ink)" stroke-width="0.8" opacity="0.6"/>
   <line x1="325.5" y1="54" x2="325.5" y2="63" stroke="var(--ink)" stroke-width="0.8" opacity="0.6"/>
   <text class="ins-num-sm" x="327" y="46" text-anchor="end">${T("الفاصل: سماكته على الميكرومتر","spacer: its thickness is on the micrometer")}</text>
   <line x1="30" y1="98" x2="330" y2="98" class="ins-datum"/>
   <line x1="30" y1="92" x2="30" y2="104" class="ins-datum"/>
   <line x1="330" y1="92" x2="330" y2="104" class="ins-datum"/>
   <text class="ins-num" x="180" y="118" text-anchor="middle" dir="ltr">L = ${b.L} mm</text>
   <text class="ins-num-sm" x="180" y="140" text-anchor="middle">${T("من حافة الإسفين إلى الفاصل","from the wedge edge to the spacer")}</text>
   <text class="ins-num-sm" x="180" y="176" text-anchor="middle">${T("زاوية الإسفين = سماكة الطرف ÷ طول القاعدة","wedge angle = end thickness / base length")}</text>
  </svg>`;
}
function buildWedgeBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 8px">${T("غشاء إسفيني من ","A wedge film of ")}<b>${LANG==="en"?b.liq.en:b.liq.ar}</b>${T("، معامل انكساره المعلن "," , with the stated refractive index ")}<b dir="ltr">n = ${b.liq.n.toFixed(2)}</b>${T("، محصور بين لوحين زجاجيين تحت ضوء أبيض طوله الموجي الغالب المعلن "," , held between two glass plates under white light of the stated dominant wavelength ")}<b dir="ltr">λ = 550 nm</b>${T(". طول قاعدة الإسفين المعلن من الحافة إلى الفاصل الطرفي "," . The stated base length of the wedge, from the edge to the end spacer, is ")}<b dir="ltr">L = ${b.L} mm</b>${T("، وستُطلب سماكة الغشاء عند مسافة معلنة من الحافة قدرها "," , and your film thickness will be asked at the stated distance of ")}<b dir="ltr">${b.xs} mm</b>${T(" من الحافة. زاوية الإسفين نفسها مخفية حتى الاستخراج.", " from the edge. The wedge angle itself stays hidden until the extraction.")}${T(" وعلى مصباح الضوء الأبيض مصراع: حين يُغلق تنقطع الإضاءة كلها، فتختفي الأهداب وعصابات الألوان من المشهد، ولا يُقبل تسجيل أي هدب وهو مغلق.", " The white light lamp carries a shutter: when it is closed the illumination is cut entirely, the fringes and colour bands leave the scene, and no fringe is accepted while it is closed.")}</p>
   <div class="lab-scene" id="wedgeScene" dir="ltr"></div>
   <button class="btn ghost block" id="wedgeShutter" style="margin-top:10px;min-height:48px"></button>
   <label class="fldlbl" for="wedgeCtl">${T("شعيرة المسطرة المتنقلة (اقرأ موضعها في نافذة القراءة في المشهد، لأقرب 0.1 mm)","Travelling scale crosshair (read its position in the readout window in the scene, to 0.1 mm)")}</label>
   <input type="range" id="wedgeCtl" min="0" max="30" step="0.1" value="${b.pos}">
   <button class="btn amber block" id="wedgeRecord" style="margin-top:10px;min-height:52px">${T("تسجيل هذا الهدب","Record this fringe")}</button>
   <p class="small lab-hint" id="wedgeHint"></p>
   <div class="lab-duo">
     <div id="wedgeMicro"></div>
     <div id="wedgeSide"></div>
   </div>
   <div class="lab-fields">
     <div class="lab-field"><label class="fldlbl" for="wedgeInMicro">${T("قراءتك على الميكرومتر: سماكة طرف الإسفين","Your micrometer reading: the end thickness of the wedge")}</label><div style="display:flex;gap:8px;align-items:center"><input class="lab-read-input" id="wedgeInMicro" type="text" inputmode="decimal" dir="ltr" autocomplete="off"><span class="lab-unit">mm</span></div></div>
   </div>
   <div id="wedgeData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#wedgeHint");
  const paint=()=>{
    const sc=q("#wedgeScene"),mi=q("#wedgeMicro"),sd=q("#wedgeSide"),sh=q("#wedgeShutter");
    if(sc)sc.innerHTML=wedgeSceneSVG(b);
    if(mi)mi.innerHTML=LAB_INSTRUMENTS.micrometer(b.tEnd);
    if(sd)sd.innerHTML=wedgeSideSVG(b);
    if(sh)sh.textContent=T("مصراع مصباح الضوء الأبيض: ","White light lamp shutter: ")+(b.shut?T("مغلق","CLOSED"):T("مفتوح","OPEN"))+T(" (اضغط للتبديل)"," (tap to toggle)");
  };
  paint();paintWedgeData(session);
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#wedgeShutter").onclick=()=>{
    b.shut=!b.shut;paint();
    hint.textContent=b.shut?T("أُغلق مصراع المصباح: انقطعت الإضاءة عن الغشاء، فاختفت الأهداب من المشهد، والتسجيل متوقف حتى تفتحه.","The lamp shutter is closed: the illumination is cut from the film, the fringes have left the scene, and recording is paused until you open it."):T("فُتح مصراع المصباح: عادت الإضاءة إلى الغشاء وظهرت الأهداب من جديد.","The lamp shutter is open: the illumination is back on the film and the fringes are showing again.");
  };
  const ctl=q("#wedgeCtl");
  ctl.addEventListener("input",()=>{b.pos=Math.round((+ctl.value)*10)/10;const sc=q("#wedgeScene");if(sc)sc.innerHTML=wedgeSceneSVG(b);});
  q("#wedgeInMicro").addEventListener("input",()=>paintWedgeData(session));
  q("#wedgeRecord").onclick=()=>{
    if(b.shut){hint.textContent=T("مصراع المصباح مغلق: لا أهداب تُرى لأنه لا ضوء يصل إلى الغشاء. افتح مصراع المصباح أولًا ثم سجّل.","The lamp shutter is closed: no fringes can be seen because no light reaches the film. Open the lamp shutter first, then record.");return;}
    const last=session.rows.length?session.rows[session.rows.length-1].x:-Infinity;
    if(!(b.pos>last)){hint.textContent=T("شعيرة التصويب ليست بعد موضع آخر هدب سجّلته: حرّكها إلى الهدب الداكن التالي بالترتيب ثم سجّل.","The crosshair is not past the last fringe you recorded: move it to the next dark fringe in order, then record.");return;}
    if(session.rows.length>=14){hint.textContent=T("سجّلت أهدابًا كافية: أكمل قراءة الميكرومتر وانزل إلى الاستخراج.","You have recorded enough fringes: complete the micrometer reading and go down to the extraction.");return;}
    session.rows.push({k:session.rows.length,x:Math.round(b.pos*10)/10});
    paintWedgeData(session);
    hint.textContent=T("سُجّل الهدب في الجدول. حرّك الشعيرة إلى الهدب الداكن التالي وسجّله.","Fringe recorded in the table. Move the crosshair to the next dark fringe and record it.");
  };
}
function paintWedgeData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#wedgeData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  const microEl=stage.querySelector("#wedgeInMicro");
  /* The typed micrometer reading is rounded to the micrometer's own
     0.01 mm least count before any use, so the number the extraction
     works on is a number the instrument can actually show. */
  const microRaw=microEl?parseReading(microEl.value):NaN;
  const microR=isNaN(microRaw)?NaN:Math.round(microRaw*100)/100;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>${T("رقم الهدب","Fringe number")}</th><th>${T("موضعه على المسطرة المتنقلة (mm)","Its position on the travelling scale (mm)")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${(+r.x).toFixed(1)}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  const hasMicro=!isNaN(microR)&&microR>0&&microR<=0.5;
  const unlocked=rows.length>=6&&hasMicro;
  if(rows.length>=2){
    const fit0=labFit(rows,"k","x");
    if(fit0)html+=labPlot12(rows.map(r=>({x:r.k+1,y:r.x})),{prefix:"wedgePX",aria:T("رسم مواضع الأهداب مقابل رقم الهدب من قراءاتك","Graph of fringe positions against fringe number from your readings"),xTitle:T("رقم الهدب","Fringe number"),yTitle:T("الموضع (mm)","Position (mm)"),zeroX:true,zeroY:true,fit:{slope:fit0.slope,inter:fit0.inter},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  }
  if(!unlocked){
    const miss=[];
    if(rows.length<6)miss.push(T("أهداب مسجلة: "+AR(rows.length)+" من "+AR(6),"recorded fringes: "+rows.length+" of 6"));
    if(!hasMicro)miss.push(T("قراءة الميكرومتر لسماكة الطرف","the micrometer reading of the end thickness"));
    html+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل البيانات. الناقص الآن: ","The extraction unlocks when the data is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    wrap.innerHTML=html;
  }else{
    const fit=labFit(rows,"k","x");
    if(!fit||!(fit.slope>0)){
      html+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خط استخراج صالحًا. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable extraction line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const betaH=fit.slope;
      const alphaF=5.5e-4/(2*b.liq.n*betaH);
      const alphaM=microR/b.L;
      const diffPct=Math.abs(alphaF-alphaM)/alphaM*100;
      const orderS=b.xs/betaH;
      const tS=alphaF*b.xs*1000, tAcc=b.alpha*b.xs*1000;
      const tErr=Math.abs(tS-tAcc)/tAcc*100;
      const score=Math.max(0,Math.min(100,Math.round(100-(diffPct+tErr)/2)));
      html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("تباعد أهدابك من ميل خط أفضل مطابقة","Your fringe spacing from the best fit slope")}</span><b dir="ltr">β = ${betaH.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("زاوية إسفينك من الأهداب","Your wedge angle from the fringes")}</span><b dir="ltr">${(alphaF*1e4).toFixed(2)} ×10⁻⁴ rad</b></div>
     <div class="lab-xrow"><span>${T("زاوية الإسفين من الميكرومتر (قراءتك ÷ طول القاعدة)","Wedge angle from the micrometer (your reading / base length)")}</span><b dir="ltr">${(alphaM*1e4).toFixed(2)} ×10⁻⁴ rad</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق بين الزاويتين","Percentage difference between the two angles")}</span><b dir="ltr">${diffPct.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("رتبة الهدب عند المسافة المعلنة من الحافة، من تباعدك","Fringe order at the stated distance from the edge, from your spacing")}</span><b dir="ltr">${orderS.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("سماكة غشائك عند تلك المسافة","Your film thickness at that distance")}</span><b dir="ltr">${tS.toFixed(2)} µm</b></div>
     <div class="lab-xrow"><span>${T("السماكة المقبولة عند تلك المسافة","Accepted thickness at that distance")}</span><b dir="ltr">${tAcc.toFixed(2)} µm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ السماكة","Percentage error of the thickness")}</span><b dir="ltr">${tErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="wedgeFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#wedgeFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "قست غشاء إسفينيًا بنفسك: حاذيت شعيرة المسطرة المتنقلة على "+AR(rows.length)+" هدبًا داكنًا متتاليًا وقرأت مواضعها لأقرب 0.1 مليمتر، فجاء تباعد أهدابك من ميل خط أفضل مطابقة "+AR(betaH.toFixed(3))+" مليمتر، وزاوية إسفينك منه "+AR((alphaF*1e4).toFixed(2))+" في 10 أس سالب 4 راديان. وقرأت سماكة طرف الإسفين على الميكرومتر فجاءت زاويتها "+AR((alphaM*1e4).toFixed(2))+" في 10 أس سالب 4 راديان، بنسبة فرق "+AR(diffPct.toFixed(1))+"٪ بين قياسين مستقلين للزاوية نفسها. وعند المسافة المعلنة من الحافة جاءت سماكة غشائك "+AR(tS.toFixed(2))+" ميكرومتر مقابل المقبولة "+AR(tAcc.toFixed(2))+" ميكرومتر، بنسبة خطأ "+AR(tErr.toFixed(1))+"٪. الدرس: إسفين منتظم يعطي أهدابًا متساوية التباعد لأن سماكته تنمو بخط مستقيم، واتفاق طريقتين مختلفتين على زاوية واحدة هو أقوى فحص لصدق القياس.",
          "You measured a wedge film yourself: you aligned the travelling scale crosshair on "+rows.length+" successive dark fringes and read their positions to 0.1 mm, and your fringe spacing from the best fit slope came out as "+betaH.toFixed(3)+" mm, giving your wedge angle of "+(alphaF*1e4).toFixed(2)+" x10^-4 rad. You read the end thickness of the wedge on the micrometer, whose angle came out as "+(alphaM*1e4).toFixed(2)+" x10^-4 rad, a percentage difference of "+diffPct.toFixed(1)+"% between two independent measurements of the same angle. At the stated distance from the edge your film thickness came out as "+tS.toFixed(2)+" micrometres against the accepted "+tAcc.toFixed(2)+" micrometres, a percentage error of "+tErr.toFixed(1)+"%. The lesson: a uniform wedge gives equally spaced fringes because its thickness grows in a straight line, and the agreement of two different methods on one angle is the strongest check on a measurement.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);session.rows.forEach((r,j)=>{r.k=j;});paintWedgeData(session);};});
}

/* ---------- Exp 32 flagship helpers ---------- */
function wedge2Smp(b){return b.samples[b.ix];}
/* The shipped extraction of Exp 32, pure: the fringe spacing
   is the least squares slope of the recorded positions
   against their sequence index; the fringe wedge angle comes
   from beta = lambda / (2 n alpha) at the stated dominant
   wavelength 550 nm; the micrometer wedge angle is the fixed
   micrometer reading over the stated base length; the score
   is the shipped mean of the angle difference and the
   thickness error. The gates are the shipped ones: at least
   six recorded fringes and a fixed micrometer reading in
   (0, 0.5] mm. Every field the state line or the panels read
   is always present. */
function wedgeExtract(smp){
  const rows=smp.rows;
  const hasMicro=smp.micro!=null&&smp.micro>0&&smp.micro<=0.5;
  const fit=rows.length>=2?labFit(rows,"k","x"):null;
  if(!(rows.length>=6&&hasMicro&&fit&&fit.slope>0)){
    return {ok:false,count:rows.length,hasMicro:hasMicro,fit:fit,betaH:0,alphaF:0,alphaM:0,diffPct:0,orderS:0,tS:0,tAcc:0,tErr:0,score:0};
  }
  const betaH=fit.slope;
  const alphaF=5.5e-4/(2*smp.liq.n*betaH);
  const alphaM=smp.micro/smp.L;
  const diffPct=Math.abs(alphaF-alphaM)/alphaM*100;
  const orderS=smp.xs/betaH;
  const tS=alphaF*smp.xs*1000,tAcc=smp.alpha*smp.xs*1000;
  const tErr=Math.abs(tS-tAcc)/tAcc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-(diffPct+tErr)/2)));
  return {ok:true,count:rows.length,hasMicro:true,fit:fit,betaH:betaH,alphaF:alphaF,alphaM:alphaM,diffPct:diffPct,orderS:orderS,tS:tS,tAcc:tAcc,tErr:tErr,score:score};
}
/* Scene geometry of the rebuilt Exp 32, shared by the
   drawing and the hit tests: the wedge field runs from
   x = 40 (the wedge edge, position 0) to x = 680 (position
   30 mm), and the micrometer reading strip runs from x = 396
   (0 mm) to x = 590 (0.50 mm). */
const WEDGE2={x0:40,pxMm:640/30};
function wedge2HairX(pos){return WEDGE2.x0+pos*WEDGE2.pxMm;}
function wedge2PosFromX(x){return Math.max(0,Math.min(30,Math.round((x-WEDGE2.x0)/WEDGE2.pxMm*10)/10));}
function wedge2MicroX(v){return 396+v/0.5*194;}
function wedge2MicroFromX(x){return Math.max(0,Math.min(0.5,Math.round((x-396)/194*50)/100));}
/* The shutter knob of the lamp, at a fixed position on the
   lamp housing: the scene draws it there and the bench hit
   tests taps there, one shared position. */
const WEDGE2KNOB={x:170,y:163};
const WEDGE2LIQCOL=["#7dd3fc","#f5c86e","#b79ced"];
/* ---------- Exp 32 flagship scene: a realistic wedge bench
   in a 720 x 500 workspace. The wedge plates seen from above
   carry the dark fringes of the sample at its own spacing;
   the travelling crosshair is dragged by hand in 0.1 mm
   steps across the printed millimetre scale, with a
   magnified scale strip along the bottom drawn at the
   standing position itself and a readout window at the top
   right. The micrometer closed on the end spacer is drawn
   under the film; the learner reads it by eye, drags the
   reading marker on the magnified micrometer strip to their
   reading, and taps the micrometer to fix it. The lamp
   shutter is tapped in the scene. The samples tray at the
   top left holds three wedge samples from the generator
   range, each keeping its own preserved table, graph and
   extraction. Every value in the scene comes from the sample
   state and wedgeExtract, the same source the extraction
   uses, at full precision. */
function wedge2SceneInner(b){
  const smp=wedge2Smp(b),rows=smp.rows;
  const ex=wedgeExtract(smp);
  const pos=smp.pos,shut=b.shut;
  const liqIx=LAB_WEDGE.liquids.indexOf(smp.liq);
  /* ----- samples tray (top left) ----- */
  let trayRows="";
  for(let s=0;s<3;s++){
    const sm=b.samples[s],ry=48+s*28,fitted=s===b.ix;
    const exS=wedgeExtract(sm);
    const stat=fitted?T("قيد القياس الآن","IN USE NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):T("صفوف ","ROWS ")+sm.rows.length;
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="40" cy="${ry+13}" r="9.5" fill="${WEDGE2LIQCOL[LAB_WEDGE.liquids.indexOf(sm.liq)]}" stroke="#14171b" stroke-width="1"/>
      <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#14171b">${s+1}</text>
      <rect x="56" y="${ry+3}" width="12" height="20" rx="3" fill="${WEDGE2LIQCOL[LAB_WEDGE.liquids.indexOf(sm.liq)]}" opacity="0.85" stroke="#0e1114" stroke-width="1"/>
      <text x="78" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4">${T(sm.liq.ar,sm.liq.en)}</text>
      <text x="196" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  /* ----- fringe field ----- */
  let fringes="";
  if(!shut)for(let j=0;j*smp.beta<=30;j++){
    const x=WEDGE2.x0+j*smp.beta*WEDGE2.pxMm;
    fringes+=`<rect x="${x.toFixed(1)}" y="202" width="${(smp.beta*WEDGE2.pxMm).toFixed(1)}" height="96" fill="hsl(${(j*53)%360} 70% 55%)" opacity="0.10"/>`;
    fringes+=`<rect x="${(x-0.9).toFixed(1)}" y="202" width="1.8" height="96" fill="#000" opacity="0.30"/>`;
  }
  /* ----- millimetre scale ----- */
  let scaleTicks="";
  for(let mm=0;mm<=30;mm++){
    const x=WEDGE2.x0+mm*WEDGE2.pxMm,maj=mm%5===0;
    scaleTicks+=`<line x1="${x.toFixed(1)}" y1="318" x2="${x.toFixed(1)}" y2="${318+(maj?12:7)}" stroke="#5b6672" stroke-width="${maj?1.1:0.7}"/>`;
    if(maj)scaleTicks+=`<text x="${x.toFixed(1)}" y="342" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${mm}</text>`;
  }
  const cx=wedge2HairX(pos);
  const knob=WEDGE2KNOB;
  /* ----- micrometer drawing (closed on the spacer) ----- */
  const cur=Math.round(smp.tEnd*100);
  let thim="";
  for(let o=-6;o<=6;o++){
    const d=((cur+o)%50+50)%50,y=400+o*2.6,len=d%5===0?20:12;
    thim+=`<line x1="159" y1="${y.toFixed(1)}" x2="${159+len}" y2="${y.toFixed(1)}" stroke="#2b3138" stroke-width="1"/>`;
    if(d%5===0)thim+=`<text x="186" y="${(y+3).toFixed(1)}" font-size="8" fill="#2b3138" font-family="ui-monospace,Menlo,Consolas,monospace">${d}</text>`;
  }
  /* ----- micrometer reading strip ----- */
  let stripTicks="";
  for(let v=0;v<=50;v++){
    const x=wedge2MicroX(v/100),is10=v%10===0,is5=v%5===0;
    stripTicks+=`<line x1="${x.toFixed(1)}" y1="414" x2="${x.toFixed(1)}" y2="${414-(is10?11:(is5?7:4))}" stroke="#aeb9c4" stroke-width="${is10?1:0.6}"/>`;
    if(is10)stripTicks+=`<text x="${x.toFixed(1)}" y="400" text-anchor="middle" font-size="7.5" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${(v/100).toFixed(2)}</text>`;
  }
  const mx=wedge2MicroX(smp.microPos);
  /* ----- magnified crosshair strip, drawn at the standing position ----- */
  let magTicks="";
  for(let k=-23;k<=23;k++){
    const v10=Math.round(pos*10)+k;if(v10<0||v10>300)continue;
    const v=v10/10,x=360+k*14,is5=v10%5===0;
    magTicks+=`<line x1="${x}" y1="478" x2="${x}" y2="${478-(is5?14:9)}" stroke="#aeb9c4" stroke-width="${is5?1.2:0.7}"/>`;
    if(is5)magTicks+=`<text x="${x}" y="462" text-anchor="middle" font-size="9" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v.toFixed(1)}</text>`;
  }
  const sel=b.sel||"hair";
  return `
   <defs>
    <linearGradient id="wedge2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="wedge2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#78828d"/><stop offset="1" stop-color="#59636e"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#wedge2Bg)"/>
   <rect x="0" y="430" width="720" height="70" fill="#22262c"/>
   <rect x="0" y="430" width="720" height="4" fill="#39414b"/>
   <g>
    <rect x="20" y="18" width="308" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="21" width="302" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="174" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("عينات الإسفين","WEDGE SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="340" y="18" width="200" height="82" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="352" y="38" font-size="10" font-weight="700" fill="#9fb0bd">${T("العينة قيد القياس","SAMPLE IN USE")}</text>
    <text x="352" y="58" font-size="11" font-weight="700" fill="#e8eef4">${T(smp.liq.ar,smp.liq.en)} · <tspan dir="ltr">n = ${smp.liq.n.toFixed(2)}</tspan></text>
    <text x="352" y="76" font-size="10.5" fill="#aeb9c4"><tspan dir="ltr">λ = 550 nm</tspan> · <tspan dir="ltr">L = ${smp.L} mm</tspan> · <tspan dir="ltr">x = ${smp.xs} mm</tspan></text>
    <text x="352" y="92" font-size="9.5" fill="#8b96a1">${T("صفوف ","ROWS ")}${rows.length}${T(" · الميكرومتر "," · MICROMETER ")}${smp.micro==null?T("غير مثبت","NOT FIXED"):smp.micro.toFixed(2)+" mm"}</text>
   </g>
   <g>
    <rect x="552" y="18" width="148" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="626" y="37" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1" fill="#9fb0bd">CROSSHAIR</text>
    <rect x="566" y="46" width="120" height="46" rx="6" fill="#0b1a21" stroke="#3c454f" stroke-width="1"/>
    <text x="618" y="79" text-anchor="middle" font-size="27" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${pos.toFixed(1)}</text>
    <text x="678" y="79" text-anchor="end" font-size="10" fill="#9fb0bd">mm</text>
    <circle cx="574" cy="110" r="4" fill="${shut?"#d64545":"#2fbf71"}" stroke="#0e1114" stroke-width="0.8"/>
    <text x="584" y="114" font-size="9.5" fill="#8b96a1">${shut?T("المصراع مغلق","SHUTTER CLOSED"):T("المصراع مفتوح","SHUTTER OPEN")}</text>
    <text x="626" y="130" text-anchor="middle" font-size="8.8" fill="#8b96a1">LC = 0.1 mm</text>
   </g>
   <g>
    <rect x="40" y="148" width="104" height="30" rx="7" fill="#20262d" stroke="#0e1114" stroke-width="1.3"/>
    <rect x="40" y="148" width="104" height="11" rx="7" fill="#39424c"/>
    ${filmScrew(49,155)}${filmScrew(135,155)}
    <rect x="52" y="160" width="46" height="11" rx="2" fill="${shut?"#3a3f45":"#fff7d6"}" opacity="${shut?0.5:0.95}"/>
    <circle cx="128" cy="165" r="3" fill="${shut?"#d64545":"#2fbf71"}" stroke="#0e1114" stroke-width="0.8"/>
    <line x1="144" y1="163" x2="${knob.x}" y2="${knob.y}" stroke="#0e1114" stroke-width="3"/>
    ${shut?`<line x1="${knob.x-9}" y1="${knob.y-9}" x2="${knob.x+9}" y2="${knob.y+9}" stroke="#dc2626" stroke-width="4"/><line x1="${knob.x-9}" y1="${knob.y+9}" x2="${knob.x+9}" y2="${knob.y-9}" stroke="#dc2626" stroke-width="4"/>`:`<rect x="${knob.x-4}" y="${knob.y-11}" width="8" height="22" rx="2" fill="#dc2626"/>`}
    <circle cx="${knob.x}" cy="${knob.y}" r="7" fill="#2b3138" stroke="#0e1114" stroke-width="1.2"/>
    <text x="40" y="192" font-size="9.5" fill="#aeb9c4">${T("مصباح ضوء أبيض بمصراع: اضغط مقبضه","white light lamp with shutter: tap its knob")}</text>
    ${shut?"":`<polygon points="52,178 132,178 214,196 40,196" fill="#fff7d6" opacity="0.14"/>`}
   </g>
   <g>
    <rect x="32" y="196" width="656" height="108" rx="5" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="40" y="202" width="640" height="96" fill="rgba(125,211,252,.10)" stroke="#0e1114" stroke-width="1.2"/>
    ${fringes}
    ${shut?`<rect x="40" y="202" width="640" height="96" fill="#0b1a21" opacity="0.34"/>`:`<polygon points="40,202 190,202 130,298 40,298" fill="#ffffff" opacity="0.06"/>`}
    <line x1="40" y1="198" x2="40" y2="302" stroke="#e8eef4" stroke-width="3"/>
    ${filmScrew(676,208)}${filmScrew(676,292)}
    <text x="48" y="218" font-size="9.5" fill="#dfe7ee">${T("حافة الإسفين: السماكة صفر","wedge edge: zero thickness")}</text>
    <text x="664" y="218" text-anchor="end" font-size="9.5" fill="#dfe7ee">${shut?T("المصراع مغلق: لا أهداب","shutter closed: no fringes"):T("منظر علوي: أهداب داكنة متوازية","top view: parallel dark fringes")}</text>
    <text x="664" y="290" text-anchor="end" font-size="9.5" fill="#dfe7ee">${T("طرف الفاصل","spacer end")}</text>
   </g>
   <g>
    <rect x="32" y="314" width="656" height="32" rx="4" fill="#242a31" stroke="#14171b" stroke-width="1.2"/>
    ${scaleTicks}
    <line x1="${cx.toFixed(1)}" y1="186" x2="${cx.toFixed(1)}" y2="314" stroke="#f0b93e" stroke-width="2"/>
    <circle cx="${cx.toFixed(1)}" cy="250" r="10" fill="none" stroke="#f0b93e" stroke-width="1.6"/>
    ${sel==="hair"?`<rect x="${(cx-18).toFixed(1)}" y="306" width="36" height="58" fill="none" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.9"/>`:""}
    <rect x="${(cx-13).toFixed(1)}" y="310" width="26" height="40" rx="4" fill="none" stroke="#f0b93e" stroke-width="1.4" opacity="0.9"/>
    <polygon points="${cx.toFixed(1)},308 ${(cx-5).toFixed(1)},318 ${(cx+5).toFixed(1)},318" fill="#f0b93e"/>
    <circle cx="${cx.toFixed(1)}" cy="357" r="7.5" fill="url(#wedge2Steel)" stroke="#0e1114" stroke-width="1.1"/>
    <line x1="${(cx-4.5).toFixed(1)}" y1="357" x2="${(cx+4.5).toFixed(1)}" y2="357" stroke="#0e1114" stroke-width="1.2"/>
   </g>
   <g>
    <text x="40" y="380" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("الميكرومتر مغلق على فاصل الطرف: اضغطه لتثبيت قراءتك","MICROMETER CLOSED ON THE END SPACER: TAP IT TO FIX YOUR READING")}</text>
    ${smp.micro!=null?`<text x="376" y="380" text-anchor="end" font-size="10" font-weight="700" fill="#57c98a" font-family="ui-monospace,Menlo,Consolas,monospace">✓ ${smp.micro.toFixed(2)} mm</text>`:""}
    <rect x="48" y="390" width="10" height="20" fill="url(#wedge2Steel)" stroke="#0e1114" stroke-width="1"/>
    <rect x="58" y="388" width="8" height="24" fill="#d9a441" stroke="#0e1114" stroke-width="1"/>
    <rect x="66" y="395" width="30" height="10" fill="url(#wedge2Steel)" stroke="#0e1114" stroke-width="0.8"/>
    <rect x="96" y="388" width="60" height="24" rx="3" fill="#39424c" stroke="#14171b" stroke-width="1.2"/>
    <line x1="100" y1="400" x2="156" y2="400" stroke="#aeb9c4" stroke-width="1"/>
    <line x1="150" y1="400" x2="150" y2="390" stroke="#aeb9c4" stroke-width="1.2"/>
    <text x="150" y="384" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">0</text>
    <rect x="156" y="384" width="170" height="32" rx="4" fill="url(#wedge2Steel)" stroke="#0e1114" stroke-width="1.2"/>
    <line x1="156" y1="400" x2="188" y2="400" stroke="#f0b93e" stroke-width="1.4" opacity="0.9"/>
    ${thim}
    <rect x="326" y="392" width="18" height="16" rx="3" fill="url(#wedge2Steel)" stroke="#0e1114" stroke-width="1"/>
    <line x1="331" y1="394" x2="331" y2="406" stroke="#0e1114" stroke-width="1"/>
    <line x1="336" y1="394" x2="336" y2="406" stroke="#0e1114" stroke-width="1"/>
    <text x="48" y="424" font-size="8.5" fill="#8b96a1">LC = 0.01 mm</text>
   </g>
   <g>
    <text x="392" y="380" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("علامة قراءتك: اسحبها إلى قراءتك","YOUR READING MARKER: DRAG IT TO YOUR READING")}</text>
    ${sel==="micro"?`<rect x="388" y="382" width="296" height="38" rx="6" fill="none" stroke="#57c98a" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.9"/>`:""}
    <rect x="392" y="388" width="198" height="26" rx="4" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    ${stripTicks}
    <rect x="598" y="388" width="86" height="26" rx="4" fill="#0b1a21" stroke="#3c454f" stroke-width="1"/>
    <text x="636" y="406" text-anchor="middle" font-size="15" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${smp.microPos.toFixed(2)}</text>
    <text x="678" y="406" text-anchor="end" font-size="8" fill="#9fb0bd">mm</text>
    <line x1="${mx.toFixed(1)}" y1="382" x2="${mx.toFixed(1)}" y2="420" stroke="#57c98a" stroke-width="2"/>
    <polygon points="${mx.toFixed(1)},421 ${(mx-5).toFixed(1)},429 ${(mx+5).toFixed(1)},429" fill="#57c98a"/>
   </g>
   <g>
    <text x="40" y="446" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("تدريج المسطرة مكبرًا عند موضع الوقوف · أصغر قسم ","TRAVELLING SCALE, MAGNIFIED AT THE STANDING POSITION · LC ")}<tspan dir="ltr">0.1 mm</tspan></text>
    <rect x="32" y="452" width="656" height="44" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <line x1="40" y1="478" x2="680" y2="478" stroke="#4a545f" stroke-width="1.4"/>
    ${magTicks}
    <line x1="360" y1="456" x2="360" y2="492" stroke="#57c98a" stroke-width="1.8"/>
    <text x="360" y="493" text-anchor="middle" font-size="8.5" fill="#57c98a" font-family="ui-monospace,Menlo,Consolas,monospace">${pos.toFixed(1)}</text>
   </g>`;
}
function buildWedge2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one session wedge, rows on the session) into
     the samples shape: the old wedge becomes the first sample
     and keeps its liquid, base length, end thickness, spacing,
     asked distance, crosshair position and recorded rows. */
  if(!Array.isArray(b.samples)){
    const first={liq:b.liq,L:b.L,tEnd:b.tEnd,beta:b.beta,alpha:b.alpha,xs:b.xs,pos:b.pos!=null?b.pos:2,rows:(session.rows||[]).map(r=>({k:r.k,x:r.x})),microPos:0,micro:null};
    const cs=wedgeCombos().filter(c=>!(LAB_WEDGE.liquids[c.liq]===b.liq&&c.L===b.L&&c.tEnd===b.tEnd));
    const mk=c=>({liq:LAB_WEDGE.liquids[c.liq],L:c.L,tEnd:c.tEnd,beta:c.beta,alpha:c.tEnd/c.L,xs:[15,20,25][ri(0,2)],pos:2,rows:[],microPos:0,micro:null});
    b.samples=[first,mk(cs[ri(0,cs.length-1)]),mk(cs[ri(0,cs.length-1)])];
    b.ix=0;b.tblOpen=false;b.shut=!!b.shut;b.sel="hair";
    session.rows=[];
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="wedgeState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="wedgeScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منصة الغشاء الإسفيني: اسحب شعيرة المسطرة المتنقلة بيدك لتحريكها بخطوات 0.1 مليمتر، واضغط مصراع المصباح ومقبض الميكرومتر والعينات في المشهد، واسحب علامة قراءة الميكرومتر إلى قراءتك، واستخدم الأسهم للتحريك الدقيق","The wedge film bench workspace: drag the travelling scale crosshair by hand to move it in steps of 0.1 mm, tap the lamp shutter, the micrometer and the samples in the scene, drag the micrometer reading marker to your reading, and use the arrow keys for fine movement")}"><svg id="wedge2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة غشاء إسفيني واقعية: مصباح ضوء أبيض بمصراع، ولوحان زجاجيان بينهما الغشاء وأهدابه الداكنة، ومسطرة متنقلة بشعيرة قابلة للسحب وتدريج مليمتري وتدريج مكبر عند موضع الوقوف، وميكرومتر مغلق على فاصل الطرف مع شريط قراءة مكبر، وصينية عليها ثلاث عينات إسفينية","A realistic wedge film bench: a white light lamp with a shutter, two glass plates holding the film with its dark fringes, a travelling scale with a draggable crosshair, a millimetre scale and a magnified scale at the standing position, a micrometer closed on the end spacer with a magnified reading strip, and a tray with three wedge samples")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="wedgeTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="wedgeRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="wedgeHint"></p>
   <div id="wedgeTblPanel" style="display:none"></div>
   <div id="wedgeData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#wedgeHint");
  const svg=q("#wedge2Svg");
  const smp=()=>wedge2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=wedge2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=wedgeExtract(sm);
    const done=b.samples.filter(s2=>wedgeExtract(s2).ok).length;
    const tb=q("#wedgeTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#wedgeRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل هذا الهدب (موضع الشعيرة الواقف الآن)","Record this fringe (the standing crosshair position)");
    const stx=q("#wedgeState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same wedgeExtract as before. The
           wedge angle and the accepted thickness stay unnamed,
           exactly as the bench keeps them. Exp 32's capture
           behaviour is untouched. */
        let step32,rec32,nxt32;
        if(b.shut){
          step32=T("الخطوة: عينة غشاء "+T(sm.liq.ar,sm.liq.en)+" الإسفيني ("+(b.ix+1)+"/3): مصراع المصباح مغلق ولا أهداب تُرى.","Step: wedge sample of "+T(sm.liq.ar,sm.liq.en)+" ("+(b.ix+1)+"/3): the lamp shutter is closed and no fringes can be seen.");
          rec32=T("اتسجل: أهداب ","Recorded: fringes ")+sm.rows.length+T(" · المطلوب 6 على الأقل · عينات مكتملة "," · at least 6 needed · completed samples ")+done+"/3.";
          nxt32=T("اضغط مقبض المصراع الأحمر في المشهد لفتحه وبدء القياس.","Tap the red shutter knob in the scene to open it and start measuring.");
        }else if(ex.ok){
          step32=T("الخطوة: عينة غشاء "+T(sm.liq.ar,sm.liq.en)+" الإسفيني ("+(b.ix+1)+"/3): بياناتها مكتملة واستخراجها مفتوح.","Step: wedge sample of "+T(sm.liq.ar,sm.liq.en)+" ("+(b.ix+1)+"/3): its data is complete and its extraction is open.");
          rec32=T("اتسجل: أهداب ","Recorded: fringes ")+sm.rows.length+T(" · الميكرومتر مثبت عند "," · micrometer fixed at ")+sm.micro.toFixed(2)+" mm"+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
          nxt32=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else{
          step32=T("الخطوة: عينة غشاء "+T(sm.liq.ar,sm.liq.en)+" الإسفيني ("+(b.ix+1)+"/3)، n = "+sm.liq.n.toFixed(2)+"، L = "+sm.L+" mm: الشعيرة عند "+sm.pos.toFixed(1)+" mm.","Step: wedge sample of "+T(sm.liq.ar,sm.liq.en)+" ("+(b.ix+1)+"/3), n = "+sm.liq.n.toFixed(2)+", L = "+sm.L+" mm: the crosshair stands at "+sm.pos.toFixed(1)+" mm.");
          rec32=T("اتسجل: أهداب ","Recorded: fringes ")+sm.rows.length+T(" · المطلوب 6 على الأقل · الميكرومتر "," · at least 6 needed · micrometer ")+(sm.micro==null?T("غير مثبت بعد","not fixed yet"):T("مثبت عند ","fixed at ")+sm.micro.toFixed(2)+" mm")+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
          nxt32=sm.rows.length<6?T("حاذِ الشعيرة على الهدب الداكن التالي بالترتيب وسجّله.","Align the crosshair on the next dark fringe in order and record it.")
            :T("اقرأ الميكرومتر المرسوم، واسحب علامة القراءة إلى قراءتك واضغط جسمه لتثبيتها.","Read the drawn micrometer, drag the reading marker to your reading and tap its body to fix it.");
        }
        stx.textContent=step32+"\n"+rec32+"\n"+T("اللي جاي: ","Next: ")+nxt32;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintWedge2Data(session);};
  session._wedgePaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp();
    hint.textContent=T("انتقلت إلى عينة غشاء "+T(sm.liq.ar,sm.liq.en)+": جدولها ورسمها واستخراجها محفوظة كما تركتها ("+sm.rows.length+" أهداب مسجلة). بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to the wedge sample of "+T(sm.liq.ar,sm.liq.en)+": its table, graph and extraction are preserved exactly as you left them ("+sm.rows.length+" recorded fringes). The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#wedgeTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#wedgeTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A tap on a tray sample, on the
     shutter knob or on the micrometer acts at pointerdown
     itself. Drag state is tracked by pointerId and cleared
     on that pointer's pointerup or pointercancel; a move
     never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    if(p.x>=20&&p.x<=328&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      if(row!==b.ix)fitSample(row);
      return;
    }
    if(p.x>=34&&p.x<=182&&p.y>=140&&p.y<=186){
      b.shut=!b.shut;paintAll();
      hint.textContent=b.shut?T("أُغلق مصراع المصباح: انقطعت الإضاءة عن الغشاء، فاختفت الأهداب من المشهد، والتسجيل متوقف حتى تفتحه.","The lamp shutter is closed: the illumination is cut from the film, the fringes have left the scene, and recording is paused until you open it."):T("فُتح مصراع المصباح: عادت الإضاءة إلى الغشاء وظهرت الأهداب من جديد.","The lamp shutter is open: the illumination is back on the film and the fringes are showing again.");
      return;
    }
    if(p.x>=34&&p.x<=380&&p.y>=360&&p.y<=428){
      if(!(sm.microPos>0)){hint.textContent=T("علامة القراءة واقفة عند الصفر: اسحبها أولًا على شريطها المكبر إلى القراءة التي قرأتها على الميكرومتر المرسوم، ثم اضغط الميكرومتر لتثبيتها.","The reading marker stands at zero: drag it first on its magnified strip to the reading you read on the drawn micrometer, then tap the micrometer to fix it.");return;}
      sm.micro=sm.microPos;paintAll();
      hint.textContent=T("ثُبّتت قراءة الميكرومتر عند "+sm.micro.toFixed(2)+" mm: هي القياس الثاني لزاوية الإسفين، بقسمتها على طول القاعدة "+sm.L+" mm. إن أردت تغييرها اسحب العلامة من جديد واضغط الميكرومتر مرة أخرى.","The micrometer reading is fixed at "+sm.micro.toFixed(2)+" mm: it is the second measurement of the wedge angle, divided by the base length of "+sm.L+" mm. To change it, drag the marker again and tap the micrometer once more.");
      return;
    }
    if(p.x>=384&&p.x<=690&&p.y>=360&&p.y<=428){
      /* Both drags keep their grab offset (via the shipped inverse
         maps), so grabbing the strip away from the standing marker
         never snaps the value (Round 5 drag audit). */
      drag={role:"micro",pid:e.pointerId,off:p.x-wedge2MicroX(sm.microPos)};
      b.sel="micro";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=30&&p.x<=690&&p.y>=140&&p.y<=360){
      drag={role:"hair",pid:e.pointerId,off:p.x-wedge2HairX(sm.pos)};
      b.sel="hair";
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
    if(drag.role==="hair")sm.pos=wedge2PosFromX(p.x-drag.off);
    else sm.microPos=wedge2MicroFromX(p.x-drag.off);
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
  const sceneBox=q("#wedgeScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const sm=smp();
    if(b.sel==="micro")sm.microPos=Math.max(0,Math.min(0.5,Math.round((sm.microPos+(up?0.01:-0.01))*100)/100));
    else sm.pos=Math.max(0,Math.min(30,Math.round((sm.pos+(up?0.1:-0.1))*10)/10));
    paintAll();
  });
  q("#wedgeRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    if(b.shut){hint.textContent=T("مصراع المصباح مغلق: لا أهداب تُرى لأنه لا ضوء يصل إلى الغشاء. افتح مصراع المصباح بضغط مقبضه في المشهد أولًا ثم سجّل.","The lamp shutter is closed: no fringes can be seen because no light reaches the film. Open the lamp shutter by tapping its knob in the scene first, then record.");return;}
    const last=sm.rows.length?sm.rows[sm.rows.length-1].x:-Infinity;
    if(!(sm.pos>last)){hint.textContent=T("شعيرة التصويب ليست بعد موضع آخر هدب سجّلته: حرّكها إلى الهدب الداكن التالي بالترتيب ثم سجّل.","The crosshair is not past the last fringe you recorded: move it to the next dark fringe in order, then record.");return;}
    if(sm.rows.length>=14){hint.textContent=T("سجّلت أهدابًا كافية: أكمل قراءة الميكرومتر وانزل إلى الاستخراج.","You have recorded enough fringes: complete the micrometer reading and go down to the extraction.");return;}
    sm.rows.push({k:sm.rows.length,x:Math.round(sm.pos*10)/10});
    const ex=wedgeExtract(sm);
    hint.textContent=T("سُجّل الهدب رقم "+sm.rows.length+" عند موضع "+sm.pos.toFixed(1)+" mm من موضع الشعيرة الواقف نفسه. "+(ex.ok?"اكتملت بيانات هذه العينة: استخراجها مفتوح أسفل مساحة العمل.":"حرّك الشعيرة إلى الهدب الداكن التالي بالترتيب وسجّله."),"Fringe number "+sm.rows.length+" recorded at the position "+sm.pos.toFixed(1)+" mm, from the standing position of the crosshair itself. "+(ex.ok?"The data of this sample is complete: its extraction is open below the workspace.":"Move the crosshair to the next dark fringe in order and record it."));
    paintAll();
  };
  paintAll();
}
function paintWedge2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#wedgeTblPanel"),pD=stage.querySelector("#wedgeData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=wedge2Smp(b),rows=smp.rows;
  const ex=wedgeExtract(smp);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة غشاء ","Table of the wedge sample of ")}<b>${T(smp.liq.ar,smp.liq.en)}</b>${T(". ثوابت المنصة المعلنة: سائل معامل انكساره "," . The stated bench constants: a liquid of refractive index ")}<b dir="ltr">n = ${smp.liq.n.toFixed(2)}</b>${T(" تحت ضوء أبيض طوله الموجي الغالب المعلن "," under white light of the stated dominant wavelength ")}<b dir="ltr">λ = 550 nm</b>${T("، وطول القاعدة من الحافة إلى الفاصل "," , a base length from the edge to the spacer of ")}<b dir="ltr">L = ${smp.L} mm</b>${T("، والسماكة مطلوبة عند "," , and the thickness is asked at ")}<b dir="ltr">${smp.xs} mm</b>${T(" من الحافة. المسطرة المتنقلة أصغر قسم فيها 0.1 مليمتر والميكرومتر أصغر قسم فيه 0.01 مليمتر. كل صف موضع قرأته على التدريج عند وقوف الشعيرة نفسه، والاستخراج يفتح بستة أهداب مسجلة على الأقل وقراءة ميكرومتر مثبتة."," from the edge. The travelling scale has a least count of 0.1 mm and the micrometer a least count of 0.01 mm. Every row is a position you read on the scale at the same standing position of the crosshair, and the extraction opens with at least six recorded fringes and a fixed micrometer reading.")}</p>`;
  th+=`<div style="max-width:360px;margin-top:8px">${wedgeSideSVG(smp)}</div>`;
  if(rows.length){
    th+=`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>${T("رقم الهدب","Fringe number")}</th><th>${T("موضعه على المسطرة المتنقلة (mm)","Its position on the travelling scale (mm)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${(+r.x).toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delwedge="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table></div>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا أهداب بعد لهذه العينة: اسحب الشعيرة بيدك إلى مركز أول هدب داكن، واقرأ موضعه على التدريج المكبر، ثم اضغط زر تسجيل هذا الهدب.","No fringes yet for this sample: drag the crosshair by your hand to the centre of the first dark fringe, read its position on the magnified scale, then press the record this fringe button.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("بوابات استخراج هذه العينة: أهداب مسجلة ","Extraction gates of this sample: recorded fringes ")}${AR(ex.count)}${T(" من 6، وقراءة الميكرومتر "," of 6, and the micrometer reading ")}${ex.hasMicro?T("مثبتة عند ","fixed at ")+smp.micro.toFixed(2)+" mm":T("غير مثبتة بعد","not fixed yet")}${ex.ok?" ✓":""}</p>`;
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="wedgeClearSmp" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delwedge]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.delwedge,1);rows.forEach((r,j)=>{r.k=j;});if(session._wedgePaint)session._wedgePaint();});
  const clrW=pT.querySelector("#wedgeClearSmp");
  if(clrW)clrW.onclick=()=>{smp.rows=[];if(session._wedgePaint)session._wedgePaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(smp.liq.ar,smp.liq.en)}${T(" : مواضع الأهداب مقابل أرقامها، وميل الخط هو تباعد الأهداب"," : fringe positions against their numbers, and the slope of the line is the fringe spacing")}</h3>`;
  if(rows.length>=2&&ex.fit){
    out+=labPlot12(rows.map(r=>({x:r.k+1,y:r.x})),{prefix:"wedge2PX",aria:T("رسم مواضع الأهداب مقابل رقم الهدب من قراءاتك مع خط أفضل مطابقة","Graph of fringe positions against fringe number from your readings, with the best fit line"),xTitle:T("رقم الهدب","Fringe number"),yTitle:T("الموضع (mm)","Position (mm)"),zeroX:true,zeroY:true,fit:{slope:ex.fit.slope,inter:ex.fit.inter},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة هدب من أهدابك أنت: موضع قرأته على تدريج المسطرة عند وقوف الشعيرة نفسه، واستقامة النقاط على خط واحد هي علامة إسفين منتظم.","Every point is a fringe of your own: a position you read on the scale at the same standing position of the crosshair, and the straightness of the points on one line is the mark of a uniform wedge.")}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(ex.count<6)miss.push(T("أهداب مسجلة: "+AR(ex.count)+" من "+AR(6),"recorded fringes: "+ex.count+" of 6"));
    if(!ex.hasMicro)miss.push(T("قراءة الميكرومتر المثبتة لسماكة الطرف","the fixed micrometer reading of the end thickness"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج هذه العينة حين تكتمل بياناتها. الناقص الآن: ","The extraction of this sample opens when its data is complete. Still missing: ")}${miss.join(T(" · "," · "))}${T(".",".")}</p>`;
  }else{
    out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("تباعد أهدابك من ميل خط أفضل مطابقة","Your fringe spacing from the best fit slope")}</span><b dir="ltr">β = ${ex.betaH.toFixed(3)} mm</b></div>
     <div class="lab-xrow"><span>${T("زاوية إسفينك من الأهداب","Your wedge angle from the fringes")}</span><b dir="ltr">${(ex.alphaF*1e4).toFixed(2)} ×10⁻⁴ rad</b></div>
     <div class="lab-xrow"><span>${T("زاوية الإسفين من الميكرومتر (قراءتك المثبتة ÷ طول القاعدة)","Wedge angle from the micrometer (your fixed reading / base length)")}</span><b dir="ltr">${(ex.alphaM*1e4).toFixed(2)} ×10⁻⁴ rad</b></div>
     <div class="lab-xrow"><span>${T("نسبة الفرق بين الزاويتين","Percentage difference between the two angles")}</span><b dir="ltr">${ex.diffPct.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("رتبة الهدب عند المسافة المعلنة من الحافة، من تباعدك","Fringe order at the stated distance from the edge, from your spacing")}</span><b dir="ltr">${ex.orderS.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("سماكة غشائك عند تلك المسافة","Your film thickness at that distance")}</span><b dir="ltr">${ex.tS.toFixed(2)} µm</b></div>
     <div class="lab-xrow"><span>${T("السماكة المقبولة عند تلك المسافة","Accepted thickness at that distance")}</span><b dir="ltr">${ex.tAcc.toFixed(2)} µm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ السماكة","Percentage error of the thickness")}</span><b dir="ltr">${ex.tErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="wedgeFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    const sumLine32=b.samples.map((s2,i2)=>{
      const e2x=wedgeExtract(s2);
      return T("العينة ","Sample ")+(i2+1)+" ("+T(s2.liq.ar,s2.liq.en)+"): "+(e2x.ok?T("مكتملة","complete"):T("أهداب ","fringes ")+s2.rows.length);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine32}</p>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#wedgeFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{window.LAB_REPORT={n:32,rows:rows.map(r=>[r.k+1,r.x]),cols:{k:["رقم الهدب","Fringe number"],x:["الموضع على المسطرة المتنقلة (mm)","Position on the travelling scale (mm)"]},meta:{liquid:T(smp.liq.ar,smp.liq.en),n:smp.liq.n,L:smp.L,micro:smp.micro,beta:+ex.betaH.toFixed(3),alphaF:+(ex.alphaF*1e4).toFixed(2),alphaM:+(ex.alphaM*1e4).toFixed(2),xs:smp.xs,tExt:+ex.tS.toFixed(2),tAcc:+ex.tAcc.toFixed(2)},graph:{pts:rows.map(r=>[r.k+1,r.x])},result:{sym:"t",value:+ex.tS.toFixed(2),unit:"µm",accepted:+ex.tAcc.toFixed(2),errPct:ex.tErr}};}catch(e){}
      const explain=T(
        "قست غشاء إسفينيًا بنفسك: سحبت شعيرة المسطرة المتنقلة بيدك وحاذيتها على "+AR(rows.length)+" هدبًا داكنًا متتاليًا وقرأت مواضعها لأقرب 0.1 مليمتر، فجاء تباعد أهدابك من ميل خط أفضل مطابقة "+AR(ex.betaH.toFixed(3))+" مليمتر، وزاوية إسفينك منه "+AR((ex.alphaF*1e4).toFixed(2))+" في 10 أس سالب 4 راديان. وقرأت سماكة طرف الإسفين على الميكرومتر وثبّتّ قراءتك "+AR(smp.micro.toFixed(2))+" مليمتر فجاءت زاويتها "+AR((ex.alphaM*1e4).toFixed(2))+" في 10 أس سالب 4 راديان، بنسبة فرق "+AR(ex.diffPct.toFixed(1))+"٪ بين قياسين مستقلين للزاوية نفسها. وعند المسافة المعلنة من الحافة جاءت سماكة غشائك "+AR(ex.tS.toFixed(2))+" ميكرومتر مقابل المقبولة "+AR(ex.tAcc.toFixed(2))+" ميكرومتر، بنسبة خطأ "+AR(ex.tErr.toFixed(1))+"٪. الدرس: إسفين منتظم يعطي أهدابًا متساوية التباعد لأن سماكته تنمو بخط مستقيم، واتفاق طريقتين مختلفتين على زاوية واحدة هو أقوى فحص لصدق القياس.",
        "You measured a wedge film yourself: you dragged the travelling scale crosshair by your hand and aligned it on "+rows.length+" successive dark fringes and read their positions to 0.1 mm, and your fringe spacing from the best fit slope came out as "+ex.betaH.toFixed(3)+" mm, giving your wedge angle of "+(ex.alphaF*1e4).toFixed(2)+" x10^-4 rad. You read the end thickness of the wedge on the micrometer and fixed your reading of "+smp.micro.toFixed(2)+" mm, whose angle came out as "+(ex.alphaM*1e4).toFixed(2)+" x10^-4 rad, a percentage difference of "+ex.diffPct.toFixed(1)+"% between two independent measurements of the same angle. At the stated distance from the edge your film thickness came out as "+ex.tS.toFixed(2)+" micrometres against the accepted "+ex.tAcc.toFixed(2)+" micrometres, a percentage error of "+ex.tErr.toFixed(1)+"%. The lesson: a uniform wedge gives equally spaced fringes because its thickness grows in a straight line, and the agreement of two different methods on one angle is the strongest check on a measurement.");
      completeExp(session.exp,ex.score,explain);
      if(session._wedgePaint)session._wedgePaint();
    };
    return;
  }
  const sumLine32=b.samples.map((s2,i2)=>{
    const e2x=wedgeExtract(s2);
    return T("العينة ","Sample ")+(i2+1)+" ("+T(s2.liq.ar,s2.liq.en)+"): "+(e2x.ok?T("مكتملة","complete"):T("أهداب ","fringes ")+s2.rows.length);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine32}</p>`;
  pD.innerHTML=out;
}

/* ---------- Exp 32 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[32]=buildWedge2Bench;
window.ORB_LAB_32={meta:{id:32,engine:"1.0"},
  mount:function(session){return buildWedge2Bench(session);},
  paintData:function(session){return paintWedge2Data(session);},
  extract:wedgeExtract,scene:wedge2SceneInner,smp:wedge2Smp,
  combos:wedgeCombos,WEDGE:LAB_WEDGE};
