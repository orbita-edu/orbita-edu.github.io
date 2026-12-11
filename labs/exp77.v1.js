"use strict";
/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 77 (the electrical
   conductivity of solutions. The learner calibrates one of three
   conductivity cells himself, lowering it by hand into a
   certified 0.01 M KCl standard of stated conductivity
   0.1413 S/m and recording its resistance and temperature from
   the two displays, so the cell constant comes from his own
   readings. Then he prepares KCl solutions by dilution from a
   0.100 M stock, rinses the cell with distilled water, immerses
   it, records each solution's resistance and temperature, and
   from the cell constant over his resistance the bench computes
   the specific conductivity corrected to 25 C and the molar
   conductivity. The extraction fits the Kohlrausch line of the
   molar conductivity against the square root of the
   concentration for at least four counted runs at four distinct
   concentrations, and its intercept at root zero is the molar
   conductivity at infinite dilution, against the accepted
   149.9 S cm squared per mol. A run immersed without rinsing
   after a different solution carries a generated film of the
   previous solution and is excluded by the stated honesty
   gate).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 77; it is cached by
   the browser after that first load. The single deliberate
   difference from the inline original is text composition
   only: the bench state line (#kcState) is composed as the
   batch standard three short lines (Step / Recorded / Next)
   by the new kcStageText, every value still read from the
   same bench state. The conversion also removed one helper
   the move made dead: kc2StatusText, whose only call site
   was the shipped #kcState paint that kcStageText now
   composes (grep proof at build time: zero references to it
   remain across index.html and labs/*.js).

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[77] = buildKcBench) and publishes
   window.ORB_LAB_77 = { meta: { id: 77, engine: "1.0" },
   mount, paintData, extract, calc, gateKey } for the loader
   and for tests.

   What stays in index.html on purpose, mirroring the Exp 76
   split: the LAB_DEFS[77] descriptor, with its init and
   instructions (platform registry data; its init deals the
   session's bench state and runs only through startBenchLab,
   which the loader wraps, so this module's functions exist
   by the time the bench is built), the theory, quiz and
   numeric content for experiment 77, and the fs77 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing typeof
   guards, exactly as the fs76 shell reads its module's
   functions.
   Shared pieces that stay in the monolith: the tab builder
   and wiring b15TabsHTML and b15WireTabs and the scatter
   graph builder labPlot12 (read by many benches), and the
   shared bench plumbing the builder calls at run time
   (feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, T, AR, ri and the LAB_SESSION global).
   ===================================================================== */
/* ---------- Exp 77 constants and the conductivity physics ---------- */
const LAB_KC={
  L0:149.9,               /* accepted molar conductivity of KCl at infinite dilution, S cm^2/mol at 25 C */
  KOHL:86,                /* Kohlrausch slope for KCl, S cm^2/mol per (mol/L)^1/2 */
  ALPHA:0.020,            /* temperature coefficient of conductivity, per degree C */
  CSTD:0.010,             /* the certified standard solution, mol/L */
  KSTD:1.413e-3,          /* stated conductivity of the standard at 25 C, S/cm (0.1413 S/m) */
  KNOM:1.00,              /* nominal cell constant printed on the cell, cm^-1 */
  CONTAM:0.15,            /* residual film fraction carried by an unrinsed cell */
  RUNS:4,                 /* stated counted runs at distinct concentrations the extraction needs */
  MAXRUNS:8,              /* most runs the table holds */
  PREPS:[[100,0.100],[50,0.050],[20,0.020],[10,0.010],[5,0.005]] /* stock mL made up to 100 mL, and the resulting mol/L */
  /* Calibration audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generated cell constant on its 0.01 cm^-1
     grid (0.96 to 1.04), every generated solution temperature
     on its 0.1 C grid (23.0 to 27.0), and every recordable set
     of four or five distinct concentrations from the five
     preparations. A perfect learner (typing the resistance
     meter exactly as displayed at its stated resolution, and
     the thermometer to its 0.1 C) extracts Lambda0 with a
     worst error under 0.3 percent, far inside the standing
     3.5 percent rule. Contaminated runs (cell immersed in a
     different solution without rinsing, film fraction 0.15)
     come out wrong by at least 6.9 percent in Lambda at every
     ordered pair of distinct preparations, so the stated
     honesty gate can name them on sight: the bench itself
     flags any run whose cell was not rinsed after a different
     solution, excludes it from the extraction, and states
     the cause and the remedy. */
};
function kcGenK(){return (96+ri(0,8))/100;}
function kcGenT(){return (230+ri(0,40))/10;}
function kcKappa(c,T){
  const lam=LAB_KC.L0-LAB_KC.KOHL*Math.sqrt(c);
  return lam*c/1000*(1+LAB_KC.ALPHA*(T-25));
}
function kcRho(R){return R<200?Math.round(R*10)/10:Math.round(R);}
function kcDispR(b){
  if(b.phase==="calMeas")return kcRho(b.Ktrue/kcKappa(LAB_KC.CSTD,b.T));
  if(b.phase==="meas"){
    let k=kcKappa(b.curC,b.T);
    if(b.contam&&b.filmAt!=null)k=(1-LAB_KC.CONTAM)*k+LAB_KC.CONTAM*kcKappa(b.filmAt,b.T);
    return kcRho(b.Ktrue/k);
  }
  return null;
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs and his own calibrated cell constant, separates
   the counted runs from the contaminated ones (cell immersed
   in a different solution without a distilled water rinse),
   computes each counted run's specific conductivity from the
   cell constant over his typed resistance, corrects it to
   25 C with his typed temperature, and from it the molar
   conductivity. With at least four counted runs at four
   distinct concentrations it fits the Kohlrausch straight
   line Lambda against root c by least squares; the intercept
   at root c zero is Lambda at infinite dilution. Otherwise it
   refuses and lists the unmet gates. */
function kcExtract(runs,Kcal){
  const counted=[],excluded=[];
  runs.forEach((r,i)=>{
    const kap=Kcal/r.R/(1+LAB_KC.ALPHA*(r.T-25));
    const row={i:i,c:r.c,R:r.R,T:r.T,kap:kap,lam:1000*kap/r.c,sqrtc:Math.sqrt(r.c),contam:!!r.contam};
    if(row.contam)excluded.push(row);else counted.push(row);
  });
  const distinct={};counted.forEach(r=>{distinct[r.c]=1;});
  const gates={counted:counted.length,distinct:Object.keys(distinct).length,need:LAB_KC.RUNS,contam:excluded.length>0};
  if(counted.length<LAB_KC.RUNS||gates.distinct<LAB_KC.RUNS)return {ok:false,gates:gates,counted:counted,excluded:excluded};
  let sx=0,sy=0,sxx=0,sxy=0;const n=counted.length;
  counted.forEach(r=>{sx+=r.sqrtc;sy+=r.lam;sxx+=r.sqrtc*r.sqrtc;sxy+=r.sqrtc*r.lam;});
  const slope=(n*sxy-sx*sy)/(n*sxx-sx*sx),L0=sy/n-slope*(sx/n);
  return {ok:true,gates:gates,counted:counted,excluded:excluded,slope:slope,L0:L0,err:Math.abs(L0-LAB_KC.L0)/LAB_KC.L0*100};
}
function kc2GenCells(){
  /* Three conductivity cells (samples) per attempt, each with
     its own hidden true constant drawn from the standing
     generator's range (kcGenK: 0.96 to 1.04 cm^-1 on its 0.01
     grid) and kept at least 0.02 cm^-1 from the others, far
     above the bench's sub-percent calibration error, so each
     cell's calibrated constant is unmistakably its own. Each
     cell keeps its own calibration, runs, graph and extraction
     in its state object; completing any one cell completes the
     experiment, exactly as with the resistor samples of Exp 11. */
  const vals=[];let guard=0;
  while(vals.length<3&&guard++<600){
    const v=kcGenK();
    if(vals.every(u=>Math.abs(u-v)>=0.02))vals.push(v);
  }
  while(vals.length<3)vals.push(kcGenK());
  return vals.map(K=>({Ktrue:K,T:kcGenT(),phase:"cal",Kcal:null,curC:null,rinsed:false,filmC:null,contam:false,filmAt:null,runs:[],lastPrep:-1}));
}
function kc2Sample(b){return b.cells[b.cur];}
/* The stage-card text for the Lab System V2 workspace: exactly
   three short lines (Step / Recorded / Next), composed from the
   same bench state the shipped status text read. */
function kcStageText(b){
  const s=kc2Sample(b);
  const ex=s.Kcal!=null?kcExtract(s.runs,s.Kcal):{gates:{counted:0,distinct:0}};
  const needRinse=s.phase==="cell"&&!s.rinsed&&s.filmC!=null&&s.curC!=null&&Math.abs(s.filmC-s.curC)>1e-12;
  const step=s.phase==="cal"?T("الخطوة: معايرة ثابت الخلية بالمحلول القياسي","Step: calibrate the cell constant with the standard")
    :s.phase==="calMeas"?T("الخطوة: تسجيل مقاومة القياسي وحرارته","Step: record the resistance and temperature of the standard")
    :s.phase==="prep"?T("الخطوة: تحضير محلول بالتخفيف","Step: prepare a solution by dilution")
    :s.phase==="cell"?(needRinse?T("الخطوة: شطف الخلية قبل غمرها","Step: rinse the cell before immersing it"):T("الخطوة: غمر الخلية في المحلول","Step: immerse the cell in the solution"))
    :T("الخطوة: تسجيل مقاومة المحلول وحرارته","Step: record the resistance and temperature of the solution");
  const rec=T("سجّلت: الخلية ","Recorded: cell ")+"ABC"[b.cur]+T(" · محسوب "," · counted ")+ex.gates.counted+T(" من "," of ")+LAB_KC.RUNS+T(" مطلوبة بتركيزات مختلفة · المميز "," required at different concentrations · distinct ")+ex.gates.distinct+T(" · الكل "," · total ")+s.runs.length;
  const next=s.phase==="cal"?T("التالي: المس الخلية في المشهد فتنزل إلى المحلول القياسي","Next: touch the cell in the scene and it lowers into the standard")
    :s.phase==="calMeas"?T("التالي: اضغط «تسجيل القراءة» لحساب ثابت الخلية","Next: press Record reading to compute the cell constant")
    :s.phase==="prep"?(ex.gates.counted>=LAB_KC.RUNS&&ex.gates.distinct>=LAB_KC.RUNS?T("التالي: افتح الرسم والاستخراج لإنهاء التجربة، أو حضّر تركيزًا آخر","Next: open the graph and extraction to finish the experiment, or prepare another concentration"):T("التالي: المس وعاء تحضير في المشهد لاختيار التركيز","Next: touch a preparation vessel in the scene to choose the concentration"))
    :s.phase==="cell"?(needRinse?T("التالي: المس زجاجة الماء المقطر لشطف الخلية أولًا","Next: touch the distilled water bottle to rinse the cell first"):T("التالي: المس الخلية في المشهد فتنزل إلى المحلول","Next: touch the cell in the scene and it lowers into the solution"))
    :T("التالي: اضغط «تسجيل القراءة» لحفظ المقاومة والحرارة كما تعرضان","Next: press Record reading to save the resistance and temperature as displayed");
  return step+"\n"+rec+"\n"+next;
}
function kc2SceneInner(b){
  const s=kc2Sample(b);
  const immersed=s.phase==="calMeas"||s.phase==="meas";
  const hasLiquid=s.phase==="calMeas"||s.phase==="cell"||s.phase==="meas";
  const R=kcDispR(s);
  const rTxt=R==null?"- - -":(R<200?R.toFixed(1):String(Math.round(R)));
  const tTxt=hasLiquid?s.T.toFixed(1):"- - -";
  const cellX=immersed?392:520,cellTopY=immersed?226:300;
  const liquidLbl=s.phase==="calMeas"?T("المحلول القياسي 0.01 M","the 0.01 M standard")
    :s.curC!=null&&(s.phase==="cell"||s.phase==="meas")?("KCl "+s.curC.toFixed(3)+" M")
    :s.phase==="prep"?T("الكأس فارغ: حضّر المحلول أولًا","the beaker is empty: prepare the solution first")
    :T("كأس المحلول القياسي","the standard beaker");
  const needRinse=s.phase==="cell"&&!s.rinsed&&s.filmC!=null&&s.curC!=null&&Math.abs(s.filmC-s.curC)>1e-12;
  const doneK=k=>{const c=b.cells[k];return c.Kcal!=null&&kcExtract(c.runs,c.Kcal).ok;};
  const trayCell=(k,x)=>{
    const c=b.cells[k],sel=b.cur===k;
    return `<g>
     ${sel?`<rect x="${x-6}" y="30" width="64" height="98" rx="9" fill="none" stroke="#3ddc74" stroke-width="3"/>`:""}
     <rect x="${x}" y="40" width="52" height="62" rx="7" fill="url(#kc2Body)" stroke="#101216" stroke-width="1.4" opacity="${sel?1:0.82}"/>
     <rect x="${x+17}" y="50" width="5" height="34" fill="#3a3f45" stroke="#9fb6c6" stroke-width="0.8"/>
     <rect x="${x+30}" y="50" width="5" height="34" fill="#3a3f45" stroke="#9fb6c6" stroke-width="0.8"/>
     <text x="${x+26}" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="${sel?"#d5dbe1":"#8b96a1"}">${T("خلية ","Cell ")}${"ABC"[k]}${doneK(k)?" ✓":""}</text>
     <rect x="${x-8}" y="30" width="68" height="100" fill="#ffffff" opacity="0" style="cursor:pointer"/>
    </g>`;
  };
  const prepX=[36,168,292,416,540],prepW=[110,104,104,104,144];
  const prepLbl=[T("الأصلي 0.100 M","STOCK 0.100 M"),"50 → 100 mL","20 → 100 mL","10 → 100 mL","5 → 100 mL"];
  const prepSub=["0.100 M","0.050 M","0.020 M","0.010 M","0.005 M"];
  const preps=LAB_KC.PREPS.map((p,i)=>{
    const x=prepX[i],last=s.lastPrep===i&&(s.phase==="cell"||s.phase==="meas");
    return `<g>
     ${last?`<rect x="${x-4}" y="418" width="${prepW[i]+8}" height="104" rx="9" fill="none" stroke="#3ddc74" stroke-width="2.6"/>`:s.phase==="prep"?`<rect x="${x-4}" y="418" width="${prepW[i]+8}" height="104" rx="9" fill="none" stroke="#c99b3a" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
     ${i===0?`<rect x="${x+18}" y="434" width="66" height="52" rx="6" fill="rgba(70,130,220,.30)" stroke="#9fb6c6" stroke-width="1.6"/><rect x="${x+18}" y="434" width="66" height="13" rx="6" fill="#48515b" stroke="#101216" stroke-width="1"/>`
       :`<path d="M ${x+prepW[i]/2-9} 434 L ${x+prepW[i]/2+9} 434 L ${x+prepW[i]/2+15} 452 L ${x+prepW[i]/2+24} 486 L ${x+prepW[i]/2-24} 486 L ${x+prepW[i]/2-15} 452 Z" fill="rgba(160,200,235,.14)" stroke="#9fb6c6" stroke-width="1.6"/><path d="M ${x+prepW[i]/2-17} 462 L ${x+prepW[i]/2+17} 462 L ${x+prepW[i]/2+22} 486 L ${x+prepW[i]/2-22} 486 Z" fill="rgba(70,130,220,.35)"/>`}
     <text x="${x+prepW[i]/2}" y="500" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c8d2da">${prepLbl[i]}</text>
     <text x="${x+prepW[i]/2}" y="514" text-anchor="middle" font-size="9.5" fill="#8b96a1">${prepSub[i]}</text>
     <rect x="${x-6}" y="420" width="${prepW[i]+12}" height="100" fill="#ffffff" opacity="0" style="cursor:pointer"/>
    </g>`;
  }).join("");
  const wire=(d,col)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  return `
   <defs>
    <linearGradient id="kc2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/></linearGradient>
    <linearGradient id="kc2Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/></linearGradient>
    <linearGradient id="kc2Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#kc2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="392" cy="404" rx="120" ry="6" fill="#000" opacity=".28"/>
   <ellipse cx="126" cy="404" rx="105" ry="6" fill="#000" opacity=".28"/>
   <text x="36" y="24" font-size="10" letter-spacing="1.5" fill="#7d8791">${T("صينية الخلايا: المس خلية لتركيبها","CELL TRAY: TOUCH A CELL TO FIT IT")}</text>
   ${trayCell(0,36)}${trayCell(1,118)}${trayCell(2,200)}
   ${wire("M "+(cellX+11)+" "+(cellTopY-26)+" L "+(cellX+11)+" 160 L 128 160 L 128 168", "#454b53")}
   <g>
    <rect x="36" y="168" width="184" height="128" rx="12" fill="url(#kc2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="36" y="168" width="184" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="128" y="196" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="#b6c1ca">${T("مقياس المقاومة","RESISTANCE METER")}</text>
    <rect x="54" y="206" width="148" height="48" rx="6" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="112" y="240" text-anchor="middle" font-size="24" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${rTxt}</text>
    <text x="188" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="#57e389">Ω</text>
    <circle cx="128" cy="168" r="7" fill="#353a41" stroke="#c99b3a" stroke-width="2"/>
    <text x="128" y="282" text-anchor="middle" font-size="9" letter-spacing="1" fill="#7d8791">LC = 0.1 Ω (&lt; 200 Ω) · 1 Ω (≥ 200 Ω)</text>
   </g>
   <g>
    <rect x="492" y="56" width="172" height="86" rx="10" fill="url(#kc2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="492" y="56" width="172" height="12" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="578" y="82" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b6c1ca">${T("الترمومتر الرقمي","THERMOMETER")}</text>
    <rect x="510" y="90" width="136" height="38" rx="5" fill="#0b1a21" stroke="#101216" stroke-width="1.2"/>
    <text x="566" y="117" text-anchor="middle" font-size="19" font-weight="700" fill="#57e389" font-family="ui-monospace,Menlo,Consolas,monospace">${tTxt}</text>
    <text x="632" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#57e389">°C</text>
    <line x1="540" y1="142" x2="468" y2="286" stroke="url(#kc2Steel)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="466" cy="290" r="5" fill="#c23a2e" stroke="#7e1f16" stroke-width="1.4"/>
   </g>
   <g>
    <path d="M 292 226 L 492 226 L 492 388 Q 492 396 484 396 L 300 396 Q 292 396 292 388 Z" fill="rgba(160,200,235,.10)" stroke="#9fb6c6" stroke-width="2"/>
    ${hasLiquid?`<path d="M 296 262 L 488 262 L 488 388 Q 488 392 484 392 L 300 392 Q 296 392 296 388 Z" fill="rgba(70,130,220,.38)"/>`:""}
    <text x="392" y="416" text-anchor="middle" font-size="10.5" fill="#9fb0bd">${liquidLbl}</text>
   </g>
   <g>
    <line x1="618" y1="150" x2="618" y2="396" stroke="#4a525b" stroke-width="7"/>
    ${immersed?`<line x1="618" y1="188" x2="403" y2="188" stroke="#4a525b" stroke-width="6"/><line x1="403" y1="188" x2="403" y2="200" stroke="#4a525b" stroke-width="5"/>`:`<rect x="508" y="388" width="46" height="12" rx="3" fill="#333a42" stroke="#101216" stroke-width="1.2"/>`}
    <rect x="${cellX}" y="${cellTopY-26}" width="22" height="28" rx="4" fill="url(#kc2Body)" stroke="#101216" stroke-width="1.4"/>
    <rect x="${cellX+3}" y="${cellTopY+2}" width="4" height="86" fill="#2c3138" stroke="#9fb6c6" stroke-width="0.9"/>
    <rect x="${cellX+15}" y="${cellTopY+2}" width="4" height="86" fill="#2c3138" stroke="#9fb6c6" stroke-width="0.9"/>
    <path d="M ${cellX+3} ${cellTopY+2} L ${cellX+19} ${cellTopY+2} L ${cellX+19} ${cellTopY+88} L ${cellX+3} ${cellTopY+88} Z" fill="rgba(200,220,240,.16)" stroke="#9fb6c6" stroke-width="0.8"/>
    <rect x="${cellX-30}" y="${cellTopY-40}" width="86" height="140" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    ${needRinse?`<rect x="592" y="238" width="104" height="140" rx="10" fill="none" stroke="#e8b23a" stroke-width="3"/>`:""}
    <rect x="612" y="282" width="56" height="84" rx="7" fill="rgba(120,200,230,.30)" stroke="#9fb6c6" stroke-width="1.6"/>
    <path d="M 626 282 L 640 252 L 652 282 Z" fill="#48515b" stroke="#101216" stroke-width="1.2"/>
    <rect x="634" y="240" width="9" height="16" rx="3" fill="#48515b" stroke="#101216" stroke-width="1"/>
    <text x="640" y="384" text-anchor="middle" font-size="10" fill="#9fb0bd">${T("ماء مقطر للشطف","distilled water")}</text>
    <rect x="596" y="232" width="96" height="140" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   ${preps}`;
}
"use strict";
/* ---------- Exp 77 bench builder ---------- */
function buildKcBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" style="align-items:center;gap:8px;flex-wrap:wrap">
     <button type="button" class="btn ghost sm" id="kcRedo" style="min-height:44px;display:none">${T("مسح قياسات هذه الخلية والبدء من جديد","Clear this cell's runs and start afresh")}</button>
   </div>
   <div class="lab-scene" id="kcScene" dir="ltr" style="margin-top:6px"><svg id="kc2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة التوصيلية الكهربائية على طاولة المعمل: صينية عليها ثلاث خلايا توصيلية بعينات، ومقياس مقاومة رقمي بشاشة، وترمومتر رقمي بمجس في الكأس، وكأس محلول، وخلية توصيلية على حامل تنزل إلى الكأس باللمس، وزجاجة ماء مقطر للشطف، وأوعية تحضير بالتخفيف من المحلول الأصلي","The electrical conductivity bench on the lab table: a tray with three conductivity cell samples, a digital resistance meter with a display, a digital thermometer with its probe in the beaker, a solution beaker, a conductivity cell on a stand that lowers into the beaker by touch, a distilled water rinse bottle, and dilution preparation vessels from the stock")}"></svg></div>
   <p class="small" id="kcState" style="margin:6px 0 0"></p>
   <p class="small" id="kcPhase" style="margin:2px 0 0"></p>
   <button class="btn amber block" id="kcRec" style="margin-top:10px;min-height:52px"></button>
   <p class="small lab-hint" id="kcHint"></p>
   ${b15TabsHTML("kc")}
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#kcHint");
  const svg=q("#kc2Svg");
  let sceneKey="";
  const paintScene=()=>{
    if(!svg)return;
    const s=kc2Sample(b);
    const R=kcDispR(s);
    const key=[b.cur,s.phase,s.Kcal!=null?1:0,R==null?"-":R,s.T,s.rinsed?1:0,s.filmC,s.curC,s.contam?1:0,s.lastPrep,s.runs.length,b.cells.map(c=>c.Kcal!=null&&kcExtract(c.runs,c.Kcal).ok?1:0).join("")].join("|");
    if(key!==sceneKey){sceneKey=key;svg.innerHTML=kc2SceneInner(b);}
    const st=q("#kcState");if(st)st.textContent=kcStageText(b);
    const ph=q("#kcPhase");
    if(ph)ph.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :s.phase==="calMeas"?T("الخلية ","Cell ")+"ABC"[b.cur]+T(" مغمورة في المحلول القياسي: مقياس المقاومة يعرض "," is immersed in the standard: the resistance meter shows ")+(R<200?R.toFixed(1):R)+T(" Ω والترمومتر يعرض "," ohm and the thermometer shows ")+s.T.toFixed(1)+T(" °C. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو ويُحسب ثابت الخلية."," °C. Press «Record reading» and the displays are captured exactly as they stand and the cell constant is computed.")
      :s.phase==="meas"?T("الخلية ","Cell ")+"ABC"[b.cur]+T(" مغمورة في المحلول بتركيز "," is immersed in the solution at a concentration of ")+s.curC.toFixed(3)+T(" M: مقياس المقاومة يعرض "," M: the resistance meter shows ")+(R<200?R.toFixed(1):R)+T(" Ω والترمومتر يعرض "," ohm and the thermometer shows ")+s.T.toFixed(1)+T(" °C. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو في الجدول."," °C. Press «Record reading» and the displays are captured exactly as they stand into the table.")
      :s.phase==="prep"?T("قياساتك المسجلة لهذه الخلية حتى الآن: ","Your recorded runs for this cell so far: ")+s.runs.length+T(" من أصل 8 كحد أقصى. المس أحد أوعية التحضير في المشهد."," of at most 8. Touch one of the preparation vessels in the scene.")
      :s.phase==="cell"?T("المحلول جاهز في الكأس بتركيز ","The solution is ready in the beaker at a concentration of ")+s.curC.toFixed(3)+T(" M. "," M. ")+(s.rinsed?T("الخلية مشطوفة ونظيفة: المسها فتنزل إلى المحلول.","The cell is rinsed and clean: touch it and it lowers into the solution."):s.filmC!=null&&Math.abs(s.filmC-s.curC)>1e-12?T("الخلية تحمل غشاء المحلول السابق المختلف: المس زجاجة الماء المقطر لشطفها، أو المس الخلية لغمرها ملوثة إن أردت رؤية الاستبعاد.","The cell carries a film of the previous different solution: touch the distilled water bottle to rinse it, or touch the cell to immerse it contaminated if you want to see the exclusion."):T("المس الخلية في المشهد فتنزل إلى المحلول.","Touch the cell in the scene and it lowers into the solution."))
      :s.Kcal!=null?T("المعايرة تامة: ثابت الخلية من قراءاتك ","The calibration is complete: the cell constant from your readings is ")+s.Kcal.toFixed(3)+T(" cm⁻¹. حضّر أول محلول بلمس وعاء تحضيره."," per cm. Prepare the first solution by touching its preparation vessel.")
      :T("المنصة جاهزة بثلاث خلايا توصيلية على الصينية (أ، ب، ج)، لكل خلية ثابتها الحقيقي المختلف الذي ستعايره بنفسك، والمركبة الآن هي الخلية ","The bench is ready with three conductivity cells on the tray (A, B, C), each with its own different true constant that you will calibrate yourself, and the fitted one now is cell ")+"ABC"[b.cur]+T(". الخطوة الأولى هي المعايرة: المس الخلية المركبة في المشهد فتنزل إلى المحلول القياسي.",". The first step is the calibration: touch the fitted cell in the scene and it lowers into the standard solution.");
    const rd=q("#kcRedo");
    if(rd)rd.style.display=(s.runs.length>0||s.Kcal!=null)&&!session.finished?"":"none";
    const rc=q("#kcRec");
    if(rc)rc.textContent=
      session.finished?T("انتهت التجربة","The experiment is finished")
      :s.phase==="calMeas"?T("تسجيل القراءة (المقاومة والحرارة من الشاشتين وحساب ثابت الخلية)","Record reading (the resistance and temperature from the two displays, and compute the cell constant)")
      :s.phase==="meas"?T("تسجيل القراءة (المقاومة والحرارة من الشاشتين)","Record reading (the resistance and temperature from the two displays)")
      :s.phase==="cal"?(s.Kcal!=null?T("حضّر المحلول الأول بلمس وعاء تحضيره في المشهد","Prepare the first solution by touching its vessel in the scene"):T("اغمر الخلية في المحلول القياسي بلمسها في المشهد أولًا","Immerse the cell in the standard by touching it in the scene first"))
      :s.phase==="prep"?T("حضّر المحلول بلمس وعاء تحضيره في المشهد","Prepare the solution by touching its vessel in the scene")
      :T("اغمر الخلية في المحلول بلمسها في المشهد أولًا","Immerse the cell in the solution by touching it in the scene first");
  };
  const paint=()=>{paintScene();paintKcData(session);};
  session._kcPaint=paint;
  const immStd=()=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    if(s.phase!=="cal"||s.Kcal!=null)return;
    s.phase="calMeas";
    hint.textContent=T("أنزلت الخلية إلى المحلول القياسي بلمسها: مقاومته على شاشة مقياس المقاومة وحرارته على شاشة الترمومتر. اضغط «تسجيل القراءة» فيُلتقط المعروض بالضبط.","You lowered the cell into the standard by touching it: its resistance is on the resistance meter display and its temperature on the thermometer display. Press «Record reading» and the displays are captured exactly.");
    paint();
  };
  const recordCal=()=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    const R=kcDispR(s),Tv=s.T;
    s.Kcal=LAB_KC.KSTD*(1+LAB_KC.ALPHA*(Tv-25))*R;
    s.filmC=LAB_KC.CSTD;s.rinsed=false;
    s.phase="prep";
    const dev=Math.abs(s.Kcal-LAB_KC.KNOM)/LAB_KC.KNOM*100;
    hint.textContent=T("تمت المعايرة من قراءتي الشاشتين كما عرضتا: ثابت الخلية K يساوي ","The calibration is done from the two display readings exactly as shown: the cell constant K equals ")+s.Kcal.toFixed(3)+T(" cm⁻¹، ويبعد عن الاسمي المطبوع 1.00 بنسبة "," per cm, and it differs from the printed nominal 1.00 by ")+dev.toFixed(2)+T(" بالمئة، وهذا الفرق الصغير هو سبب المعايرة نفسها: كل حسابات التوصيلية التالية ستستعمل ثابتك المقاس لا الاسمي. الآن حضّر أول محلول بلمس وعائه."," percent, and this small difference is the very reason for calibrating: every conductivity computation that follows will use your measured constant, not the nominal. Now prepare the first solution by touching its vessel.");
    paint();
  };
  const doPrepare=i=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    if(s.phase!=="prep")return;
    if(s.runs.length>=LAB_KC.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقياسات: أكمل من تبويب الرسم والاستخراج، أو احذف قياسًا من الجدول، أو امسح قياسات هذه الخلية وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction tab, or delete a run from the table, or clear this cell's runs and start afresh.");return;}
    const pr=LAB_KC.PREPS[i];
    s.curC=pr[1];s.lastPrep=i;
    s.phase="cell";
    hint.textContent=pr[0]===100?T("حضّرت المحلول الأصلي نفسه بتركيز 0.100 M في الكأس. الخلية الآن خارج المحلول: اشطفها بلمس زجاجة الماء المقطر إن كانت تحمل غشاءً مختلفًا، ثم المسها لغمرها.","You prepared the stock itself at 0.100 M in the beaker. The cell is now out of the solution: rinse it by touching the distilled water bottle if it carries a different film, then touch it to immerse it.")
      :T("حضّرت المحلول بالتخفيف بيدك: أخذت ","You prepared the solution by dilution by hand: you took ")+pr[0]+T(" mL من المحلول الأصلي وأكملته بالماء المقطر إلى 100 mL، فصار التركيز "," mL of the stock and made it up with distilled water to 100 mL, so the concentration is ")+pr[1].toFixed(3)+T(" M. الخلية الآن خارج المحلول: اشطفها بلمس زجاجة الماء المقطر إن كانت تحمل غشاءً مختلفًا، ثم المسها لغمرها."," M. The cell is now out of the solution: rinse it by touching the distilled water bottle if it carries a different film, then touch it to immerse it.");
    paint();
  };
  const doRinse=()=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    if(s.phase!=="cell"){hint.textContent=T("الشطف يكون والخلية خارج المحلول قبل غمرها فيه: حضّر محلولًا أولًا ثم اشطف الخلية قبل نزولها إليه.","Rinsing happens while the cell is out of the solution, before it goes down into it: prepare a solution first, then rinse the cell before it lowers into it.");return;}
    s.rinsed=true;s.filmC=null;
    hint.textContent=T("شطفت الخلية بالماء المقطر بلمس زجاجته: زال غشاء المحلول السابق عن اللوحين، فالقياس التالي نظيف. المس الخلية الآن فتنزل إلى المحلول.","You rinsed the cell with distilled water by touching its bottle: the film of the previous solution is gone from the two plates, so the next run is clean. Touch the cell now and it lowers into the solution.");
    paint();
  };
  const immerse=()=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    if(s.phase!=="cell")return;
    s.contam=!s.rinsed&&s.filmC!=null&&Math.abs(s.filmC-s.curC)>1e-12;
    s.filmAt=s.contam?s.filmC:null;
    s.phase="meas";
    hint.textContent=s.contam?T("أنزلت الخلية دون شطف وهي تحمل غشاء المحلول السابق المختلف: لاحظ أن المقاومة المعروضة منحازة نحو المحلول السابق، وسيُسجَّل هذا القياس ملوثًا ومستبعدًا من الاستخراج. قارن بنفسك، ثم كرر القياس بعد الشطف.","You lowered the cell without rinsing while it carries a film of the previous different solution: note that the displayed resistance is biased toward the previous solution, and this run will be recorded contaminated and excluded from the extraction. Compare for yourself, then repeat the run after rinsing.")
      :T("أنزلت الخلية إلى المحلول بلمسها: مقاومته على شاشة مقياس المقاومة وحرارته على شاشة الترمومتر. اضغط «تسجيل القراءة» فيُلتقط المعروض بالضبط.","You lowered the cell into the solution by touching it: its resistance is on the resistance meter display and its temperature on the thermometer display. Press «Record reading» and the displays are captured exactly.");
    paint();
  };
  const recordRun=()=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    const R=kcDispR(s),Tv=s.T;
    const run={c:s.curC,R:R,T:Tv,contam:s.contam};
    s.runs.push(run);
    s.filmC=s.curC;s.rinsed=false;s.contam=false;s.filmAt=null;s.curC=null;
    s.phase="prep";
    const kap=s.Kcal/run.R/(1+LAB_KC.ALPHA*(run.T-25)),lam=1000*kap/run.c;
    if(run.contam)hint.textContent=T("سجّلت القياس ","You recorded run ")+s.runs.length+T(" بتركيز "," at a concentration of ")+run.c.toFixed(3)+T(" M، لكنه ملوث ومستبعد من الاستخراج: نزلت الخلية فيه دون شطف وهي تحمل غشاء المحلول السابق، فجاءت توصيليته المولية المحسوبة "," M, but it is contaminated and excluded from the extraction: the cell went into it without rinsing while carrying a film of the previous solution, so its computed molar conductivity came out as ")+lam.toFixed(1)+T(" S·cm²/mol منحازة نحو السابق. كرر هذا التركيز بعد شطف الخلية بالماء المقطر."," S cm squared per mol, biased toward the previous one. Repeat this concentration after rinsing the cell with distilled water.");
    else hint.textContent=T("سجّلت القياس ","You recorded run ")+s.runs.length+T(" بتركيز "," at a concentration of ")+run.c.toFixed(3)+T(" M: توصيلية نوعية "," M: a specific conductivity of ")+(kap*1000).toFixed(3)+T(" mS/cm وتوصيلية مولية "," mS/cm and a molar conductivity of ")+lam.toFixed(1)+T(" S·cm²/mol، وهو محسوب في الاستخراج. حضّر التركيز التالي بلمس وعائه واشطف الخلية قبل نزولها فيه."," S cm squared per mol, and it counts in the extraction. Prepare the next concentration by touching its vessel and rinse the cell before it goes down into it.");
    paint();
  };
  const fitCell=k=>{
    if(session.finished)return;
    if(b.cur===k)return;
    b.cur=k;
    const s=kc2Sample(b);
    hint.textContent=T("ركّبت الخلية ","You fitted cell ")+"ABC"[k]+T(" على الحامل: لكل خلية معايرتها وقياساتها ورسمها المحفوظة كما تركتها، وإكمال خلية واحدة يكفي لإنهاء التجربة. حالة هذه الخلية الآن: "," on the stand: every cell keeps its own calibration, runs and graph exactly as you left them, and completing any one cell is enough to finish the experiment. The state of this cell now: ")+(s.Kcal!=null?T("معايرة تامة بثابت ","calibration complete with a constant of ")+s.Kcal.toFixed(3)+T(" cm⁻¹ وقياسات مسجلة "," per cm and recorded runs ")+s.runs.length:T("لم تُعاير بعد","not calibrated yet"))+T(".",".");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    const s=kc2Sample(b);
    let K=kcGenK(),guard=0;
    while(guard++<200&&b.cells.some((c,i)=>i!==b.cur&&Math.abs(c.Ktrue-K)<0.02))K=kcGenK();
    s.Ktrue=K;s.T=kcGenT();s.phase="cal";s.Kcal=null;
    s.curC=null;s.rinsed=false;s.filmC=null;s.contam=false;s.filmAt=null;s.runs=[];s.lastPrep=-1;
    hint.textContent=T("مسحت قياسات هذه الخلية وبدأت معايرتها من جديد: المس الخلية في المشهد فتنزل إلى المحلول القياسي.","You cleared this cell's runs and started its calibration afresh: touch the cell in the scene and it lowers into the standard solution.");
    paint();
  };
  session._kcRedo=redo;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#kcRedo").onclick=redo;
  q("#kcRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const s=kc2Sample(b);
    if(s.phase==="calMeas"){recordCal();return;}
    if(s.phase==="meas"){recordRun();return;}
    if(s.phase==="cal"){hint.textContent=T("لا تسجيل في هذه الخطوة: المس الخلية المركبة في المشهد فتنزل إلى المحلول القياسي، ثم سجّل قراءتي الشاشتين.","No recording in this step: touch the fitted cell in the scene and it lowers into the standard solution, then record the two display readings.");return;}
    if(s.phase==="prep"){hint.textContent=T("لا تسجيل في هذه الخطوة: حضّر محلولًا بلمس وعاء تحضيره في المشهد.","No recording in this step: prepare a solution by touching its preparation vessel in the scene.");return;}
    hint.textContent=T("لا تسجيل في هذه الخطوة: اشطف الخلية بلمس زجاجة الماء المقطر إن لزم، ثم المس الخلية فتنزل إلى المحلول، وبعدها سجّل قراءتي الشاشتين.","No recording in this step: rinse the cell by touching the distilled water bottle if needed, then touch the cell and it lowers into the solution, and after that record the two display readings.");
  };
  /* Direct manipulation only: touch a tray cell to fit it, touch
     the fitted cell to lower it into the standard or the
     solution, touch the wash bottle to rinse it, and touch a
     preparation vessel to prepare its dilution. Handlers live
     on the persistent SVG root and hit-test by scene coordinates
     mapped through the element's own box, so they match the
     drawn positions in every fit mode. Touch areas cover each
     element whole, with its label. */
  const svgPt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*720,y:(e.clientY-r.top)/r.height*540};};
  const PREPX=[36,168,292,416,540],PREPW=[110,104,104,104,144];
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e),s=kc2Sample(b);
    const immersedNow=s.phase==="calMeas"||s.phase==="meas";
    const cellX=immersedNow?392:520,cellTopY=immersedNow?226:300;
    if(p.y>=26&&p.y<=134){
      for(let k=0;k<3;k++){
        const tx=28+k*82;
        if(p.x>=tx&&p.x<=tx+76){fitCell(k);e.preventDefault();return;}
      }
    }
    if(p.x>=592&&p.x<=696&&p.y>=228&&p.y<=376){doRinse();e.preventDefault();return;}
    if(p.x>=cellX-30&&p.x<=cellX+56&&p.y>=cellTopY-40&&p.y<=cellTopY+100){
      if(s.phase==="cal"&&s.Kcal==null)immStd();
      else if(s.phase==="cell")immerse();
      else if(s.phase==="calMeas"||s.phase==="meas")hint.textContent=T("الخلية مغمورة الآن والشاشتان تعرضان قراءتيها: اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو.","The cell is immersed now and the two displays show its readings: press «Record reading» and the displays are captured exactly as they stand.");
      else hint.textContent=T("الخلية خارج المحلول الآن: حضّر محلولًا بلمس وعاء تحضيره أولًا.","The cell is out of the solution now: prepare a solution by touching its vessel first.");
      e.preventDefault();return;
    }
    if(p.y>=416&&p.y<=524){
      for(let i=0;i<5;i++){
        if(p.x>=PREPX[i]-6&&p.x<=PREPX[i]+PREPW[i]+6){
          if(s.phase==="prep")doPrepare(i);
          else hint.textContent=T("أوعية التحضير تعمل في خطوة التحضير فقط: سجّل القياس الحالي أولًا أو أتمم المعايرة، ثم حضّر المحلول التالي.","The preparation vessels work in the preparation step only: record the current run first, or complete the calibration, then prepare the next solution.");
          e.preventDefault();return;
        }
      }
    }
  });
  paint();
  b15WireTabs(stage,"kc",b);
}
"use strict";
/* ---------- Exp 77 readings table, graph and extraction ---------- */
function paintKcData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#kcPaneT"),pG=stage.querySelector("#kcPaneG");
  if(!pT||!pG)return;
  const b=session.bench,s=kc2Sample(b);
  const ex=s.Kcal!=null?kcExtract(s.runs,s.Kcal):{ok:false,gates:{counted:0,distinct:0,need:LAB_KC.RUNS,contam:s.runs.some(r=>r.contam)},counted:[],excluded:[]};
  /* ----- readings table pane ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: على الصينية ثلاث خلايا توصيلية (أ، ب، ج) لكل منها ثابتها الحقيقي المختلف الذي تعايره بنفسك، وإكمال خلية واحدة يحقق هدف التجربة. المحلول القياسي KCl تركيزه ","The stated bench constants: on the tray there are three conductivity cells (A, B, C), each with its own different true constant that you calibrate yourself, and completing any one cell achieves the aim of the experiment. The standard solution is KCl of concentration ")}<b dir="ltr">0.010 M</b>${T(" وتوصيليته المعلنة "," and its stated conductivity is ")}<b dir="ltr">0.1413 S/m</b>${T(" عند 25 °C، والمحلول الأصلي "," at 25 °C, the stock is ")}<b dir="ltr">0.100 M</b>${T(" يُخفف إلى 100 mL، وثابت الخلية الاسمي المطبوع "," made up to 100 mL, the printed nominal cell constant is ")}<b dir="ltr">1.00 cm⁻¹</b>${T("، ومقياس المقاومة أصغر تدريج فيه "," , the resistance meter has a least count of ")}<b dir="ltr">0.1 Ω</b>${T(" تحت 200 Ω و"," below 200 ohm and ")}<b dir="ltr">1 Ω</b>${T(" فوقها، والترمومتر أصغر تدريج فيه "," above it, and the thermometer has a least count of ")}<b dir="ltr">0.1 °C</b>${T("، والتوصيلية تتغير مع الحرارة بنحو "," , and the conductivity changes with temperature by about ")}<b dir="ltr">2%</b>${T(" لكل درجة. القياس المحسوب في الاستخراج هو ما نزلت فيه الخلية نظيفة أو مشطوفة بالماء المقطر، والمطلوب 4 قياسات محسوبة بأربعة تركيزات مختلفة للخلية الواحدة. كل القيم في الجدول ملتقطة من الشاشات كما عرضت لحظة التسجيل."," per degree. A run counts in the extraction when the cell went down clean or rinsed with distilled water, and 4 counted runs at four different concentrations are required for the one cell. Every value in the table is captured from the displays exactly as shown at the moment of recording.")}</p>`;
  th+=`<p class="small" style="margin:8px 0 0">${T("الخلايا الثلاث: ","The three cells: ")}${b.cells.map((c,k)=>{
    const e2=c.Kcal!=null?kcExtract(c.runs,c.Kcal):null;
    return T("الخلية ","Cell ")+"ABC"[k]+(c.Kcal==null?T(" لم تُعاير بعد"," not calibrated yet"):T(" ثابتها من معايرتك "," its constant from your calibration is ")+c.Kcal.toFixed(3)+T(" cm⁻¹ وقياساتها المحسوبة "," per cm and its counted runs are ")+(e2?e2.gates.counted:0)+(e2&&e2.ok?T(" والاستخراج مكتمل ✓"," and its extraction is complete ✓"):""));
  }).join(T("؛ ","; "))+T(". الجدول والرسم تحت لخلية ",". The table and graph below are for cell ")}${"ABC"[b.cur]}${T(" المركبة الآن."," currently fitted.")}</p>`;
  if(s.Kcal!=null)th+=`<p class="small" style="margin:8px 0 0">${T("ثابت الخلية المركبة من معايرتك أنت: ","The cell constant of the fitted cell, from your own calibration: ")}<b dir="ltr">${s.Kcal.toFixed(3)} cm⁻¹</b>${T(" (الاسمي المطبوع "," (the printed nominal is ")}<b dir="ltr">1.00 cm⁻¹</b>${T(")، وكل التوصيليات في الجدول والاستخراج محسوبة بثابتك المقاس.","), and every conductivity in the table and the extraction is computed with your measured constant.")}</p>`;
  else th+=`<p class="small" style="margin:8px 0 0">${T("ثابت الخلية المركبة غير محسوب بعد: أتمم خطوة المعايرة بالمحلول القياسي أولًا، فلا توصيلية تُحسب قبلها.","The cell constant of the fitted cell is not computed yet: complete the calibration step with the standard first, for no conductivity is computed before it.")}</p>`;
  if(s.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("التركيز c (mol/L)","Concentration c (mol/L)")}</th><th>${T("المقاومة R (Ω)","Resistance R (Ω)")}</th><th>${T("الحرارة T (°C)","Temperature T (°C)")}</th><th>${T("κ عند 25 °C (mS/cm)","κ at 25 °C (mS/cm)")}</th><th>${T("Λm (S·cm²/mol)","Λm (S·cm²/mol)")}</th><th>${T("√c","√c")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${s.runs.map((r,i)=>{
      const kap=s.Kcal!=null?s.Kcal/r.R/(1+LAB_KC.ALPHA*(r.T-25)):null;
      const lam=kap!=null?1000*kap/r.c:null;
      const st=r.contam?T("مستبعد: تلوث لعدم الشطف","Excluded: contaminated, no rinse"):T("محسوب","Counted");
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.c.toFixed(3)}</td><td dir="ltr">${r.R<200?r.R.toFixed(1):Math.round(r.R)}</td><td dir="ltr">${r.T.toFixed(1)}</td><td dir="ltr">${kap!=null?(kap*1000).toFixed(3):""}</td><td dir="ltr">${lam!=null?lam.toFixed(1):""}</td><td dir="ltr">${Math.sqrt(r.c).toFixed(3)}</td><td>${st}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delkc="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه الخلية: عاير ثابتها بالمحلول القياسي، ثم حضّر محلولًا بلمس وعائه واشطف الخلية بلمس زجاجة الماء المقطر والمس الخلية لتنزل إليه وسجّل قراءة الشاشتين.","No runs yet for this cell: calibrate its constant with the standard, then prepare a solution by touching its vessel, rinse the cell by touching the distilled water bottle, touch the cell to lower it, and record the two display readings.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("حالة بوابات الاستخراج: قياسات محسوبة ","Extraction gate status: counted runs ")}${AR(ex.gates.counted)}${T(" بأربعة تركيزات مختلفة على الأقل، والمميز منها "," at at least four different concentrations, of which the distinct ones are ")}${AR(ex.gates.distinct)}${(ex.gates.counted>=4&&ex.gates.distinct>=4)?" ✓":""}${ex.gates.contam?T("، ويوجد قياس مستبعد لتلوثه بغشاء محلول سابق لعدم الشطف"," , and there is a run excluded for contamination by a film of a previous solution because the rinse was skipped"):""}.</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delkc]").forEach(bt=>bt.onclick=()=>{s.runs.splice(+bt.dataset.delkc,1);if(session._kcPaint)session._kcPaint();else paintKcData(session);});
  /* ----- graph and extraction pane ----- */
  let out="";
  const plotRuns=s.Kcal!=null?s.runs.map(r=>{
    const kap=s.Kcal/r.R/(1+LAB_KC.ALPHA*(r.T-25));
    return {x:Math.sqrt(r.c),y:1000*kap/r.c};
  }).filter(p=>p.y>0):[];
  if(plotRuns.length>=2){
    out+=labPlot12(plotRuns,{prefix:"kcG1",aria:T("رسم التوصيلية المولية ضد الجذر التربيعي للتركيز: نقاط من قياساتك وخط كولراوش المستقيم الذي مقطعه هو Λ°","Graph of the molar conductivity against the square root of the concentration: points from your runs and the Kohlrausch straight line whose intercept is Lambda degree"),xTitle:T("الجذر التربيعي للتركيز √c","Square root of the concentration √c"),yTitle:T("التوصيلية المولية Λm (S·cm²/mol)","Molar conductivity Λm (S·cm²/mol)"),xMin:0,yMin:0,fit:ex.ok?{slope:ex.slope,inter:ex.L0}:null,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
    if(ex.ok)out+=`<p class="small" style="margin:6px 0 0">${T("الخط المستقيم هو خط كولراوش من نقاطك المحسوبة: ميله سالب لأن التجاذب بين الأيونات يعيق حركتها أكثر كلما زاد التركيز، وامتداده إلى الجذر صفر يقطع محور Λm عند التخفيف اللانهائي حيث تتحرك الأيونات مستقلة. والنقاط المنحرفة بوضوح عن الخط هي قياسات مستبعدة ملوثة.","The straight line is the Kohlrausch line from your counted points: its slope is negative because the interionic attraction hinders the motion of the ions more as the concentration rises, and its extension to root zero cuts the Lambda m axis at infinite dilution, where the ions move independently. Points lying clearly off the line are excluded contaminated runs.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 4 قياسات محسوبة بأربعة تركيزات مختلفة: قياساتك المحسوبة الآن ","The extraction opens after 4 counted runs at four different concentrations: your counted runs now are ")}${AR(ex.gates.counted)}${T(" والمميز من تركيزاتها "," and their distinct concentrations are ")}${AR(ex.gates.distinct)}${T(". أكمل قياسات نظيفة بتركيزات مختلفة حتى تكتمل.",". Complete clean runs at different concentrations until they are complete.")}</p>`;
    if(ex.gates.contam){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قياس مستبعد، وسبب الاستبعاد محدد ومعلن: نزلت الخلية في ذلك القياس إلى محلول مختلف التركيز دون أن تُشطف بالماء المقطر، فبقي على لوحيها غشاء من المحلول السابق اختلط بالمحلول الجديد، فجاءت مقاومته منحازة نحو السابق وتوصيليته المولية كاذبة بقدر لا يصح معه إدخالها في خط كولراوش. إدخال هذا القياس في الاستخراج يكذب المقطع المستخرج، ولهذا يُستبعد. المطلوب بالضبط: اشطف الخلية بلمس زجاجة الماء المقطر قبل كل نزول إلى محلول يختلف تركيزه عن سابقه، وأعد قياس التركيز الملوث بعد الشطف، حتى تحصل على 4 قياسات محسوبة بأربعة تركيزات مختلفة.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: in that run the cell went down into a solution of a different concentration without being rinsed with distilled water, so a film of the previous solution stayed on its two plates and mixed with the new solution, and its resistance came out biased toward the previous one and its molar conductivity falsified by an amount that cannot be allowed into the Kohlrausch line. Including this run in the extraction would falsify the extracted intercept, so it is excluded. Exactly what is required: rinse the cell by touching the distilled water bottle before every descent into a solution whose concentration differs from the previous one, and repeat the contaminated concentration after rinsing, until you have 4 counted runs at four different concentrations.")}</p>`;
    }
    if(s.runs.length)out+=`<button class="btn amber block" id="kcRedo2" style="margin-top:10px;min-height:52px">${T("مسح قياسات هذه الخلية والبدء من جديد","Clear this cell's runs and start afresh")}</button>`;
  }else{
    out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("ثابت الخلية من معايرتك بالمحلول القياسي (κ المعلنة في مقاومتك عند حرارتك)","The cell constant from your calibration with the standard (its stated conductivity times your resistance at your temperature)")}</span><b dir="ltr">${s.Kcal.toFixed(3)} cm⁻¹</b></div>
     ${ex.counted.map((r,k)=>`<div class="lab-xrow"><span>${T("الخطوة ","Step ")}${AR(k+1)}${T(": القياس "," : run ")}${AR(r.i+1)}${T(" بتركيز "," at a concentration of ")}${r.c.toFixed(3)}${T(" M، التوصيلية النوعية من ثابت الخلية على مقاومتك مصححة إلى 25 °C"," M, the specific conductivity from the cell constant over your resistance, corrected to 25 °C")}</span><b dir="ltr">${(r.kap*1000).toFixed(3)} mS/cm</b></div>
     <div class="lab-xrow"><span>${T("التوصيلية المولية لهذا القياس Λm تساوي 1000κ على التركيز، وجذر تركيزه","The molar conductivity of this run, Lambda m equals 1000 kappa over the concentration, and the root of its concentration")}</span><b dir="ltr">${r.lam.toFixed(1)} S·cm²/mol , √c = ${r.sqrtc.toFixed(3)}</b></div>`).join("")}
     <div class="lab-xrow"><span>${T("ميل خط كولراوش من نقاطك المحسوبة بأقل المربعات","The slope of the Kohlrausch line from your counted points, by least squares")}</span><b dir="ltr">${ex.slope.toFixed(1)} S·cm²/mol</b></div>
     <div class="lab-xrow"><span>${T("مقطع الخط عند الجذر صفر، وهو Λ° عند التخفيف اللانهائي","The intercept of the line at root zero, which is Lambda degree at infinite dilution")}</span><b dir="ltr">${ex.L0.toFixed(1)} S·cm²/mol</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة Λ° لكلوريد البوتاسيوم عند 25 °C","The accepted Lambda degree of potassium chloride at 25 °C")}</span><b dir="ltr">149.9 S·cm²/mol</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في Λ°","Your percentage error in Lambda degree")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>`;
    const score=Math.max(0,Math.min(100,Math.round(100-8*ex.err)));
    out+=`<button class="btn primary block" id="kcFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pG.innerHTML=out;
    const fb=pG.querySelector("#kcFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows77=ex.counted.map(r=>[+r.sqrtc.toFixed(3),Math.round(r.lam)]);window.LAB_REPORT={n:77,rows:rows77,cols:{a:["الجذر التربيعي للتركيز √c","Square root of concentration √c"],b:["التوصيلية المولية Λm (S·cm²/mol)","Molar conductivity Λm (S·cm²/mol)"]},meta:{runs:ex.counted.length,Kcal:+s.Kcal.toFixed(3),slope:+ex.slope.toFixed(1),cell:"ABC"[b.cur]},graph:{pts:rows77},result:{sym:"Λ°",value:ex.L0,unit:"S·cm²/mol",accepted:149.9,errPct:ex.err}};}catch(e){}
      const explain=T(
        "قست التوصيلية المولية عند التخفيف اللانهائي لكلوريد البوتاسيوم بيدك على الخلية "+"ABC"[b.cur]+": عايرت خلية التوصيلية بمحلول قياسي 0.01 M فكان ثابت الخلية من قراءاتك "+AR(s.Kcal.toFixed(3))+" cm⁻¹، وحضّرت محاليل بتركيزات مختلفة بالتخفيف بنفسك، وشطفت الخلية بالماء المقطر بين المحاليل، والتقطت مقاومة كل محلول وحرارته من الشاشتين. قياساتك المحسوبة "+AR(ex.counted.length)+" رسمت خط كولراوش ميله "+AR(ex.slope.toFixed(1))+" ومقطعه عند الجذر صفر "+AR(ex.L0.toFixed(1))+" S·cm²/mol، بنسبة خطأ "+AR(ex.err.toFixed(2))+" بالمئة عن المقبول 149.9 S·cm²/mol. الدرس: التوصيلية المولية ليست ثابتًا للمحلول، بل تنقص خطيًا مع جذر التركيز لأن التجاذب بين الأيونات يعيق حركتها، وقيمتها عند التخفيف اللانهائي لا تُقاس مباشرة أبدًا بل تُستخرج بامتداد الخط إلى التركيز صفر، وثابت الخلية نفسه لا يُعرف إلا بالمعايرة بمحلول قياسي، والشطف بين المحاليل شرط صدق لا إجراء شكلي.",
        "You measured the molar conductivity at infinite dilution of potassium chloride by hand on cell "+"ABC"[b.cur]+": you calibrated the conductivity cell with a 0.01 M standard, so the cell constant from your readings was "+s.Kcal.toFixed(3)+" per cm, you prepared solutions of different concentrations by dilution yourself, rinsed the cell with distilled water between solutions, and captured the resistance and temperature of each solution from the displays. Your "+ex.counted.length+" counted runs drew a Kohlrausch line of slope "+ex.slope.toFixed(1)+" whose intercept at root zero is "+ex.L0.toFixed(1)+" S cm squared per mol, an error of "+ex.err.toFixed(2)+" percent against the accepted 149.9 S cm squared per mol. The lesson: the molar conductivity is not a constant of the solution; it decreases linearly with the root of the concentration because the interionic attraction hinders the motion of the ions, and its value at infinite dilution is never measured directly but extracted by extending the line to zero concentration, and the cell constant itself is only known by calibration against a standard solution, and rinsing between solutions is a condition of honesty, not a formality.");
      completeExp(session.exp,score,explain);
    };
    return;
  }
  pG.innerHTML=out;
  const rb=pG.querySelector("#kcRedo2");
  if(rb)rb.onclick=()=>{if(session._kcRedo)session._kcRedo();};
}

/* The fitted cell's extraction, pure: the shipped kcExtract over
   the fitted cell's own recorded runs and its own calibrated
   constant, or the unmet gates before calibration. */
function kcExtractBench(b){
  const s=kc2Sample(b);
  if(s.Kcal==null)return {ok:false,gates:{counted:0,distinct:0,need:LAB_KC.RUNS,contam:s.runs.some(r=>r.contam)},counted:[],excluded:[],cell:b.cur,Kcal:null};
  const ex=kcExtract(s.runs,s.Kcal);
  ex.cell=b.cur;ex.Kcal=s.Kcal;
  return ex;
}

/* The bench's standing display values, pure: everything the
   scene itself states openly (which cell is fitted, its phase,
   its calibrated constant once the learner has measured it,
   the prepared concentration, whether the cell is rinsed or
   carries a film of a different solution, the resistance and
   temperature exactly when the displays show them, and the
   counted, distinct and excluded tallies of every cell from
   the shipped extractor). It never exposes a cell's true
   constant before the learner calibrates it. */
function kcCalcOf(b){
  const s=kc2Sample(b);
  const ex=kcExtractBench(b);
  const hasLiquid=s.phase==="calMeas"||s.phase==="cell"||s.phase==="meas";
  return {cur:b.cur,phase:s.phase,Kcal:s.Kcal,curC:s.curC,rinsed:!!s.rinsed,
    filmC:s.filmC,contam:!!s.contam,
    needRinse:s.phase==="cell"&&!s.rinsed&&s.filmC!=null&&s.curC!=null&&Math.abs(s.filmC-s.curC)>1e-12,
    dispR:kcDispR(s),dispT:hasLiquid?s.T:null,
    runs:s.runs.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    excluded:ex.excluded.length,ok:ex.ok,
    L0:ex.ok?ex.L0:null,slope:ex.ok?ex.slope:null,err:ex.ok?ex.err:null,
    cells:b.cells.map((c,k)=>{
      const e2=c.Kcal!=null?kcExtract(c.runs,c.Kcal):null;
      return {k:k,Kcal:c.Kcal,runs:c.runs.length,
        counted:e2?e2.gates.counted:0,distinct:e2?e2.gates.distinct:0,
        excluded:e2?e2.excluded.length:c.runs.filter(r=>r.contam).length,
        ok:!!(e2&&e2.ok)};
    })};
}

/* The shipped record gate, pure: mirrors, in the shipped
   order, what a press of the Record reading button does at
   the bench's current state, and returns the name of the gate
   that would refuse to record (or null when the press lands
   the calibration or a run). It computes with the bench state
   only and names gates only. */
function kcGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  const s=kc2Sample(b);
  if(s.phase==="cal")return "calibrate";
  if(s.phase==="prep")return "prepare";
  if(s.phase==="cell")return "immerse";
  return null;
}

/* ---------- Exp 77 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[77]=buildKcBench;
window.ORB_LAB_77={meta:{id:77,engine:"1.0"},
  mount:function(session){return buildKcBench(session);},
  paintData:function(session){return paintKcData(session);},
  extract:kcExtractBench,calc:kcCalcOf,gateKey:kcGateKey};
