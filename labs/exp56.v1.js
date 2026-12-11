/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 56 (superconductivity
   and the Meissner effect. The learner picks one of three samples,
   A, B and C, from the chips above the scene, each with a stated
   normal resistance and magnet field and a critical temperature
   that stays the unknown to measure, switches the power by tapping
   the rocker on the cryostat controller front, opens the coolant
   valve by tapping its wheel on the cooling pipe, turns the
   setpoint knob by dragging it around its centre (the two step
   pads and the keyboard arrows refine it by 1 K), waits for the
   actual temperature to settle on the glass thermometer, and in
   stage one records the resistance on the ohmmeter panel at at
   least eight temperatures spanning the transition, so the
   midpoint of the drop of the learner's own curve, by linear
   interpolation between the two bracketing points, gives the
   critical temperature. Stage two then records the field probe
   reading well above and well below the transition and the
   learner judges the expulsion from the ratio of the two
   readings. Completing one sample achieves the goal, and each
   sample keeps its own preserved rows, probe readings, graph,
   extraction and verdict).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 56; it is cached by the
   browser after that first load. The deliberate differences
   from the inline original are text composition only: the
   bench state line (#scState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new scStageText, every value still read from the same bench
   state (the completed-samples count it used to compute inside
   paintState is now computed inside scStageText, so the old
   line was removed as dead), and the caption line inside the
   scene, which ran far wider than the scene itself in both
   languages, is shortened so it reads fully in Arabic and
   English.
   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[56] = buildScBench) and publishes
   window.ORB_LAB_56 = { meta: { id: 56, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.
   What stays in index.html on purpose, mirroring the Exp 55
   split: the LAB_DEFS[56] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built; the
   init calls scMakeSamples from here), the theory, quiz and
   numeric content for experiment 56, and the fs56 workspace
   shell, prep contract and prediction, free play, sound and
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards. Shared
   primitives that stay in the shell and are named here: the
   platform helpers T, AR, b14Screw, ppScrew, b15DarkPanel,
   feedbackBox, typesetInlineTex, renderLabInstructions and
   completeExp, and the kit graph helper labPlot12. No other sc
   helper is called directly by any other experiment's bench
   (grep proof at build time: zero references to LAB_SC,
   SC_GEOM or any sc function outside this module and the
   LAB_DEFS[56] descriptor across index.html and labs/*.js).
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 56: SUPERCONDUCTIVITY AND THE MEISSNER EFFECT
   M5 REBUILD (2026-12-06) to the realistic-bench paradigm
   of Experiments 51, 53, 54 and 55. ONE unified workspace:
   the cryostat with its sample and levitating magnet, the
   coolant valve wheel on its pipe, and the cryostat
   controller front (power rocker, rotary setpoint knob,
   setpoint window and two 1 K step pads) are drawn in one
   scene, and the glass thermometer and the stage meter
   (the ohmmeter in stage 1, the field probe in stage 2)
   are the instrument panels of the workspace below it.
   DIRECT MANIPULATION ONLY: the power rocker and the
   valve wheel are tapped in the scene itself, the
   setpoint knob is rotated by dragging it around its own
   centre and refined by the two step pads or the keyboard
   arrows at exactly 1 K, and there is no HTML slider and
   nothing is typed: the recorded temperature is the
   settled actual temperature standing on the glass
   thermometer, and the recorded resistance or field is
   the value the standing meter panel itself displays.

   SINGLE SOURCE OF TRUTH: SC_GEOM below defines the
   valve wheel centre and radius, the controller knob
   centre and radius and every hit rectangle exactly
   once; the scene drawing, the hit tests and the knob
   drag conversion all read it. The physics chain is
   likewise single-sourced: scFrac gives the
   superconducting fraction of the fitted sample, scT
   rounds the one actual temperature at the glass
   thermometer's 1 K granularity, and scR and scB round
   the resistance and the field through the meter panels'
   own granularity (0.01 ohm and 1 mT), so the panels,
   the row stamps and the extraction can never disagree.
   The shipped generator sets, gates, tolerances and the
   scoring formula are unchanged.

   SAMPLES: samples A, B and C are fixed combinations
   drawn from the shipped generator sets LAB_SC, with
   clearly separated critical temperatures 86, 90 and
   94 K (widths 1.6, 2.0 and 2.4 K, normal resistances
   2.40, 3.60 and 4.80 ohm, magnet fields 300, 360 and
   420 mT), each with its own preserved stage one rows,
   field probe readings, graph, extraction and verdict;
   completing ONE sample satisfies the goal. A coolant
   valve drives the actual temperature towards the set
   value only while it is open; the thermometer, both
   meters, the scene and the recording all read the one
   actual temperature, and recording waits for it to
   settle. Stage 1 guards pin both plateaus (a point at
   least 15 K above the transition and one at least 15 K
   below it) and require the two points bracketing the
   midpoint of the drop to be at most 4 K apart; the
   extraction takes the critical temperature as that
   midpoint, by linear interpolation shown with the
   learner's own numbers. Stage 2: the learner records
   the probe reading above and below the transition and
   reports the expulsion verdict from their own readings.
   ============================================================ */
const LAB_SC={TcSet:[86,88,90,92,94],WSet:[1.6,2.0,2.4],RnSet:[2.40,3.60,4.80],B0Set:[300,360,420],TMIN:4,TMAX:120,
  SAMPLES:[{Tc:86,w:1.6,Rn:2.40,B0:300},{Tc:90,w:2.0,Rn:3.60,B0:360},{Tc:94,w:2.4,Rn:4.80,B0:420}]};
/* SC_GEOM: the one measurement-geometry definition of
   this bench. The valve wheel centre and radius sit on
   the cooling pipe; the knob centre and radius and the
   rectangles place the controller front's power rocker
   and its two step pads. Scene, hit tests and the drag
   conversion all read this. */
const SC_GEOM={valve:{x:240,y:28,r:17},
  knob:{x:228,y:222,r:16,hit:25},
  pwr:{x:20,y:207,w:50,h:30},
  padL:{x:262,y:207,w:38,h:30},padR:{x:306,y:207,w:38,h:30}};
function scFrac(b,T){return 1/(1+Math.exp(-(T-b.Tc)/b.w));}
function scT(b){return Math.round(b.Tact==null?b.Tset:b.Tact);}
function scR(b){return Math.round(b.Rn*scFrac(b,scT(b))*100)/100;}
function scB(b){return Math.round(b.B0*scFrac(b,scT(b)));}
function scMakeSamples(){return LAB_SC.SAMPLES.map(s=>({Tc:s.Tc,w:s.w,Rn:s.Rn,B0:s.B0,rows:[],meiss:[],verdict:null}));}
function scSample(b){return b.samples[b.ix||0];}
function scMirror(session){const b=session.bench,s=scSample(b);b.Tc=s.Tc;b.w=s.w;b.Rn=s.Rn;b.B0=s.B0;session.rows=s.rows;b.meiss=s.meiss;}
function scThermSVG(Tv){
  const yOf=t=>306-t*(260/130);
  let ticks="";
  for(let t=0;t<=130;t++){
    const y=yOf(t),len=t%10===0?16:(t%5===0?11:6.5);
    ticks+=`<line class="${t%10===0?"ins-tick-l":"ins-tick"}" x1="159" y1="${y.toFixed(1)}" x2="${(159+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(t%10===0)ticks+=`<text class="ins-num" x="181" y="${(y+3.5).toFixed(1)}">${t}</text>`;
  }
  return `<svg viewBox="0 0 300 384" role="img" aria-label="${T("ترمومتر زجاجي للحرارة المنخفضة في الكريوستات، تدريجه من صفر إلى 130 كلفن","A low temperature glass thermometer in the cryostat, its scale running from 0 to 130 kelvin")}">
    <rect class="ins-plate" x="112" y="34" width="92" height="284" rx="8"/>
    <rect class="pp-shade" x="112" y="34" width="92" height="10" rx="5"/>
    ${ppScrew(124,52)}${ppScrew(124,302)}
    <rect class="ins-glass" x="143" y="40" width="14" height="268" rx="7"/>
    <rect class="pp-glass" x="144" y="48" width="2.6" height="238" rx="1.3"/>
    <circle class="ins-glass" cx="150" cy="318" r="17"/>
    <circle cx="150" cy="318" r="11" fill="#38bdf8"/>
    <rect x="146.5" y="${yOf(Tv).toFixed(1)}" width="7" height="${(318-yOf(Tv)).toFixed(1)}" fill="#38bdf8"/>
    ${ticks}
    <text class="ins-unit" x="150" y="22" text-anchor="middle">K</text>
    <text class="ins-lc" x="150" y="378" text-anchor="middle">LC = 1 K · 0 - 130 K</text>
  </svg>`;
}
function scOhmSVG(b){
  if(!b.power)return b15DarkPanel("SAMPLE RESISTANCE",T("شغّل طاقة المنصة لتشغيل عدّاد المقاومة","Switch the bench power on to run the resistance meter"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة أومميتر رقمية تعرض مقاومة العينة بالأوم","A digital ohmmeter panel displaying the sample resistance in ohms")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">SAMPLE RESISTANCE</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${scR(b).toFixed(2)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">Ω</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 10 Ω</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.01 Ω</text>
  </svg>`;
}
function scGaussSVG(b){
  if(!b.power)return b15DarkPanel("FIELD PROBE",T("شغّل طاقة المنصة لتشغيل مجس المجال","Switch the bench power on to run the field probe"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة مجس مجال رقمية بأسلوب الجاوسميتر تعرض المجال داخل العينة بالملي تسلا","A digital field probe panel in gaussmeter style displaying the field inside the sample in millitesla")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">FIELD PROBE · INSIDE SAMPLE</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${scB(b)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">mT</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 500 mT</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 mT</text>
  </svg>`;
}
function scSceneInner(b){
  const G=SC_GEOM,Tv=scT(b),f=scFrac(b,Tv);
  const lift=b.power?Math.max(0,Math.min(1,(0.5-f)/0.45)):0;
  const gap=lift*20,magBot=138-gap,magTop=magBot-16;
  const cold=Tv<=70,sup=b.power&&f<0.5;
  let lines="";
  [-24,-8,8,24].forEach(dx=>{
    const sx=180+dx,sy=magBot+2;
    const bow=lift*(dx>=0?30:-30)*(Math.abs(dx)/24),ex=sx+lift*(dx>=0?20:-20);
    lines+=`<path d="M ${sx} ${sy.toFixed(1)} Q ${(sx+bow).toFixed(1)} ${((sy+170)/2).toFixed(1)} ${ex.toFixed(1)} 170" fill="none" stroke="#60a5fa" stroke-width="1.6" opacity="${b.power?0.8:0.25}"/>`;
  });
  let frost="";
  if(cold){for(let i=0;i<14;i++){frost+=`<circle cx="${(98+(i*53)%164)}" cy="${(174+(i*29)%13)}" r="1.7" fill="#bae6fd" opacity="0.85"/>`;}}
  let flow="";
  if(b.power&&b.valve){[262,284,306].forEach(x=>{flow+=`<path d="M ${x} 11 l 7 5 l -7 5" fill="none" stroke="#7dd3fc" stroke-width="2"/>`;});}
  const cap=!b.power?T("شغّل الطاقة من مفتاح المتحكم","Switch the power on at the rocker")
    :(b.Tact!==b.Tset?(!b.valve?T("الصمام مغلق: الحرارة ثابتة عند ","Valve closed: holding at ")+Tv+" K"
      :T("الحرارة تتحرك نحو القيمة المضبوطة…","Temperature moving to the set value…"))
    :(sup?T("تحت الحرارة الحرجة: مايسنر، المغناطيس طافٍ","Below Tc: Meissner, magnet levitating")
      :T("الحالة العادية: المجال يخترق العينة","Normal state: field passes through")));
  const capCol=(!b.power||b.Tact===b.Tset)?(sup?"#38bdf8":"var(--muted)"):"#f59e0b";
  const ka=(-135+270*(b.Tset-LAB_SC.TMIN)/(LAB_SC.TMAX-LAB_SC.TMIN))*Math.PI/180;
  const kx=(G.knob.x+11*Math.sin(ka)).toFixed(1),ky=(G.knob.y-11*Math.cos(ka)).toFixed(1);
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${g.y+19}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:10px;font-weight:700">${label}</text>`;
  return `
   <defs>
     <linearGradient id="scGradSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7e1ec"/><stop offset="0.45" stop-color="#9db1c7"/><stop offset="1" stop-color="#c3d0de"/></linearGradient>
     <linearGradient id="scGradWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2436"/><stop offset="1" stop-color="#12334a"/></linearGradient>
     <linearGradient id="scGradDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4656"/><stop offset="1" stop-color="#232932"/></linearGradient>
   </defs>
   <rect class="b13-bench" x="0" y="252" width="360" height="8"/>
   <rect class="b13-benchfront" x="0" y="260" width="360" height="20"/>
   <path d="M 240 46 V 16 H 330 V 30" fill="none" stroke="#7d8fa8" stroke-width="6" stroke-linecap="round"/>
   <path d="M 240 46 V 16 H 330 V 30" fill="none" stroke="#aebdcf" stroke-width="2.4" stroke-linecap="round"/>
   ${flow}
   <circle cx="${G.valve.x}" cy="${G.valve.y}" r="${G.valve.r}" fill="none" stroke="${b.sel==="valve"?"var(--amber)":"none"}" stroke-width="2"/>
   <g stroke="${b.valve?"#38bdf8":"#8fa0b5"}" stroke-width="3" fill="none">
     <circle cx="240" cy="28" r="10.5"/>
     <line x1="240" y1="17.5" x2="240" y2="38.5"/><line x1="229.5" y1="28" x2="250.5" y2="28"/>
     <line x1="232.6" y1="20.6" x2="247.4" y2="35.4"/><line x1="247.4" y1="20.6" x2="232.6" y2="35.4"/>
   </g>
   <circle cx="240" cy="28" r="2.6" fill="${b.valve?"#38bdf8":"#8fa0b5"}"/>
   <text class="ins-num-sm" x="292" y="42" text-anchor="middle" style="fill:${b.valve?"#38bdf8":"var(--muted)"};font-weight:700">${T("الصمام ","valve ")}${b.valve?T("مفتوح","OPEN"):T("مغلق","CLOSED")}</text>
   <rect x="78" y="46" width="204" height="17" rx="7" class="b13-body"/>
   <rect x="78" y="46" width="204" height="7" rx="3.5" class="b13-shade"/>
   ${b14Screw(89,54)}${b14Screw(271,54)}
   <rect x="86" y="63" width="188" height="129" rx="12" fill="url(#scGradSteel)" stroke="var(--ink)" stroke-width="1.4"/>
   <line x1="86" y1="76" x2="274" y2="76" stroke="#7d8fa8" stroke-width="1" opacity="0.6"/>
   <line x1="86" y1="182" x2="274" y2="182" stroke="#7d8fa8" stroke-width="1" opacity="0.6"/>
   ${cold?`<rect x="88" y="150" width="184" height="40" rx="10" fill="#e0f2fe" opacity="0.20"/>`:""}
   ${frost}
   <rect x="104" y="80" width="152" height="94" rx="10" fill="url(#scGradWin)" stroke="#54687e" stroke-width="2"/>
   <rect x="173" y="80" width="14" height="20" fill="#8fa6bd" stroke="var(--ink)" stroke-width="0.8"/>
   <line x1="180" y1="84" x2="180" y2="${magTop.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.45"/>
   ${lines}
   <rect x="166" y="152" width="28" height="18" fill="#8fa6bd" stroke="var(--ink)" stroke-width="0.8"/>
   <ellipse cx="180" cy="139" rx="${(30-lift*8).toFixed(1)}" ry="3" fill="#000000" opacity="${(0.38-lift*0.22).toFixed(2)}"/>
   <rect x="140" y="138" width="80" height="14" rx="4" fill="${sup?"#38bdf8":"#b45309"}" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="140" y="138" width="80" height="5" rx="2.5" fill="#ffffff" opacity="0.18"/>
   <text x="180" y="148.5" text-anchor="middle" style="fill:#f8fafc;font-size:8px;font-weight:700">SAMPLE</text>
   <path d="M 150 138 C 138 122 128 112 116 104" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.9"/>
   <path d="M 168 138 C 160 120 148 106 132 98" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.9"/>
   <path d="M 192 138 C 200 120 212 106 228 98" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.9"/>
   <path d="M 210 138 C 222 122 232 112 244 104" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.9"/>
   <circle cx="150" cy="138" r="2.3" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.6"/>
   <circle cx="168" cy="138" r="2.3" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.6"/>
   <circle cx="192" cy="138" r="2.3" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.6"/>
   <circle cx="210" cy="138" r="2.3" fill="#fbbf24" stroke="var(--ink)" stroke-width="0.6"/>
   <g>
     <rect x="148" y="${magTop.toFixed(1)}" width="32" height="16" rx="3" fill="#ef4444" stroke="var(--ink)" stroke-width="1.2"/>
     <rect x="180" y="${magTop.toFixed(1)}" width="32" height="16" rx="3" fill="#3b82f6" stroke="var(--ink)" stroke-width="1.2"/>
     <rect x="148" y="${magTop.toFixed(1)}" width="64" height="5" rx="2.5" fill="#ffffff" opacity="0.20"/>
     <text x="164" y="${(magTop+12).toFixed(1)}" text-anchor="middle" style="fill:#ffffff;font-size:9px;font-weight:700">N</text>
     <text x="196" y="${(magTop+12).toFixed(1)}" text-anchor="middle" style="fill:#ffffff;font-size:9px;font-weight:700">S</text>
   </g>
   <text class="ins-num-sm" x="180" y="199" text-anchor="middle" style="fill:${capCol};font-weight:700;font-size:10px">${cap}</text>
   <rect x="12" y="204" width="336" height="44" rx="7" fill="url(#scGradDeck)" stroke="${b.sel==="pwr"||b.sel==="knob"?"#4b5563":"#12161c"}" stroke-width="0.8"/>
   <rect x="12" y="204" width="336" height="9" rx="7" fill="#ffffff" opacity="0.07"/>
   <circle cx="30" cy="214" r="1.8" fill="#79828f"/><circle cx="30" cy="238" r="1.8" fill="#79828f"/><circle cx="330" cy="214" r="1.8" fill="#79828f"/><circle cx="330" cy="238" r="1.8" fill="#79828f"/>
   <rect x="${G.pwr.x}" y="${G.pwr.y}" width="${G.pwr.w}" height="${G.pwr.h}" rx="5" fill="${b.power?"#14532d":"#1c2025"}" stroke="${b.sel==="pwr"?"#fbbf24":"#5b6572"}" stroke-width="${b.sel==="pwr"?2:1.2}"/>
   <text x="${G.pwr.x+G.pwr.w/2}" y="${G.pwr.y+19}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${b.power?"#86efac":"#9aa5b3"}">${b.power?"ON":"OFF"}</text>
   <rect x="84" y="206" width="104" height="32" rx="5" fill="#0b1a21"/>
   <text x="136" y="217" text-anchor="middle" style="fill:#9fd8bb;font-size:7.5px;font-weight:700">${T("الحرارة المضبوطة","SETPOINT")}</text>
   <text x="136" y="233" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:14px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.Tset} K</text>
   <circle cx="${G.knob.x}" cy="${G.knob.y}" r="${G.knob.r}" fill="#171c24" stroke="${b.sel==="knob"?"var(--amber)":"#5b6572"}" stroke-width="${b.sel==="knob"?2.4:1.4}"/>
   <line x1="${G.knob.x}" y1="${G.knob.y}" x2="${kx}" y2="${ky}" stroke="#e5e7eb" stroke-width="2" stroke-linecap="round"/>
   <circle cx="${G.knob.x}" cy="${G.knob.y}" r="2.2" fill="#9aa5b3"/>
   ${pad(G.padL,"−1 K",b.sel==="padL")}${pad(G.padR,"+1 K",b.sel==="padR")}
   <text class="ins-num-sm" x="303" y="246" text-anchor="middle" style="font-size:7.5px">${T("وسادتا خطوة 1 K","1 K step pads")}</text>
   <text class="ins-num-sm" x="136" y="246" text-anchor="middle" style="font-size:7.5px">${T("أدر المقبض بسحبه حول مركزه","drag the knob around its centre")}</text>`;
}
function scBracket(rows){
  const s=rows.slice().sort((a,b)=>a.T-b.T);
  let Rmax=-Infinity,Rmin=Infinity;
  s.forEach(r=>{Rmax=Math.max(Rmax,r.R);Rmin=Math.min(Rmin,r.R);});
  const mid=(Rmax+Rmin)/2;
  for(let i=0;i<s.length-1;i++){
    const a=s[i],c=s[i+1];
    if((a.R-mid)*(c.R-mid)<=0&&c.R!==a.R)return {a:a,c:c,mid:mid,Rmax:Rmax,Rmin:Rmin,th:a.T+(mid-a.R)*(c.T-a.T)/(c.R-a.R)};
  }
  return null;
}
function scTcHat(rows){
  const br=scBracket(rows);
  return br?br.th:null;
}
function scStage1Ready(rows,b){
  if(rows.length<8)return false;
  let Rmax=-Infinity;
  rows.forEach(r=>{Rmax=Math.max(Rmax,r.R);});
  if(!(Rmax>0))return false;
  if(b){
    if(!rows.some(r=>r.T>=b.Tc+15))return false;
    if(!rows.some(r=>r.T<=b.Tc-15))return false;
  }
  const low=rows.some(r=>r.R<=0.15*Rmax),high=rows.some(r=>r.R>=0.85*Rmax);
  const midN=rows.filter(r=>r.R>0.15*Rmax&&r.R<0.85*Rmax).length;
  if(!(low&&high&&midN>=2))return false;
  const br=scBracket(rows);
  return !!br&&(br.c.T-br.a.T)<=4;
}
function scMeissPair(meiss){
  if(!meiss||meiss.length<2)return null;
  const s=meiss.slice().sort((a,b)=>a.T-b.T);
  return {lo:s[0],hi:s[s.length-1]};
}
function scMeissReady(sample){
  const pr=scMeissPair(sample.meiss);
  return !!pr&&pr.hi!==pr.lo&&pr.hi.T>=sample.Tc+10&&pr.lo.T<=sample.Tc-10;
}
function scSampleDone(sample){
  return scStage1Ready(sample.rows,sample)&&scMeissReady(sample)&&sample.verdict!=null;
}
/* scStageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the same
   bench state the long state paragraph used to read: the sample
   in use with its stated normal resistance and magnet field, the
   power and valve states, the setpoint and the standing actual
   temperature, the stage, the recorded points and probe
   readings, and the completed samples. It never states the
   critical temperature, which is the unknown the learner
   measures. */
function scStageText(session,b){
  const names=["A","B","C"];
  const smp=scSample(b);
  const s1=scStage1Ready(smp.rows,smp),mr=scMeissReady(smp),done=scSampleDone(smp);
  const settled=b.Tact===b.Tset;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :!b.power?T("الطاقة مطفأة وتشغيلها بضغط مفتاح الطاقة على واجهة المتحكم","the power is off, switch it on by tapping the power rocker on the controller front")
    :!settled&&!b.valve?T("صمام المبرّد مغلق والحرارة ثابتة، وفتحه بضغط عجلته على أنبوب التبريد","the coolant valve is closed and the temperature is holding, open it by tapping its wheel on the cooling pipe")
    :!settled?T("الحرارة تتحرك نحو القيمة المضبوطة وانتظار استقرار الترمومتر","the temperature is moving towards the set value, waiting for the thermometer to settle")
    :done?T("اكتملت هذه العينة والاستخراج والإنهاء من لوحتهما","this sample is complete, the extraction and finishing are in their panel")
    :b.stage===2&&mr?T("حكم الطرد من قراءتي مجسك ثم الإنهاء من لوحة الرسم والاستخراج","judging the expulsion from your two probe readings, then finishing from the graph and extraction panel")
    :b.stage===2?T("المرحلة الثانية: قراءتا مجس المجال فوق الانتقال وأسفله","stage two: the two field probe readings above and below the transition")
    :s1?T("اكتملت المرحلة الأولى وفتح الرسم والاستخراج والمرحلة الثانية","stage one is complete, opening the graph and extraction and stage two")
    :T("المرحلة الأولى: تسجيل المقاومة عند درجات حرارة عبر الانتقال","stage one: recording the resistance at temperatures across the transition");
  const doneSamples=b.samples.filter(ss=>scSampleDone(ss)).length;
  const rec=T("سجّلت: عينة ","Recorded: sample ")+names[b.ix||0]
    +T(" · نقاط مرحلة أولى "," · stage one points ")+smp.rows.length+T(" من "," of ")+8
    +T(" · قراءات مجس "," · probe readings ")+smp.meiss.length
    +T(" · عينات مكتملة "," · completed samples ")+doneSamples+T(" من 3"," of 3");
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :!b.power?T("اضغط مفتاح الطاقة على واجهة المتحكم لتشغيل المنصة","tap the power rocker on the controller front to switch the bench on")
    :!settled&&!b.valve?T("اضغط عجلة صمام المبرّد على أنبوب التبريد لفتحه وانتظر استقرار الترمومتر","tap the coolant valve wheel on the cooling pipe to open it and wait for the thermometer to settle")
    :!settled?T("انتظر حتى يستقر الترمومتر على القيمة المضبوطة تمامًا قبل التسجيل","wait until the thermometer settles exactly on the set value before recording")
    :done?T("افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها، أو اختر عينة أخرى بشريحتها","open the graph and extraction panel, read your result and press the finish button in it, or choose another sample with its chip")
    :b.stage===2&&mr?T("اختر حكم الطرد أسفل لوحة الرسم والاستخراج ثم اضغط زر الإنهاء فيها","choose your expulsion verdict in the graph and extraction panel, then press the finish button in it")
    :b.stage===2?T("سجّل قراءة المجس فوق انتقالك بعشر درجات على الأقل وأخرى أسفل منه بعشر درجات على الأقل","record a probe reading at least ten degrees above your transition and another at least ten degrees below it")
    :s1?T("افتح المرحلة الثانية من شريحتها وسجّل قراءتي المجس فوق الانتقال وأسفله","open stage two from its chip and record the two probe readings above and below the transition")
    :T("أدر مقبض الحرارة إلى درجة حرارة، وانتظر الاستقرار، واقرأ المقاومة على الأومميتر ثم سجّل النقطة، بخطوات دقيقة عبر الهبوط","turn the temperature knob to a temperature, wait for settling, read the resistance on the ohmmeter, then record the point, with fine steps across the drop");
  return T("الخطوة: ","Step: ")+step
    +"\n"+rec+T(" · الحرارة المضبوطة "," · setpoint ")+b.Tset+" K"
      +T(" · الحرارة الفعلية "," · actual temperature ")+scT(b)+" K"
      +" · Rn = "+b.Rn.toFixed(2)+" Ω · B0 = "+b.B0+" mT"
    +"\n"+T("التالي: ","Next: ")+next;
}

function buildScBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one drawn sample and one shared row list)
     into the samples shape: the saved sample's own
     parameters, rows, probe readings and verdict are
     preserved on the sample slot that carries its
     critical temperature (a drawn combination that is
     not one of the three standard samples replaces the
     middle sample), and the other samples start fresh,
     so every session offers three samples. */
  if(!Array.isArray(b.samples)){
    const rows=session.rows||[],meiss=b.meiss||[],verdict=b.verdict!=null?b.verdict:null;
    const saved={Tc:b.Tc,w:b.w,Rn:b.Rn,B0:b.B0};
    b.samples=scMakeSamples();
    let ix=b.samples.findIndex(s=>s.Tc===saved.Tc);
    if(ix<0)ix=1;
    b.samples[ix].Tc=saved.Tc;b.samples[ix].w=saved.w;b.samples[ix].Rn=saved.Rn;b.samples[ix].B0=saved.B0;
    b.samples[ix].rows=rows;b.samples[ix].meiss=meiss;b.samples[ix].verdict=verdict;
    b.ix=ix;b.tblOpen=false;b.sel="knob";
    if(b.Tset==null)b.Tset=120;
    if(b.Tact==null)b.Tact=b.Tset;
    if(b.stage==null)b.stage=1;
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="knob";
  if(b.stage==null)b.stage=1;
  b.verdict=scSample(b).verdict;
  scMirror(session);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="scState" style="margin:0 0 8px"></p>
   <div class="lab-matrow" style="align-items:center">
     <button type="button" class="lab-chip" data-sample="0"></button>
     <button type="button" class="lab-chip" data-sample="1"></button>
     <button type="button" class="lab-chip" data-sample="2"></button>
     <span class="lab-chip" id="scStat"></span>
   </div>
   <div class="lab-matrow" style="align-items:center;margin-top:6px">
     <button type="button" class="lab-chip" id="scStage1"></button>
     <button type="button" class="lab-chip" id="scStage2"></button>
   </div>
   <div class="lab-scene" id="scScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل كريوستات الموصلية الفائقة: اضغط مفتاح الطاقة على واجهة متحكم الكريوستات للطاقة، واضغط عجلة صمام المبرّد على أنبوب التبريد لفتحه وإغلاقه، وأدر مقبض الحرارة المضبوطة بسحبه حول مركزه على واجهة المتحكم، واضبطه بوسادتي الخطوة ±1 K أو بأسهم لوحة المفاتيح، واقرأ الحرارة الفعلية المستقرة على الترمومتر الزجاجي والمقاومة أو المجال على لوحة العدّاد","The superconductivity cryostat workspace: tap the power rocker on the cryostat controller front for power, tap the coolant valve wheel on the cooling pipe to open and close it, rotate the setpoint knob by dragging it around its centre on the controller front, refine it with the ±1 K step pads or the keyboard arrows, and read the settled actual temperature on the glass thermometer and the resistance or the field on the meter panel")}"><svg id="sc2Svg" viewBox="0 0 360 280" role="img" aria-label="${T("كريوستات واقعي بواجهة متحكم فيها مفتاح طاقة ومقبض حرارة دوّار ونافذة قيمة مضبوطة ووسادتا خطوة: عينة سيراميكية فائقة التوصيل تقيسها أربعة مجسات، وفوقها مغناطيس يستقر عليها في الحالة العادية ويطفو فوقها حين تبرد تحت حرارتها الحرجة، وصمام مبرّد على أنبوب التبريد","A realistic cryostat with a controller front carrying a power rocker, a rotary temperature knob, a setpoint window and two step pads: a ceramic superconducting sample measured by four probes, with a magnet above it that rests on it in the normal state and levitates above it once it cools below its critical temperature, and a coolant valve on the cooling pipe")}"></svg></div>
   <div class="lab-duo" style="margin-top:10px">
     <div id="scTherm"></div>
     <div id="scMeter"></div>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="scTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="scRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="scHint"></p>
   <div id="scTblPanel" style="display:none"></div>
   <div id="scDataBelow"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#scHint");
  const svg=q("#sc2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=scSceneInner(b);};
  const paintPanels=()=>{
    const th=q("#scTherm");if(th)th.innerHTML=scThermSVG(scT(b));
    const mt=q("#scMeter");if(mt)mt.innerHTML=b.stage===1?scOhmSVG(b):scGaussSVG(b);
  };
  const paintState=()=>{
    const tb=q("#scTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const st=q("#scStat");
    if(st)st.textContent=T("نقاط المرحلة 1 لهذه العينة: "+AR(session.rows.length),"Stage 1 points for this sample: "+session.rows.length);
    stage.querySelectorAll("[data-sample]").forEach(ch=>{
      const ix=+ch.dataset.sample,ss=b.samples[ix];
      ch.textContent=T("العينة ","Sample ")+sampleNames[ix]+" · Rn = "+ss.Rn.toFixed(2)+" Ω"+(scSampleDone(ss)?T("، مكتملة"," , complete"):"");
      ch.classList.toggle("on",(b.ix||0)===ix);
      ch.classList.toggle("done",scSampleDone(ss));
    });
    const s1=q("#scStage1"),s2=q("#scStage2");
    if(s1){s1.textContent=T("المرحلة 1: المقاومة ضد الحرارة","Stage 1: resistance against temperature");s1.classList.toggle("on",b.stage===1);s1.classList.toggle("done",scStage1Ready(session.rows,b));}
    if(s2){const ready=scStage1Ready(session.rows,b);s2.textContent=T("المرحلة 2: مايسنر","Stage 2: Meissner")+(ready?"":T(" (تفتح بعد المرحلة 1)"," (opens after stage 1)"));s2.classList.toggle("on",b.stage===2);s2.classList.toggle("done",scMeissReady(scSample(b)));}
    const rec=q("#scRec");if(rec)rec.textContent=b.stage===1?T("تسجيل هذه النقطة (الحرارة والمقاومة على العدّاد)","Record this point (the temperature and the resistance on the meter)"):T("تسجيل قراءة المجس عند هذه الحرارة","Record the probe reading at this temperature");
    const stx=q("#scState");
    if(stx)stx.textContent=scStageText(session,b);
  };
  const paintAll=()=>{paintScene();paintPanels();paintState();paintScData(session);};
  session._sc2Paint=paintAll;
  let scMoveOn=false;
  const scMove=()=>{
    if(scMoveOn||!b.power||!b.valve||b.Tact===b.Tset)return;
    scMoveOn=true;
    const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step=()=>{
      if(!session.alive||!b.power||!b.valve){scMoveOn=false;paintScene();paintPanels();paintState();return;}
      const d=b.Tset-b.Tact;
      if(reduced||Math.abs(d)<=2){b.Tact=b.Tset;scMoveOn=false;paintScene();paintPanels();paintState();return;}
      b.Tact+=Math.sign(d)*2;
      paintScene();paintPanels();paintState();
      setTimeout(step,50);
    };
    setTimeout(step,50);
  };
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    scSample(b).verdict=b.verdict;
    b.ix=ix;scMirror(session);
    b.verdict=scSample(b).verdict;
    if(!scStage1Ready(session.rows,b))b.stage=1;
    paintAll();scMove();
    const ss=scSample(b);
    hint.textContent=T("ركّبت العينة ","You fitted sample ")+sampleNames[ix]+T(" بمقاومتها العادية المعلنة "," with its stated normal resistance ")+"Rn = "+ss.Rn.toFixed(2)+" Ω"+T(" ومجال مغناطيسها "," and its magnet field ")+"B0 = "+ss.B0+" mT"+T(": نقاط مرحلتها الأولى المسجلة "," : its recorded stage one points are ")+ss.rows.length+T(" وقراءات مجسها "," and its probe readings ")+ss.meiss.length+T("، محفوظة كما تركتها. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , preserved exactly as you left them. The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#scTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#scTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  stage.querySelectorAll("[data-sample]").forEach(ch=>{ch.onclick=()=>fitSample(+ch.dataset.sample);});
  q("#scStage1").onclick=()=>{b.stage=1;paintAll();};
  q("#scStage2").onclick=()=>{
    if(!scStage1Ready(session.rows,b)){hint.textContent=T("المرحلة الثانية مقفلة حتى تكتمل المرحلة الأولى لهذه العينة: ثماني نقاط على الأقل تمتد من الهضبة العادية فوق الانتقال إلى الصفر أسفله، بنقطتين داخل الهبوط ونقطتين تحيطان بمنتصفه وبينهما 4 K على الأكثر.","Stage two stays locked until stage one is complete for this sample: at least eight points extending from the normal plateau above the transition to zero below it, with two points inside its drop and two points bracketing its midpoint at most 4 K apart.");return;}
    b.stage=2;paintAll();
    hint.textContent=T("سجّل قراءة المجس عند حرارة فوق انتقالك بكثير، ثم برّد أسفل منه بكثير وسجّل القراءة الثانية.","Record a probe reading at a temperature well above your transition, then cool well below it and record the second reading.");
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or
     its pointer capture. Taps act at pointerdown
     themselves: the power rocker toggles the power, the
     valve wheel toggles the valve, and each step pad tap
     steps the setpoint by exactly 1 K at pointerdown. The
     knob drag carries its pointer id, ends at pointerup
     or pointercancel, and is never cancelled by a
     pointermove that reports no button held. The knob
     angle is converted through the one SC_GEOM definition
     the scene itself is drawn from. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintPanels();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/360,r.height/280);
    const ox=(r.width-360*sc)/2,oy=(r.height-280*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,g)=>p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h;
  const knobAng=p=>Math.atan2(p.x-SC_GEOM.knob.x,-(p.y-SC_GEOM.knob.y))*180/Math.PI;
  const setTset=v=>{b.Tset=Math.max(LAB_SC.TMIN,Math.min(LAB_SC.TMAX,Math.round(v)));};
  const stepPad=(dir,sel)=>{
    b.sel=sel;
    setTset(b.Tset+dir);
    const sceneBox=q("#scScene");if(sceneBox)sceneBox.focus();
    paintAll();scMove();
    hint.textContent=T("خطوة حرارة: الحرارة المضبوطة الآن ","Temperature step: the setpoint is now ")+b.Tset+" K"+T(" في نافذة المتحكم. تابع بوسادتي الخطوة ±1 K أو بأسهم لوحة المفاتيح حتى تقف القيمة المضبوطة على الحرارة التي تريدها بالضبط، وانتظر استقرار الحرارة الفعلية عليها قبل التسجيل."," in the controller window. Continue with the ±1 K step pads or the keyboard arrows until the setpoint stands exactly on the temperature you want, and wait for the actual temperature to settle on it before recording.");
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(inRect(p,SC_GEOM.padL)){stepPad(-1,"padL");return;}
    if(inRect(p,SC_GEOM.padR)){stepPad(1,"padR");return;}
    if(inRect(p,SC_GEOM.pwr)){
      b.sel="pwr";b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: لوحتا العدّادين حيّتان، والحرارة تتحرك نحو المضبوطة ما دام صمام المبرّد مفتوحًا.","The bench is on: both meter panels are live, and the temperature moves towards the setpoint while the coolant valve is open.")
        :T("أُطفئت المنصة: اللوحات مظلمة والتسجيل مرفوض حتى تعيد تشغيلها بضغط مفتاح الطاقة. قراءاتك المسجلة محفوظة كما هي.","The bench is off: the panels are dark and recording is refused until you switch it back on by tapping the power rocker. Your recorded readings are kept as they are.");
      paintAll();scMove();
      return;
    }
    if(Math.hypot(p.x-SC_GEOM.valve.x,p.y-SC_GEOM.valve.y)<=SC_GEOM.valve.r+4){
      b.sel="valve";b.valve=!b.valve;
      hint.textContent=b.valve
        ?T("فُتح صمام المبرّد: الحرارة الفعلية تتحرك الآن نحو القيمة المضبوطة، فانتظر استقرار الترمومتر قبل التسجيل.","The coolant valve is open: the actual temperature now moves towards the setpoint, so wait for the thermometer to settle before recording.")
        :T("أُغلق صمام المبرّد: الحرارة الفعلية ثابتة حيث هي مهما غيّرت القيمة المضبوطة، ولا تسجيل بحرارة غير مستقرة.","The coolant valve is closed: the actual temperature holds where it is whatever you set, and there is no recording at an unsettled temperature.");
      paintAll();scMove();
      return;
    }
    if(Math.hypot(p.x-SC_GEOM.knob.x,p.y-SC_GEOM.knob.y)<=SC_GEOM.knob.hit){
      drag={role:"knob",pid:e.pointerId,last:knobAng(p),acc:0,startT:b.Tset};
      b.sel="knob";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      const sceneBox=q("#scScene");if(sceneBox)sceneBox.focus();
      e.preventDefault();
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
    applyKnob(p);
    paintSoon();
  });
  /* The knob math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyKnob=p=>{
    if(drag.role==="knob"){
      const a=knobAng(p);
      let d=a-drag.last;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      setTset(drag.startT+drag.acc*(LAB_SC.TMAX-LAB_SC.TMIN)/270);
    }
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyKnob(p);}
    drag=null;paintAll();scMove();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#scScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    b.sel="knob";
    setTset(b.Tset+(up?1:-1));
    paintAll();scMove();
  });
  q("#scRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها بضغط مفتاح الطاقة على واجهة المتحكم أولًا، فمن غير طاقة اللوحات مظلمة ولا تسجيل.","The power is off: switch it on by tapping the power rocker on the controller front first; with no power the panels are dark and recording is disabled.");return;}
    if(b.Tact!==b.Tset){
      hint.textContent=!b.valve?T("صمام المبرّد مغلق: الحرارة لا تتحرك والصمام مغلق. افتح الصمام بضغط عجلته على أنبوب التبريد وانتظر حتى يستقر الترمومتر على الحرارة المضبوطة، فالتسجيل يكون بالحرارة الفعلية المستقرة وحدها.","The coolant valve is closed: the temperature cannot move while it is closed. Open the valve by tapping its wheel on the cooling pipe and wait until the thermometer settles at the set temperature, for recording uses the settled actual temperature only.")
      :T("الحرارة ما زالت تتحرك نحو القيمة المضبوطة: انتظر حتى يستقر الترمومتر عليها تمامًا، فالتسجيل يكون بالحرارة الفعلية المستقرة وحدها.","The temperature is still moving towards the set value: wait until the thermometer settles on it exactly, for recording uses the settled actual temperature only.");
      return;
    }
    if(b.stage===1){
      const row={T:scT(b),R:scR(b)};
      const ix=session.rows.findIndex(r=>r.T===row.T);
      if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
      session.rows.sort((x,y)=>x.T-y.T);
      paintAll();
      hint.textContent=T("سُجّلت النقطة في جدول هذه العينة. أدر مقبض الحرارة إلى الخطوة التالية وكرر، وتذكّر الخطوات الدقيقة عبر الهبوط.","Point recorded in the table of this sample. Turn the temperature knob to the next step and repeat, and remember the fine steps across the drop.");
    }else{
      const row={T:scT(b),B:scB(b)};
      const ix=b.meiss.findIndex(r=>r.T===row.T);
      if(ix>=0)b.meiss.splice(ix,1,row);else b.meiss.push(row);
      b.meiss.sort((x,y)=>x.T-y.T);
      paintAll();
      hint.textContent=T("سُجّلت قراءة المجس لهذه العينة. سجّل القراءة الأخرى على الطرف الآخر من الانتقال إن لم تكن سجلتها، ثم انظر أسفل مساحة العمل واحكم على الطرد.","Probe reading recorded for this sample. Record the other reading on the other side of the transition if you have not yet, then look below the workspace and judge the expulsion.");
    }
  };
  paintAll();scMove();
}
function paintScData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#scTblPanel"),pD=stage.querySelector("#scDataBelow");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  if(!Array.isArray(b.samples))return;
  const sampleNames=["A","B","C"];
  const smp=scSample(b);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول العينة ","Table of sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(" بمقاومتها العادية المعلنة "," with its stated normal resistance ")}<b dir="ltr">Rn = ${smp.Rn.toFixed(2)} Ω</b>${T(" ومجال مغناطيسها "," and its magnet field ")}<b dir="ltr">B0 = ${smp.B0} mT</b>${T(". كل نقطة تُختم بالحرارة الفعلية المستقرة نفسها على الترمومتر الزجاجي لحظة التسجيل، ومقاومتها هي التي عرضتها لوحة الأومميتر نفسها."," . Every point is stamped with the settled actual temperature itself on the glass thermometer at the moment of recording, and its resistance is the one the ohmmeter panel itself displayed.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا نقاط بعد في المرحلة الأولى لهذه العينة: شغّل الطاقة، وافتح الصمام، وأدر مقبض الحرارة، وانتظر الاستقرار، واقرأ المقاومة على الأومميتر، وسجّل أول نقطة.","No stage one points yet for this sample: switch the power on, open the valve, turn the temperature knob, wait for settling, read the resistance on the ohmmeter, and record your first point.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.T}</td><td dir="ltr">${r.R.toFixed(2)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("الحرارة T (K)","Temperature T (K)")}</th><th>${T("المقاومة R (Ω)","Resistance R (Ω)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(b.meiss.length){
    const mb=b.meiss.map(r=>`<tr><td dir="ltr">${r.T}</td><td dir="ltr">${r.B}</td></tr>`).join("");
    th+=`<h3 style="margin-top:12px">${T("قراءات مجس المجال (المرحلة 2)","Field probe readings (stage 2)")}</h3><table class="tt"><thead><tr><th>${T("الحرارة T (K)","Temperature T (K)")}</th><th>${T("المجال داخل العينة B (mT)","Field inside the sample B (mT)")}</th></tr></thead><tbody>${mb}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);if(session._sc2Paint)session._sc2Paint();};});
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Sample ${sampleNames[b.ix||0]}${T(" : مقاومة العينة مقابل الحرارة على مرحلتين، ثم حكم مايسنر من قراءتي مجسك"," : the sample resistance against temperature in two stages, then the Meissner judgment from your two probe readings")}</h3>`;
  if(!scStage1Ready(rows,b)){
    const miss=[];
    if(rows.length<8)miss.push(T("نقاط مسجلة: "+AR(rows.length)+" من "+AR(8),"recorded points: "+rows.length+" of 8"));
    if(rows.length){
      let Rmax=-Infinity;rows.forEach(r=>{Rmax=Math.max(Rmax,r.R);});
      if(!rows.some(r=>r.R<=0.15*Rmax))miss.push(T("نقطة أسفل الانتقال بمقاومة شبه صفرية","a point below the transition with near zero resistance"));
      if(!rows.some(r=>r.R>=0.85*Rmax))miss.push(T("نقطة فوق الانتقال بالمقاومة العادية الكاملة","a point above the transition with the full normal resistance"));
      if(rows.filter(r=>r.R>0.15*Rmax&&r.R<0.85*Rmax).length<2)miss.push(T("نقطتان على الأقل داخل هبوط المقاومة نفسه بخطوات 1 أو 2 K","at least two points inside the resistance drop itself, at steps of 1 or 2 K"));
      if(!rows.some(r=>r.T>=b.Tc+15))miss.push(T("نقطة على الهضبة العادية المسطحة بعيدًا فوق الانتقال (ابدأ من 120 K وسجّل نقطة القمة)","a point on the flat normal plateau well above the transition (start from 120 K and record the top point)"));
      if(!rows.some(r=>r.T<=b.Tc-15))miss.push(T("نقطة أسفل الانتقال بكثير حيث استقرت المقاومة عند الصفر","a point well below the transition where the resistance has settled to zero"));
      const brW=scBracket(rows);
      if(brW&&(brW.c.T-brW.a.T)>4)miss.push(T("نقطتان تحيطان بمنتصف الهبوط وبينهما 4 K على الأكثر: خذ خطوات 1 أو 2 K عبر الهبوط نفسه","two points bracketing the midpoint of the drop at most 4 K apart: take steps of 1 or 2 K across the drop itself"));
    }
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تكتمل المرحلة الأولى لهذه العينة. الناقص الآن: ","The graph and extraction unlock when stage one is complete for this sample. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;
    return;
  }
  const tcHat=scTcHat(rows);const br=scBracket(rows);
  const diffK=tcHat-b.Tc,err=Math.abs(diffK)/b.Tc*100;
  const pts=rows.map(r=>({x:r.T,y:r.R}));
  out+=labPlot12(pts,{prefix:"scG",aria:T("رسم مقاومة العينة مقابل الحرارة من قراءاتك، والهبوط الحاد هو الانتقال إلى الموصلية الفائقة","Graph of the sample resistance against temperature from your readings, the sharp drop being the transition into superconductivity"),xTitle:T("الحرارة T (K)","Temperature T (K)"),yTitle:T("المقاومة R (Ω)","Resistance R (Ω)"),zeroX:true,zeroY:true,xMin:0,xMax:125,mark:{x:tcHat,y:(Math.max.apply(null,rows.map(r=>r.R))+Math.min.apply(null,rows.map(r=>r.R)))/2},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("حرارتك الحرجة من نقطة منتصف هبوط منحنى قراءاتك","Your critical temperature from the midpoint of the drop of your own readings curve")}</span><b dir="ltr">${tcHat.toFixed(1)} K</b></div>
     <div class="lab-xrow"><span>${T("الحرارة الحرجة المقبولة لهذه العينة","Accepted critical temperature of this sample")}</span><b dir="ltr">${b.Tc} K</b></div>
     <div class="lab-xrow"><span>${T("الفرق بالكلفن","Difference in kelvin")}</span><b dir="ltr">${diffK>=0?"+":""}${diffK.toFixed(1)} K</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${err.toFixed(1)}%</b></div>
   </div>
   <div class="lab-extract" style="margin-top:8px">
     <div class="lab-xrow"><span>${T("خطوة الحساب: أعلى مقاومة سجلتها على الهضبة العادية، وأدنى مقاومة سجلتها أسفل الانتقال","Computation step: the highest resistance you recorded on the normal plateau, and the lowest you recorded below the transition")}</span><b dir="ltr">${br.Rmax.toFixed(2)} Ω · ${br.Rmin.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("خطوة الحساب: منتصف الهبوط = (الأعلى + الأدنى) ÷ 2","Computation step: midpoint of the drop = (highest + lowest) / 2")}</span><b dir="ltr">(${br.Rmax.toFixed(2)} + ${br.Rmin.toFixed(2)}) / 2 = ${br.mid.toFixed(2)} Ω</b></div>
     <div class="lab-xrow"><span>${T("خطوة الحساب: نقطتاك المحيطتان بالمنتصف (الحرارة، المقاومة)","Computation step: your two points bracketing the midpoint (temperature, resistance)")}</span><b dir="ltr">(${br.a.T} K, ${br.a.R.toFixed(2)} Ω) · (${br.c.T} K, ${br.c.R.toFixed(2)} Ω)</b></div>
     <div class="lab-xrow"><span>${T("خطوة الحساب: الاستيفاء الخطي بين نقطتيك يعطي حرارتك الحرجة","Computation step: linear interpolation between your two points gives your critical temperature")}</span><b dir="ltr">${br.a.T} + (${br.mid.toFixed(2)} - ${br.a.R.toFixed(2)}) x ${br.c.T-br.a.T} / ${(br.c.R-br.a.R).toFixed(2)} = ${tcHat.toFixed(1)} K</b></div>
   </div>`;
  const pair=scMeissPair(b.meiss);
  const hi=pair?pair.hi:null,lo=pair?pair.lo:null;
  const meissReady=scMeissReady(smp);
  if(!meissReady){
    out+=`<p class="small" style="margin:10px 0 0">${T("المرحلة الثانية: سجّل قراءة مجس فوق انتقالك بعشر درجات على الأقل وقراءة أخرى أسفل منه بعشر درجات على الأقل من شريحة المرحلة الثانية بالأعلى، ثم يظهر حكم الطرد هنا.","Stage two: record a probe reading at least ten degrees above your transition and another at least ten degrees below it from the stage two chip above, and the expulsion judgment will appear here.")}</p>`;
    pD.innerHTML=out;return;
  }
  const ratio=hi.B>0?lo.B/hi.B:0;
  const truthExpelled=ratio<=0.05;
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("قراءة مجسك فوق الانتقال عند ","Your probe reading above the transition at ")}<b dir="ltr">${hi.T} K</b></span><b dir="ltr">${hi.B} mT</b></div>
     <div class="lab-xrow"><span>${T("قراءة مجسك أسفل الانتقال عند ","Your probe reading below the transition at ")}<b dir="ltr">${lo.T} K</b></span><b dir="ltr">${lo.B} mT</b></div>
     <div class="lab-xrow"><span>${T("خطوة الحساب: نسبة القراءة السفلى إلى العليا","Computation step: ratio of the lower reading to the upper reading")}</span><b dir="ltr">${lo.B} / ${hi.B} = ${(ratio*100).toFixed(1)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 6px">${T("احكم من قراءتيك: هل طردت العينة المجال من داخلها حين أصبحت فائقة التوصيل؟","Judge from your two readings: did the sample expel the field from its interior when it became superconducting?")}</p>
   <div class="lab-matrow">
     <button type="button" class="lab-chip" id="scVerdExp">${T("نعم: المجال طُرد (مايسنر)","Yes: the field was expelled (Meissner)")}</button>
     <button type="button" class="lab-chip" id="scVerdPen">${T("لا: المجال ما زال يخترقها","No: the field still penetrates it")}</button>
   </div>`;
  if(b.verdict==null){
    out+=`<p class="small" style="margin:8px 0 0">${T("اختر حكمك من الزرين بالأعلى لإظهار زر الإنهاء.","Choose your verdict from the two buttons above to reveal the finish button.")}</p>`;
    pD.innerHTML=out;
  }else{
    const vOk=(b.verdict==="exp")===truthExpelled;
    const score=Math.max(0,Math.min(100,Math.round((100-err)*0.7+(vOk?30:0))));
    out+=`<button class="btn primary block" id="scFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    const sumLine=b.samples.map((ss,i2)=>"Sample "+sampleNames[i2]+": "+(scSampleDone(ss)?T("مكتملة","complete"):T("نقاط ","points ")+ss.rows.length+"/8")).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#scFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "أعدت تجربة الموصلية الفائقة بنفسك على العينة "+sampleNames[b.ix||0]+" على مرحلتين: في الأولى ضبطت حرارة الكريوستات بمقبض المتحكم وسجّلت مقاومة العينة عند "+AR(rows.length)+" درجة حرارة تمتد عبر الانتقال، فرسمت نقاطك منحنى يهبط هبوطًا حادًا، وجاءت حرارتك الحرجة من نقطة منتصف هبوط منحنى قراءاتك نفسه "+AR(tcHat.toFixed(1))+" كلفن مقابل المقبولة "+AR(b.Tc)+" كلفن، بفرق "+AR(Math.abs(diffK).toFixed(1))+" كلفن ونسبة خطأ "+AR(err.toFixed(1))+"٪. وفي الثانية قرأت مجس المجال فوق الانتقال فوجدت "+AR(hi.B)+" ملي تسلا تخترق العينة، ثم برّدت أسفل منه فهبطت القراءة إلى "+AR(lo.B)+" ملي تسلا، أي "+AR((ratio*100).toFixed(1))+"٪ فقط من قراءة الأعلى، وحكمك على الطرد كان "+(vOk?"صحيحًا":"مخالفًا لقراءتيك")+". الدرس: المقاومة الصفرية وحدها لا تميز الموصل الفائق عن موصل مثالي، فالموصل المثالي يجمّد المجال الذي كان فيه، أما الفائق فيطرده طردًا نشطًا، وهذا الطرد هو تأثير مايسنر.",
        "You repeated the superconductivity experiment yourself on sample "+sampleNames[b.ix||0]+" in two stages: in the first you set the cryostat temperature with the controller knob and recorded the sample resistance at "+rows.length+" temperatures spanning the transition, and your points drew a curve that drops sharply, giving your critical temperature from the midpoint of the drop of your own readings curve as "+tcHat.toFixed(1)+" K against the accepted "+b.Tc+" K, a difference of "+Math.abs(diffK).toFixed(1)+" K and a percentage error of "+err.toFixed(1)+"%. In the second you read the field probe above the transition and found "+hi.B+" mT penetrating the sample, then you cooled below it and the reading fell to "+lo.B+" mT, only "+(ratio*100).toFixed(1)+"% of the upper reading, and your expulsion verdict was "+(vOk?"correct":"against your own readings")+". The lesson: zero resistance alone does not distinguish a superconductor from a perfect conductor, for a perfect conductor freezes in the field that was present, while a superconductor expels it actively, and that expulsion is the Meissner effect.");
      completeExp(session.exp,score,explain);
      if(session._sc2Paint)session._sc2Paint();
    };
  }
  const ve=pD.querySelector("#scVerdExp"),vp=pD.querySelector("#scVerdPen");
  if(ve){ve.classList.toggle("on",b.verdict==="exp");ve.onclick=()=>{b.verdict="exp";smp.verdict="exp";paintScData(session);};}
  if(vp){vp.classList.toggle("on",b.verdict==="pen");vp.onclick=()=>{b.verdict="pen";smp.verdict="pen";paintScData(session);};}
}


/* ---------- Exp 56 pure views (Lab System V2) ----------
   Read-only mirrors of the shipped record handler and the
   shipped extraction in paintScData above (same rows, same
   stage one guards, same midpoint interpolation, same
   Meissner pair and ratio, same verdict check, error and
   score arithmetic, same gate order), for the workspace
   rail, the Orbi guidance strip, the sound block and tests.
   They name gates and state only: the critical temperature
   of a sample is exposed only inside extract once that
   sample is complete, exactly where the bench's own
   extraction already reveals it; calc carries only the
   stated normal resistance and magnet field, the learner's
   own rows and counts, and booleans naming what is missing,
   mirroring the missing list the bench itself prints. */
function scExtractBench(b){
  const names=["A","B","C"];
  const smp=scSample(b);
  const base={ok:false,ix:b.ix||0,sampleName:names[b.ix||0],rows:smp.rows.length,
    meiss:smp.meiss.length,stage1:scStage1Ready(smp.rows,smp),meissReady:scMeissReady(smp),
    verdict:smp.verdict!=null?smp.verdict:null};
  if(!scSampleDone(smp))return base;
  const tcHat=scTcHat(smp.rows);
  const err=Math.abs(tcHat-smp.Tc)/smp.Tc*100;
  const pair=scMeissPair(smp.meiss);
  const ratio=pair.hi.B>0?pair.lo.B/pair.hi.B:0;
  const vOk=(smp.verdict==="exp")===(ratio<=0.05);
  const score=Math.max(0,Math.min(100,Math.round((100-err)*0.7+(vOk?30:0))));
  return {ok:true,ix:b.ix||0,sampleName:names[b.ix||0],rows:smp.rows.length,
    meiss:smp.meiss.length,stage1:true,meissReady:true,verdict:smp.verdict,
    tcHat:tcHat,accepted:smp.Tc,diff:tcHat-smp.Tc,err:err,
    hiT:pair.hi.T,hiB:pair.hi.B,loT:pair.lo.T,loB:pair.lo.B,
    ratio:ratio,vOk:vOk,score:score};
}
function scCalcOf(b){
  const names=["A","B","C"];
  const smp=scSample(b),rows=smp.rows;
  const ex=scExtractBench(b);
  let Rmax=null,Rmin=null,low=false,high=false,midN=0;
  if(rows.length){
    Rmax=-Infinity;Rmin=Infinity;
    rows.forEach(r=>{Rmax=Math.max(Rmax,r.R);Rmin=Math.min(Rmin,r.R);});
    low=rows.some(r=>r.R<=0.15*Rmax);
    high=rows.some(r=>r.R>=0.85*Rmax);
    midN=rows.filter(r=>r.R>0.15*Rmax&&r.R<0.85*Rmax).length;
  }
  const br=rows.length?scBracket(rows):null;
  const pair=scMeissPair(smp.meiss);
  const perSample=b.samples.map((ss,i2)=>({
    name:names[i2],Rn:ss.Rn,B0:ss.B0,rows:ss.rows.length,meiss:ss.meiss.length,
    stage1:scStage1Ready(ss.rows,ss),complete:scSampleDone(ss),
    current:i2===(b.ix||0)}));
  return {ix:b.ix||0,sampleName:names[b.ix||0],
    power:!!b.power,valve:!!b.valve,stage:b.stage||1,
    Tset:b.Tset,Tact:scT(b),settled:b.Tact===b.Tset,
    Rn:smp.Rn,B0:smp.B0,
    Rstanding:b.power?scR(b):null,Bstanding:b.power?scB(b):null,
    rows:rows.length,minRows:8,meiss:smp.meiss.length,
    Rmax:Rmax,Rmin:Rmin,low:low,high:high,midN:midN,
    plateauHi:rows.some(r=>r.T>=smp.Tc+15),plateauLo:rows.some(r=>r.T<=smp.Tc-15),
    bracketWidth:br?(br.c.T-br.a.T):null,
    stage1:scStage1Ready(rows,smp),
    tcHat:scStage1Ready(rows,smp)?scTcHat(rows):null,
    meissHiOk:!!pair&&pair.hi.T>=smp.Tc+10,
    meissLoOk:!!pair&&pair.lo.T<=smp.Tc-10,
    meissReady:scMeissReady(smp),
    verdict:smp.verdict!=null?smp.verdict:null,
    ok:ex.ok,err:ex.ok?ex.err:null,score:ex.ok?ex.score:null,
    doneSamples:perSample.filter(x=>x.complete).length,
    perSample:perSample};
}
/* The shipped record gate, pure: it mirrors what a press of
   the record button does at the bench's current state, in
   the handler's own order, and returns the name of the gate
   that would refuse it (or null when the press lands). */
function scGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(b.Tact!==b.Tset)return b.valve?"notSettled":"valveClosed";
  return null;
}

/* ---------- Exp 56 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[56]=buildScBench;
window.ORB_LAB_56={meta:{id:56,engine:"1.0"},
  mount:function(session){return buildScBench(session);},
  paintData:function(session){return paintScData(session);},
  extract:scExtractBench,calc:scCalcOf,gateKey:scGateKey};

