
"use strict";
/* ============================================================
   BATCH 12 (Exps 30, 38 and 39): three more benches on the
   same lab engine, plus ONE new kit instrument, the LIGHT
   METER (a digital panel meter, 0 to 2000 lux in 1 lux
   steps), whose data sheet joins INSTRUMENT_SHEETS in the
   reference script. Exp 39 also reads resistance on an
   OHMMETER readout in the same digital panel family
   (auto-ranging: 1 ohm steps below 2000 ohm, 10 ohm steps
   at and above 2000 ohm); it is a readout style of the
   panel, not a separate registry instrument. Exps 30 and
   38 reuse the kit VOLTMETER and Exp 38 the kit AMMETER on
   its milliampere range, so their sheets gain the new
   experiment links. Descriptors are merged into LAB_DEFS
   and builders into LAB_BENCH_BUILDERS below, so the
   existing routing picks them up with no other system
   change. True constants stay hidden until each bench's
   extraction panel, exactly as in the earlier benches.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 30: every comparison is discrete and exact. The
   voltmeter shows exactly 0.0 V or exactly the stated 5 V
   supply and the lamp agrees, and a recorded row is
   classified at the stated half-supply threshold, so a
   careful learner's truth table, gate identification and
   stage 2 verification are exact: worst error 0.00 percent.
   Exp 38: the hidden beta is drawn from 100 to 240 in steps
   of 10 and the stated base source steps by 20 microamperes,
   so every true collector current lands exactly on a 0.2 mA
   division of the milliampere meter: over all 15 generatable
   beta values and every recordable subset of five or more of
   the eleven base settings (22,290 least squares fits
   audited), the worst error of the fitted beta is 0.00
   percent. Stage 2 marks the knee of the learner's own
   curve and makes no numerical comparison with a hidden
   value.
   Exp 39: the lamp constant K is drawn from 120000, 135000,
   150000, 165000 and 180000 lux cm^2 and the LDR exponent
   gamma from 0.6, 0.7, 0.8 and 0.9, with R = 2000 ohm at
   100 lux by the model R = 2000 (E/100)^(-gamma). Distances
   are whole centimetres from 10 to 60, illuminance is read
   at the light meter's 1 lux granularity and resistance at
   the ohmmeter's auto-range granularity. The extraction
   unlocks with at least 6 distances spanning at least
   25 cm; over all 20 (K, gamma) pairs, all arithmetic
   progression samplings, all subsets of the 5 cm grid and
   60,000 random samplings per pair (1,201,308 data sets
   audited), the worst errors are 1.76 percent on gamma and
   1.36 percent on the inverse square slope K. True
   illuminance stays between 33 and 1800 lux, inside the
   light meter's range, and true resistance between 148 and
   5376 ohm, inside the ohmmeter's stated range.
   ============================================================ */

/* ---------- Shared batch 12 graph helper ----------
   A scatter plot in the visual language of the earlier
   benches, with optional least squares line (fit in the
   plotted coordinates), optional horizontal plateau line
   and optional marked point. Axis limits and tick formats
   are configurable, which the log-log and inverse square
   plots of Exp 39 and the output characteristic of Exp 38
   need. */
function labPlot12(pts,o){
  const W=360,H=300,ml=54,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mnx=Infinity,mxx=-Infinity,mny=Infinity,mxy=-Infinity;
  pts.forEach(p=>{mnx=Math.min(mnx,p.x);mxx=Math.max(mxx,p.x);mny=Math.min(mny,p.y);mxy=Math.max(mxy,p.y);});
  const xMin=o.xMin!=null?o.xMin:(o.zeroX?0:mnx), yMin=o.yMin!=null?o.yMin:(o.zeroY?0:mny);
  const xMax=o.xMax!=null?o.xMax:Math.max(xMin+1,Math.ceil(mxx*1.15*2)/2), yMax=o.yMax!=null?o.yMax:Math.max(yMin+1,Math.ceil(mxy*1.15*2)/2);
  const X=v=>ml+(v-xMin)/(xMax-xMin)*pw, Y=v=>mt+ph-(v-yMin)/(yMax-yMin)*ph;
  const xf=o.xFmt||(v=>v.toFixed(1)), yf=o.yFmt||(v=>v.toFixed(1));
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMin+(xMax-xMin)*i/4, yv=yMin+(yMax-yMin)*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xf(xv)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yf(yv)}</text>`;
  }
  let inner="";
  if(o.fit){const fs=fitClipSeg(X(xMin),Y(o.fit.inter+o.fit.slope*xMin),X(xMax),Y(o.fit.inter+o.fit.slope*xMax),ml,mt,pw,ph);inner+=`<line class="lab-fit" x1="${fs[0].toFixed(1)}" y1="${fs[1].toFixed(1)}" x2="${fs[2].toFixed(1)}" y2="${fs[3].toFixed(1)}"/>`;}
  if(o.hline!=null)inner+=`<line x1="${ml}" y1="${Y(o.hline).toFixed(1)}" x2="${ml+pw}" y2="${Y(o.hline).toFixed(1)}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  inner+=pts.map(p=>`<circle class="lab-pt" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4.5"/>`).join("");
  if(o.mark)inner+=`<circle class="lab-pt-peak" cx="${X(o.mark.x).toFixed(1)}" cy="${Y(o.mark.y).toFixed(1)}" r="7"/>`;
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria}">
     <defs><clipPath id="${o.prefix}Clip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#${o.prefix}Clip)">${inner}</g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${o.xTitle}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${o.yTitle}</text>
   </svg></div>`;
}

/* ---------- New instrument: LIGHT METER ----------
   A digital panel meter reading illuminance in lux, 0 to
   2000 lux in 1 lux steps: the display shows the true
   illuminance rounded to the nearest whole lux, and that
   displayed value is the reading the learner records. */
/* The ohmmeter auto-range rounding, shared by the readout
   and the Exp 39 model: 1 ohm steps below 2000 ohm, 10 ohm
   steps at and above 2000 ohm. */
function ohmRound(R){return R<2000?Math.round(R):Math.round(R/10)*10;}
Object.assign(LAB_INSTRUMENTS,{
  lightMeter(E){
    E=Math.max(0,Math.min(2000,Math.round(E)));
    return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("مقياس شدة إضاءة رقمي يعرض شدة الإضاءة باللوكس","A digital light meter displaying the illuminance in lux")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">LIGHT METER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="192" y="95" text-anchor="middle">${E}</text>
    <text class="dig-unit" x="282" y="95" text-anchor="middle">lux</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 2000 lux</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 lux</text>
  </svg>`;
  },
  /* ---------- Exp 39 readout: OHMMETER ----------
     The same digital panel family reading resistance in
     ohms, auto-ranging over a stated 0 to 20000 ohm range:
     1 ohm steps below 2000 ohm and 10 ohm steps at and
     above 2000 ohm. The display shows the true resistance
     at that granularity. It is a readout style of the
     panel, not a separate registry instrument. */
  ohmmeter(R){
    R=Math.max(0,Math.min(20000,ohmRound(R)));
    return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("أومميتر رقمي يعرض المقاومة بالأوم","A digital ohmmeter displaying the resistance in ohms")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">OHMMETER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="192" y="95" text-anchor="middle">${R}</text>
    <text class="dig-unit" x="282" y="95" text-anchor="middle">Ω</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 20000 Ω · auto</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 1 Ω / 10 Ω auto</text>
  </svg>`;
  }
});

/* ---------- Exp 30 constants and helpers ---------- */
const LAB_DIG={Vs:5,gates:["AND","OR","NAND","NOR","XOR"],combos:["AND","OR","XOR"]};
function digGate(name,a,b){
  a=a?1:0;b=b?1:0;
  if(name==="AND")return a&b;
  if(name==="OR")return a|b;
  if(name==="NAND")return 1-(a&b);
  if(name==="NOR")return 1-(a|b);
  return a^b;
}
function dig2Sample(b){return b.samples[b.ix||0];}
function digOut(b){return digGate(dig2Sample(b).gate,b.A,b.B);}
/* ============================================================
   Exp 30 REBUILT to the flagship realistic bench paradigm
   (Electronics Round E1, 2026-12-06): one unified workspace
   whose only contents are the apparatus scene and a slim
   toolbar (the truth table behind its button, with the
   probed count on the button, and one action button whose
   meaning follows the task selected in the scene: record
   this combination in stage 1, verify by probing in stage
   2). The identification, the comparison of tables and the
   stage 2 verdict sit below the workspace and update on
   their own. The shipped method, generator, gates and
   scoring are kept exactly: one hidden gate drawn from AND,
   OR, NAND, NOR and XOR on the stated 5 V supply, the four
   input combinations probed in any order, the output read on
   the indicator lamp and confirmed on the voltmeter, rows
   classified at the stated half supply threshold of 2.5 V,
   the identification opened only when all four rows are
   probed, the standard table of the true gate shown beside
   the learner's with differing rows marked, stage 2 stating
   a gate feeding a NOT and one input pair to predict then
   verify by probing, the bench power breaker gating every
   live output and every record, and the shipped score of 25
   times the matching rows over 4, plus 55 for a correct
   identification, plus 20 for a correct prediction. Direct
   manipulation only: the input switches are the drawn toggle
   levers on their plates and flip by tapping the plate, the
   power breaker is the drawn breaker on the panel, the gate
   boxes and the tasks are chosen by tapping their drawn
   rows, and there are no HTML switch chips and no typed
   readings anywhere; every record captures the standing
   displayed voltmeter value itself (exactly the stated 5 V
   supply at logic 1 and exactly zero at logic 0), classified
   at the stated threshold, so the recorded value is always
   the standing displayed value. SINGLE SOURCE OF TRUTH:
   LAB_DIG holds the stated supply and the gate sets, digGate
   is the one gate model the lamps, the voltmeters, the row
   stamps and the extraction all read, and the switch and
   breaker positions live once on the bench state that the
   scene draws from. Every comparison on this bench is
   discrete and exact (the shipped re-audit stands: the
   generatable space per box is the hidden gate (5) by the
   stage 2 gate (3) by the stated pair (4) = 60 sessions, the
   voltmeter shows exactly 0.0 V or exactly the stated 5 V
   and the lamp agrees, so a careful learner's truth table,
   identification and prediction are exact, worst error 0.00
   percent; the voltmeter's 0 to 15 V scale is the finest kit
   range that holds 5 V). SAMPLES RULE: the measured unknown
   of this bench is the hidden gate itself, so the tray holds
   THREE gate boxes, box 1 carrying exactly the gate and the
   stage 2 draw the shipped generator dealt at init and the
   other two carrying two further distinct gates of the same
   five gate set; each box keeps its own preserved truth
   table, identification and stage 2, and completing any one
   box satisfies the goal. Helper names carry the dig2
   prefix; digOut and digLive keep their names and now read
   the fitted box through dig2Sample.
   ============================================================ */
function digLive(b){return b.power?digOut(b):0;}
function digLive2(b){const s2=dig2Sample(b).s2;return b.power?(1-digGate(s2.gate,s2.A,s2.B)):0;}
/* The progress of one gate box, pure: the shipped mathematics
   (the probed rows, the rows matching the true gate, the
   identification verdict, the stage 2 prediction verdict and
   the shipped score), computed per box from its own state. */
function dig2Progress(smp){
  const combos=[[0,0],[0,1],[1,0],[1,1]];
  const nRec=Object.keys(smp.rec).length;
  const match=combos.filter(c=>smp.rec[c[0]+","+c[1]]&&smp.rec[c[0]+","+c[1]].out===digGate(smp.gate,c[0],c[1])).length;
  const idOk=smp.identDone&&smp.ident===smp.gate;
  const s2=smp.s2,true2=1-digGate(s2.gate,s2.pairA,s2.pairB);
  const predOk=s2.verified&&s2.pred===true2;
  const done=smp.identDone&&s2.verified;
  const score=done?Math.round(25*match/4)+(idOk?55:0)+(predOk?20:0):null;
  return {combos:combos,nRec:nRec,match:match,idOk:idOk,true2:true2,predOk:predOk,done:done,score:score};
}
/* The workspace scene of the rebuilt Exp 30 bench, drawn at
   the standing state: the gate boxes tray and the task panel,
   the trainer panel with the DC supply, the tappable power
   breaker, the two drawn toggle switches, the chip of the
   selected task's circuit (the hidden gate of the fitted box
   in stage 1, the stated gate feeding a drawn NOT in stage
   2), the indicator lamp, and along the bottom the kit
   voltmeter nested as a real instrument on the output and a
   standing state panel. */
function dig2SceneInner(b){
  const smp=dig2Sample(b),s2=smp.s2,pr=dig2Progress(smp);
  const pw=b.power?1:0,task2=b.task==="s2"&&smp.identDone;
  const out=task2?digLive2(b):digLive(b);
  const boxNames=["A","B","C"];
  const lever=(v,cx,cy)=>v?`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-13}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy-15}" r="4" fill="var(--ink)"/>`:`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy+13}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy+15}" r="4" fill="var(--ink)"/>`;
  /* ----- boxes tray and task panel ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("صناديق البوابات (اضغط صندوقًا لتركيبه)","Gate boxes (tap one to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const p2=dig2Progress(ss),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    if(b.kbd==="box"+i)tray+=`<rect x="20" y="${y-2}" width="274" height="28" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${p2.done?"#4ade80":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("صندوق","Box")} ${boxNames[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${p2.nRec}/4 ${T("مجسوسة","probed")}${ss.identDone?T(" · حُدّدت"," · identified"):""}${p2.done?T(" · اكتمل"," · done"):""}</text>`;
  });
  let tg=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tg+=`<text class="ins-num-sm" x="326" y="33">${T("المهمة (ما يسجّله زر التسجيل)","Task (what the action button does)")}</text>`;
  const trow=(sel,y,label,sub)=>`<rect x="322" y="${y}" width="376" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/><rect x="322" y="${y}" width="376" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/><text class="ins-num" x="334" y="${y+16}">${label}</text><text class="ins-num-sm" x="690" y="${y+16}" text-anchor="end">${sub}</text>`;
  tg+=trow(!task2,40,T("المرحلة 1: جسّ البوابة المخفية","Stage 1: probe the hidden gate"),"A = "+b.A+" · B = "+b.B);
  if(b.kbd==="task1")tg+=`<rect x="320" y="38" width="380" height="28" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  tg+=trow(task2,66,T("المرحلة 2: بوابة تليها NOT","Stage 2: a gate feeding a NOT"),smp.identDone?(""+s2.gate+" → NOT · A = "+s2.pairA+", B = "+s2.pairB):T("تُفتح بعد تحديد البوابة","opens after the identification"));
  if(b.kbd==="task2")tg+=`<rect x="320" y="64" width="380" height="28" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  tg+=`<text class="ins-num-sm" x="334" y="108">${task2
    ?T("توقّع الخرج أسفل المنصة أولًا، ثم اضبط مفتاحي هذه الدائرة على الزوج المعلن وتحقق بالجسّ.","Predict the output below the workspace first, then set the switches of this circuit to the stated pair and verify by probing.")
    :T("اقلب المفتاحين المرسومين بلمس لوحتيهما، واقرأ الخرج على المصباح والفولتميتر، ثم سجّل التركيبة.","Flip the drawn switches by tapping their plates, read the output on the lamp and the voltmeter, then record the combination.")}</text>`;
  /* ----- the trainer panel ----- */
  let circ=`<rect class="dg-panel" x="14" y="130" width="692" height="320" rx="12"/>
   <rect class="dg-supply" x="30" y="146" width="96" height="44" rx="6"/>
   <text class="dg-supplytxt" x="78" y="164" text-anchor="middle">DC SUPPLY</text>
   <text class="dg-supplytxt" x="78" y="182" text-anchor="middle" dir="ltr">${LAB_DIG.Vs} V</text>
   <g>
     <rect class="dg-brkbase" x="142" y="146" width="64" height="44" rx="6"/>
     ${pw?`<line x1="166" y1="180" x2="166" y2="157" stroke="var(--good)" stroke-width="5" stroke-linecap="round"/><circle cx="166" cy="155" r="4.4" fill="var(--good)" stroke="var(--ink)" stroke-width="1"/>`:`<line x1="166" y1="180" x2="152" y2="164" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="162" r="4.4" fill="var(--red)" stroke="var(--ink)" stroke-width="1"/>`}
     <circle cx="196" cy="157" r="4" class="${pw?"dg-led-on":"dg-led-off"}"/>
     <circle cx="150" cy="182" r="2.6" class="dg-screw"/><circle cx="198" cy="182" r="2.6" class="dg-screw"/>
   </g>
   <text class="ins-num-sm" x="174" y="206" text-anchor="middle">${T("قاطع الطاقة","POWER")}: ${pw?T("مشغّل","ON"):T("مفتوح","OFF")}</text>
   ${b.kbd==="power"?`<rect x="136" y="140" width="76" height="74" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}`;
  const swA=task2?s2.A:b.A,swB=task2?s2.B:b.B;
  circ+=`${b.kbd==="A"?`<rect x="32" y="226" width="92" height="76" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}<rect class="dg-plate" x="36" y="230" width="84" height="68" rx="6"/>
   <circle cx="78" cy="258" r="9" class="dg-nut"/>${lever(swA,78,258)}<circle cx="78" cy="258" r="3.2" class="ins-hub"/>
   <text class="ins-num" x="78" y="290" text-anchor="middle" style="font-size:13px">A</text>
   ${b.kbd==="B"?`<rect x="32" y="312" width="92" height="76" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <rect class="dg-plate" x="36" y="316" width="84" height="68" rx="6"/>
   <circle cx="78" cy="344" r="9" class="dg-nut"/>${lever(swB,78,344)}<circle cx="78" cy="344" r="3.2" class="ins-hub"/>
   <text class="ins-num" x="78" y="376" text-anchor="middle" style="font-size:13px">B</text>`;
  if(!task2){
    let holes="";
    for(let r=0;r<3;r++)for(let c=0;c<9;c++)holes+=`<circle cx="${252+c*16}" cy="${238+r*16}" r="1.6" class="dg-hole"/>`;
    circ+=`<path d="M 120 252 L 176 252 L 176 288 L 268 288" fill="none" stroke="#1d6fd1" stroke-width="2.4"/>
     <path d="M 120 338 L 176 338 L 176 322 L 268 322" fill="none" stroke="#c0730a" stroke-width="2.4"/>
     <rect class="dg-board" x="228" y="222" width="196" height="118" rx="6"/>
     ${holes}
     <rect class="dg-pin" x="282" y="281" width="7" height="9" rx="1"/><rect class="dg-pin" x="282" y="315" width="7" height="9" rx="1"/>
     <rect class="dg-pin" x="363" y="281" width="7" height="9" rx="1"/><rect class="dg-pin" x="363" y="315" width="7" height="9" rx="1"/>
     <rect class="dg-ic" x="276" y="262" width="100" height="56" rx="5"/>
     <path d="M 318 262 a 8 5 0 0 0 16 0" class="dg-notch"/>
     <text class="dg-ictxt" x="326" y="292" text-anchor="middle" style="font-size:20px;font-weight:700">?</text>
     <text class="dg-ictxt" x="326" y="308" text-anchor="middle" style="font-size:8.5px">${T("بوابة مخفية","HIDDEN GATE")}</text>
     <text class="ins-num-sm" x="326" y="356" text-anchor="middle">${T("لوحة تجارب","breadboard")}</text>
     <path d="M 376 305 L 500 305" fill="none" stroke="#d3382c" stroke-width="2.4"/>`;
  }else{
    circ+=`<text class="ins-num" x="360" y="168" text-anchor="middle" dir="ltr">${s2.gate} → NOT</text>
     <text class="ins-num-sm" x="360" y="186" text-anchor="middle">${T("المرحلة الثانية: البوابة المعلنة يتبعها نفي","stage 2: the stated gate followed by a NOT")}</text>
     <path d="M 120 252 L 176 252 L 176 288 L 250 288" fill="none" stroke="#1d6fd1" stroke-width="2.4"/>
     <path d="M 120 338 L 176 338 L 176 322 L 250 322" fill="none" stroke="#c0730a" stroke-width="2.4"/>
     <rect class="dg-pin" x="264" y="281" width="7" height="9" rx="1"/><rect class="dg-pin" x="264" y="315" width="7" height="9" rx="1"/>
     <rect class="dg-pin" x="336" y="281" width="7" height="9" rx="1"/><rect class="dg-pin" x="336" y="315" width="7" height="9" rx="1"/>
     <rect class="dg-ic" x="250" y="262" width="100" height="56" rx="5"/>
     <path d="M 292 262 a 8 5 0 0 0 16 0" class="dg-notch"/>
     <text class="dg-ictxt" x="300" y="298" text-anchor="middle" style="font-size:15px;font-weight:700">${s2.gate}</text>
     <path d="M 350 305 L 380 305" stroke="var(--ink)" stroke-width="2.4"/>
     <polygon points="380,281 380,329 424,305" class="dg-not"/>
     <circle cx="428" cy="305" r="4.5" class="dg-notbub"/>
     <path d="M 433 305 L 500 305" stroke="#d3382c" stroke-width="2.4"/>`;
  }
  circ+=`<rect class="dg-lampbase" x="514" y="340" width="52" height="12" rx="3"/>
   <rect class="dg-lampneck" x="534" y="328" width="12" height="12"/>
   <circle cx="540" cy="305" r="19" class="${out?"lamp-on":"lamp-off"}"/>
   ${out?`<circle cx="533" cy="298" r="5.5" fill="#fff" opacity="0.55"/>`:""}
   <text class="ins-num" x="540" y="272" text-anchor="middle">Y</text>
   <text class="ins-num-sm" x="540" y="372" text-anchor="middle">Y = ${out}</text>
   <text class="ins-num-sm" x="360" y="428" text-anchor="middle">${pw?(task2?T("خرج البوابة المعلنة بعد النفي يقود المصباح وفولتميتر الخرج","The stated gate output, after the NOT, drives the lamp and the output voltmeter"):T("المصباح يضيء عند المنطق 1 وينطفئ عند المنطق 0","The lamp is lit at logic 1 and dark at logic 0")):T("الطاقة مفتوحة: لا إشارة على المصباح ولا الفولتميتر حتى تشغّل القاطع بلمسه","Power is off: no signal on the lamp or the voltmeter until you switch the breaker on by tapping it")}</text>`;
  /* ----- the instruments row ----- */
  let inst=peNest(LAB_INSTRUMENTS.voltmeter(out?LAB_DIG.Vs:0),16,466,252,200);
  inst+=`<rect x="284" y="466" width="420" height="200" rx="10" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num-sm" x="300" y="494">${T("حالة الدائرة الواقفة:","Standing state of the circuit:")}</text>
   <text class="ins-num" x="300" y="524">${T("الطاقة ","Power ")}${pw?T("مشغّلة","ON"):T("مفتوحة","OFF")}${task2?T(" · مفتاحا المرحلة الثانية "," · stage 2 switches ")+("A = "+s2.A+" · B = "+s2.B):T(" · المفتاحان "," · switches ")+("A = "+b.A+" · B = "+b.B)}</text>
   <text class="ins-num-sm" x="300" y="552">${task2
     ?T("الزوج المعلن لهذا الصندوق: ","The stated pair of this box: ")+("A = "+s2.pairA+", B = "+s2.pairB)+(s2.verified?T(" · تحققت منه بالجسّ"," · verified by probing"):s2.pred==null?T(" · تقديرك لم يُسجّل بعد"," · your prediction is not recorded yet"):T(" · تقديرك: الخرج "," · your prediction: output ")+s2.pred)
     :T("تركيبات هذا الصندوق المجسوسة: ","Combinations of this box probed: ")+pr.nRec+T(" من 4"," of 4")+(smp.identDone?T(" · البوابة محددة ومؤكدة"," · the gate is identified and confirmed"):pr.nRec>=4?T(" · حدّد البوابة أسفل المنصة"," · identify the gate below the workspace"):T(" · اجسّ التركيبات الأربع كلها"," · probe all four combinations"))}</text>
   <text class="ins-num-sm" x="300" y="580">${T("الخرج يُقرأ على المصباح وعلى الفولتميتر أسفل يسار المشهد، والعتبة المعلنة ","The output is read on the lamp and on the voltmeter at the lower left of the scene, and the stated threshold is ")}<tspan dir="ltr">2.5 V</tspan></text>
   <text class="ins-num-sm" x="300" y="608">${T("الصناديق المكتملة: ","Completed boxes: ")}${b.samples.filter(ss=>dig2Progress(ss).done).length}${T(" من 3، وإكمال صندوق واحد يحقق هدف التجربة"," of 3, and completing any one box achieves the goal of the experiment")}</text>
   <text class="ins-num-sm" x="300" y="636">${T("كل صندوق يحتفظ بجدوله وتحديده ومرحلته الثانية عند التبديل بين الصناديق.","Each box keeps its own table, identification and stage 2 when you switch between boxes.")}</text>
   <text class="ins-num-sm" x="142" y="682" text-anchor="middle">${T("الفولتميتر على الخرج","voltmeter on the output")}</text>`;
  return tray+tg+circ+inst;
}
function buildDigBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one hidden gate with its probing state on the
     bench object itself) into the boxes shape: the saved gate
     and its whole state become box 1, and the other two boxes
     carry two further distinct gates of the same set. */
  if(!Array.isArray(b.samples)){
    const g1=b.gate||LAB_DIG.gates[ri(0,LAB_DIG.gates.length-1)];
    const rest=LAB_DIG.gates.filter(g=>g!==g1);
    const mk=(gate)=>({gate:gate,rec:{},identSel:null,ident:null,identDone:false,
      s2:{gate:LAB_DIG.combos[ri(0,LAB_DIG.combos.length-1)],pairA:ri(0,1),pairB:ri(0,1),pred:null,A:0,B:0,verified:false}});
    b.samples=[{gate:g1,rec:b.rec||{},identSel:b.identSel||null,ident:b.ident||null,identDone:!!b.identDone,
      s2:b.s2||mk(g1).s2},mk(rest[0]),mk(rest[1])];
    b.ix=0;b.task="s1";b.tblOpen=false;
    if(b.power===undefined)b.power=false;
    if(b.A===undefined)b.A=0;
    if(b.B===undefined)b.B=0;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.task)b.task="s1";
  if(!b.kbd)b.kbd="power";
  session.rows=[];
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="digState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="digScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المنطق الرقمي: اضغط صندوق بوابة على الصينية لتركيبه، واضغط مهمة لاختيار ما يسجّله زر التسجيل، واضغط قاطع الطاقة المرسوم لتشغيل المنصة أو فتحها، واضغط لوحة مفتاح مرسوم لقلبه بين 0 و1، واقرأ الخرج على المصباح وفولتميتر الخرج، واستخدم الأسهم الأفقية لاختيار العنصر ومفتاح الإدخال أو المسافة لتشغيله","The digital logic workspace: tap a gate box on the tray to fit it, tap a task to choose what the action button does, tap the drawn power breaker to switch the bench on or off, tap a drawn switch plate to flip it between 0 and 1, and read the output on the lamp and the output voltmeter, and use the horizontal arrow keys to choose a control and Enter or Space to operate it")}"><svg id="dig2Svg" viewBox="0 0 720 690" role="img" aria-label="${T("منصة تدريب رقمية واقعية: صينية عليها ثلاثة صناديق بوابات مخفية، ولوحة مهام، ومصدر تيار مستمر وقاطع طاقة رئيسي ومفتاحا تبديل مرسومان للمدخلين وشريحة بوابة على لوحة تجارب ومصباح بيان وفولتميتر على الخرج","A realistic digital trainer bench: a tray with three hidden gate boxes, a task panel, a DC supply, a main power breaker, two drawn toggle switches for the inputs, a gate chip on a breadboard, an indicator lamp and a voltmeter on the output")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="digTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="digAct" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="digHint"></p>
   <div id="digTblPanel" style="display:none"></div>
   <div id="digData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#digHint");
  const svg=q("#dig2Svg");
  const boxNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=dig2SceneInner(b);};
  const paintState=()=>{
    const smp=dig2Sample(b),pr=dig2Progress(smp);
    const doneN=b.samples.filter(ss=>dig2Progress(ss).done).length;
    const task2=b.task==="s2"&&smp.identDone;
    const tb=q("#digTblBtn");
    if(tb)tb.textContent=T("جدول الحقيقة","Truth table")+" ("+pr.nRec+"/4)";
    const ab=q("#digAct");
    if(ab)ab.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :task2?T("تحقق بالجسّ عند الزوج المعلن","Verify by probing at the stated pair")
      :T("تسجيل هذه التركيبة (المدخلان الواقفان والخرج الواقف على الفولتميتر)","Record this combination (the standing inputs and the standing output on the voltmeter)");
    const stx=q("#digState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("الصندوق قيد الجسّ: صندوق ","The box in use: box ")+boxNames[b.ix||0]+T(" من 3 على الصينية، بوابته المخفية لا تُعرف إلا بالجسّ. جهد المصدر المعلن "," of 3 on the tray, its hidden gate can only be known by probing. The stated supply is ")+LAB_DIG.Vs+" V"+T(" وعتبة التصنيف المعلنة "," and the stated classification threshold is ")+"2.5 V"+T(". قاطع الطاقة ",". The power breaker is ")+(b.power?T("مشغّل","ON"):T("مفتوح: المس القاطع المرسوم في المشهد لتشغيل المنصة","OFF: tap the drawn breaker in the scene to switch the bench on"))+T("، والمهمة المختارة "," , and the selected task is ")+(task2?T("المرحلة الثانية","stage 2"):T("المرحلة الأولى","stage 1"))+T(". تركيبات هذا الصندوق المجسوسة ",". Combinations of this box probed ")+pr.nRec+T(" من 4، والصناديق المكتملة "," of 4, and completed boxes ")+doneN+T(" من 3، والصندوق المعتمد عند الإنهاء هو قيد الجسّ الآن."," of 3, and the box adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintDigData(session);};
  session._dig2Paint=paintAll;
  const fitBox=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    const sm=dig2Sample(b);
    if(b.task==="s2"&&!sm.identDone)b.task="s1";
    paintAll();
    const p2=dig2Progress(sm);
    hint.textContent=T("ركّبت صندوق البوابة ","You fitted gate box ")+boxNames[ix]+T(": تركيباته المجسوسة "," : its probed combinations are ")+p2.nRec+T(" من 4 محفوظة كما تركتها، وبوابته المخفية خاصة به وحده. بيانات الصناديق الأخرى محفوظة كما هي ولا تتداخل أبدًا."," of 4, preserved exactly as you left them, and its hidden gate is its own alone. The data of the other boxes are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#digTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#digTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const flipPower=()=>{
    b.power=!b.power;
    paintAll();
    hint.textContent=b.power
      ?T("قاطع الطاقة مشغّل: المصباح والفولتميتر حيّان الآن، ويمكنك الجسّ والتسجيل والتحقق.","The power breaker is on: the lamp and the voltmeter are live now, and you can probe, record and verify.")
      :T("قاطع الطاقة مفتوح: مصباحا الدائرتين مطفآن وإبرة الفولتميتر عند الصفر، ولا يقبل أي تسجيل ولا تحقق حتى تعيد تشغيله. صفوفك وتحديدك وتقديرك محفوظة كما هي.","The power breaker is open: the lamps of both circuits are dark and the voltmeter needle rests at zero, and no recording or verification is accepted until you switch it back on. Your rows, identification and prediction are kept exactly as they are.");
  };
  const chooseTask=t2=>{
    const smp=dig2Sample(b);
    if(t2&&!smp.identDone){hint.textContent=T("المرحلة الثانية مقفلة لهذا الصندوق حتى تحدّد بوابته المخفية: اجسّ التركيبات الأربع وسجّلها ثم أكّد التحديد أسفل المنصة.","Stage 2 is locked for this box until you identify its hidden gate: probe and record all four combinations, then confirm the identification below the workspace.");return;}
    const t=t2?"s2":"s1";
    if(b.task!==t){b.task=t;paintAll();}
  };
  const flipSwitch=which=>{
    const smp=dig2Sample(b),task2=b.task==="s2"&&smp.identDone;
    if(task2){if(which==="A")smp.s2.A=smp.s2.A?0:1;else smp.s2.B=smp.s2.B?0:1;}
    else{if(which==="A")b.A=b.A?0:1;else b.B=b.B?0:1;}
    paintAll();
  };
  const sceneBox2=q("#digScene");
  if(sceneBox2)sceneBox2.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       boxes, the two tasks, the power breaker and the two
       switches (the selected control carries the dashed teal
       frame), and Enter, Space or a vertical arrow operates
       the selected control. */
    const order=["box0","box1","box2","task1","task2","power","A","B"];
    let ix=order.indexOf(b.kbd||"power");if(ix<0)ix=5;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];
      paintAll();
      return;
    }
    if(e.key==="Enter"||e.key===" "||e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const k=b.kbd||"power";
      if(k==="power")flipPower();
      else if(k==="A"||k==="B")flipSwitch(k);
      else if(k==="task1")chooseTask(false);
      else if(k==="task2")chooseTask(true);
      else if(k.charAt(0)==="b"&&k.indexOf("box")===0)fitBox(+k.charAt(3));
    }
  });
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so repaints (which replace
     only the inner content) never drop a tap. Every tap acts
     at pointerdown itself, and hit areas cover the whole
     drawing of each control: the tray rows, the task rows,
     the breaker, and the two switch plates. */
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/720,r.height/690);
    const ox=(r.width-720*sc)/2,oy=(r.height-690*sc)/2;
    const p={x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitBox(row);
      return;
    }
    if(p.x>=314&&p.x<=706&&p.y>=40&&p.y<=64){chooseTask(false);return;}
    if(p.x>=314&&p.x<=706&&p.y>=66&&p.y<=90){chooseTask(true);return;}
    if(p.x>=138&&p.x<=214&&p.y>=142&&p.y<=214){flipPower();return;}
    if(p.x>=36&&p.x<=120&&p.y>=230&&p.y<=298){flipSwitch("A");return;}
    if(p.x>=36&&p.x<=120&&p.y>=316&&p.y<=384){flipSwitch("B");return;}
  });
  q("#digAct").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const smp=dig2Sample(b),s2=smp.s2;
    const task2=b.task==="s2"&&smp.identDone;
    if(!b.power){hint.textContent=T("الطاقة مفتوحة: شغّل قاطع الطاقة بلمس القاطع المرسوم في المشهد أولًا، فالفولتميتر عند الصفر الآن ولا توجد إشارة خرج تُجسّ أو تُسجّل.","The power is off: switch the power breaker on by tapping the drawn breaker in the scene first, because the voltmeter rests at zero now and there is no output signal to probe or record.");return;}
    if(!task2){
      /* The record captures the standing displayed value
         itself: the output voltage the voltmeter needle
         stands at, exactly the stated supply at logic 1 and
         exactly zero at logic 0, classified at the stated
         half supply threshold, so the stored, displayed and
         scored numbers are one and the same. */
      const V=digLive(b)?LAB_DIG.Vs:0;
      const out=V>=LAB_DIG.Vs/2?1:0;
      smp.rec[b.A+","+b.B]={V:V,out:out};
      paintAll();
      const n=Object.keys(smp.rec).length;
      hint.textContent=n>=4?T("اكتملت التركيبات الأربع لهذا الصندوق: انزل إلى تحديد البوابة أسفل المنصة.","All four combinations of this box are recorded: go down to the gate identification below the workspace."):T("سُجّلت التركيبة عند المدخلين الواقفين والخرج الواقف نفسه على الفولتميتر. اقلب المفتاحين المرسومين إلى تركيبة جديدة واجسّها.","The combination is recorded at the standing inputs and the standing output itself on the voltmeter. Flip the drawn switches to a new combination and probe it.");
      return;
    }
    if(s2.pred==null){hint.textContent=T("سجّل تقديرك لخرج التركيبة أسفل المنصة أولًا قبل التحقق.","Record your prediction of the combination output below the workspace first, before verifying.");return;}
    if(s2.A!==s2.pairA||s2.B!==s2.pairB){hint.textContent=T("مفتاحا الدائرة الثانية ليسا على الزوج المعلن بعد: اضبطهما بلمس لوحتيهما على ","The switches of the second circuit are not on the stated pair yet: set them by tapping their plates to ")+("A = "+s2.pairA+", B = "+s2.pairB)+".";return;}
    s2.verified=true;
    paintAll();
    hint.textContent=T("تحققت بالجسّ: خرج التركيبة الحقيقي عند الزوج المعلن ظاهر الآن أسفل المنصة بجانب تقديرك.","Verified by probing: the true output of the combination at the stated pair is now shown below the workspace beside your prediction.");
  };
  paintAll();
  if(!b.power)hint.textContent=T("قاطع الطاقة مفتوح: المس القاطع المرسوم في المشهد لتشغيل المنصة قبل أي جسّ أو تسجيل.","The power breaker is open: tap the drawn breaker in the scene to switch the bench on before any probing or recording.");
}
function paintDigData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#digTblPanel"),pD=stage.querySelector("#digData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=dig2Sample(b),pr=dig2Progress(smp);
  const boxNames=["A","B","C"];
  const combos=pr.combos;
  /* ----- truth table panel (behind the table button) ----- */
  const tBody=combos.map(c=>{
    const r=smp.rec[c[0]+","+c[1]];
    return `<tr><td dir="ltr">${c[0]}</td><td dir="ltr">${c[1]}</td><td dir="ltr">${r?r.V.toFixed(1):""}</td><td dir="ltr">${r?r.out:""}</td><td>${r?"":`<span class="small">${T("لم يُجسّ بعد","not probed yet")}</span>`}</td></tr>`;
  }).join("");
  pT.innerHTML=`<p class="small" style="margin:8px 0 0">${T("جدول حقيقة صندوق ","Truth table of box ")}<b>Box ${boxNames[b.ix||0]}</b>${T(" من جسّك أنت: كل صف يُختم بجهد الخرج الواقف نفسه على الفولتميتر عند تركيبته، مصنّفًا عند العتبة المعلنة 2.5 فولت."," , from your own probing: every row is stamped with the standing output voltage itself on the voltmeter at its combination, classified at the stated threshold of 2.5 V.")}</p>
   <table class="tt"><thead><tr><th>A</th><th>B</th><th>${T("جهد الخرج الواقف V (فولت)","Standing output V (V)")}</th><th>${T("الخرج المصنّف","Classified output")}</th><th></th></tr></thead><tbody>${tBody}</tbody></table>`;
  /* ----- identification, comparison and stage 2 below ----- */
  let html="";
  if(pr.nRec<4){
    html+=`<p class="small" style="margin:10px 0 0">${T("اجسّ التركيبات الأربع كلها وسجّلها لفتح تحديد بوابة هذا الصندوق. سجّلت ","Probe and record all four combinations to unlock the identification of the gate of this box. You have recorded ")}${pr.nRec}${T(" من "," of ")}4.</p>`;
    pD.innerHTML=html;return;
  }
  if(!smp.identDone){
    html+=`<h3 style="margin-top:14px">${T("حدّد بوابة هذا الصندوق","Identify the gate of this box")}</h3>
   <p class="small" style="margin:0 0 8px">${T("أي بوابة يطابق جدولها القياسي صفوفك الأربعة المجسوسة؟ اختر بوابة ثم أكّد.","Which gate has a standard table matching your four probed rows? Choose a gate, then confirm.")}</p>
   <div class="lab-matrow" id="dig2GateChips">${LAB_DIG.gates.map(g=>`<button type="button" class="lab-chip${smp.identSel===g?" on":""}" data-g="${g}" style="width:auto" dir="ltr">${g}</button>`).join("")}</div>
   <button class="btn primary block" id="dig2Confirm" style="min-height:52px">${T("تأكيد التحديد","Confirm the identification")}</button>
   <p class="small lab-hint" id="dig2IdHint"></p>`;
    pD.innerHTML=html;
    pD.querySelectorAll("#dig2GateChips [data-g]").forEach(ch=>{ch.onclick=()=>{smp.identSel=ch.dataset.g;paintDigData(session);};});
    const cf=pD.querySelector("#dig2Confirm");
    if(cf)cf.onclick=()=>{
      if(!smp.identSel){const h=pD.querySelector("#dig2IdHint");if(h)h.textContent=T("اختر بوابة من القائمة أولًا.","Choose a gate from the list first.");return;}
      smp.ident=smp.identSel;smp.identDone=true;
      if(session._dig2Paint)session._dig2Paint();
    };
    return;
  }
  /* Identification revealed: their table beside the standard
     table of the true gate, differing rows marked. */
  const stdBody=combos.map(c=>{
    const theirs=smp.rec[c[0]+","+c[1]]?smp.rec[c[0]+","+c[1]].out:"";
    const std=digGate(smp.gate,c[0],c[1]);
    const diff=theirs!==std;
    return `<tr class="${diff?"dig-diff":""}"><td dir="ltr">${c[0]}</td><td dir="ltr">${c[1]}</td><td dir="ltr">${theirs}</td><td dir="ltr">${std}</td><td>${diff?T("يختلف","differs"):""}</td></tr>`;
  }).join("");
  html+=`<h3 style="margin-top:14px">${T("نتيجة تحديد صندوق ","Identification result of box ")}Box ${boxNames[b.ix||0]}</h3>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("تحديدك","Your identification")}</span><b dir="ltr">${smp.ident}</b></div>
     <div class="lab-xrow"><span>${T("البوابة الحقيقية في الصندوق","The true gate in the box")}</span><b dir="ltr">${smp.gate}</b></div>
     <div class="lab-xrow"><span>${T("الحكم","Verdict")}</span><b>${pr.idOk?T("تحديد صحيح","Correct identification"):T("تحديد غير صحيح","Incorrect identification")}</b></div>
     <div class="lab-xrow"><span>${T("صفوف جدولك المطابقة للبوابة الحقيقية","Rows of your table matching the true gate")}</span><b dir="ltr">${pr.match} / 4</b></div>
   </div>
   <table class="tt" style="margin-top:10px"><thead><tr><th>A</th><th>B</th><th>${T("خرجك المسجّل","Your recorded output")}</th><th>${T("القياسي للبوابة الحقيقية","Standard for the true gate")}</th><th></th></tr></thead><tbody>${stdBody}</tbody></table>`;
  /* Stage 2: a stated two gate combination. */
  const s2=smp.s2;
  html+=`<h3 style="margin-top:14px">${T("المرحلة الثانية لهذا الصندوق: تركيبة من بوابتين","Stage 2 of this box: a two gate combination")}</h3>
   <p class="small" style="margin:0 0 8px">${T("التركيبة المعلنة: خرج بوابة ","The stated combination: the output of a ")}<b dir="ltr">${s2.gate}</b>${T(" يغذّي بوابة NOT. وزوج المداخل المعلن هو "," gate feeds a NOT gate. The stated input pair is ")}<b dir="ltr">A = ${s2.pairA}, B = ${s2.pairB}</b>.</p>`;
  if(!s2.verified){
    html+=`<p class="small" style="margin:0 0 8px">${T("توقّع الخرج النهائي أولًا وسجّل تقديرك هنا، ثم اختر مهمة المرحلة الثانية في المشهد، واضبط مفتاحي دائرتها المرسومين على الزوج المعلن، واضغط زر التحقق بالجسّ.","Predict the final output first and record your prediction here, then choose the stage 2 task in the scene, set the drawn switches of its circuit to the stated pair, and press the verify by probing button.")}</p>
   <div class="lab-matrow" id="dig2PredChips">
     <button type="button" class="lab-chip${s2.pred===0?" on":""}" data-p="0" style="width:auto">${T("توقعي: الخرج ","My prediction: output ")}0</button>
     <button type="button" class="lab-chip${s2.pred===1?" on":""}" data-p="1" style="width:auto">${T("توقعي: الخرج ","My prediction: output ")}1</button>
   </div>`;
    pD.innerHTML=html;
    pD.querySelectorAll("#dig2PredChips [data-p]").forEach(ch=>{ch.onclick=()=>{s2.pred=+ch.dataset.p;if(session._dig2Paint)session._dig2Paint();};});
    return;
  }
  html+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("تقديرك لخرج التركيبة","Your prediction for the combination output")}</span><b dir="ltr">${s2.pred}</b></div>
     <div class="lab-xrow"><span>${T("الخرج المجسوس الحقيقي عند الزوج المعلن","The true probed output at the stated pair")}</span><b dir="ltr">${pr.true2}</b></div>
     <div class="lab-xrow"><span>${T("الحكم","Verdict")}</span><b>${pr.predOk?T("تقدير صحيح","Correct estimate"):T("تقدير غير صحيح","Incorrect estimate")}</b></div>
   </div>
   <button class="btn primary block" id="dig2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const p2=dig2Progress(ss);
    return "Box "+boxNames[i2]+": "+(p2.done?T("مكتمل، درجته ","complete, its score is ")+p2.score:T("مجسوس ","probed ")+p2.nRec+"/4");
  }).join(T(" · "," · "));
  html+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الصناديق: ","Boxes progress: ")}${sumLine}</p>`;
  pD.innerHTML=html;
  const fb=pD.querySelector("#dig2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "جسست بوابة صندوق "+boxNames[b.ix||0]+" المخفية بنفسك: قلبت المفتاحين المرسومين على التركيبات الأربع، وقرأت الخرج على المصباح وأكدته بفولتميتر الخرج، فبنيت جدول حقيقتك من قياساتك أنت، وطابق "+AR(pr.match)+" من صفوفه الأربعة البوابة الحقيقية "+smp.gate+". وحدّدت البوابة بأنها "+smp.ident+"، وهو تحديد "+(pr.idOk?"صحيح":"غير صحيح")+". وفي المرحلة الثانية توقعت خرج تركيبة "+s2.gate+" يتبعها NOT عند الزوج المعلن بأنه "+s2.pred+"، والخرج الحقيقي "+pr.true2+"، فكان تقديرك "+(pr.predOk?"صحيحًا":"غير صحيح")+". الدرس: لا يُعرف سلوك أي دائرة رقمية بالتقدير، بل بجدول حقيقة يُبنى صفًا بعد صف من الجسّ الفعلي.",
      "You probed the hidden gate of box "+boxNames[b.ix||0]+" yourself: you flipped the two drawn switches through all four combinations, read the output on the lamp and confirmed it with the output voltmeter, and built your truth table from your own measurements, and "+pr.match+" of its four rows matched the true gate, "+smp.gate+". You identified the gate as "+smp.ident+", which was "+(pr.idOk?"correct":"incorrect")+". In stage 2 you predicted the output of an "+s2.gate+" gate feeding a NOT at the stated pair as "+s2.pred+", and the true output was "+pr.true2+", so your prediction was "+(pr.predOk?"correct":"incorrect")+". The lesson: the behaviour of a digital circuit is never known by guessing, but by a truth table built row by row from real probing.");
    completeExp(session.exp,pr.score,explain);
    if(session._dig2Paint)session._dig2Paint();
  };
}
/* ---------- Exp 38 constants and helpers ---------- */
/* ============================================================
   Exp 38, PERFECTION PASS (2026-12-01). The bench scene is
   rebuilt to the high-detail standard: the transistor as a
   real epoxy component on its component board with its
   three leads landing in labelled sockets (E, B, C) and
   printed traces, a shaded collector supply cabinet with a
   knob on the left wire, a base current source cabinet with
   a knob that follows the set base current, an ammeter
   circle in the collector line and a voltmeter circle
   across collector and emitter, and the base plug on the
   base lead as a real control (below). The kit instruments
   below the scene keep their untouched faces, reading
   geometry and least counts.
   RE-AUDIT on the full generatable space (beta in the 15
   stated values, stage 1 base settings 0 to 200 uA in 20 uA
   steps, stage 2 all 45 sessions of beta by Ib2 over the
   25 collector voltage settings 0 to 12 V in 0.5 V steps),
   perfect readings at the real granularity (the milliampere
   meter's needle rests at 0.2 mA multiples, the voltmeter
   shows the set voltage exactly on its 0.5 V grid):
   stage 1 is exact: every true collector current is an
   exact 0.2 mA multiple, so the worst per-row deviation is
   0 percent and the worst slope error over all 1486
   recordable subsets of five or more settings is 0 percent.
   Stage 2 per-row deviations peak at 1.82 percent (beta
   110, Ib2 100 uA, V 0.5 V: true 5.5 mA read as 5.6 mA).
   Two shipped extraction corners FAILED the 3.5 percent
   rule and are fixed here. (1) The plateau was the plain
   mean of the flat rows, but the model plateau rises 1
   percent per volt above the knee, so the mean ran high:
   6.5 percent even on the canonical full sweep and 11.36
   percent worst over all gate-satisfying flat subsets. The
   extraction now brings each flat row back to the knee
   voltage along the stated 1 percent per volt rise before
   averaging (the bench states this method openly), and the
   worst plateau error over every flat subset of every
   session is 1.01 percent. (2) The knee is the first row
   reaching 90 percent of the plateau, so with no row at
   exactly 1.0 V a perfect learner's marked knee could sit
   at 8.0 V (700 percent) on a gate-satisfying set; the
   completion gate now also requires a row at exactly the
   knee voltage 1.0 V, stated in the missing list and the
   instructions, and the knee then reads exactly 1.0 V
   (verified on 200,000 random gated subsets). Instrument
   spans: stage 1 peaks at 48 mA and stage 2 at 31.97 mA on
   the 50 mA range, and the collector voltage peaks at
   12 V on the 15 V voltmeter, so every instrument works on
   a range suited to its quantity.
   Displayed equals stored equals scored: typed readings
   are rounded AT RECORD TIME to the granularity of the
   instrument each came from (collector current to 0.2 mA,
   collector voltage to 0.1 V), so the table, the graphs
   and the extraction all use the one stored number, which
   the tables display at exactly that precision.
   THE BASE PLUG (Part C): the base lead runs through a
   real plug in the scene (id tstPlug). Its state b.baseOn
   lives in the bench state and survives repaints. Unplugged,
   the single model source tstIc1 and tstIc2 return the
   leakage current Ileak of 0.04 mA instead of the model
   current, so both milliampere meters fall to zero at
   their 0.2 mA granularity, the scene draws the plug
   lifted out of its socket, and recording a row in either
   stage is refused with bilingual guidance, because with
   the base open there is no characteristic to measure.
   ============================================================ */
const LAB_TST={Vcc:10,Vk:1.0,Ileak:0.04,betaSet:[100,110,120,130,140,150,160,170,180,190,200,210,220,230,240],Ib2set:[80,100,120]};
function tstIc1(b){
  if(b.baseOn===false)return LAB_TST.Ileak;
  return b.beta*b.IbSet/1000;
}
function tstIc2(b){
  const V=b.Vset2;
  if(V<=0)return 0;
  if(b.baseOn===false)return LAB_TST.Ileak;
  const Icp=b.beta*b.Ib2/1000;
  if(V<LAB_TST.Vk)return Icp*V/LAB_TST.Vk;
  return Icp*(1+0.01*(V-LAB_TST.Vk));
}
function tstKnee(rows2){
  const flat=rows2.filter(r=>r.V>=3);
  if(flat.length<2)return null;
  /* The plateau current of the learner's own curve: the
     model plateau rises gently by 1 percent per volt above
     the knee, so a plain mean of the flat rows runs high by
     up to 11 percent on bunched subsets. Each flat row is
     brought back to the knee voltage along that stated rise
     before averaging, which holds the extracted plateau
     within about 1 percent of the true plateau current on
     every recordable subset. */
  const plateau=flat.reduce((s,r)=>s+r.I/(1+0.01*(r.V-LAB_TST.Vk)),0)/flat.length;
  const sorted=rows2.slice().sort((a,c)=>a.V-c.V);
  const kr=sorted.find(r=>r.I>=0.9*plateau);
  return kr?{plateau:plateau,V:kr.V,I:kr.I}:null;
}
/* ============================================================
   Exp 38 REBUILT to the flagship realistic bench paradigm
   (Electronics Round E2, 2026-12-06): ONE unified workspace
   drawn as real equipment (samples tray, task panel, component
   board with the transistor and its real base plug, an analog
   milliammeter and an analog voltmeter drawn in the scene,
   and two supply cabinets each with a circularly dragged knob
   and fine step pads), DIRECT MANIPULATION ONLY: no HTML
   sliders and no typed input fields anywhere; every reading
   is taken from the standing needle of the drawn meter and
   the record button files the standing displayed value
   itself. The shipped model (LAB_TST, tstIc1, tstIc2), the
   shipped gates (five stage 1 rows; stage 2: six rows, two
   at 1.0 V or below, a row at exactly 1.0 V, two at 4 V or
   above), the shipped plateau correction (tstKnee) and the
   shipped score (100 minus the beta percentage error) are
   unchanged.
   SINGLE SOURCE OF TRUTH: TST2_KNOB_Ib / TST2_KNOB_V and
   TST2_DIAL below hold the one knob geometry (centre and
   value per degree of sweep) and the one dial geometry
   (centre, radius and the -135 to +135 degree needle map)
   that the scene drawing, the pointer conversion of the
   drags and the needle positions all read; the physical
   model stays in LAB_TST alone, read by the meters, the row
   stamps and the extraction alike. Values are kept at full
   internal precision; rounding happens only at display, per
   each instrument's stated resolution (base current source
   readout in 20 µA detents, milliammeter estimated to
   0.2 mA, voltmeter to 0.1 V), and the recorded value is
   always the standing displayed value.
   SAMPLES RULE: the measured unknown of this bench is the
   transistor's beta, drawn from the shipped generator set
   LAB_TST.betaSet, so the tray holds THREE transistor
   samples: sample 1 is exactly the transistor the shipped
   generator dealt at init, and the other two carry betas
   from the same set at least 40 away from it and from each
   other, so the three gains are clearly separated; each
   sample keeps its own preserved stage 1 and stage 2 tables,
   graphs and extraction (and its own stated stage 2 base
   current drawn from the shipped Ib2set), and completing
   any one sample satisfies the goal. b.beta and b.Ib2 are
   always synced to the fitted sample, so the shipped
   tstIc1 / tstIc2 model is reused unchanged. Helper names
   carry the tst2 prefix.
   ============================================================ */
const TST2_KNOB_IB={x:180,y:548,vd:200/270};
const TST2_KNOB_V={x:540,y:548,vd:12/270};
const TST2_DIAL={r:84};
function tst2Sample(b){return b.samples[b.ix||0];}
function tst2DispIc1(b){return Math.round(tstIc1(b)*5)/5;}
function tst2DispIc2(b){return Math.round(tstIc2(b)*5)/5;}
function tst2Fit1(smp){
  const rows=smp.rows1;
  if(rows.length<5)return null;
  const fit=labFit(rows,"Ib","Ic");
  if(!fit||!(fit.slope>0))return null;
  const betaEst=fit.slope*1000;
  const betaErr=Math.abs(betaEst-smp.beta)/smp.beta*100;
  return {fit:fit,betaEst:betaEst,betaErr:betaErr,score:Math.max(0,Math.min(100,Math.round(100-betaErr)))};
}
function tst2Stage2(smp){
  const rows2=smp.rows2;
  const low=rows2.filter(r=>r.V<=1).length,high=rows2.filter(r=>r.V>=4).length;
  const atKnee=rows2.some(r=>r.V===1);
  const knee=tstKnee(rows2);
  const ready=rows2.length>=6&&low>=2&&high>=2&&atKnee&&!!knee;
  return {rows2:rows2,low:low,high:high,atKnee:atKnee,knee:knee,ready:ready};
}
function tst2Dial(cx,cy,val,max,minor,label,unit){
  const R=TST2_DIAL.r;
  const pt=(v,r)=>{const a=(-135+270*v/max)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
  let ticks="";
  const n=Math.round(max/minor);
  for(let k=0;k<=n;k++){
    const v=k*minor,maj=Math.abs(v%(max/5))<1e-9||Math.abs(v%(max/5)-(max/5))<1e-9,mid=Math.abs(v%(max/10))<1e-9;
    const p1=pt(v,R-2),p2=pt(v,R-2-(maj?15:(mid?11:6)));
    ticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
  }
  let nums="";
  for(let v=0;v<=max+1e-9;v+=max/5){const pn=pt(v,R-34);nums+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${Math.round(v*10)/10}</text>`;}
  const nd=pt(Math.max(0,Math.min(max,val)),R-24);
  const tailA=(-135+270*Math.max(0,Math.min(max,val))/max+180)*Math.PI/180;
  const tx=cx+16*Math.sin(tailA),ty=cy-16*Math.cos(tailA);
  return `<circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>${ticks}${nums}
   <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}" stroke="var(--red)" stroke-width="2.4"/>
   <circle class="ins-hub" cx="${cx}" cy="${cy}" r="6"/>
   <text class="ins-num-sm" x="${cx}" y="${cy+34}" text-anchor="middle">${label}</text>
   <text class="ins-num-sm" x="${cx}" y="${cy+R+16}" text-anchor="middle">${unit}</text>`;
}
function tst2Knob(K,val,max,unitLbl,sel){
  const ang=(-135+270*val/max).toFixed(1);
  const rad=ang*Math.PI/180;
  const px=K.x+30*Math.sin(rad),py=K.y-30*Math.cos(rad);
  return `${sel?`<rect x="${K.x-52}" y="${K.y-52}" width="104" height="104" rx="14" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 5"/>`:""}
   <circle cx="${K.x}" cy="${K.y}" r="42" fill="url(#tst2KnobG)" stroke="var(--ink)" stroke-width="1.6"/>
   <circle cx="${K.x}" cy="${K.y}" r="34" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="1.4"/>
   <line x1="${K.x}" y1="${K.y}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
   <circle cx="${K.x}" cy="${K.y}" r="7" fill="url(#tst2MetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <text class="ins-num-sm" x="${K.x}" y="${K.y+66}" text-anchor="middle">${unitLbl}</text>`;
}
function tst2Pad(x,y,sign){
  return `<rect x="${x}" y="${y}" width="34" height="34" rx="8" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num" x="${x+17}" y="${y+23}" text-anchor="middle">${sign}</text>`;
}
function tst2SceneInner(b){
  const smp=tst2Sample(b);
  const on=b.baseOn!==false;
  const task=b.task||"s1";
  const sampleNames=["A","B","C"];
  const IcShow=task==="s1"?tst2DispIc1(b):tst2DispIc2(b);
  const VShow=task==="s1"?LAB_TST.Vcc:elecRoundV(b.Vset2);
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("عينات الترانزستور (المس عينة لتركيبها)","Transistor samples (tap one to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=40+i*26,sel=i===(b.ix||0);
    const done=!!(tst2Fit1(ss)&&tst2Stage2(ss).ready);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--teal)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    tray+=`<circle cx="40" cy="${y+12}" r="7" fill="url(#tst2BodyG)" stroke="var(--ink)" stroke-width="1.1"/>`;
    tray+=`<text class="ins-num-sm" x="56" y="${y+16}">Transistor ${sampleNames[i]}${done?T(" · مكتمل"," · complete"):""}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ss.rows1.length}+${ss.rows2.length}</text>`;
  });
  let tasks=`<rect x="420" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tasks+=`<text class="ins-num-sm" x="432" y="33">${T("المهمة (المس مهمة لاختيار ما يسجّله الزر)","Task (tap a task to choose what the button records)")}</text>`;
  [["s1",T("المرحلة 1 · كسب بيتا","Stage 1 · Beta gain")],["s2",T("المرحلة 2 · خاصية الخرج","Stage 2 · Output characteristic")]].forEach((tk,i)=>{
    const y=40+i*26,sel=task===tk[0];
    tasks+=`<rect x="428" y="${y}" width="270" height="24" rx="7" fill="var(--teal)" opacity="${sel?0.25:0.05}"/>`;
    tasks+=`<rect x="428" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--teal)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    tasks+=`<text class="ins-num-sm" x="442" y="${y+16}">${tk[1]}</text>`;
  });
  tasks+=`<text class="ins-num-sm" x="432" y="108">${T("بيتا مخفي حتى الاستخراج · مصدر المجمع للمرحلة 1 ثابت عند ","Beta hidden until extraction · Stage 1 collector supply fixed at ")}${LAB_TST.Vcc} V</text>`;
  const plug=on
    ?`<rect x="296" y="238" width="16" height="34" rx="4" fill="url(#tst2PlugG)" stroke="var(--ink)" stroke-width="1.2"/><line x1="304" y1="238" x2="304" y2="226" stroke="var(--ink)" stroke-width="2.4"/>`
    :`<g transform="rotate(-32 304 226)"><rect x="296" y="196" width="16" height="34" rx="4" fill="url(#tst2PlugG)" stroke="var(--ink)" stroke-width="1.2"/></g><line x1="304" y1="238" x2="304" y2="230" stroke="var(--ink)" stroke-width="2.4"/>`;
  const board=`
   <rect x="120" y="140" width="480" height="212" rx="12" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num-sm" x="136" y="162">${T("لوحة الدائرة: باعث مشترك","Circuit board: common emitter")}</text>
   <line x1="180" y1="300" x2="540" y2="300" stroke="var(--ink)" stroke-width="2"/>
   <line x1="180" y1="300" x2="180" y2="196" stroke="var(--ink)" stroke-width="2"/>
   <line x1="540" y1="300" x2="540" y2="196" stroke="var(--ink)" stroke-width="2"/>
   <line x1="180" y1="196" x2="330" y2="196" stroke="var(--ink)" stroke-width="2"/>
   <line x1="390" y1="196" x2="540" y2="196" stroke="var(--ink)" stroke-width="2"/>
   <circle cx="360" cy="252" r="34" fill="url(#tst2BodyG)" stroke="var(--ink)" stroke-width="1.6"/>
   <text class="ins-num" x="360" y="248" text-anchor="middle" fill="#fff">T${sampleNames[b.ix||0]}</text>
   <text class="ins-num-sm" x="360" y="266" text-anchor="middle" fill="#fff">NPN</text>
   <line x1="360" y1="218" x2="360" y2="196" stroke="var(--ink)" stroke-width="2.4"/>
   <line x1="338" y1="276" x2="300" y2="300" stroke="var(--ink)" stroke-width="2.4"/>
   <line x1="382" y1="276" x2="420" y2="300" stroke="var(--ink)" stroke-width="2.4"/>
   <text class="ins-num-sm" x="360" y="186" text-anchor="middle">C</text>
   <text class="ins-num-sm" x="282" y="292" text-anchor="middle">E</text>
   <text class="ins-num-sm" x="330" y="240" text-anchor="middle">B</text>
   <line x1="338" y1="262" x2="304" y2="262" stroke="var(--ink)" stroke-width="2"/>
   ${plug}
   <rect x="272" y="230" width="64" height="64" rx="10" fill="none" stroke="${b.sel==="plug"?"var(--teal)":"transparent"}" stroke-width="2" stroke-dasharray="6 5"/>
   <text class="ins-num-sm" x="304" y="316" text-anchor="middle">${T("فيشة القاعدة: ","Base plug: ")}${on?T("متصلة","connected"):T("مفصولة","UNPLUGGED")}</text>
   <text class="ins-num-sm" x="470" y="330" text-anchor="middle">${task==="s1"?T("جهد المجمع ثابت 10 فولت في هذه المرحلة","Collector voltage fixed at 10 V in this stage"):T("تيار القاعدة ثابت في هذه المرحلة عند ","Base current fixed in this stage at ")+smp.Ib2+" µA"}</text>`;
  const meters=`
   ${tst2Dial(200,446,VShow,15,0.5,"VOLTMETER","Vce (V) · LC 0.1 V")}
   ${tst2Dial(520,446,IcShow,50,1,"MILLIAMMETER","Ic (mA) · LC 0.2 mA")}`;
  const ibDim=task==="s1"?1:0.35, vDim=task==="s2"?1:0.35;
  const cabs=`
   <g opacity="${ibDim}">
    <rect x="52" y="470" width="256" height="150" rx="12" fill="var(--surface)" stroke="var(--line)"/>
    <text class="ins-num-sm" x="180" y="492" text-anchor="middle">${T("مصدر تيار القاعدة","BASE CURRENT SOURCE")}</text>
    <rect x="128" y="498" width="104" height="26" rx="5" class="dig-screen"/>
    <text class="dig-num" x="180" y="519" text-anchor="middle" style="font-size:19px">${b.IbSet} µA</text>
    ${tst2Pad(66,531,"−")}${tst2Pad(260,531,"+")}
    ${tst2Knob(TST2_KNOB_IB,b.IbSet,200,"Ib · 20 µA steps",b.sel==="Ib")}
   </g>
   <g opacity="${vDim}">
    <rect x="412" y="470" width="256" height="150" rx="12" fill="var(--surface)" stroke="var(--line)"/>
    <text class="ins-num-sm" x="540" y="492" text-anchor="middle">${T("مصدر جهد المجمع (بلا أرقام: اقرأ الفولتميتر)","COLLECTOR SUPPLY (unlabelled: read the voltmeter)")}</text>
    ${tst2Pad(426,531,"−")}${tst2Pad(620,531,"+")}
    ${tst2Knob(TST2_KNOB_V,b.Vset2,12,"Vce · 0.5 V steps",b.sel==="Vce")}
   </g>`;
  return `<defs>
    <linearGradient id="tst2BodyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6068"/><stop offset=".45" stop-color="#23272c"/><stop offset="1" stop-color="#101215"/></linearGradient>
    <linearGradient id="tst2PlugG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0655f"/><stop offset=".5" stop-color="#c0392b"/><stop offset="1" stop-color="#8e2a20"/></linearGradient>
    <linearGradient id="tst2KnobG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a737c"/><stop offset=".5" stop-color="#2c3138"/><stop offset="1" stop-color="#14171b"/></linearGradient>
    <linearGradient id="tst2MetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/></linearGradient>
   </defs>
   ${tray}${tasks}${board}${meters}${cabs}`;
}
function buildTstBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build of this
     experiment (one transistor, typed readings) into the
     samples shape: the saved transistor becomes sample 1
     with its rows, and the other two samples carry betas
     from the same generator set at least 40 away. */
  if(!Array.isArray(b.samples)){
    const beta1=b.beta!=null?b.beta:LAB_TST.betaSet[0];
    const rest=LAB_TST.betaSet.filter(v=>Math.abs(v-beta1)>=40);
    const p2=rest.length?rest[0]:LAB_TST.betaSet[0],p3=rest.length>1?rest[rest.length-1]:LAB_TST.betaSet[LAB_TST.betaSet.length-1];
    b.samples=[{beta:beta1,Ib2:b.Ib2!=null?b.Ib2:100,rows1:(session.rows||[]).slice(),rows2:(b.rows2||[]).slice()},
      {beta:p2,Ib2:LAB_TST.Ib2set[0],rows1:[],rows2:[]},
      {beta:p3,Ib2:LAB_TST.Ib2set[LAB_TST.Ib2set.length-1],rows1:[],rows2:[]}];
    b.ix=0;b.task="s1";b.tblOpen=false;b.sel="Ib";b.kbd="Ib";
    if(b.IbSet===undefined)b.IbSet=100;
    if(b.Vset2===undefined)b.Vset2=0;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.task)b.task="s1";
  if(!b.sel)b.sel="Ib";
  if(!b.kbd)b.kbd="Ib";
  if(b.baseOn===undefined)b.baseOn=true;
  const smp0=tst2Sample(b);
  b.beta=smp0.beta;b.Ib2=smp0.Ib2;
  session.rows=smp0.rows1;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="tstState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="tstScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الترانزستور: المس عينة ترانزستور على الصينية لتركيبها، والمس مهمة في لوحة المهام لاختيار المرحلة، واسحب مقبض مصدر تيار القاعدة بحركة دائرية لضبط تيار القاعدة بخطوات 20 ميكروأمبير أو المس وسادتي الضبط الدقيق بجانبه، واسحب مقبض مصدر جهد المجمع بحركة دائرية لضبط جهد المجمع بخطوات 0.5 فولت أو وسادتيه، والمس فيشة القاعدة على اللوحة لفصلها أو توصيلها، واقرأ تيار المجمع على عداد المللي أمبير وجهد المجمع على الفولتميتر، واستخدم الأسهم الأفقية لاختيار العنصر والرأسية لضبطه والإدخال لتشغيله","The transistor workspace: tap a transistor sample on the tray to fit it, tap a task in the task panel to choose the stage, drag the base current source knob in a circle to set the base current in 20 microampere steps or tap the fine step pads beside it, drag the collector supply knob in a circle to set the collector voltage in 0.5 V steps or its pads, tap the base plug on the board to unplug or reconnect it, read the collector current on the milliammeter and the collector voltage on the voltmeter, and use the horizontal arrow keys to choose a control, the vertical arrows to adjust it, and Enter to operate it")}"><svg id="tst2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة ترانزستور واقعية: صينية عليها ثلاث عينات ترانزستور، ولوحة مهام للمرحلتين، ولوحة دائرة باعث مشترك عليها ترانزستور وفيشة قاعدة حقيقية، وفولتميتر وعداد مللي أمبير مرسومان، وخزانتا مصدرين لكل منهما مقبض يُسحب دائريًا ووسادتا ضبط دقيق","A realistic transistor bench: a tray with three transistor samples, a task panel for the two stages, a common emitter circuit board with a transistor and a real base plug, a drawn voltmeter and milliammeter, and two supply cabinets each with a circularly dragged knob and fine step pads")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="tstTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="tstRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="tstHint"></p>
   <div id="tstTblPanel" style="display:none"></div>
   <div id="tstData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#tstHint");
  const svg=q("#tst2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=tst2SceneInner(b);};
  const paintState=()=>{
    const smp=tst2Sample(b),s1=tst2Fit1(smp),s2=tst2Stage2(smp);
    const done=b.samples.filter(ss=>tst2Fit1(ss)&&tst2Stage2(ss).ready).length;
    const tb=q("#tstTblBtn");
    if(tb)tb.textContent=T("جداول القراءات","Readings tables")+" ("+(smp.rows1.length+smp.rows2.length)+")";
    const rb=q("#tstRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :(b.task==="s1"
        ?T("تسجيل صف المرحلة الأولى عند هذا الإعداد (تيار القاعدة المعلن وتيار المجمع الواقف)","Record the stage 1 row at this setting (the stated base current and the standing collector current)")
        :T("تسجيل صف المرحلة الثانية عند هذا الإعداد (جهد المجمع وتيار المجمع الواقفان)","Record the stage 2 row at this setting (the standing collector voltage and collector current)"));
    const stx=q("#tstState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("العينة قيد القياس: ترانزستور ","The sample in use: transistor ")+sampleNames[b.ix||0]+T(" من 3 على الصينية، بيتاه مخفي حتى استخراجه وتيار قاعدة مرحلته الثانية الثابت "," of 3 on the tray, its beta hidden until its extraction and its fixed stage 2 base current ")+smp.Ib2+T(" ميكروأمبير. المهمة الحالية: "," µA. Current task: ")+(b.task==="s1"?T("المرحلة الأولى، ومصدر تيار القاعدة مضبوط على ","stage 1, and the base current source is set to ")+b.IbSet+T(" ميكروأمبير وجهد المجمع ثابت عند 10 فولت، فاقرأ تيار المجمع على عداد المللي أمبير وسجّل الصف. صفوف مرحلتها الأولى "," µA with the collector voltage fixed at 10 V, so read the collector current on the milliammeter and record the row. Its stage 1 rows are ")+smp.rows1.length+T(" (يلزم 5 على الأقل للاستخراج)."," (at least 5 are required for the extraction).")
        :T("المرحلة الثانية، ومصدر جهد المجمع مضبوط الآن، فاقرأ جهده على الفولتميتر وتيار المجمع على عداد المللي أمبير وسجّل الصف. صفوف مرحلتها الثانية ","stage 2, and the collector supply is now set, so read its voltage on the voltmeter and the collector current on the milliammeter and record the row. Its stage 2 rows are ")+smp.rows2.length+T(" (يلزم 6 على الأقل بينها صف عند 1.0 فولت بالضبط لتعليم الركبة)."," (at least 6 are required, among them a row at exactly 1.0 V to mark the knee)."))
      +T(" فيشة القاعدة "," The base plug is ")+(b.baseOn===false?T("مفصولة: التسجيل مرفوض حتى تعيد توصيلها.","UNPLUGGED: recording is refused until you reconnect it."):T("متصلة.","connected."))
      +T(" العينات المكتملة "," Completed samples ")+done+T(" من 3، والعينة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the sample adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintTstData(session);};
  session._tst2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    /* SWEEP FIX (H5b): the two supply settings are bench
       level state, so without this reset the collector
       supply a learner left standing on one sample silently
       became the next sample's starting Vce. Every sample
       now starts from the same initial conditions as the
       first (the values a fresh bench opens with, per the
       descriptor init): base source at 100 µA and collector
       supply at 0 V. The samples' rows, betas and stage
       tables are per sample and untouched, and the drawn
       meters render the standing settings as always. */
    b.IbSet=100;b.Vset2=0;
    const sm=tst2Sample(b);
    b.beta=sm.beta;b.Ib2=sm.Ib2;
    session.rows=sm.rows1;
    paintAll();
    hint.textContent=T("ركّبت ترانزستور العينة ","You fitted transistor sample ")+sampleNames[ix]+T(": صفوفه محفوظة كما تركتها في المرحلتين، وبيتاه خاص به وحده ومخفي حتى استخراجه. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا. وصُفّرت إعدادات المصدرين إلى ما تبدأ به كل عينة: تيار قاعدة 100 ميكروأمبير وجهد مجمع 0 فولت."," : its rows are preserved exactly as you left them in both stages, and its beta is its own alone, hidden until its extraction. The data of the other samples are preserved exactly as they are and never mix. The two supply settings were reset to what every sample starts with: a base current of 100 µA and a collector voltage of 0 V.");
  };
  const setTask=t=>{
    if(b.task===t)return;
    b.task=t;paintAll();
    hint.textContent=t==="s1"
      ?T("المهمة الآن: المرحلة الأولى. مصدر جهد المجمع ثابت عند 10 فولت، فاسحب مقبض مصدر تيار القاعدة أو وسادتيه لتدريج تيار القاعدة، واقرأ تيار المجمع على عداد المللي أمبير عند كل ضبط وسجّل الصف.","The task now is stage 1. The collector supply is fixed at 10 V, so drag the base current source knob or its pads to step the base current, read the collector current on the milliammeter at each setting and record the row.")
      :T("المهمة الآن: المرحلة الثانية. تيار القاعدة ثابت ومعلن لهذه العينة، فاسحب مقبض مصدر جهد المجمع أو وسادتيه، واقرأ الجهد على الفولتميتر والتيار على عداد المللي أمبير عند كل ضبط وسجّل الصف، ولا تنسَ صفًا عند 1.0 فولت بالضبط.","The task now is stage 2. The base current is fixed and stated for this sample, so drag the collector supply knob or its pads, read the voltage on the voltmeter and the current on the milliammeter at each setting and record the row, and do not forget a row at exactly 1.0 V.");
  };
  const togglePlug=()=>{
    b.baseOn=b.baseOn===false?true:false;
    b.sel="plug";
    paintAll();
    hint.textContent=b.baseOn===false
      ?T("فصلت فيشة القاعدة: انقطع تيار القاعدة فسقط تيار المجمع إلى تيار التسرب 0.04 مللي أمبير وحده، وهو تحت أصغر قراءة يعرضها عداد المللي أمبير فتقف إبرته عند الصفر، والتسجيل مرفوض في المرحلتين حتى تعيد توصيل الفيشة بلمسها ثانية.","You unplugged the base plug: the base current is cut, so the collector current has fallen to the leakage current of 0.04 mA alone, which is below the smallest reading the milliampere meter can show, so its needle sits at zero, and recording is refused in both stages until you reconnect the plug by tapping it again.")
      :T("أعدت توصيل فيشة القاعدة: عاد تيار القاعدة وعاد تيار المجمع يتبعه على العداد. سجّل صفوفك الآن.","You reconnected the base plug: the base current is back and the collector current follows it on the meter again. Record your rows now.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#tstTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#tstTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state carries its pointer
     id, ends at pointerup or pointercancel, is never
     cancelled by a pointermove that reports no button held,
     and a stale drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*sc)/2,oy=(r.height-640*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const setIb=v=>{b.IbSet=Math.max(0,Math.min(200,Math.round(v/20)*20));};
  const setV=v=>{b.Vset2=Math.max(0,Math.min(12,Math.round(v/0.5)*0.5));b.Vset2=Math.round(b.Vset2*10)/10;};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitSample(row);
      return;
    }
    if(p.x>=420&&p.x<=706&&p.y>=40&&p.y<=92){
      const row=Math.max(0,Math.min(1,Math.floor((p.y-40)/26)));
      setTask(row===0?"s1":"s2");
      return;
    }
    if(p.x>=272&&p.x<=336&&p.y>=230&&p.y<=294){togglePlug();return;}
    if(p.x>=66&&p.x<=100&&p.y>=531&&p.y<=565){setIb(b.IbSet-20);b.sel="Ib";if(b.task!=="s1")b.task="s1";paintAll();return;}
    if(p.x>=260&&p.x<=294&&p.y>=531&&p.y<=565){setIb(b.IbSet+20);b.sel="Ib";if(b.task!=="s1")b.task="s1";paintAll();return;}
    if(p.x>=426&&p.x<=460&&p.y>=531&&p.y<=565){setV(b.Vset2-0.5);b.sel="Vce";if(b.task!=="s2")b.task="s2";paintAll();return;}
    if(p.x>=620&&p.x<=654&&p.y>=531&&p.y<=565){setV(b.Vset2+0.5);b.sel="Vce";if(b.task!=="s2")b.task="s2";paintAll();return;}
    if(Math.hypot(p.x-TST2_KNOB_IB.x,p.y-TST2_KNOB_IB.y)<=46){
      drag={pid:e.pointerId,which:"Ib",startV:b.IbSet,lastPhi:Math.atan2(-(p.y-TST2_KNOB_IB.y),p.x-TST2_KNOB_IB.x)*180/Math.PI,acc:0};
      b.sel="Ib";if(b.task!=="s1")b.task="s1";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(Math.hypot(p.x-TST2_KNOB_V.x,p.y-TST2_KNOB_V.y)<=46){
      drag={pid:e.pointerId,which:"Vce",startV:b.Vset2,lastPhi:Math.atan2(-(p.y-TST2_KNOB_V.y),p.x-TST2_KNOB_V.x)*180/Math.PI,acc:0};
      b.sel="Vce";if(b.task!=="s2")b.task="s2";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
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
    applyDrag(p);
  });
  /* The knob math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    const K=drag.which==="Ib"?TST2_KNOB_IB:TST2_KNOB_V;
    const phi=Math.atan2(-(p.y-K.y),p.x-K.x)*180/Math.PI;
    let d=phi-drag.lastPhi;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.acc+=d;drag.lastPhi=phi;
    if(drag.which==="Ib")setIb(drag.startV-drag.acc*TST2_KNOB_IB.vd);
    else setV(drag.startV-drag.acc*TST2_KNOB_V.vd);
    paintSoon();
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyDrag(p);}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#tstScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       samples, the two tasks, the base plug and the two
       knobs (the selected knob carries the dashed teal
       frame), the vertical arrows step the selected knob by
       one detent or flip the selected plug or task, and
       Enter or Space fits the selected sample, selects the
       selected task or toggles the selected plug. */
    const order=["s0","s1","s2","t1","t2","plug","Ib","Vce"];
    let ix=order.indexOf(b.kbd||"Ib");if(ix<0)ix=6;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];b.sel=b.kbd;
      paintAll();return;
    }
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const d=e.key==="ArrowUp"?1:-1;
      if(b.kbd==="Ib"){setIb(b.IbSet+d*20);if(b.task!=="s1")b.task="s1";paintAll();}
      else if(b.kbd==="Vce"){setV(b.Vset2+d*0.5);if(b.task!=="s2")b.task="s2";paintAll();}
      else if(b.kbd==="plug")togglePlug();
      else if(b.kbd==="t1")setTask("s1");
      else if(b.kbd==="t2")setTask("s2");
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="plug")togglePlug();
      else if(b.kbd==="t1")setTask("s1");
      else if(b.kbd==="t2")setTask("s2");
      else if(b.kbd&&b.kbd.charAt(0)==="s"&&b.kbd.length===2)fitSample(+b.kbd.charAt(1));
    }
  });
  q("#tstRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(b.baseOn===false){hint.textContent=T("فيشة القاعدة مفصولة: تيار المجمع الآن هو تيار التسرب وحده ولا توجد خاصية تُقاس. أعد توصيل الفيشة بلمسها في المشهد أولًا ثم سجّل الصف.","The base plug is unplugged: the collector current is now the leakage current alone and there is no characteristic to measure. Reconnect the plug by tapping it in the scene first, then record the row.");return;}
    const smp=tst2Sample(b);
    if(b.task==="s1"){
      /* The record captures the standing displayed value
         itself: the collector current the milliammeter
         needle stands at, rounded once to its stated
         0.2 mA estimation, filed under the stated base
         current of the source readout. */
      const row={Ib:b.IbSet,Ic:tst2DispIc1(b)};
      const ix=smp.rows1.findIndex(r=>r.Ib===row.Ib);
      if(ix>=0)smp.rows1.splice(ix,1,row);else smp.rows1.push(row);
      smp.rows1.sort((a,c)=>a.Ib-c.Ib);
      session.rows=smp.rows1;
      paintAll();
      hint.textContent=T("سُجّل صف المرحلة الأولى في جدول هذه العينة: تيار قاعدة "+row.Ib+" ميكروأمبير وتيار مجمع "+row.Ic.toFixed(1)+" مللي أمبير، وهو القيمة الواقفة نفسها على عداد المللي أمبير. درّج تيار القاعدة بسحب مقبض مصدره أو بوسادتيه وسجّل النقطة التالية.","The stage 1 row is recorded in the table of this sample: a base current of "+row.Ib+" µA and a collector current of "+row.Ic.toFixed(1)+" mA, being the standing value itself on the milliammeter. Step the base current by dragging its source knob or by its pads and record the next point.");
    }else{
      const row={V:elecRoundV(b.Vset2),I:tst2DispIc2(b)};
      const ix=smp.rows2.findIndex(r=>r.V===row.V);
      if(ix>=0)smp.rows2.splice(ix,1,row);else smp.rows2.push(row);
      smp.rows2.sort((a,c)=>a.V-c.V);
      paintAll();
      hint.textContent=T("سُجّل صف المرحلة الثانية في جدول هذه العينة: جهد مجمع "+row.V.toFixed(1)+" فولت وتيار مجمع "+row.I.toFixed(1)+" مللي أمبير، وهما القيمتان الواقفتان نفسهما على الفولتميتر وعداد المللي أمبير. غيّر جهد المجمع بسحب مقبض مصدره أو بوسادتيه وسجّل النقطة التالية.","The stage 2 row is recorded in the table of this sample: a collector voltage of "+row.V.toFixed(1)+" V and a collector current of "+row.I.toFixed(1)+" mA, being the standing values themselves on the voltmeter and the milliammeter. Change the collector voltage by dragging its supply knob or by its pads and record the next point.");
    }
  };
  paintAll();
}
function paintTstData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#tstTblPanel"),pD=stage.querySelector("#tstData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=tst2Sample(b),s1=tst2Fit1(smp),s2=tst2Stage2(smp);
  const sampleNames=["A","B","C"];
  /* ----- readings tables panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جداول ترانزستور العينة ","Tables of transistor sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(". كل صف مرحلة أولى يُختم بتيار القاعدة المعلن نفسه من عدّاد مصدره وتيار المجمع الواقف نفسه على عداد المللي أمبير مقربًا إلى تقديره 0.2 مللي أمبير، وكل صف مرحلة ثانية يُختم بجهد المجمع الواقف نفسه على الفولتميتر مقربًا إلى 0.1 فولت وبالتيار الواقف نفسه."," . Every stage 1 row is stamped with the stated base current itself from its source readout and the standing collector current itself on the milliammeter rounded to its 0.2 mA estimation, and every stage 2 row is stamped with the standing collector voltage itself on the voltmeter rounded to 0.1 V and with the standing current itself.")}</p>`;
  if(!smp.rows1.length&&!smp.rows2.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه العينة: اختر المهمة، واضبط المصدر بسحب مقبضه، واقرأ العداد، واضغط زر التسجيل.","No rows yet for this sample: choose the task, set the source by dragging its knob, read the meter, and press the record button.")}</p>`;
  }
  if(smp.rows1.length){
    const body=smp.rows1.map((r,i)=>`<tr><td dir="ltr">${r.Ib}</td><td dir="ltr">${(+r.Ic).toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-tst2del1="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<h4 style="margin:12px 0 4px">${T("جدول المرحلة الأولى","Stage 1 table")}</h4><table class="tt"><thead><tr><th>${T("تيار القاعدة Ib (ميكروأمبير)","Base current Ib (µA)")}</th><th>${T("تيار المجمع Ic (مللي أمبير)","Collector current Ic (mA)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(smp.rows2.length){
    const body2=smp.rows2.map((r,i)=>`<tr><td dir="ltr">${(+r.V).toFixed(1)}</td><td dir="ltr">${(+r.I).toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-tst2del2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<h4 style="margin:12px 0 4px">${T("جدول المرحلة الثانية","Stage 2 table")}</h4><table class="tt"><thead><tr><th>${T("جهد المجمع Vce (فولت)","Collector voltage Vce (V)")}</th><th>${T("تيار المجمع Ic (مللي أمبير)","Collector current Ic (mA)")}</th><th></th></tr></thead><tbody>${body2}</tbody></table>`;
  }
  if((smp.rows1.length||smp.rows2.length)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="tst2ClearSample" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-tst2del1]").forEach(x=>{x.onclick=()=>{smp.rows1.splice(+x.dataset.tst2del1,1);session.rows=smp.rows1;if(session._tst2Paint)session._tst2Paint();};});
  pT.querySelectorAll("button[data-tst2del2]").forEach(x=>{x.onclick=()=>{smp.rows2.splice(+x.dataset.tst2del2,1);if(session._tst2Paint)session._tst2Paint();};});
  const clrS=pT.querySelector("#tst2ClearSample");
  if(clrS)clrS.onclick=()=>{smp.rows1.length=0;smp.rows2.length=0;session.rows=smp.rows1;if(session._tst2Paint)session._tst2Paint();};
  /* ----- graphs and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("رسوم المرحلة الأولى واستخراجها","Stage 1 graph and extraction")} · Sample ${sampleNames[b.ix||0]}</h3>`;
  if(!s1){
    out+=`<p class="small" style="margin:8px 0 0">${T("سجّل صفوفًا عند خمسة تيارات قاعدة مختلفة على الأقل لفتح الرسم والاستخراج. عندك الآن ","Record rows at at least five different base currents to unlock the graph and extraction. You currently have ")}${smp.rows1.length}${T(" من 5."," of 5.")}</p>`;
  }else{
    const g=b8Graph(smp.rows1,"Ib","Ic","tst1",T("رسم تيار المجمع مقابل تيار القاعدة مع خط أفضل مطابقة","Scatter graph of collector current against base current with the best fit line"),T("تيار القاعدة Ib (ميكروأمبير)","Base current Ib (µA)"),T("تيار المجمع Ic (مللي أمبير)","Collector current Ic (mA)"),0,1);
    const eq="Ic = "+s1.fit.slope.toFixed(4)+" · Ib "+(s1.fit.inter<0?"-":"+")+" "+Math.abs(s1.fit.inter).toFixed(2);
    out+=`${g?g.svg:""}
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل الخط بالملي أمبير لكل ميكروأمبير","Slope of the line in mA per µA")}</span><b dir="ltr">${s1.fit.slope.toFixed(4)}</b></div>
     <div class="lab-xrow"><span>${T("كسبك بيتا من الميل (الميل في 1000)","Your beta from the slope (slope times 1000)")}</span><b dir="ltr">${s1.betaEst.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("بيتا المقبول لهذه العينة","Accepted beta of this sample")}</span><b dir="ltr">${smp.beta}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ بيتا","Percentage error of your beta")}</span><b dir="ltr">${s1.betaErr.toFixed(1)}%</b></div>
   </div>`;
  }
  out+=`<h3 style="margin:14px 0 4px">${T("خاصية خرج المرحلة الثانية والركبة","Stage 2 output characteristic and knee")} · Sample ${sampleNames[b.ix||0]}</h3>`;
  if(!smp.rows2.length){
    out+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف مرحلة ثانية بعد لهذه العينة: اختر مهمة المرحلة الثانية في لوحة المهام، واسحب مقبض مصدر جهد المجمع، وسجّل صفوفك.","No stage 2 rows yet for this sample: choose the stage 2 task in the task panel, drag the collector supply knob, and record your rows.")}</p>`;
  }else{
    const pts=smp.rows2.map(r=>({x:r.V,y:r.I}));
    out+=labPlot12(pts,{prefix:"tst2",aria:T("خاصية خرج الترانزستور: تيار المجمع مقابل جهد المجمع من قراءاتك","The transistor output characteristic: collector current against collector voltage from your readings"),xTitle:T("جهد المجمع Vce (فولت)","Collector voltage Vce (V)"),yTitle:T("تيار المجمع Ic (مللي أمبير)","Collector current Ic (mA)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0),hline:s2.ready?s2.knee.plateau:null,mark:s2.ready?{x:s2.knee.V,y:s2.knee.I}:null});
    if(!s2.ready){
      const miss=[];
      if(smp.rows2.length<6)miss.push(T("صفوف في المجموع: "+smp.rows2.length+" من 6","rows in total: "+smp.rows2.length+" of 6"));
      if(s2.low<2)miss.push(T("صفوف عند 1.0 فولت أو أقل: "+s2.low+" من 2","rows at 1.0 V or below: "+s2.low+" of 2"));
      if(!s2.atKnee)miss.push(T("صف عند جهد الركبة 1.0 فولت بالضبط: 0 من 1","a row at exactly the knee voltage 1.0 V: 0 of 1"));
      if(s2.high<2)miss.push(T("صفوف عند 4 فولت أو أكثر: "+s2.high+" من 2","rows at 4 V or above: "+s2.high+" of 2"));
      out+=`<p class="small" style="margin:8px 0 0">${T("تُعلَّم الركبة ويفتح الإنهاء حين يكتمل شكل المنحنى. الناقص الآن: ","The knee is marked and finishing unlocks when the shape of the curve is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    }else{
      out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("تيار الهضبة من صفوفك المسطحة (كل صف مسطح مُعاد إلى جهد الركبة 1.0 فولت على الصعود الخفيف المعلن 1 بالمئة لكل فولت، ثم المتوسط)","Plateau current from your flat rows (each flat row brought back to the knee voltage 1.0 V along the stated gentle rise of 1 percent per volt, then averaged)")}</span><b dir="ltr">${s2.knee.plateau.toFixed(1)} mA</b></div>
     <div class="lab-xrow"><span>${T("ركبة منحنىك: أول جهد يبلغ عنده تيارك 90 بالمئة من الهضبة","Knee of your curve: the first voltage where your current reaches 90 percent of the plateau")}</span><b dir="ltr">${s2.knee.V.toFixed(1)} V</b></div>
   </div>
   <p class="small" style="margin:8px 0 0">${T("تحت الركبة كان تيارك مقيدًا بجهد المجمع نفسه (منطقة التشبع)، وفوقها استوى التيار تقريبًا لأن تيار القاعدة الثابت هو الذي يحكمه (المنطقة الفعّالة).","Below the knee your current was limited by the collector voltage itself (the saturation region); above it the current levelled because the fixed base current rules it (the active region).")}</p>`;
      if(s1){
        out+=`<button class="btn primary block" id="tst2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      }else{
        out+=`<p class="small" style="margin:8px 0 0">${T("أكمل استخراج المرحلة الأولى أولًا (خمسة صفوف على الأقل) ليفتح زر الإنهاء.","Complete the stage 1 extraction first (at least five rows) to unlock the finish button.")}</p>`;
      }
    }
  }
  const sumLine=b.samples.map((ss,i2)=>{
    const e1=tst2Fit1(ss),e2=tst2Stage2(ss);
    return "Sample "+sampleNames[i2]+": "+((e1&&e2.ready)?T("مكتملة، بيتاها ","complete, its beta is ")+e1.betaEst.toFixed(1)+T(" بخطأ "," with an error of ")+e1.betaErr.toFixed(2)+"%":T("مرحلة أولى ","stage 1 ")+ss.rows1.length+"/5"+T(" · مرحلة ثانية "," · stage 2 ")+ss.rows2.length+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#tst2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست كسب التيار لترانزستور العينة "+sampleNames[b.ix||0]+" بالطريقة الصادقة: ثبّتّ جهد مصدر المجمع عند 10 فولت، ودرّجت تيار القاعدة بسحب مقبض مصدر الميكروأمبير بيدك وقرأت كل تيار مجمع على عداد المللي أمبير، فجاء ميل خط أفضل مطابقة لرسمك "+s1.fit.slope.toFixed(4)+" مللي أمبير لكل ميكروأمبير، أي بيتا "+s1.betaEst.toFixed(1)+"، مقابل بيتا المقبول لهذه العينة "+smp.beta+"، بنسبة خطأ "+s1.betaErr.toFixed(1)+"٪. ثم ثبّتّ تيار القاعدة عند "+smp.Ib2+" ميكروأمبير وسحبت جهد المجمع بمقبض مصدره، فرسمت نقاطك خاصية الخرج: صعود حاد حتى ركبة عند نحو "+s2.knee.V.toFixed(1)+" فولت، ثم هضبة عند نحو "+s2.knee.plateau.toFixed(1)+" مللي أمبير حيث يحكم تيار القاعدة لا الجهد.",
      "You measured the current gain of transistor sample "+sampleNames[b.ix||0]+" the honest way: you held the collector supply fixed at 10 V, stepped the base current by dragging the microampere source knob by hand and read each collector current on the milliampere meter, so the slope of the best fit line of your graph came out as "+s1.fit.slope.toFixed(4)+" mA per microampere, that is a beta of "+s1.betaEst.toFixed(1)+", against the accepted beta of this sample, "+smp.beta+", a percentage error of "+s1.betaErr.toFixed(1)+"%. Then you fixed the base current at "+smp.Ib2+" microamperes and swept the collector voltage with its supply knob, and your points drew the output characteristic: a steep rise up to a knee at about "+s2.knee.V.toFixed(1)+" V, then a plateau at about "+s2.knee.plateau.toFixed(1)+" mA where the base current rules, not the voltage.");
    completeExp(session.exp,s1.score,explain);
    if(session._tst2Paint)session._tst2Paint();
  };
}

/* ---------- Exp 39 constants and helpers ---------- */
/* ============================================================
   Exp 39, PERFECTION PASS (2026-12-01). The bench scene is
   rebuilt to the high-detail standard: a lamp carriage with
   wheels and a reading pointer riding a graduated optical
   rail on a bench, a reflector lamp housing, and the LDR as
   a real component, a capped cylinder with its serpentine
   photosensitive track, two leads and a terminal block at
   the end of the rail. The reading geometry is untouched:
   the lamp centre sits at x = 330 - 4d and the centimetre
   ticks at x = 330 - 4v exactly as shipped, and the kit
   light meter and ohmmeter below the scene keep their
   faces, spans and least counts.
   RE-AUDIT on the full generatable space (the 5 lamp
   constants K by the 4 gammas = 20 sessions, distances in
   whole centimetres 10 to 60), perfect readings at the real
   granularity (illuminance rounded to the light meter's
   1 lux, resistance to the ohmmeter's auto range steps):
   per-row rounding peaks at 1.37 percent (K 120000, d 59:
   the true 34.47 lux displays as 34 lux, the far corner
   where one lux is the largest fraction of the reading);
   over the exhaustive subsets of the 5 cm grid, all
   arithmetic progressions and 1.9 million random and
   bunched samplings per the full space (windows 10 to 38,
   33 to 60, 10 to 45 and 20 to 60 included), the worst
   extracted errors are 1.66 percent on gamma and 1.07
   percent on the inverse square lamp constant, both under
   the 3.5 percent rule. The bright corner is safe too:
   the smallest resistance, 148 ohm at 1800 lux, sits on
   the ohmmeter's 1 ohm steps (0.34 percent). Spans:
   illuminance runs 33 to 1800 lux inside the meter's 0 to
   2000 lux, and resistance 148 to 5376 ohm inside the
   ohmmeter's 0 to 20000 ohm, each instrument on the range
   suited to its quantity. The circuit the bench draws is
   the circuit the numbers use: the ohmmeter reads the LDR
   directly, there is no divider or series resistor in the
   scene or in the model, and the single model source
   ldrTrueE / ldrTrueR feeds the scene, both meters and
   (through the recorded rows) the extraction. The shipped
   fit form is the honest one for a power law: the log-log
   least squares line, whose slope is minus gamma; no
   linear-axes fit is offered.
   ONE SHIPPED DEFECT FIXED: typed readings were stored
   exactly as typed while the table displayed them rounded
   to whole numbers, so a typed 1234.5 ohm displayed as
   1235 but was extracted as 1234.5. Typed readings are
   now rounded AT RECORD TIME to the granularity of the
   instrument each came from (illuminance to 1 lux,
   resistance by ohmRound), so the displayed, stored and
   scored numbers are one number.
   THE LAMP SHUTTER (Part C): the lamp carries a real
   sliding shutter plate in the scene (id ldrShutterSvg)
   and a chip below it. Its state b.shutterOpen lives in
   the bench state and survives repaints. Closed, the
   single model source ldrTrueE returns the stated room
   ambient LAB_LDR.Eamb of 12 lux instead of the lamp's
   inverse square illuminance, so the beam and the lamp
   glow leave the scene, the light meter falls to 12 lux
   and the ohmmeter jumps to the dark resistance the same
   power law gives at 12 lux (7138 to 13484 ohm over the
   gamma set, inside the ohmmeter span). Rows recorded
   while the shutter is closed are tagged as shutter
   closed rows: they stay in the readings table and in
   the resistance scatter, but they never count toward
   the six lamp distances and never enter either fit,
   because their illuminance is the room ambient, not
   the lamp light the two extractions are about; the
   bench states this on its face and in its instructions.
   ============================================================ */
const LAB_LDR={Kset:[120000,135000,150000,165000,180000],gset:[0.6,0.7,0.8,0.9],Rref:2000,Eref:100,Eamb:12};
function ldrTrueE(b){return b.shutterOpen===false?LAB_LDR.Eamb:b.K/(b.d*b.d);}
function ldrTrueR(b){return LAB_LDR.Rref*Math.pow(ldrTrueE(b)/LAB_LDR.Eref,-b.gamma);}
/* ============================================================
   Exp 39 REBUILT to the flagship realistic bench paradigm
   (Electronics Round E2, 2026-12-06): ONE unified workspace
   drawn as real equipment (samples tray, an optical rail with
   a lamp carriage the learner drags by hand along the printed
   centimetre scale, an enlarged scale strip under the rail, a
   real sliding shutter on the lamp face, and the digital light
   meter and ohmmeter panels drawn in the scene), DIRECT
   MANIPULATION ONLY: no HTML sliders and no typed input
   fields anywhere; the record button files the standing
   displayed values themselves (the carriage distance on the
   rail scale, the light meter's lux and the ohmmeter's ohms).
   The shipped model (LAB_LDR, ldrTrueE, ldrTrueR), the
   shipped gates (six shutter-open distances spanning at
   least 25 cm), the shipped fits (the log-log least squares
   line whose slope is minus gamma, and the inverse square
   check of E against 1000/d^2) and the shipped score (100
   minus the mean of the gamma and lamp constant percentage
   errors) are unchanged. Shutter closed rows keep their
   shipped behaviour: tagged in the table, never counted
   toward the six distances and never entering either fit.
   SINGLE SOURCE OF TRUTH: LDR2_RAIL below holds the one
   measurement geometry of the rail (the pixel position of
   zero distance at the LDR face and the pixels per
   centimetre) that the rail drawing, the carriage position,
   the drag conversion and the enlarged scale strip all
   read; the physical model stays in LAB_LDR alone, read by
   the scene beam, both meters, the row stamps and the
   extraction alike. Values are kept at full internal
   precision; rounding happens only at display, per each
   instrument's stated resolution (whole centimetres on the
   rail, 1 lux on the light meter, the ohmmeter's auto range
   steps), and the recorded value is always the standing
   displayed value.
   SAMPLES RULE: the measured unknowns of this bench are the
   LDR's gamma and the lamp constant K, drawn from the
   shipped generator sets LAB_LDR.gset and LAB_LDR.Kset, so
   the tray holds THREE LDR samples: sample 1 is exactly the
   pair the shipped generator dealt at init, and the other
   two carry the remaining distinct K values and gammas of
   the sets, so the three samples are clearly separated;
   each sample keeps its own preserved table, graphs and
   extraction, and completing any one sample satisfies the
   goal. b.K and b.gamma are always synced to the fitted
   sample, so the shipped ldrTrueE / ldrTrueR model is
   reused unchanged. Helper names carry the ldr2 prefix.
   ============================================================ */
const LDR2_RAIL={x0:640,pxPerCm:9,y:300};
function ldr2Sample(b){return b.samples[b.ix||0];}
function ldr2Disp(b){return {E:Math.round(ldrTrueE(b)),R:ohmRound(ldrTrueR(b))};}
function ldr2Extract(smp){
  const rows=smp.rows;
  const openRows=rows.filter(r=>!r.dark);
  const span=openRows.length?Math.max.apply(null,openRows.map(r=>r.d))-Math.min.apply(null,openRows.map(r=>r.d)):0;
  const unlocked=openRows.length>=6&&span>=25;
  let fitL=null,fitK=null,gammaEst=null,gammaErr=null,kEst=null,kErr=null,score=null;
  if(unlocked){
    const logRows=openRows.map(r=>({x:Math.log10(r.E),y:Math.log10(r.R)}));
    fitL=labFit(logRows,"x","y");
    const invRows=openRows.map(r=>({x:1000/(r.d*r.d),y:r.E}));
    fitK=labFit(invRows,"x","y");
    if(fitL&&fitK&&fitL.slope<0&&fitK.slope>0){
      gammaEst=-fitL.slope;gammaErr=Math.abs(gammaEst-smp.gamma)/smp.gamma*100;
      kEst=fitK.slope*1000;kErr=Math.abs(kEst-smp.K)/smp.K*100;
      score=Math.max(0,Math.min(100,Math.round(100-(gammaErr+kErr)/2)));
    }else{fitL=null;fitK=null;}
  }
  return {rows:rows,openRows:openRows,span:span,unlocked:unlocked,fitL:fitL,fitK:fitK,gammaEst:gammaEst,gammaErr:gammaErr,kEst:kEst,kErr:kErr,score:score,ok:unlocked&&!!fitL};
}
function ldr2SceneInner(b){
  const open=b.shutterOpen!==false,E=ldrTrueE(b);
  const lampX=LDR2_RAIL.x0-LDR2_RAIL.pxPerCm*b.d;
  const railY=LDR2_RAIL.y;
  const sampleNames=["A","B","C"];
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("عينات LDR (المس عينة لتركيبها)","LDR samples (tap one to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=40+i*26,sel=i===(b.ix||0);
    const done=ldr2Extract(ss).ok;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--teal)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    tray+=`<circle cx="40" cy="${y+12}" r="7" fill="url(#ldr2BodyG)" stroke="var(--ink)" stroke-width="1.1"/>`;
    tray+=`<text class="ins-num-sm" x="56" y="${y+16}">LDR ${sampleNames[i]}${done?T(" · مكتملة"," · complete"):""}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ss.rows.filter(r=>!r.dark).length}/6</text>`;
  });
  let info=`<rect x="420" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  info+=`<text class="ins-num-sm" x="432" y="40">${T("اسحب عربة المصباح بيدك على السكة","Drag the lamp carriage by hand along the rail")}</text>`;
  info+=`<text class="ins-num-sm" x="432" y="62">${T("المسافة تُقرأ على تدريج السنتيمتر عند مؤشر العربة","Distance is read on the cm scale at the carriage pointer")}</text>`;
  info+=`<text class="ins-num-sm" x="432" y="84">${T("جاما وثابت المصباح مخفيان حتى الاستخراج","Gamma and the lamp constant are hidden until extraction")}</text>`;
  info+=`<text class="ins-num-sm" x="432" y="106">${T("المصراع: ","Shutter: ")}${open?T("مفتوح","OPEN"):T("مغلق · نور الغرفة 12 لوكس فقط","CLOSED · room light 12 lux only")}</text>`;
  let ticks="";
  for(let v=0;v<=70;v++){
    const x=LDR2_RAIL.x0-LDR2_RAIL.pxPerCm*v,maj=v%10===0,mid=v%5===0;
    if(x<56||x>664)continue;
    ticks+=`<line x1="${x}" y1="${railY}" x2="${x}" y2="${railY+(maj?13:(mid?9:5))}" stroke="var(--ink)" stroke-width="${maj?1.6:0.9}"/>`;
    if(maj)ticks+=`<text class="ins-num-sm" x="${x}" y="${railY+30}" text-anchor="middle">${v}</text>`;
  }
  const beam=open?`<polygon points="${lampX+34},${railY-72} 622,${railY-84} 622,${railY-30} ${lampX+34},${railY-42}" fill="var(--amber)" opacity="${(0.05+0.13*Math.min(1,E/1800)).toFixed(2)}"/>
   <line x1="${lampX+33}" y1="${railY-66}" x2="${lampX+70}" y2="${railY-66}" stroke="var(--amber)" stroke-width="2.6" opacity="${(0.2+0.6*Math.min(1,E/1800)).toFixed(2)}"/>
   <line x1="${lampX+33}" y1="${railY-54}" x2="${lampX+76}" y2="${railY-54}" stroke="var(--amber)" stroke-width="2.6" opacity="${(0.2+0.6*Math.min(1,E/1800)).toFixed(2)}"/>
   <line x1="${lampX+33}" y1="${railY-42}" x2="${lampX+70}" y2="${railY-42}" stroke="var(--amber)" stroke-width="2.6" opacity="${(0.2+0.6*Math.min(1,E/1800)).toFixed(2)}"/>`:"";
  const shutter=open
    ?`<g transform="rotate(-38 ${lampX+40} ${railY-92})"><rect x="${lampX+33}" y="${railY-106}" width="15" height="34" rx="3" fill="url(#ldr2MetalG)" stroke="var(--ink)" stroke-width="1.1"/><line x1="${lampX+38}" y1="${railY-102}" x2="${lampX+38}" y2="${railY-80}" stroke="#00000044" stroke-width="1.5"/><line x1="${lampX+44}" y1="${railY-102}" x2="${lampX+44}" y2="${railY-80}" stroke="#00000044" stroke-width="1.5"/></g>`
    :`<rect x="${lampX+30}" y="${railY-84}" width="17" height="44" rx="3" fill="url(#ldr2MetalG)" stroke="var(--ink)" stroke-width="1.2"/><line x1="${lampX+36}" y1="${railY-80}" x2="${lampX+36}" y2="${railY-44}" stroke="#00000044" stroke-width="1.5"/><line x1="${lampX+42}" y1="${railY-80}" x2="${lampX+42}" y2="${railY-44}" stroke="#00000044" stroke-width="1.5"/>`;
  const rail=`
   <text class="ins-num-sm" x="60" y="150">${T("السكة البصرية: المصباح يسارًا وLDR ثابتة عند الطرف الأيمن، والمسافة بينهما على التدريج","Optical rail: the lamp on the left and the LDR fixed at the right hand end, the distance between them on the scale")}</text>
   ${open?"":`<rect x="40" y="176" width="640" height="150" fill="#0b1220" opacity=".14"/>`}
   ${beam}
   <rect x="48" y="${railY-8}" width="624" height="10" rx="3" class="ins-plate"/>
   ${ticks}
   <rect x="628" y="${railY-14}" width="34" height="22" rx="2" class="ins-metal"/>
   <rect x="${lampX-32}" y="${railY-16}" width="68" height="14" rx="3" fill="url(#ldr2BodyG)" stroke="var(--ink)" stroke-width="1.1"/>
   <circle cx="${lampX-18}" cy="${railY+1}" r="4" fill="url(#ldr2MetalG)" stroke="var(--ink)" stroke-width=".9"/>
   <circle cx="${lampX+18}" cy="${railY+1}" r="4" fill="url(#ldr2MetalG)" stroke="var(--ink)" stroke-width=".9"/>
   <line x1="${lampX}" y1="${railY-2}" x2="${lampX}" y2="${railY+13}" stroke="var(--red)" stroke-width="2.4"/>
   <rect x="${lampX-4}" y="${railY-34}" width="8" height="20" class="ins-metal"/>
   <path d="M ${lampX-26} ${railY-84} L ${lampX+28} ${railY-72} L ${lampX+28} ${railY-36} L ${lampX-26} ${railY-24} Z" fill="url(#ldr2BodyG)" stroke="var(--ink)" stroke-width="1.3"/>
   <circle cx="${lampX+2}" cy="${railY-54}" r="17" fill="url(#ldr2BulbG)" fill-opacity="${open?(0.3+0.6*Math.min(1,E/1800)).toFixed(2):"0.04"}" stroke="var(--ink)" stroke-width="1.4"/>
   ${open?`<circle cx="${lampX-3}" cy="${railY-60}" r="5" fill="#fff" opacity=".65"/>`:""}
   ${shutter}
   <rect x="${lampX+24}" y="${railY-96}" width="52" height="76" rx="8" fill="none" stroke="${b.sel==="shutter"?"var(--teal)":"transparent"}" stroke-width="2" stroke-dasharray="6 5"/>
   <text class="ins-num-sm" x="${lampX}" y="${railY-100}" text-anchor="middle">${T("المصباح · اسحبه","lamp · drag it")}</text>
   <text class="ins-num-sm" x="${Math.max(90,Math.min(560,lampX+52))}" y="${railY-104}" text-anchor="middle">${T("المصراع","shutter")}</text>
   <line x1="634" y1="${railY-8}" x2="634" y2="${railY-24}" stroke="var(--ink)" stroke-width="2.2"/>
   <line x1="652" y1="${railY-8}" x2="652" y2="${railY-24}" stroke="var(--ink)" stroke-width="2.2"/>
   <circle cx="643" cy="${railY-40}" r="16" fill="url(#ldr2BodyG)" stroke="var(--ink)" stroke-width="1.3"/>
   <path d="M 634 ${railY-48} h 5 l 4 6 l 4 -6 h 5 M 634 ${railY-38} h 5 l 4 6 l 4 -6 h 5" fill="none" stroke="#f5c542" stroke-width="1.6"/>
   <text class="ins-num-sm" x="643" y="${railY-66}" text-anchor="middle">LDR</text>`;
  /* Enlarged scale strip: a magnified window on the same
     rail geometry, showing the centimetre ticks around the
     standing distance with the carriage pointer at its
     centre, so the whole centimetre is read without doubt. */
  let mag="";
  for(let dv=-4;dv<=4;dv++){
    const v=b.d+dv,x=360+dv*44,maj=true;
    mag+=`<line x1="${x}" y1="392" x2="${x}" y2="${392+(dv===0?20:13)}" stroke="var(--ink)" stroke-width="${dv===0?2:1.2}"/>`;
    mag+=`<text class="ins-num-sm" x="${x}" y="430" text-anchor="middle">${v}</text>`;
    if(dv<4){const xm=x+22;mag+=`<line x1="${xm}" y1="392" x2="${xm}" y2="400" stroke="var(--ink)" stroke-width="0.9"/>`;}
  }
  const magStrip=`
   <rect x="150" y="366" width="420" height="76" rx="10" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num-sm" x="162" y="386">${T("شريط مكبّر لتدريج السكة حول موضع العربة (سم)","Enlarged strip of the rail scale around the carriage position (cm)")}</text>
   ${mag}
   <polygon points="352,388 368,388 360,398" fill="var(--red)"/>
   <rect x="24" y="384" width="52" height="40" rx="8" fill="var(--surface)" stroke="var(--line)"/><text class="ins-num" x="50" y="411" text-anchor="middle">−1</text>
   <rect x="88" y="384" width="52" height="40" rx="8" fill="var(--surface)" stroke="var(--line)"/><text class="ins-num" x="114" y="411" text-anchor="middle">+1</text>
   <text class="ins-num-sm" x="82" y="440" text-anchor="middle">${T("وسادتا خطوة 1 سم","1 cm step pads")}</text>
   <text class="ins-num" x="640" y="404" text-anchor="middle">d = ${b.d} cm</text>`;
  const disp=ldr2Disp(b);
  const meters=`
   <rect x="40" y="462" width="300" height="104" rx="12" class="dig-body"/>
   <text class="ins-num-sm" x="190" y="488" text-anchor="middle" fill="#cfe3d2">LIGHT METER</text>
   <rect class="dig-screen" x="66" y="496" width="248" height="46" rx="6"/>
   <text class="dig-num" x="176" y="530" text-anchor="middle" style="font-size:30px">${disp.E}</text>
   <text class="dig-unit" x="292" y="530" text-anchor="middle">lux</text>
   <rect x="380" y="462" width="300" height="104" rx="12" class="dig-body"/>
   <text class="ins-num-sm" x="530" y="488" text-anchor="middle" fill="#cfe3d2">OHMMETER · AUTO</text>
   <rect class="dig-screen" x="406" y="496" width="248" height="46" rx="6"/>
   <text class="dig-num" x="516" y="530" text-anchor="middle" style="font-size:30px">${disp.R}</text>
   <text class="dig-unit" x="632" y="530" text-anchor="middle">Ω</text>`;
  return `<defs>
    <linearGradient id="ldr2BodyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a737c"/><stop offset=".5" stop-color="#2c3138"/><stop offset="1" stop-color="#14171b"/></linearGradient>
    <linearGradient id="ldr2MetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/></linearGradient>
    <radialGradient id="ldr2BulbG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8"/><stop offset=".55" stop-color="#f5c542"/><stop offset="1" stop-color="#c0730a"/></radialGradient>
   </defs>
   ${tray}${info}${rail}${magStrip}${meters}`;
}
function buildLdrBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build of this
     experiment (one LDR, typed readings) into the samples
     shape: the saved LDR becomes sample 1 with its rows,
     and the other two samples carry the remaining distinct
     K values and gammas of the generator sets. */
  if(!Array.isArray(b.samples)){
    const K1=b.K!=null?b.K:LAB_LDR.Kset[0],g1=b.gamma!=null?b.gamma:LAB_LDR.gset[0];
    const restK=LAB_LDR.Kset.filter(v=>v!==K1),restG=LAB_LDR.gset.filter(v=>v!==g1);
    b.samples=[{K:K1,gamma:g1,rows:(session.rows||[]).slice()},
      {K:restK[0],gamma:restG[0],rows:[]},
      {K:restK[1],gamma:restG[1],rows:[]}];
    b.ix=0;b.tblOpen=false;b.sel="lamp";b.kbd="lamp";
    if(b.d===undefined)b.d=30;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="lamp";
  if(!b.kbd)b.kbd="lamp";
  if(b.shutterOpen===undefined)b.shutterOpen=true;
  const smp0=ldr2Sample(b);
  b.K=smp0.K;b.gamma=smp0.gamma;
  session.rows=smp0.rows;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ldrState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ldrScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مستشعر LDR: المس عينة على الصينية لتركيبها، واسحب عربة المصباح بيدك على امتداد السكة البصرية لضبط المسافة بسنتيمترات كاملة أو المس وسادتي خطوة السنتيمتر بجانب الشريط المكبر، والمس لوح مصراع المصباح لفتحه أو إغلاقه، واقرأ المسافة على تدريج السكة عند مؤشر العربة والإضاءة على مقياس الإضاءة والمقاومة على الأومميتر، واستخدم الأسهم الأفقية لاختيار العنصر والرأسية لضبطه والإدخال لتشغيله","The LDR sensor workspace: tap a sample on the tray to fit it, drag the lamp carriage by hand along the optical rail to set the distance in whole centimetres or tap the centimetre step pads beside the enlarged strip, tap the lamp shutter plate to open or close it, read the distance on the rail scale at the carriage pointer, the illuminance on the light meter and the resistance on the ohmmeter, and use the horizontal arrow keys to choose a control, the vertical arrows to adjust it, and Enter to operate it")}"><svg id="ldr2Svg" viewBox="0 0 720 590" role="img" aria-label="${T("منصة مستشعر ضوئي واقعية: صينية عليها ثلاث عينات LDR، وسكة بصرية مدرجة بالسنتيمتر عليها عربة مصباح تُسحب باليد ومصراع منزلق حقيقي ومقاومة LDR ثابتة في نهايتها، وشريط تدريج مكبر، ولوحتا مقياس إضاءة وأومميتر رقميتين","A realistic light sensor bench: a tray with three LDR samples, a centimetre graduated optical rail with a hand dragged lamp carriage, a real sliding shutter and the LDR fixed at its end, an enlarged scale strip, and digital light meter and ohmmeter panels")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ldrTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ldrRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="ldrHint"></p>
   <div id="ldrTblPanel" style="display:none"></div>
   <div id="ldrData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ldrHint");
  const svg=q("#ldr2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=ldr2SceneInner(b);};
  const paintState=()=>{
    const smp=ldr2Sample(b),ex=ldr2Extract(smp);
    const done=b.samples.filter(ss=>ldr2Extract(ss).ok).length;
    const tb=q("#ldrTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#ldrRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل الصف عند هذه المسافة (المسافة والإضاءة والمقاومة الواقفة)","Record the row at this distance (the standing distance, illuminance and resistance)");
    const stx=q("#ldrState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("العينة قيد القياس: LDR ","The sample in use: LDR ")+sampleNames[b.ix||0]+T(" من 3 على الصينية، جاماها وثابت مصباحها مخفيان حتى استخراجها. المصباح الآن على بُعد "," of 3 on the tray, its gamma and lamp constant hidden until its extraction. The lamp now stands at ")+b.d+T(" سم من LDR على تدريج السكة، والمصراع "," cm from the LDR on the rail scale, and the shutter is ")+(b.shutterOpen===false?T("مغلق فيقرأ مقياس الإضاءة نور الغرفة 12 لوكس وحده وأي صف تسجّله يُوسم «مصراع مغلق» ولا يدخل في الاستخراجين","CLOSED, so the light meter reads the room light of 12 lux alone and any row you record is tagged shutter closed and stays out of both extractions"):T("مفتوح","OPEN"))+T("، فاقرأ الإضاءة على مقياس الإضاءة والمقاومة على الأومميتر وسجّل الصف. مسافات هذه العينة بمصراع مفتوح "," , so read the illuminance on the light meter and the resistance on the ohmmeter and record the row. Shutter open distances of this sample are ")+ex.openRows.length+T(" ممتدة "," spanning ")+ex.span+T(" سم (يلزم 6 مسافات على الأقل ممتدة 25 سم على الأقل للاستخراج)، والعينات المكتملة "," cm (at least 6 distances spanning at least 25 cm are required for the extraction), completed samples ")+done+T(" من 3، والعينة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the sample adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintLdrData(session);};
  session._ldr2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    const sm=ldr2Sample(b);
    b.K=sm.K;b.gamma=sm.gamma;
    session.rows=sm.rows;
    paintAll();
    hint.textContent=T("ركّبت عينة LDR ","You fitted LDR sample ")+sampleNames[ix]+T(": صفوفها المسجلة "," : its recorded rows are ")+sm.rows.length+T(" محفوظة كما تركتها، وجاماها وثابت مصباحها خاصان بها وحدها ومخفيان حتى استخراجها. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," preserved exactly as you left them, and its gamma and lamp constant are its own alone, hidden until its extraction. The data of the other samples are preserved exactly as they are and never mix.");
  };
  const setD=v=>{b.d=Math.max(10,Math.min(60,Math.round(v)));};
  const toggleShutter=()=>{
    b.shutterOpen=b.shutterOpen===false?true:false;
    b.sel="shutter";
    paintAll();
    hint.textContent=b.shutterOpen===false
      ?T("المصراع مغلق: اختفى الشعاع، ومقياس الإضاءة عند نور الغرفة المحيط 12 لوكس والمقاومة عند قيمتها الخافتة بنفس قانون القوى. أي صف تسجّله الآن يُوسم «مصراع مغلق» ولا يدخل في الاستخراجين. افتح المصراع بلمس لوحه ثانية لمتابعة سلسلة المسافات.","The shutter is closed: the beam is gone, the light meter rests at the room ambient of 12 lux and the resistance at its dim value from the same power law. Any row you record now is tagged shutter closed and stays out of both extractions. Reopen the shutter by tapping its plate again to continue the distance series.")
      :T("المصراع مفتوح: عاد شعاع المصباح إلى LDR وعادت القراءتان إلى قيمتي المسافة الحالية على العدادين.","The shutter is open: the lamp beam reaches the LDR again and both readings are back to the values of the current distance on the two meters.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ldrTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ldrTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state carries its pointer
     id, ends at pointerup or pointercancel, is never
     cancelled by a pointermove that reports no button held,
     and a stale drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/720,r.height/590);
    const ox=(r.width-720*sc)/2,oy=(r.height-590*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const lampX=()=>LDR2_RAIL.x0-LDR2_RAIL.pxPerCm*b.d;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitSample(row);
      return;
    }
    const lx=lampX();
    if(p.x>=lx+24&&p.x<=lx+76&&p.y>=LDR2_RAIL.y-96&&p.y<=LDR2_RAIL.y-20){toggleShutter();return;}
    if(p.x>=24&&p.x<=76&&p.y>=384&&p.y<=424){setD(b.d-1);b.sel="lamp";paintAll();return;}
    if(p.x>=88&&p.x<=140&&p.y>=384&&p.y<=424){setD(b.d+1);b.sel="lamp";paintAll();return;}
    if(p.x>=lx-40&&p.x<=lx+40&&p.y>=LDR2_RAIL.y-100&&p.y<=LDR2_RAIL.y+16){
      drag={pid:e.pointerId,grabDx:p.x-lx};
      b.sel="lamp";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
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
    applyDrag(p);
    paintSoon();
  });
  /* The carriage drag is relative already (grabDx); the release
     point is run through the same math at pointerup so the final
     segment is never swallowed (Round 5 drag audit). */
  const applyDrag=p=>{
    setD((LDR2_RAIL.x0-(p.x-drag.grabDx))/LDR2_RAIL.pxPerCm);
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p){applyDrag(p);paintSoon();}}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#ldrScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       samples, the lamp carriage and the shutter (the
       selected control carries the dashed teal frame), the
       vertical arrows drag the selected carriage by one
       centimetre, and Enter or Space fits the selected
       sample or toggles the selected shutter. */
    const order=["s0","s1","s2","lamp","shutter"];
    let ix=order.indexOf(b.kbd||"lamp");if(ix<0)ix=3;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];b.sel=b.kbd;
      paintAll();return;
    }
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const d=e.key==="ArrowUp"?1:-1;
      if(b.kbd==="lamp"){setD(b.d+d);paintAll();}
      else if(b.kbd==="shutter")toggleShutter();
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="shutter")toggleShutter();
      else if(b.kbd&&b.kbd.charAt(0)==="s")fitSample(+b.kbd.charAt(1));
    }
  });
  q("#ldrRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const smp=ldr2Sample(b);
    /* The record captures the standing displayed values
       themselves: the carriage distance on the rail scale,
       the illuminance the light meter stands at rounded
       once to its 1 lux, and the resistance the ohmmeter
       stands at rounded once by its auto range rule, so
       the stored, displayed and scored numbers are one
       and the same. */
    const disp=ldr2Disp(b);
    const closed=b.shutterOpen===false;
    const row={d:b.d,E:disp.E,R:disp.R};
    if(closed)row.dark=true;
    const ix=smp.rows.findIndex(r=>r.d===row.d&&!!r.dark===closed);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((a,c)=>a.d-c.d||((a.dark?1:0)-(c.dark?1:0)));
    session.rows=smp.rows;
    paintAll();
    hint.textContent=closed
      ?T("سُجّل الصف موسومًا «مصراع مغلق» في جدول هذه العينة: يبقى شاهدًا على حالة الإظلام ولا يدخل في الاستخراجين. افتح المصراع لمتابعة سلسلة المسافات.","The row is recorded and tagged shutter closed in the table of this sample: it stays as a witness of the darkened state and stays out of both extractions. Reopen the shutter to continue the distance series.")
      :T("سُجّل الصف في جدول هذه العينة: مسافة "+row.d+" سم وإضاءة "+row.E+" لوكس ومقاومة "+row.R+" أوم، وهي القيم الواقفة نفسها على التدريج والعدادين. اسحب المصباح إلى مسافة جديدة وسجّل النقطة التالية.","The row is recorded in the table of this sample: a distance of "+row.d+" cm, an illuminance of "+row.E+" lux and a resistance of "+row.R+" ohms, being the standing values themselves on the scale and the two meters. Drag the lamp to a new distance and record the next point.");
  };
  paintAll();
}
function paintLdrData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ldrTblPanel"),pD=stage.querySelector("#ldrData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=ldr2Sample(b),ex=ldr2Extract(smp),rows=smp.rows;
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة LDR ","Table of LDR sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(". كل صف يُختم بالمسافة الواقفة نفسها على تدريج السكة بسنتيمترات كاملة، وبالإضاءة الواقفة نفسها على مقياس الإضاءة مقربة إلى 1 لوكس، وبالمقاومة الواقفة نفسها على الأومميتر مقربة بقاعدة مداه التلقائي، وصفوف المصراع المغلق موسومة وتبقى خارج الاستخراجين كما في الطريقة المعلنة."," . Every row is stamped with the standing distance itself on the rail scale in whole centimetres, with the standing illuminance itself on the light meter rounded to 1 lux, and with the standing resistance itself on the ohmmeter rounded by its auto range rule, and shutter closed rows are tagged and stay out of both extractions, exactly as in the stated method.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه العينة: اسحب المصباح إلى مسافتك الأولى، واقرأ العدادين، واضغط زر التسجيل.","No rows yet for this sample: drag the lamp to your first distance, read the two meters, and press the record button.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.d}${r.dark?` <span class="tag">${T("مصراع مغلق","shutter closed")}</span>`:""}</td><td dir="ltr">${(+r.E).toFixed(0)}</td><td dir="ltr">${(+r.R).toFixed(0)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-ldr2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("المسافة d (سم)","Distance d (cm)")}</th><th>${T("الإضاءة E (لوكس)","Illuminance E (lux)")}</th><th>${T("المقاومة R (أوم)","Resistance R (Ω)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="ldr2ClearSample" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-ldr2del]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.ldr2del,1);session.rows=smp.rows;if(session._ldr2Paint)session._ldr2Paint();};});
  const clrS=pT.querySelector("#ldr2ClearSample");
  if(clrS)clrS.onclick=()=>{smp.rows.length=0;session.rows=smp.rows;if(session._ldr2Paint)session._ldr2Paint();};
  /* ----- graphs and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسوم والاستخراج","Graphs and extraction")} · Sample ${sampleNames[b.ix||0]}</h3>`;
  if(rows.length){
    out+=labPlot12(rows.map(r=>({x:r.E,y:r.R})),{prefix:"ldrRE",aria:T("رسم مقاومة LDR مقابل شدة الإضاءة من قراءاتك","Graph of the LDR resistance against illuminance from your readings"),xTitle:T("شدة الإضاءة E (لوكس)","Illuminance E (lux)"),yTitle:T("المقاومة R (أوم)","Resistance R (Ω)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  }
  if(!ex.unlocked){
    const miss=[];
    if(ex.openRows.length<6)miss.push(T("مسافات بمصراع مفتوح: "+ex.openRows.length+" من 6","shutter open distances: "+ex.openRows.length+" of 6"));
    if(ex.span<25)miss.push(T("امتداد المسافات: "+ex.span+" من 25 سم","distance span: "+ex.span+" of 25 cm"));
    const darkN=rows.length-ex.openRows.length;
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج اللوغاريتمي وفحص التربيع العكسي حين تكتمل بيانات هذه العينة. الناقص الآن: ","The log-log extraction and the inverse square check unlock when the data of this sample is complete. Still missing: ")}${miss.join(T(" · "," · "))}.${darkN?T(" صفوف «مصراع مغلق» لا تُحسب هنا لأن إضاءتها نور الغرفة لا نور المصباح."," Shutter closed rows do not count here, because their illuminance is the room light, not the lamp light."):""}</p>`;
    pD.innerHTML=out;return;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خطوط استخراج صالحة. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give usable extraction lines. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pD.innerHTML=out;return;
  }
  const logRows=ex.openRows.map(r=>({x:Math.log10(r.E),y:Math.log10(r.R)}));
  const invRows=ex.openRows.map(r=>({x:1000/(r.d*r.d),y:r.E}));
  const eqLog="log R = "+ex.fitL.inter.toFixed(3)+" "+(ex.fitL.slope<0?"-":"+")+" "+Math.abs(ex.fitL.slope).toFixed(3)+" · log E";
  out+=`<h3 style="margin-top:14px">${T("الرسم اللوغاريتمي المزدوج","The log-log graph")}</h3>`;
  out+=labPlot12(logRows,{prefix:"ldrLog",aria:T("رسم لوغاريتم المقاومة مقابل لوغاريتم الإضاءة مع خط أفضل مطابقة","Graph of log resistance against log illuminance with the best fit line"),xTitle:T("لوغاريتم E","log E"),yTitle:T("لوغاريتم R","log R"),fit:ex.fitL,xFmt:v=>Math.round(Math.pow(10,v))+"",yFmt:v=>Math.round(Math.pow(10,v))+""});
  out+=`<p class="lab-eq" dir="ltr">${eqLog}</p>
   <h3 style="margin-top:14px">${T("فحص قانون التربيع العكسي","Inverse square law check")}</h3>`;
  out+=labPlot12(invRows,{prefix:"ldrInv",aria:T("رسم شدة الإضاءة مقابل 1000 على مربع المسافة مع خط أفضل مطابقة","Graph of illuminance against 1000 over distance squared with the best fit line"),xTitle:"1000/d² (cm⁻²)",yTitle:T("شدة الإضاءة E (لوكس)","Illuminance E (lux)"),zeroX:true,zeroY:true,fit:ex.fitK,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل الخط اللوغاريتمي","Slope of the log-log line")}</span><b dir="ltr">${ex.fitL.slope.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("أسّك جاما (سالب الميل)","Your gamma (minus the slope)")}</span><b dir="ltr">${ex.gammaEst.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("جاما المقبول لهذه العينة","Accepted gamma of this sample")}</span><b dir="ltr">${smp.gamma.toFixed(1)}</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ جاما","Percentage error of your gamma")}</span><b dir="ltr">${ex.gammaErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("ثابت مصباحك من ميل رسم التربيع العكسي","Your lamp constant from the inverse square slope")}</span><b dir="ltr">${Math.round(ex.kEst)} lux·cm²</b></div>
     <div class="lab-xrow"><span>${T("ثابت مصباح هذه العينة","Lamp constant of this sample")}</span><b dir="ltr">${smp.K} lux·cm²</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ فحص التربيع العكسي","Percentage error of the inverse square check")}</span><b dir="ltr">${ex.kErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="ldr2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=ldr2Extract(ss);
    return "Sample "+sampleNames[i2]+": "+(e2.ok?T("مكتملة، جاماها ","complete, its gamma is ")+e2.gammaEst.toFixed(3)+T(" بخطأ "," with an error of ")+e2.gammaErr.toFixed(2)+"%":T("مسافات مفتوحة ","open distances ")+e2.openRows.length+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ldr2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const darkN=rows.length-ex.openRows.length;
    const explain=T(
      "قست مستشعر الضوء لعينة LDR "+sampleNames[b.ix||0]+" بنفسك: سحبت المصباح بيدك على السكة وقرأت المسافة على تدريج السنتيمتر عند مؤشر العربة، والإضاءة على مقياس الإضاءة باللوكس، والمقاومة على الأومميتر، عند "+ex.openRows.length+" مسافة. فرسم اللوغاريتمي المزدوج لقراءاتك استقام على خط ميله "+ex.fitL.slope.toFixed(3)+"، فجاء أسّك جاما "+ex.gammaEst.toFixed(3)+" مقابل جاما عينتك "+smp.gamma.toFixed(1)+"، بنسبة خطأ "+ex.gammaErr.toFixed(1)+"٪. وأكّد فحص التربيع العكسي القانون من بياناتك نفسها: ميل إضاءتك مقابل 1 على مربع المسافة أعطى ثابت مصباح "+Math.round(ex.kEst)+" لوكس سم² مقابل ثابت عينتك "+smp.K+"، بنسبة خطأ "+ex.kErr.toFixed(1)+"٪. الدرس المزدوج: قانون القوى يستقيم على ورق لوغاريتمي، وإضاءة مصدر نقطي تضعف مع مربع البعد عنه."+(darkN?" وصفوفك الموسومة «مصراع مغلق» بقيت في جدولك شاهدًا على قفزة المقاومة حين حجب المصراع ضوء المصباح وبقي نور الغرفة وحده.":""),
      "You measured the light sensor of LDR sample "+sampleNames[b.ix||0]+" yourself: you dragged the lamp by hand along the rail and read the distance on the centimetre scale at the carriage pointer, the illuminance on the light meter in lux, and the resistance on the ohmmeter, at "+ex.openRows.length+" distances. The log-log plot of your readings straightened onto a line of slope "+ex.fitL.slope.toFixed(3)+", so your gamma came out as "+ex.gammaEst.toFixed(3)+" against the gamma of your sample of "+smp.gamma.toFixed(1)+", a percentage error of "+ex.gammaErr.toFixed(1)+"%. And the inverse square check confirmed the law from your own data: the slope of your illuminance against 1 over d squared gave a lamp constant of "+Math.round(ex.kEst)+" lux cm^2 against the constant of your sample, "+smp.K+", a percentage error of "+ex.kErr.toFixed(1)+"%. The double lesson: a power law straightens on log-log paper, and the illuminance of a point source weakens with the square of the distance from it."+(darkN?" And your shutter closed rows stayed in your table as a witness of the resistance jump when the shutter blocked the lamp light and only the room light remained.":""));
    completeExp(session.exp,ex.score,explain);
    if(session._ldr2Paint)session._ldr2Paint();
  };
}

Object.assign(LAB_DEFS,{
  /* Experiment 30: THE INTEGRATED DIGITAL LAB. Two drawn
     toggle switches A and B feed one hidden gate drawn from
     AND, OR, NAND, NOR and XOR on a stated 5 V supply,
     probed on a trainer whose power breaker, switches, lamp
     and output voltmeter are all worked by touching the
     drawing itself. The learner probes every input
     combination and records the four row truth table from
     the standing displayed voltmeter value, classified at
     the stated half supply threshold. The bench carries
     THREE gate boxes drawn from the shipped gate set, each
     with its own preserved truth table, identification and
     stage 2. Only after all four rows does the learner
     identify the gate; the extraction shows the standard
     table of the true gate beside theirs with differing
     rows marked. Stage 2 states a two gate combination (a
     gate feeding a NOT) and one input pair whose output
     they predict, then verify by probing the second
     circuit. */
  30:{
    n:30,kind:"bench",
    formula:"Y = f(A,\\,B)",
    init(session){
      const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const g1=LAB_DIG.gates[ri(0,LAB_DIG.gates.length-1)];
      const mkS2=()=>({gate:LAB_DIG.combos[ri(0,LAB_DIG.combos.length-1)],pairA:ri(0,1),pairB:ri(0,1),pred:null,A:0,B:0,verified:false});
      const mkBox=gate=>({gate:gate,rec:{},identSel:null,ident:null,identDone:false,s2:mkS2()});
      const rest=shuf(LAB_DIG.gates.filter(g=>g!==g1));
      session.bench={power:false,A:0,B:0,ix:0,task:"s1",tblOpen:false,
        samples:[mkBox(g1),mkBox(rest[0]),mkBox(rest[1])]};
    },
    instructions:{
      ar:{
        works:"كل دائرة رقمية تتكلم بمستويين فقط: سلك يحمل مستوى عاليًا قريبًا من جهد المصدر فنقرؤه منطق 1، أو مستوى منخفضًا قريبًا من الصفر فنقرؤه منطق 0. والبوابة المنطقية دائرة صغيرة تراقب مداخلها وتقرر خرجها بقاعدة واحدة ثابتة: AND لا تعطي 1 إلا إذا كان المدخلان 1 معًا، وOR تعطي 1 إذا كان أحد المدخلين على الأقل 1، وNAND وNOR هما النقيض التام لـ AND وOR، وXOR تعطي 1 فقط إذا اختلف المدخلان. وسلوك أي بوابة كاملًا يتسع له جدول حقيقتها: صف لكل تركيبة مداخل، أربعة صفوف لمدخلين اثنين. على هذه المنصة تختبئ بوابة واحدة من هذه الخمس داخل الصندوق، والطريقة الصادقة الوحيدة لمعرفة قاعدتها هي جسّها بنفسك: اضبط المداخل، واقرأ الخرج، ودع الصفوف الأربعة المجسوسة تسمّي البوابة لك، فصف واحد يناسب بوابات عدة ولا يفرّق بينها إلا الجدول الكامل.",
        moves:"على منصة التدريب مساحة عمل واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه، فلا شرائح مفاتيح ولا خانات كتابة. أعلى يسار المشهد صينية عليها ثلاثة صناديق بوابات مرقّمة، في كل صندوق بوابة واحدة مخفية من الخمس (AND وOR وNAND وNOR وXOR) من نفس مجموعة توليد المنصة: المس صندوقًا لتركيبه مكان المركب، ولكل صندوق جدول حقيقتك وتحديدك ومرحلته الثانية المحفوظة عند التبديل، وإكمال صندوق واحد يحقق هدف التجربة. وأعلى يمين المشهد لوحة المهام: المس مهمة لتختار ما يفعله زر التسجيل أسفل المشهد، المرحلة الأولى لجسّ البوابة المخفية والمرحلة الثانية للتحقق من تركيبة البوابتين، ولا تُفتح الثانية لصندوق حتى تحدّد بوابته. مفتاحان مرسومان على لوحتيهما يضبطان المدخلين A وB: المس لوحة المفتاح لقلب ذراعه بين 0 و1. وخرج البوابة المخفية يقود مصباح بيان في المشهد وفولتميتر خرج أسفل يسار المشهد موصولًا بالخرج: فالمنطق 1 يظهر المصباح مضيئًا والإبرة عند جهد المصدر المعلن 5 فولت، والمنطق 0 يظهر المصباح مطفأً والإبرة عند الصفر. وحين تضغط «تسجيل هذه التركيبة» تحفظ المنصة الصف تحت إعداد المفتاحين الحالي بجهد الخرج الواقف نفسه على الفولتميتر، مصنّفًا عند العتبة المعلنة، نصف جهد المصدر (2.5 فولت): عندها أو فوقها يعدّ الصف منطق 1، ودونها يعدّ منطق 0. سجّل التركيبات الأربع كلها قبل أن تسمح لك المنصة بتسمية البوابة، وجدول حقيقة الصندوق المركب خلف زر الجدول بجانب زر التسجيل. وفي المرحلة الثانية تعلن المنصة تركيبة من بوابتين (بوابة تغذّي بوابة NOT) وزوج مداخل واحدًا: توقّع خرجها النهائي أولًا وسجّل تقديرك أسفل المنصة، ثم اختر مهمة المرحلة الثانية في لوحة المهام واضبط مفتاحي دائرتها المرسومين على الزوج المعلن واضغط زر «تحقق بالجسّ». وفي مدخل المنصة قاطع طاقة رئيسي مرسوم يبدأ مفتوحًا: المس القاطع في المشهد لتشغيل المنصة، فما دام القاطع مفتوحًا يبقى مصباحا الدائرتين مطفأين وإبرة الفولتميتر عند الصفر مهما بدّلت المفاتيح، ولا تقبل المنصة تسجيل أي تركيبة ولا تحقق المرحلة الثانية، وفتحه في أي وقت يبقي صفوفك وتحديدك وتقديرك كما هي. وبلوحة المفاتيح: اضغط على المشهد لتركيزه، فتنقل الأسهم الأفقية التحديد بين الصناديق الثلاث والمهمتين وقاطع الطاقة والمفتاحين (يظهر حول العنصر المحدد إطار متقطع)، ويشغّل مفتاح الإدخال أو المسافة أو أي سهم رأسي العنصر المحدد.",
        steps:[
          "لاحظ جهد المصدر المعلن 5 فولت والعتبة المعلنة 2.5 فولت: القراءات عند العتبة أو فوقها تعدّ منطق 1 ودونها منطق 0، واختر صندوقك من الصينية أعلى يسار المشهد بلمسه إن أردت غير المركب.",
          "شغّل قاطع الطاقة الرئيسي: المس القاطع المرسوم في المشهد حتى يظهر مشغّلًا وتضيء لمبته الخضراء، فبدون طاقة لا إشارة على المصباح ولا على الفولتميتر ولا يقبل أي تسجيل.",
          "تأكد أن مهمة المرحلة الأولى مختارة في لوحة المهام أعلى يمين المشهد، واضبط المفتاح A والمفتاح B على التركيبة الأولى (0 و0) بلمس لوحتيهما المرسومتين.",
          "انظر إلى مصباح البيان واقرأ جهد الخرج الواقف على فولتميتر الخرج أسفل يسار المشهد.",
          "اضغط «تسجيل هذه التركيبة»: ينضم الصف إلى جدول حقيقة صندوقك خلف زر الجدول بخرجه المصنّف من قيمته الواقفة.",
          "كرر الجسّ والتسجيل للتركيبات الثلاث الباقية (0 و1، و1 و0، و1 و1) بقلب المفتاحين المرسومين حتى تكتمل الصفوف الأربعة.",
          "اختر البوابة التي يطابق جدولها القياسي صفوفك الأربعة من قائمة الاختيار أسفل المنصة وأكّد التحديد: تعرض المنصة جدول الحقيقة القياسي للبوابة الحقيقية بجانب خرجك المسجّل وتعلّم أي صف يختلف.",
          "المرحلة الثانية: اقرأ تركيبة البوابتين المعلنة وزوج المداخل المعلن، وسجّل تقديرك للخرج النهائي (0 أو 1) أسفل المنصة قبل أي جسّ.",
          "اختر مهمة المرحلة الثانية في لوحة المهام، واضبط مفتاحي دائرتها المرسومين على الزوج المعلن وتأكد أن قاطع الطاقة ما زال مشغّلًا، واقرأ مصباحها وفولتميترها، واضغط «تحقق بالجسّ»: تقارن المنصة الخرج الحقيقي بتقديرك، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"Every digital circuit speaks in two levels only. A wire either carries a high level, near the supply voltage, which we read as logic 1, or a low level, near zero volts, which we read as logic 0. A logic gate is a small circuit that watches its inputs and decides its output by one fixed rule: AND gives 1 only when both inputs are 1, OR gives 1 when at least one input is 1, NAND and NOR are the exact opposites of AND and OR, and XOR gives 1 only when the two inputs differ. The complete behaviour of any gate fits in its truth table: one row for every input combination, four rows for two inputs. On this bench one gate of these five is hidden inside the box, and the only honest way to learn its rule is to probe it yourself: set the inputs, read the output, and let the four probed rows name the gate for you, because a single row fits several gates and only the full table separates them.",
        moves:"On the trainer stands one workspace drawn as its real apparatus, and every control on it works by touching the device itself: there are no switch chips and no typing boxes. At the top left of the scene a tray holds three numbered gate boxes, each hiding one gate of the five (AND, OR, NAND, NOR and XOR) from the same generating set of the bench: tap a box to fit it in place of the fitted one; each box keeps its own truth table, identification and stage 2 when you switch, and completing any one box achieves the goal of the experiment. At the top right of the scene is the task panel: tap a task to choose what the action button below the scene does, stage 1 for probing the hidden gate and stage 2 for verifying the two gate combination, and the second does not open for a box until you identify its gate. Two drawn switches on their plates set the inputs A and B: tap a switch plate to flip its lever between 0 and 1. The output of the hidden gate drives an indicator lamp in the scene and an output voltmeter at the bottom left of the scene connected to the output: a logic 1 shows the lamp lit and the needle at the stated supply of 5 V, while a logic 0 shows the lamp dark and the needle at zero. When you press «Record this combination» the bench files the row under the current switch settings with the standing output voltage itself on the voltmeter, classified at the stated threshold, half the supply (2.5 V): at or above it the row counts as logic 1, and below it as logic 0. Record all four combinations before the bench lets you name the gate, and the truth table of the fitted box sits behind the table button beside the action button. In the second stage the bench states a two gate combination (a gate feeding a NOT gate) and one input pair: predict its final output first and record your prediction below the workspace, then choose the stage 2 task in the task panel, set the drawn switches of its circuit to the stated pair and press the «Verify by probing» button. At the input of the bench there is a drawn main power breaker that starts open: tap the breaker in the scene to switch the bench on, because while the breaker is open the lamps of both circuits stay dark and the voltmeter needle rests at zero whatever you do with the switches, and the bench accepts no recorded combination and no stage 2 verification, and opening it at any time keeps your rows, identification and prediction exactly as they are. By keyboard: press on the scene to focus it, and the horizontal arrows move the selection between the three boxes, the two tasks, the power breaker and the two switches (the selected control carries a dashed frame), and Enter, Space or a vertical arrow operates the selected control.",
        steps:[
          "Note the stated supply of 5 V and the stated threshold of 2.5 V: readings at or above the threshold count as logic 1 and readings below it as logic 0, and choose your box from the tray at the top left of the scene by tapping it if you want a different one.",
          "Switch the main power breaker on: tap the drawn breaker in the scene until it shows ON and its green lamp lights, because without power there is no signal on the lamp or the voltmeter and no recording is accepted.",
          "Make sure the stage 1 task is selected in the task panel at the top right of the scene, and set switch A and switch B to the first combination (0 and 0) by tapping their drawn plates.",
          "Look at the indicator lamp and read the standing output voltage on the output voltmeter at the bottom left of the scene.",
          "Press «Record this combination»: the row joins the truth table of your box behind the table button, with its output classified from its standing value.",
          "Repeat the probing and recording for the other three combinations (0 and 1, 1 and 0, 1 and 1) by flipping the drawn switches until all four rows are complete.",
          "Choose the gate whose standard table matches your four rows from the choice list below the workspace and confirm the identification: the bench shows the standard truth table of the true gate beside your recorded outputs and marks any row that differs.",
          "Stage 2: read the stated two gate combination and the stated input pair, and record your prediction of the final output (0 or 1) below the workspace before any probing.",
          "Choose the stage 2 task in the task panel, set the drawn switches of its circuit to the stated pair and make sure the power breaker is still on, read its lamp and voltmeter, and press «Verify by probing»: the bench compares the true output with your prediction, then press the finish button to save your result."
        ]}
    }
  },
  /* Experiment 38: THE TRANSISTOR. A common emitter
     circuit. Stage 1: the learner steps the base current
     on a stated microampere source and reads the collector
     current on the kit AMMETER on its milliampere range at
     a fixed stated collector supply of 10 V; at least five
     base currents unlock the graph of Ic against Ib, whose
     least squares slope is their current gain beta, against
     the hidden accepted beta. Stage 2: at one stated fixed
     base current the learner sweeps the collector voltage,
     reading it on the VOLTMETER, and records Ic at each
     setting; the extraction marks the knee of their own
     output characteristic where it leaves the saturation
     rise for the flat active region. */
  38:{
    n:38,kind:"bench",
    formula:"I_C = \\beta\\, I_B",
    init(session){
      const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const beta1=LAB_TST.betaSet[ri(0,LAB_TST.betaSet.length-1)];
      const far=shuf(LAB_TST.betaSet.filter(v=>Math.abs(v-beta1)>=40));
      const pool=far.length>=2?far:shuf(LAB_TST.betaSet.filter(v=>v!==beta1));
      const mk=beta=>({beta:beta,Ib2:LAB_TST.Ib2set[ri(0,LAB_TST.Ib2set.length-1)],rows1:[],rows2:[]});
      const samples=[mk(beta1),mk(pool[0]),mk(pool[1])];
      session.bench={samples:samples,ix:0,task:"s1",tblOpen:false,sel:"Ib",kbd:"Ib",IbSet:100,Vset2:0,baseOn:true,beta:samples[0].beta,Ib2:samples[0].Ib2};
      session.rows=samples[0].rows1;
    },
    instructions:{
      ar:{
        works:"الترانزستور مضخّم تيار. في دائرة الباعث المشترك على هذه المنصة يدفع تيار صغير إلى القاعدة فيفتح الطريق لتيار أكبر بكثير عبر المجمع، وفي منطقة التشغيل الفعّال يرتبط التياران بنسبة ثابتة: تيار المجمع يساوي تيار القاعدة مضروبًا في كسب التيار بيتا. وبيتا خاصية للترانزستور الفرد نفسه لا ثابت كوني، فهو يختلف من ترانزستور لآخر، ويبقى مخفيًا عنك حتى الاستخراج. والمرحلة الأولى تقيس بيتا بالطريقة الصادقة: تثبيت جهد مصدر المجمع حتى يبقى الترانزستور في حالة تشغيل واحدة، وتدريج تيار القاعدة، وقراءة كل تيار مجمع، وترك ميل رسم تيار المجمع مقابل تيار القاعدة ليكون بيتا المقاس، لأن ميلًا مأخوذًا من نقاط كثيرة أصدق من نسبة محسوبة من نقطة وحيدة. أما المرحلة الثانية فتثبّت تيار القاعدة وتغيّر جهد المجمع لرسم خاصية الخرج: يصعد تيار المجمع صعودًا حادًا ما دام جهد المجمع منخفضًا، وهذه منطقة التشبع حيث الجهد نفسه هو المقيّد، ثم يستوي التيار في منطقة فعّالة شبه مسطحة يحكمها تيار القاعدة وحده، وبين المنطقتين تقع ركبة المنحنى.",
        moves:"مساحة عمل واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه أو سحبه بيدك، فلا منزلقات ولا خانات كتابة في أي مكان. أعلى يسار المشهد صينية عليها ثلاث عينات ترانزستور (A وB وC)، لكل عينة بيتا خاص بها من مجموعة توليد المنصة نفسها وفروق واضحة بين العينات، ولكل عينة جدولاها ورسماها واستخراجها المحفوظة عند التبديل: المس صف عينة لتركيبها، وإكمال عينة واحدة (مرحلتيها معًا) يحقق هدف التجربة. وأعلى يمين المشهد لوحة المهام: المس مهمة لتختار ما يسجّله زر التسجيل أسفل المشهد، المرحلة الأولى لكسب بيتا والمرحلة الثانية لخاصية الخرج. أسفل المشهد خزانتا مصدرين: مصدر تيار القاعدة وعدّاده الرقمي يعلن التيار المضبوط بالميكروأمبير، ومصدر جهد المجمع بلا أرقام على مقبضه كمنصات الكهرباء الأخرى فتقرأ جهده الحقيقي على الفولتميتر المرسوم في المشهد. وكل مقبض يُدار بسحبه بحركة دائرية حول مركزه بيدك، وبجانب كل مقبض وسادتا ضبط دقيق (− و+) تخطوان خطوة واحدة عند كل لمسة: 20 ميكروأمبير لمقبض تيار القاعدة و0.5 فولت لمقبض جهد المجمع، ويظهر حول المقبض المحدد إطار متقطع. المرحلة الأولى: جهد مصدر المجمع ثابت ومعلن عند 10 فولت طوال المرحلة، ولهذا التثبيت سبب: لو تغيّر جهد المجمع أثناء قياس الكسب لاختلط أثره بأثر تيار القاعدة وما عاد الميل كسبًا خالصًا. درّج تيار القاعدة بسحب مقبض مصدره أو بوسادتيه، واقرأ تيار المجمع على عداد المللي أمبير المرسوم في المشهد: تدريجه من 0 إلى 50 مللي أمبير وأصغر قسم فيه 1 مللي أمبير وتقدير كسر القسم يعطيك القراءة لأقرب 0.2 مللي أمبير، واضغط زر التسجيل فيُحفظ الصف بقيمة العداد الواقفة نفسها تحت تيار القاعدة المعلن، وخمسة تيارات قاعدة مختلفة على الأقل تفتح الرسم والاستخراج. المرحلة الثانية: تثبّت المنصة تيار قاعدة واحدًا لكل عينة وتعلنه، وغيّر جهد المجمع بسحب مقبض مصدره أو بوسادتيه فتقرأ الجهد الحقيقي على الفولتميتر (لأقرب 0.1 فولت) وتيار المجمع على عداد المللي أمبير عند كل ضبط، واضغط زر التسجيل فيُحفظ الصف بالقيمتين الواقفتين نفسهما. وجداولا العينة المركبة خلف زر الجدول بجانب زر التسجيل. وفيشة القاعدة على لوحة الدائرة في المشهد عنصر حقيقي: المسها لفصلها فينقطع تيار القاعدة ويسقط تيار المجمع إلى تيار التسرب 0.04 مللي أمبير وحده، وهو تحت أصغر قراءة يعرضها عداد المللي أمبير فتقف إبرته عند الصفر، وترفض المنصة التسجيل في المرحلتين حتى تعيد توصيلها بلمسها ثانية. وفي المنطقة المسطحة من خاصية الخرج يصعد التيار صعودًا خفيفًا بنحو 1 بالمئة لكل فولت فوق جهد الركبة 1.0 فولت، ولهذا يعيد استخراج الهضبة كل صف مسطح إلى جهد الركبة قبل أخذ متوسطه، وتحتاج الركبة إلى صف مسجل عند 1.0 فولت بالضبط حتى تُقرأ قراءة صحيحة. وبلوحة المفاتيح: اضغط على المشهد لتركيزه، فتنقل الأسهم الأفقية التحديد بين العينات الثلاث والمهمتين وفيشة القاعدة والمقبضين، وتخطو الأسهم الرأسية بالمقبض المحدد خطوة واحدة أو تقلب الفيشة أو المهمة المحددة، ويشغّل مفتاح الإدخال أو المسافة العينة أو المهمة أو الفيشة المحددة.",
        steps:[
          "لاحظ جهد مصدر المجمع الثابت المعلن 10 فولت للمرحلة الأولى، وأن بيتا كل عينة مخفي حتى استخراجها، واختر عينتك من الصينية أعلى يسار المشهد بلمس صفها إن أردت غير المركبة.",
          "جرّب فيشة القاعدة على لوحة الدائرة: المسها لفصلها ولاحظ سقوط إبرة عداد المللي أمبير إلى الصفر عمليًا ورفض المنصة للتسجيل، ثم المسها ثانية لإعادة توصيلها قبل تسجيل أي صف.",
          "تأكد أن مهمة المرحلة الأولى مختارة في لوحة المهام أعلى يمين المشهد، واسحب مقبض مصدر تيار القاعدة بحركة دائرية (أو المس وسادتيه − و+) حتى يعلن عدّاده الرقمي أول تيار قاعدة تريده بالميكروأمبير.",
          "اقرأ تيار المجمع الواقف على عداد المللي أمبير المرسوم في المشهد لأقرب 0.2 مللي أمبير، واضغط زر التسجيل أسفل المشهد فيُحفظ الصف بقيمة العداد نفسها.",
          "درّج تيار القاعدة عبر خمسة أضباط مختلفة على الأقل وسجّل صفًا عند كل ضبط، موزّعًا أضباطك على مدى المصدر كله من مقبضه ووسادتيه.",
          "انزل إلى رسم المرحلة الأولى أسفل مساحة العمل: اقرأ ميل خط أفضل مطابقة لتيار المجمع مقابل تيار القاعدة، فالميل مضروبًا في 1000 هو بيتا الذي قسته، وقارنه ببيتا عينتك المقبول ونسبة خطئك، وافتح زر الجدول لمراجعة صفوفك أو حذف أي صف.",
          "اختر مهمة المرحلة الثانية في لوحة المهام، ولاحظ تيار القاعدة الثابت المعلن لهذه العينة، واسحب مقبض مصدر جهد المجمع إلى أدنى ضبط، واقرأ جهد المجمع على الفولتميتر وتيار المجمع على عداد المللي أمبير.",
          "سجّل صفوفًا وأنت ترفع جهد المجمع بسحب المقبض أو بوسادتيه خطوة بعد خطوة: صف عند 1.0 فولت بالضبط حيث تقع الركبة، وصفان على الأقل عند 1.0 فولت أو أقل، وصفان على الأقل عند 4 فولت أو أكثر، وستة صفوف على الأقل في المجموع، حتى يظهر صعود التشبع والمنطقة المسطحة معًا.",
          "اقرأ ركبة منحنىك المعلّمة على خاصية خرجك أسفل مساحة العمل وتيار هضبته، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"A transistor is a current amplifier. In the common emitter circuit on this bench, a small current pushed into the base opens the way for a much larger current through the collector, and in the active region the two currents are locked in a fixed ratio: the collector current equals the base current multiplied by the current gain, beta. Beta is a property of the individual transistor, not a universal constant, so it differs from one transistor to another, and it stays hidden from you until the extraction. Stage 1 measures beta the honest way: hold the collector supply fixed so the transistor stays in one operating condition, step the base current, read each collector current, and let the slope of the graph of collector current against base current be your measured beta, because a slope taken from many points is far more trustworthy than a ratio computed from a single point. Stage 2 then fixes the base current and varies the collector voltage to draw the output characteristic: the collector current climbs steeply while the collector voltage is still low, which is the saturation region where the voltage itself is the limit, then it levels into the nearly flat active region ruled by the base current alone, and between the two regions sits the knee of the curve.",
        moves:"One workspace drawn as its real apparatus, and every control on it works by touching the device itself or dragging it by hand: there are no sliders and no typing boxes anywhere. At the top left of the scene a tray holds three transistor samples (A, B and C), each with its own beta from the same generating set of the bench with clear separations between the samples, and each sample keeps its own two tables, graphs and extraction when you switch: tap a sample row to fit it, and completing any one sample (both of its stages together) achieves the goal of the experiment. At the top right of the scene is the task panel: tap a task to choose what the record button below the scene files, stage 1 for the beta gain and stage 2 for the output characteristic. At the bottom of the scene stand two supply cabinets: the base current source, whose digital readout states the set current in microamperes, and the collector voltage supply, unlabelled on its knob like the other electrical benches, so you read its true voltage on the voltmeter drawn in the scene. Every knob is turned by dragging it in a circle around its centre by hand, and beside each knob are two fine step pads (− and +) that step once at every tap: 20 microamperes for the base current knob and 0.5 V for the collector voltage knob, and the selected knob carries a dashed frame. Stage 1: the collector supply is fixed and stated at 10 V for the whole stage, and the fixing has a reason: if the collector voltage changed while you measured the gain, its effect would mix with the effect of the base current and the slope would no longer be a pure gain. Step the base current by dragging its source knob or by its pads, and read the collector current on the milliammeter drawn in the scene: its scale runs from 0 to 50 mA, its smallest division is 1 mA, and estimating the fraction of a division gives you the reading to the nearest 0.2 mA; press the record button and the row is filed with the standing meter value itself under the stated base current, and at least five different base currents unlock the graph and the extraction. Stage 2: the bench fixes and states one base current for each sample, and you vary the collector voltage by dragging its supply knob or by its pads, reading the true voltage on the voltmeter (to the nearest 0.1 V) and the collector current on the milliampere meter at each setting, and pressing record files the row with the two standing values themselves. The two tables of the fitted sample sit behind the table button beside the record button. The base plug on the circuit board in the scene is a real control: tap it to unplug it and the base current is cut, so the collector current falls to the leakage current of 0.04 mA alone, which is below the smallest reading the milliampere meter can show, so its needle sits at zero, and the bench refuses recording in both stages until you reconnect it by tapping it again. In the flat region of the output characteristic the current rises gently by about 1 percent per volt above the knee voltage of 1.0 V, so the plateau extraction brings each flat row back to the knee voltage before averaging it, and the knee needs a row recorded at exactly 1.0 V to be read correctly. By keyboard: press on the scene to focus it, and the horizontal arrows move the selection between the three samples, the two tasks, the base plug and the two knobs, the vertical arrows step the selected knob by one detent or flip the selected plug or task, and Enter or Space operates the selected sample, task or plug.",
        steps:[
          "Note the stated fixed collector supply of 10 V for stage 1, and that the beta of each sample is hidden until its extraction, and choose your sample from the tray at the top left of the scene by tapping its row if you want a different one.",
          "Try the base plug on the circuit board: tap it to unplug it and watch the milliammeter needle fall to practically zero and the bench refuse recording, then tap it again to reconnect it before recording any row.",
          "Make sure the stage 1 task is selected in the task panel at the top right of the scene, and drag the base current source knob in a circle (or tap its − and + pads) until its digital readout states your first base current, in microamperes.",
          "Read the standing collector current on the milliammeter drawn in the scene to the nearest 0.2 mA, and press the record button below the scene: the row is filed with the meter value itself.",
          "Step the base current through at least five different settings and record a row at each, spreading your settings across the whole range of the source with its knob and pads.",
          "Go down to the stage 1 graph below the workspace: read the slope of the best fit line of collector current against base current; the slope times 1000 is your measured beta. Compare it with the accepted beta of your sample and your percentage error, and open the table button to review your rows or delete any row.",
          "Choose the stage 2 task in the task panel, note the stated fixed base current of this sample, drag the collector supply knob to its lowest setting, and read the collector voltage on the voltmeter and the collector current on the milliammeter.",
          "Record rows as you raise the collector voltage by dragging the knob or by its pads step by step: one row at exactly 1.0 V where the knee sits, at least two rows at 1.0 V or below, at least two rows at 4 V or above, and at least six rows in total, so the saturation rise and the flat region both appear.",
          "Read the knee marked on your own output characteristic below the workspace and its plateau current, then press the finish button to save your result."
        ]}
    }
  },
  /* Experiment 39: SENSORS AND THE LDR. A lamp rides on an
     optical rail and an LDR sits fixed at its end. The
     learner sets the lamp distance, read on the rail's
     centimetre scale, reads the illuminance on the new
     LIGHT METER and reads the LDR resistance on an
     OHMMETER readout in the digital panel family. Rows
     store distance, illuminance and resistance; at least
     six distances spanning at least 25 cm unlock the
     graphs: R against E, the log-log plot whose least
     squares slope is minus the LDR exponent gamma, against
     the hidden accepted gamma, and the inverse square
     check of E against 1/d^2 from their own slope. */
  39:{
    n:39,kind:"bench",
    formula:"R = C\\,E^{-\\gamma}",
    init(session){
      const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const K1=LAB_LDR.Kset[ri(0,LAB_LDR.Kset.length-1)],g1=LAB_LDR.gset[ri(0,LAB_LDR.gset.length-1)];
      const restK=shuf(LAB_LDR.Kset.filter(v=>v!==K1)),restG=shuf(LAB_LDR.gset.filter(v=>v!==g1));
      const samples=[{K:K1,gamma:g1,rows:[]},{K:restK[0],gamma:restG[0],rows:[]},{K:restK[1],gamma:restG[1],rows:[]}];
      session.bench={samples:samples,ix:0,tblOpen:false,sel:"lamp",kbd:"lamp",d:30,shutterOpen:true,K:samples[0].K,gamma:samples[0].gamma};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        works:"المستشعر جهاز يحوّل كمية فيزيائية إلى كمية كهربائية يمكنك قياسها، والمقاومة المعتمدة على الضوء، LDR، مستشعر للضوء: تنخفض مقاومتها كلما اشتد الضوء الساقط عليها. ولا تنخفض المقاومة بخط مستقيم بل بقانون قوى: R تساوي ثابتًا في E مرفوعة للقوة ناقص جاما، حيث E شدة الإضاءة باللوكس وجاما أسّ موجب خاص بمادة المستشعر يقع عادة بين 0.5 و1. وقانون القوى يبدو منحنيًا على المحاور العادية، لكن أخذ لوغاريتمي الطرفين يحوّله إلى خط مستقيم: لوغاريتم R يساوي ثابتًا ناقص جاما في لوغاريتم E، فعلى رسم لوغاريتمي مزدوج تصطف نقاطك على خط واحد وميل هذا الخط هو ناقص جاما نفسه، ولهذا يكون استخراج هذه المنصة رسمًا لوغاريتميًا مزدوجًا. والضوء نفسه يطيع قانون التربيع العكسي: المصباح صغير بما يكفي ليُعدّ مصدرًا نقطيًا، فتتناسب شدة الإضاءة التي يصنعها عكسيًا مع مربع المسافة منه، وستُفحص قراءاتك أنت للإضاءة مقابل المسافة على هذا القانون من ميل رسمك نفسه.",
        moves:"مساحة عمل واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه أو سحبه بيدك، فلا منزلقات ولا خانات كتابة في أي مكان. أعلى يسار المشهد صينية عليها ثلاث عينات LDR (A وB وC)، لكل عينة جاما وثابت مصباح خاصان بها من مجموعتي توليد المنصة نفسها وبقيم متمايزة بوضوح بين العينات، ولكل عينة جدولها ورسومها واستخراجها المحفوظة عند التبديل: المس صف عينة لتركيبها، وإكمال عينة واحدة يحقق هدف التجربة. والمصباح يركب على عربة على سكة بصرية والمقاومة LDR ثابتة في نهاية السكة تواجهه: اسحب عربة المصباح بيدك على امتداد السكة فيسافر المصباح مع إصبعك ويستقر على سنتيمترات كاملة من 10 إلى 60، واقرأ بعده عن LDR على تدريج السنتيمتر المطبوع على السكة نفسها عند مؤشر العربة الأحمر، ويعرض الشريط المكبّر أسفل السكة التدريج حول موضع العربة مكبرًا لتقرأ السنتيمتر الكامل دون شك، وبجانب الشريط وسادتا خطوة (−1 و+1) تنقلان العربة سنتيمترًا واحدًا عند كل لمسة لضبط دقيق أخير. وأسفل المشهد عدّادان رقميان مرسومان من عائلة واحدة: مقياس الإضاءة يقرأ شدة الإضاءة عند موضع LDR باللوكس (من 0 إلى 2000 لوكس، بخطوات 1 لوكس)، والأومميتر يقرأ مقاومة LDR بالأوم على مداه التلقائي المعلن (خطوات 1 أوم تحت 2000 أوم، وخطوات 10 أوم عند 2000 أوم فأكثر، حتى 20000 أوم). اضغط زر التسجيل أسفل المشهد فيُحفظ الصف بالقيم الثلاث الواقفة نفسها: المسافة على التدريج والإضاءة والمقاومة على العدادين. وجدول العينة المركبة خلف زر الجدول بجانب زر التسجيل. ست مسافات أو أكثر بمصراع مفتوح تمتد 25 سم على الأقل تفتح الرسوم والاستخراج: المقاومة مقابل الإضاءة، والرسم اللوغاريتمي المزدوج، وفحص التربيع العكسي. وعلى وجه المصباح مصراع منزلق حقيقي: المس لوح المصراع المرسوم بجانب وجه المصباح لإغلاقه، فينزل اللوح أمام المصباح ويختفي الشعاع ويظلم المشهد حوله، ويهبط مقياس الإضاءة إلى نور الغرفة المحيط المعلن 12 لوكس وحده، وتقفز مقاومة LDR إلى قيمتها عند هذا النور الخافت بنفس قانون القوى. وأي صف تسجّله والمصراع مغلق يدخل جدولك موسومًا «مصراع مغلق»، لكنه لا يُحسب ضمن المسافات الست ولا يدخل في أي من الاستخراجين، لأن إضاءته نور الغرفة لا نور المصباح الذي يدور حوله الاستخراجان. افتح المصراع بلمس لوحه ثانية قبل متابعة سلسلة المسافات. وبلوحة المفاتيح: اضغط على المشهد لتركيزه، فتنقل الأسهم الأفقية التحديد بين العينات الثلاث وعربة المصباح والمصراع، وتحرك الأسهم الرأسية العربة المحددة سنتيمترًا واحدًا، ويشغّل مفتاح الإدخال أو المسافة العينة أو المصراع المحدد.",
        steps:[
          "لاحظ الأداتين المعلنتين: مقياس الإضاءة باللوكس بخطوات 1 لوكس، والأومميتر تلقائي المدى بالأوم، واختر عينتك من الصينية أعلى يسار المشهد بلمس صفها إن أردت غير المركبة.",
          "اسحب عربة المصباح بيدك على السكة إلى مسافتك الأولى، واضبطها بوسادتي خطوة السنتيمتر إن لزم، واقرأ المسافة على تدريج السنتيمتر عند مؤشر العربة وتحقق منها في الشريط المكبّر أسفل السكة.",
          "اقرأ شدة الإضاءة الواقفة على مقياس الإضاءة ومقاومة LDR الواقفة على الأومميتر في المشهد.",
          "اضغط زر التسجيل أسفل المشهد: يُحفظ الصف بالقيم الثلاث الواقفة نفسها في جدول عينتك خلف زر الجدول.",
          "جرّب مصراع المصباح: المس لوحه المرسوم بجانب وجه المصباح لإغلاقه ولاحظ اختفاء الشعاع وهبوط مقياس الإضاءة إلى 12 لوكس وقفزة المقاومة، وسجّل صفًا إن شئت فيدخل موسومًا «مصراع مغلق» ولا يُحسب في الاستخراجين، ثم افتح المصراع بلمس لوحه ثانية قبل متابعة السلسلة.",
          "اسحب المصباح إلى مسافة جديدة وكرر القراءات والتسجيل حتى تجمع ست مسافات على الأقل بمصراع مفتوح تمتد 25 سم على الأقل، موزعة من قرب LDR إلى بعيد عنها.",
          "انظر أسفل مساحة العمل إلى رسم المقاومة مقابل الإضاءة: لاحظ المقاومة تهبط بحدّة كلما اشتد الضوء ثم يستوي هبوطها.",
          "انزل إلى الرسم اللوغاريتمي المزدوج: اقرأ ميل خط أفضل مطابقة، فسالب هذا الميل هو جاما الذي قسته، وقارنه بجاما عينتك المقبول ونسبة خطئك.",
          "اقرأ فحص التربيع العكسي: ثابت مصباحك من ميل رسم إضاءتك مقابل 1000 على مربع المسافة مقابل ثابت مصباح عينتك ونسبة خطئه، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"A sensor is a device that turns a physical quantity into an electrical quantity you can measure, and the light dependent resistor, the LDR, is a sensor for light: its resistance falls as the light falling on it grows stronger. The resistance does not fall in a straight line but by a power law: R equals a constant times E raised to the power minus gamma, where E is the illuminance in lux and gamma is a positive exponent of the sensor material, usually between 0.5 and 1. A power law looks curved on ordinary axes, but taking the logarithm of both sides turns it into a straight line: log R equals a constant minus gamma times log E, so on a log-log plot your points line up on one straight line and the slope of that line is minus gamma itself, which is why the extraction of this bench is a log-log plot. Light itself obeys the inverse square law: the lamp is small enough to count as a point source, so the illuminance it makes falls as the inverse square of the distance from it, and your own illuminance readings against distance will be checked against this law from the slope of your own graph.",
        moves:"One workspace drawn as its real apparatus, and every control on it works by touching the device itself or dragging it by hand: there are no sliders and no typing boxes anywhere. At the top left of the scene a tray holds three LDR samples (A, B and C), each with its own gamma and lamp constant from the same generating sets of the bench with clearly distinct values between the samples, and each sample keeps its own table, graphs and extraction when you switch: tap a sample row to fit it, and completing any one sample achieves the goal of the experiment. The lamp rides on a carriage on an optical rail and the LDR sits fixed at the end of the rail facing it: drag the lamp carriage by hand along the rail and the lamp travels with your finger and settles on whole centimetres from 10 to 60, and read its distance from the LDR on the centimetre scale printed on the rail itself at the red carriage pointer; the enlarged strip below the rail shows the scale around the carriage position magnified, so the whole centimetre is read without doubt, and beside the strip are two step pads (−1 and +1) that move the carriage by one centimetre at every tap for a final fine setting. At the bottom of the scene are two drawn digital meters of one family: the light meter reads the illuminance at the LDR position in lux (from 0 to 2000 lux, in steps of 1 lux), and the ohmmeter reads the resistance of the LDR in ohms on its stated auto range (steps of 1 ohm below 2000 ohms, and steps of 10 ohms at 2000 ohms and above, up to 20000 ohms). Press the record button below the scene and the row is filed with the three standing values themselves: the distance on the scale and the illuminance and resistance on the two meters. The table of the fitted sample sits behind the table button beside the record button. Six or more shutter open distances spanning at least 25 cm unlock the graphs and the extraction: resistance against illuminance, the log-log plot, and the inverse square check. On the face of the lamp is a real sliding shutter: tap the drawn shutter plate beside the lamp face to close it, and the plate drops in front of the lamp, the beam vanishes and the scene darkens around it, the light meter falls to the stated room ambient of 12 lux alone, and the resistance of the LDR jumps to its value at that dim light from the same power law. Any row you record while the shutter is closed enters your table tagged shutter closed, but it never counts toward the six distances and never enters either extraction, because its illuminance is the room light, not the lamp light the two extractions are about. Reopen the shutter by tapping its plate again before continuing the distance series. By keyboard: press on the scene to focus it, and the horizontal arrows move the selection between the three samples, the lamp carriage and the shutter, the vertical arrows move the selected carriage by one centimetre, and Enter or Space operates the selected sample or shutter.",
        steps:[
          "Note the two stated instruments: the light meter in lux in steps of 1 lux, and the auto ranging ohmmeter in ohms, and choose your sample from the tray at the top left of the scene by tapping its row if you want a different one.",
          "Drag the lamp carriage by hand along the rail to your first distance, fine set it with the centimetre step pads if needed, and read the distance on the centimetre scale at the carriage pointer, checking it in the enlarged strip below the rail.",
          "Read the standing illuminance on the light meter and the standing resistance of the LDR on the ohmmeter in the scene.",
          "Press the record button below the scene: the row is filed with the three standing values themselves in the table of your sample behind the table button.",
          "Try the lamp shutter: tap its drawn plate beside the lamp face to close it and watch the beam vanish, the light meter fall to 12 lux and the resistance jump, and record a row if you wish: it enters tagged shutter closed and does not count in either extraction; then reopen the shutter by tapping its plate again before continuing the series.",
          "Drag the lamp to a new distance and repeat the readings and recording until you hold at least six shutter open distances spanning at least 25 cm, spread from near the LDR to far from it.",
          "Look below the workspace at the graph of resistance against illuminance: notice the resistance falling steeply as the light strengthens, then levelling.",
          "Go down to the log-log graph: read the slope of the best fit line; minus this slope is your measured gamma. Compare it with the accepted gamma of your sample and your percentage error.",
          "Read the inverse square check: your lamp constant from the slope of your illuminance against 1000 over d squared, against the lamp constant of your sample and its percentage error, then press the finish button to save your result."
        ]}
    }
  }
});

/* Register the batch 12 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[30]=buildDigBench;
LAB_BENCH_BUILDERS[38]=buildTstBench;
LAB_BENCH_BUILDERS[39]=buildLdrBench;
