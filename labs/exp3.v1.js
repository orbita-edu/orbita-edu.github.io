/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 3 (specific heat by
   electrical heating, the second heat bench. A heater of fixed
   stated power P = 24 W runs for a time t the learner chooses on
   the drawn time knob and delivers energy Q = P t to a metal
   sample whose mass m is read on the drawn dial balance, raising
   its temperature by a rise read on the drawn thermometer before
   and after heating. The four metals on the drawn sample tray
   (aluminium, copper, iron, brass) are the samples: each keeps
   one sample of fixed mass for the session, its own rows and its
   own specific heat c, hidden until the extraction, and
   completing one metal is enough. The learner heats the same
   sample at different times, records rows stamped from the
   standing balance, knob and thermometer values, and extracts c
   from the through-origin slope of the rise against energy line,
   c = 1 / (m x slope)).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 3; it is cached by the
   browser after that first load. The deliberate differences from
   the inline original are text composition and label fit only:
   Heat Batch 1 retrofit (2026-12-11): the in-scene sample
   tray is removed (its cells overlapped the thermometer and
   the magnified strip; samples live in the dock popover and
   glass menu only), the magnified strip label stands above
   the strip so it cannot clip into the supply, the settled
   rise carries per-session seeded scatter at instrument
   granularity, the graph axes and table headers stand from
   empty, and menu controls mirror the power switch and time
   stations. The bench state line (#cal2State) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the
   new cal2StageText, every value still read from the same bench
   state, and the sample tray metal name is set smaller beside a
   narrower swatch so the English name Aluminium stays inside
   its drawn tray cell instead of running under the next cell.
   The superseded first-generation calorimeter bench
   (newCalSample, calSceneSVG, buildCalBench, paintCalData),
   which the shipped registration had already replaced with this
   bench, was removed from index.html in the same conversion:
   grep proof at build time, zero references to any of those
   names outside their own span once the initial
   LAB_BENCH_BUILDERS entry stopped naming buildCalBench and the
   superseded descriptor init was pointed at newCal2Sample.
   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[3] = buildCal2Bench) and publishes
   window.ORB_LAB_3 = { meta: { id: 3, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.
   What stays in index.html on purpose, mirroring the Exp 2
   split: the LAB_DEFS[3] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built and
   newCal2Sample is defined when the init calls it), the theory,
   quiz and numeric content for experiment 3, the metal table
   LAB_MATS and the sample tint table CAL_SAMP_TINT (shared
   shell data named below), and the fs3 workspace shell, prep
   contract and prediction, free play, sound and Orbi guidance
   blocks, which read this module's functions at run time behind
   their existing typeof guards. Shared primitives that stay in
   the shell and are named here: the platform helpers T, LANG,
   ri, feedbackBox, typesetInlineTex, renderLabInstructions and
   completeExp, the metal table LAB_MATS, the tint table
   CAL_SAMP_TINT and the kit helper labPlot12. No cal2 helper is
   called directly by any other experiment's bench (grep proof
   at build time: zero references to CAL2, buildCal2Bench,
   paintCal2Data or any cal2 function outside this module across
   index.html and labs/*.js, apart from the fs3 shell blocks
   naming this bench's element ids).
   ===================================================================== */
/* Typed readings (keypad campaign, heat and magnetism batch):
   Record opens the Orbita keypad; the student reads the scale,
   thermometer, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. Timer
   marks and set stations remain instrument capture, named. */
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
var orbGradeTextB=function(e){
  return typeof orbGradeText==="function"?orbGradeText(e):
    "Deviation "+Math.abs(+e||0).toFixed(2)+"% · Marks "+
    orbGradeB(e)+"/100";};
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};
/* ---------------- Experiment 3: specific heat, calorimeter ---------------- */
const CAL2={
  P:24, /* heater power, W (def.model.power) */
  TMIN:20,TMAX:200,TSTEP:5, /* timer knob range and step, s */
  GEO:{W:800,H:470,
    THX:170,TH_TOP:30,TH_BOT:270,TH_TMIN:-10,TH_TMAX:110,
    STRIP:{x:246,y:30,w:42,h:240,win:6},
    BAL:{cx:690,cy:210,R:74}, /* dial balance geometry */
    TRAY:{x:16,y:10,w:88,h:56,gap:8}, /* sample tray cells */
    PSU:{x:296,y:286,w:290,h:144},
    ROCKER:{x:508,y:298,w:50,h:48},
    KNOB:{cx:348,cy:388,r:28},
    PADS:{y:368,h:40,minus:{x:414,w:40},plus:{x:460,w:40}},
    HEAT:{x:510,y:368,w:64,h:40}
  }
};
function cal2YOfT(t){const G=CAL2.GEO;return G.TH_BOT-(t-G.TH_TMIN)*(G.TH_BOT-G.TH_TOP)/(G.TH_TMAX-G.TH_TMIN);}
function cal2KnobAngle(tSec){return -135+270*(tSec-CAL2.TMIN)/(CAL2.TMAX-CAL2.TMIN);}
function cal2BalPt(v,r){const G=CAL2.GEO.BAL,a=(-135+270*v/500)*Math.PI/180;return [G.cx+r*Math.sin(a),G.cy-r*Math.cos(a)];}
function newCal2Sample(session){
  const b=session.bench,mm=LAB_MATS[b.mat].mass;
  if(!b.massByMat)b.massByMat={};
  if(b.massByMat[b.mat]==null)b.massByMat[b.mat]=5*ri(Math.ceil(mm[0]/5),Math.floor(mm[1]/5));
  b.massG=b.massByMat[b.mat];
  b.T1=ri(21,26);
  b.heated=false;b.heating=false;b.runT2=null;b.T1held=null;b.tUsed=0;b.dispT=b.T1;
}
function cal2SceneInner(session){
  const b=session.bench;
  const G=CAL2.GEO,P=CAL2.P;
  const tint=CAL_SAMP_TINT[b.mat]||CAL_SAMP_TINT.aluminium;
  const f=Math.max(0,Math.min(1,(b.dispT-20)/45));
  const wt=`rgb(${Math.round(150+50*f)},${Math.round(195-45*f)},${Math.round(225-80*f)})`;
  const wb=`rgb(${Math.round(105+55*f)},${Math.round(165-40*f)},${Math.round(205-70*f)})`;
  const ph=performance.now()/1000;
  let steam="";
  if(b.dispT>=38||b.heating){
    const base=b.heating?0.5:0.32;
    steam=[92,132].map((x,i)=>{
      const oy=(Math.sin(ph*1.4+i*2.2)*3).toFixed(1);
      const op=(base*(0.65+0.35*Math.sin(ph*1.4+i*2.2))).toFixed(2);
      return `<path d="M${x} 104 q8 -13 0 -25 q-8 -12 0 -23" fill="none" stroke="var(--muted)" stroke-width="3.2" stroke-linecap="round" opacity="${op}" transform="translate(0 ${oy})"/>`;
    }).join("");
  }
  const lamp=!b.powerOn?`<circle cx="478" cy="322" r="8" fill="#5d6b78" stroke="var(--ink)" stroke-width="1.2"/>`:(b.heating?`<circle cx="478" cy="322" r="13" fill="#f5c542" opacity=".35"/><circle cx="478" cy="322" r="8" fill="#f5c542" stroke="#8a5f06" stroke-width="1.2"/>`:(b.heated?`<circle cx="478" cy="322" r="8" fill="#7fb069" stroke="#3d5a2e" stroke-width="1.2"/>`:`<circle cx="478" cy="322" r="12" fill="#e0483e" opacity=".30"/><circle cx="478" cy="322" r="8" fill="#e0483e" stroke="#7c231c" stroke-width="1.2"/>`));
  const coil=(b.heating&&b.powerOn)?`<path d="M96 152 L114 159 L96 166 L114 173 L96 180" fill="none" stroke="#e8762c" stroke-width="7" stroke-linecap="round" opacity=".28"/><path d="M96 152 L114 159 L96 166 L114 173 L96 180" fill="none" stroke="#e8762c" stroke-width="3" stroke-linecap="round"/>`:`<path d="M96 152 L114 159 L96 166 L114 173 L96 180" fill="none" stroke="#5d6b78" stroke-width="3" stroke-linecap="round"/>`;
  /* thermometer + magnified strip (sensed value is the sample temp) */
  const sensed=b.dispT,cTop=cal2YOfT(sensed);
  let ticks="";
  for(let t=G.TH_TMIN;t<=G.TH_TMAX;t++){
    const y=cal2YOfT(t),len=t%10===0?11:(t%5===0?8:5);
    ticks+=`<line class="${t%10===0?"ins-tick-l":"ins-tick"}" x1="${G.THX+8}" y1="${y.toFixed(1)}" x2="${G.THX+8+len}" y2="${y.toFixed(1)}"/>`;
    if(t%10===0)ticks+=`<text class="ins-num" x="${G.THX+24}" y="${(y+3.5).toFixed(1)}" text-anchor="end">${t}</text>`;
  }
  const bulbY=G.TH_BOT+14;
  const thermo=`<g id="cal2Thermo">
   <rect x="${G.THX-13}" y="22" width="40" height="${G.TH_BOT-G.TH_TOP+30}" rx="8" class="ins-plate"/>
   <rect x="${G.THX-5}" y="28" width="10" height="${G.TH_BOT-28+6}" rx="5" class="ins-glass"/>
   <rect x="${G.THX-2.2}" y="${cTop.toFixed(1)}" width="4.4" height="${(bulbY-cTop).toFixed(1)}" class="ins-liquid"/>
   <circle cx="${G.THX}" cy="${bulbY}" r="10" class="ins-glass"/><circle cx="${G.THX}" cy="${bulbY}" r="6" class="ins-liquid"/>
   ${ticks}<text class="ins-unit" x="${G.THX+6}" y="16" text-anchor="middle">°C</text>
  </g>`;
  const S=G.STRIP,sY=v=>S.y+S.h/2-(v-sensed)*(S.h/(2*S.win));
  let stripTicks="";
  for(let d=-S.win;d<=S.win;d++){
    const v=Math.round(sensed)+d,y=sY(v);if(y<S.y+2||y>S.y+S.h-2)continue;
    stripTicks+=`<line class="ins-tick-l" x1="${S.x+S.w-13}" y1="${y.toFixed(1)}" x2="${S.x+S.w-2}" y2="${y.toFixed(1)}"/><text class="ins-num" x="${S.x+3}" y="${(y+3.5).toFixed(1)}">${v}</text>`;
  }
  const strip=`<g id="cal2Strip"><rect x="${S.x}" y="${S.y}" width="${S.w}" height="${S.h}" rx="6" class="ins-plate"/>${stripTicks}<line x1="${S.x+2}" y1="${sY(sensed).toFixed(1)}" x2="${S.x+S.w-2}" y2="${sY(sensed).toFixed(1)}" stroke="#d43a2f" stroke-width="2.4"/><text class="ins-lc" x="${S.x+S.w/2}" y="${S.y-8}" text-anchor="middle">${T("مكبّر","Magnified")}</text></g>`;
  /* dial balance: needle geometry from CAL2.BAL alone */
  let balTicks="";
  for(let gv=0;gv<=500;gv+=5){
    const major=gv%50===0,mid=gv%25===0;
    const p1=cal2BalPt(gv,G.BAL.R-3),p2=cal2BalPt(gv,G.BAL.R-(major?19:(mid?14:9)));
    balTicks+=`<line class="${major?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    if(major){const pn=cal2BalPt(gv,G.BAL.R-34);balTicks+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${gv}</text>`;}
  }
  const nd=cal2BalPt(b.massG,G.BAL.R-20);
  const balance=`<g id="cal2Balance">
   <rect x="600" y="302" width="190" height="128" fill="url(#cal2WoodG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="600" y="302" width="190" height="10" fill="#ffffff" opacity=".14"/>
   <rect class="pp-cab" x="${G.BAL.cx-86}" y="${G.BAL.cy-86}" width="172" height="178" rx="16"/>
   <rect class="ins-metal" x="${G.BAL.cx-8}" y="${G.BAL.cy-118}" width="16" height="34"/>
   <path class="ins-plate" d="M${G.BAL.cx-58} ${G.BAL.cy-118} Q${G.BAL.cx} ${G.BAL.cy-102} ${G.BAL.cx+58} ${G.BAL.cy-118} L${G.BAL.cx+58} ${G.BAL.cy-126} Q${G.BAL.cx} ${G.BAL.cy-112} ${G.BAL.cx-58} ${G.BAL.cy-126} Z"/>
   <rect x="${G.BAL.cx-27}" y="${G.BAL.cy-150}" width="54" height="24" rx="3" fill="url(#cal2SampG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="${G.BAL.cx-27}" y="${G.BAL.cy-150}" width="54" height="6" rx="3" fill="#ffffff" opacity=".25"/>
   <circle class="ins-face" cx="${G.BAL.cx}" cy="${G.BAL.cy}" r="${G.BAL.R}"/>
   ${balTicks}
   <text class="ins-unit" x="${G.BAL.cx}" y="${G.BAL.cy-38}" text-anchor="middle">g</text>
   <line class="ins-needle" x1="${G.BAL.cx}" y1="${G.BAL.cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
   <circle class="ins-hub" cx="${G.BAL.cx}" cy="${G.BAL.cy}" r="6"/>
   <text class="ins-lc" x="${G.BAL.cx}" y="${G.BAL.cy+52}" text-anchor="middle">LC = 5 g</text>
  </g>`;
  /* power supply: screen, lamp, rocker, timer knob, step pads, heat pad */
  const U=G.PSU,RK=G.ROCKER,KB=G.KNOB,PD=G.PADS,HT=G.HEAT;
  const ka=cal2KnobAngle(b.tSec)*Math.PI/180;
  const kx=KB.cx+Math.sin(ka)*(KB.r-9),ky=KB.cy-Math.cos(ka)*(KB.r-9);
  let knobTicks="";
  for(let tv=CAL2.TMIN;tv<=CAL2.TMAX;tv+=20){
    const a=cal2KnobAngle(tv)*Math.PI/180;
    const x1=KB.cx+Math.sin(a)*(KB.r+5),y1=KB.cy-Math.cos(a)*(KB.r+5),x2=KB.cx+Math.sin(a)*(KB.r+11),y2=KB.cy-Math.cos(a)*(KB.r+11);
    knobTicks+=`<line class="ins-tick" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/><text class="ins-num" x="${(KB.cx+Math.sin(a)*(KB.r+22)).toFixed(1)}" y="${(KB.cy-Math.cos(a)*(KB.r+22)+3.5).toFixed(1)}" text-anchor="middle">${tv}</text>`;
  }
  const psu=`<g id="cal2Psu">
   <rect x="${U.x}" y="${U.y}" width="${U.w}" height="${U.h}" rx="10" fill="url(#cal2PsuG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="${U.x+12}" y="${U.y+12}" width="146" height="48" rx="6" fill="#171f24"/>
   <text x="${U.x+14}" y="${U.y+27}" fill="#dfe7ea" font-size="13" font-weight="700" dir="ltr">P = ${P} W</text>
   <text x="${U.x+14}" y="${U.y+45}" fill="#dfe7ea" font-size="12" dir="ltr">t = ${b.tSec} s</text>
   <text x="${U.x+82}" y="${U.y+45}" fill="${b.T1held!=null?"#7fb069":"#9fb2ba"}" font-size="12" dir="ltr">${b.T1held!=null?("T1 = "+b.T1held+" °C"):("Q = "+(P*b.tSec)+" J")}</text>
   ${lamp}
   <text x="478" y="348" text-anchor="middle" fill="#dfe7ea" font-size="10.5">${T("المصدر","Supply")}</text>
   <rect x="${RK.x}" y="${RK.y}" width="${RK.w}" height="${RK.h}" fill="#ffffff" opacity="0"/>
   <rect x="${RK.x+4}" y="${RK.y+4}" width="${RK.w-8}" height="${RK.h-8}" rx="5" fill="#0f1518" stroke="#5d6b78" stroke-width="1.2"/>
   <g transform="rotate(${b.powerOn?-13:13} ${RK.x+RK.w/2} ${RK.y+RK.h/2})">
     <rect x="${RK.x+8}" y="${RK.y+9}" width="${RK.w-16}" height="${RK.h-18}" rx="3" fill="#46525b" stroke="#10151a" stroke-width="1"/>
     <rect x="${RK.x+10}" y="${RK.y+11}" width="${RK.w-20}" height="4" rx="2" fill="${b.powerOn?"var(--teal)":"#79838a"}"/>
     <rect x="${RK.x+10}" y="${RK.y+RK.h-15}" width="${RK.w-20}" height="4" rx="2" fill="${b.powerOn?"#79838a":"var(--red)"}"/>
   </g>
   <text x="${RK.x+RK.w/2}" y="${RK.y+RK.h+14}" text-anchor="middle" fill="#dfe7ea" font-size="10.5">${b.powerOn?T("يعمل","ON"):T("مطفأ","OFF")}</text>
   ${knobTicks}
   <circle cx="${KB.cx}" cy="${KB.cy}" r="${KB.r}" fill="#2b353d" stroke="#5d6b78" stroke-width="1.6"/>
   <line x1="${KB.cx}" y1="${KB.cy}" x2="${kx.toFixed(1)}" y2="${ky.toFixed(1)}" stroke="#f5c542" stroke-width="3.4" stroke-linecap="round"/>
   <circle cx="${KB.cx}" cy="${KB.cy}" r="5" fill="#5d6b78"/>
   <rect x="${PD.minus.x}" y="${PD.y}" width="${PD.minus.w}" height="${PD.h}" fill="#ffffff" opacity="0"/>
   <rect x="${PD.minus.x}" y="${PD.y}" width="${PD.minus.w}" height="${PD.h}" rx="8" fill="#46525b"/>
   <text x="${PD.minus.x+PD.minus.w/2}" y="${PD.y+29}" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">−</text>
   <rect x="${PD.plus.x}" y="${PD.y}" width="${PD.plus.w}" height="${PD.h}" fill="#ffffff" opacity="0"/>
   <rect x="${PD.plus.x}" y="${PD.y}" width="${PD.plus.w}" height="${PD.h}" rx="8" fill="#46525b"/>
   <text x="${PD.plus.x+PD.plus.w/2}" y="${PD.y+29}" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">+</text>
   <rect x="${HT.x}" y="${HT.y}" width="${HT.w}" height="${HT.h}" fill="#ffffff" opacity="0"/>
   <rect x="${HT.x}" y="${HT.y}" width="${HT.w}" height="${HT.h}" rx="8" fill="${b.heating?"#8a5f06":(b.powerOn&&!b.heated?"#c2501e":"#5d6b78")}"/>
   <text x="${HT.x+HT.w/2}" y="${HT.y+26}" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">${b.heating?T("يسخّن...","Heating..."):(b.heated?T("تم","Done"):T("تسخين","HEAT"))}</text>
  </g>`;
  const selFrame=(()=> {
    if(b.sel==="P")return `<rect x="${RK.x-4}" y="${RK.y-4}" width="${RK.w+8}" height="${RK.h+8}" rx="9" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
    if(b.sel==="K")return `<circle cx="${KB.cx}" cy="${KB.cy}" r="${KB.r+7}" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
    if(b.sel==="H")return `<rect x="${HT.x-4}" y="${HT.y-4}" width="${HT.w+8}" height="${HT.h+8}" rx="10" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
    return `<circle cx="${KB.cx}" cy="${KB.cy}" r="${KB.r+7}" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4"/>`;
  })();
  return `
   <defs>
    <linearGradient id="cal2SteelG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#aeb6bb"/><stop offset=".3" stop-color="#dde3e6"/><stop offset=".58" stop-color="#b4bdc2"/><stop offset="1" stop-color="#868f95"/></linearGradient>
    <linearGradient id="cal2WoodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7850"/><stop offset=".5" stop-color="#86643f"/><stop offset="1" stop-color="#6f5233"/></linearGradient>
    <linearGradient id="cal2LidG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8edef"/><stop offset="1" stop-color="#98a4aa"/></linearGradient>
    <linearGradient id="cal2WaterG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wt}"/><stop offset="1" stop-color="${wb}"/></linearGradient>
    <linearGradient id="cal2PsuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4850"/><stop offset="1" stop-color="#232d34"/></linearGradient>
    <linearGradient id="cal2SampG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tint[0]}"/><stop offset="1" stop-color="${tint[1]}"/></linearGradient>
   </defs>
   <ellipse cx="140" cy="436" rx="120" ry="6" fill="#000" opacity=".10"/>
   <ellipse cx="695" cy="436" rx="90" ry="5" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="430" width="784" height="9"/>
   <rect class="pp-benchfront" x="8" y="439" width="784" height="11"/>
   ${steam}
   <path d="M330 292 C330 210 280 150 150 128" fill="none" stroke="var(--ink)" stroke-width="3"/>
   <rect x="52" y="120" width="160" height="180" rx="7" fill="url(#cal2SteelG)" stroke="var(--ink)" stroke-width="1.5"/>
   <rect x="60" y="138" width="144" height="94" fill="url(#cal2WaterG)"/>
   <ellipse cx="132" cy="138" rx="72" ry="4.5" fill="${wt}"/>
   ${coil}
   <line x1="105" y1="106" x2="105" y2="138" stroke="var(--ink)" stroke-width="3.5"/>
   <rect x="34" y="226" width="196" height="198" rx="4" fill="url(#cal2WoodG)" stroke="var(--ink)" stroke-width="1.5"/>
   <line x1="99" y1="230" x2="99" y2="420" stroke="rgba(0,0,0,.20)" stroke-width="2"/>
   <line x1="165" y1="230" x2="165" y2="420" stroke="rgba(0,0,0,.20)" stroke-width="2"/>
   <rect x="28" y="218" width="208" height="12" rx="4" fill="url(#cal2LidG)" stroke="var(--ink)" stroke-width="1.2"/>
   <circle cx="66" cy="84" r="9" fill="none" stroke="var(--ink)" stroke-width="3"/>
   <line x1="66" y1="93" x2="66" y2="200" stroke="var(--ink)" stroke-width="3"/>
   <rect x="57" y="194" width="18" height="6" rx="2" fill="var(--ink)"/>
   <rect x="44" y="108" width="176" height="12" rx="6" fill="url(#cal2LidG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="616" y="388" width="52" height="34" rx="3" fill="url(#cal2SampG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="616" y="388" width="52" height="7" rx="3" fill="#ffffff" opacity=".25"/>
   ${thermo}${strip}${balance}${psu}${selFrame}`;
}
function sessionRowsOf(session,mat){return session.rows?session.rows.filter(r=>r.mat===mat).length:0;}

/* cal2StageText: the batch standard stage card, exactly three
   short lines (Step / Recorded / Next), composed from the same
   bench state the shipped state line read (current metal, fixed
   heater power, power and run state, and the learner's own rows
   of the current metal). Text composition only. */
function cal2StageText(session,b){
  const mn=LANG==="en"?LAB_MATS[b.mat].en:LAB_MATS[b.mat].ar;
  const rows=(session.rows||[]).filter(r=>r.mat===b.mat);
  const distinct=new Set(rows.map(r=>r.Q)).size;
  const done=distinct>=5;
  const step=session.finished?T("انتهت التجربة وحُفظت نتيجتها","the experiment is finished and its result is saved")
    :done?T("اكتملت طاقات معدن ","the energies are complete for ")+mn+T(" والاستخراج والإنهاء من لوحتهما"," and the extraction and finishing are in their panel")
    :!b.powerOn?T("تشغيل مصدر الطاقة بلمس مفتاحه المتأرجح المرسوم","switching the power supply on by tapping its drawn rocker switch")
    :b.heating?T("السخان يعمل وعمود الترمومتر يصعد إلى الحرارة النهائية","the heater is running and the thermometer column is climbing to the final temperature")
    :b.heated?T("قراءة الكتلة على الميزان والحرارة النهائية على الشريط المكبر ثم تسجيل الصف","reading the mass on the balance and the final temperature on the magnified strip, then recording the row")
    :T("اختيار زمن التسخين بقرص الزمن وتشغيل السخان لعينة ","choosing the heating time with the time knob and running the heater for the ")+mn+T(""," sample");
  const rec=T("سجّلت: صفوف معدن ","Recorded: rows for ")+mn+" "+rows.length
    +T(" · طاقات مختلفة "," · different energies ")+distinct+T(" من 5"," of 5")
    +T(" · قدرة السخان الثابتة "," · fixed heater power ")+"P = "+CAL2.P+" W"
    +T(" · زمن التسخين الواقف "," · standing heating time ")+b.tSec+" s";
  const next=session.finished?T("راجع جدولك ورسمك واستخراجك من لوحتيهما","review your table, graph and extraction from their panels")
    :done?T("افتح لوحة الرسم والاستخراج واقرأ الحرارة النوعية c من ميل خطك واضغط زر الإنهاء فيها","open the graph and extraction panel, read the specific heat c from the slope of your line, and press the finish button in it")
    :!b.powerOn?T("المس مفتاح المصدر المتأرجح حتى تضيء لمبته، فما دام مطفأ لا يعمل قرص الزمن ولا السخان ولا التسجيل","tap the rocker switch of the supply until its lamp lights, for while it is off the time knob, the heater and recording do not work")
    :b.heating?T("انتظر حتى يستقر عمود الترمومتر عند الحرارة النهائية","wait until the thermometer column settles at the final temperature")
    :b.heated?T("اضغط تسجيل الصف، ولا يُسجَّل صف بارتفاع حرارة أقل من 15 درجة","press Record row, and no row is recorded with a temperature rise below 15 degrees")
    :T("اقرأ الكتلة والحرارة الابتدائية، واختر زمنًا مختلفًا عن أزمنتك المسجلة طويلًا بما يكفي لارتفاع 15 درجة على الأقل، ثم المس وسادة التسخين. الناقص: ","read the mass and the initial temperature, choose a time different from your recorded times and long enough for a rise of at least 15 degrees, then tap the heater pad. Still missing: ")+(6-distinct)+T(" طاقات مختلفة"," different energies");
  return T("الخطوة: ","Step: ")+step+"\n"+rec+"\n"+T("التالي: ","Next: ")+next;
}
function buildCal2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench,P=CAL2.P;
  if(b.powerOn===undefined)b.powerOn=false;
  if(b.tSec==null)b.tSec=120;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="K";
  if(b.runT2===undefined)b.runT2=null;
  if(b.T1held===undefined)b.T1held=null;
  if(!b.massG)newCal2Sample(session);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cal2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="cal2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة الحرارة النوعية: بدّل المعادن من قائمة العينات في الدوك، والمس مفتاح مصدر الطاقة لتشغيله، وأدر قرص زمن التسخين بسحبه دائريًا أو بوسادتي الخطوة، والمس وسادة تشغيل السخان، والأسهم تنقّل الاختيار بين التحكمات","The specific heat workspace: switch metals from the dock sample popover, tap the power supply rocker to switch it on, turn the heating time knob by dragging it round or with its step pads, tap the Run heater pad, and the arrow keys move the selection between the controls")}"><svg id="cal2Svg" viewBox="0 0 ${CAL2.GEO.W} ${CAL2.GEO.H}" role="img" aria-label="${T("منصة كالوريمتر واقعية: صندوق عازل وسخان غاطس وترمومتر مرسوم بمقياس مكبر وميزان قرصي مرسوم ومصدر طاقة بقرص زمن ووسادة تسخين","A realistic calorimeter bench: an insulating box, an immersion heater, a drawn thermometer with a magnified scale, a drawn dial balance, and a power supply with a time knob and a heater pad")}"></svg></div>
   <div id="cal2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="cal2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cal2Rec" style="flex:1;min-height:52px">${T("تسجيل الصف","Record row")}</button>
     <button type="button" class="btn ghost" id="cal2New" style="min-height:52px">${T("تشغيل جديد","New run")}</button>
   </div>
   <p class="small lab-hint" id="cal2Hint"></p>
   <div id="cal2TblPanel" style="display:none"></div>
   <div id="cal2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cal2Hint");
  const svg=q("#cal2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=cal2SceneInner(session);
    const st=q("#cal2State");
    if(st)st.textContent=cal2StageText(session,b);
    const rd=q("#cal2Read");
    if(rd){
      if(!b.powerOn)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("مصدر الطاقة مطفأ: لمبته مطفأة وقرص الزمن ووسادة السخان لا يعملان والتسجيل متوقف. شغّله بلمس مفتاحه المتأرجح المرسوم على واجهته.","The power supply is off: its lamp is dark, the time knob and the heater pad do not work, and recording is paused. Switch it on by tapping its drawn rocker switch on its front.")}</p>`;
      else if(b.heating)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("السخان يعمل: راقب عمود الترمومتر وهو يصعد حتى يستقر عند الحرارة النهائية.","The heater is running: watch the thermometer column climb until it settles at the final temperature.")}</p>`;
      else if(b.heated)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("انتهى التسخين: اقرأ الكتلة عند إبرة الميزان القرصي المرسوم، والحرارة النهائية عند قمة عمود الترمومتر على شريطه المكبر، ثم اضغط «تسجيل الصف» فتُختم القيم الواقفة نفسها مع الحرارة الابتدائية المحفوظة على شاشة المصدر.","Heating is done: read the mass at the needle of the drawn dial balance, and the final temperature at the top of the thermometer column on its magnified strip, then press Record row and the standing values themselves will be stamped, together with the initial temperature held on the supply screen.")}</p>`;
      else rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("اقرأ كتلة العينة عند إبرة الميزان وحرارتها الابتدائية على الترمومتر، واختر زمن التسخين بقرص الزمن المرسوم (أو وسادتي خطوته)، ثم المس وسادة «تشغيل السخان».","Read the sample mass at the balance needle and its initial temperature on the thermometer, choose a heating time with the drawn time knob (or its two step pads), then tap the Run heater pad.")}</p>`;
    }
    const tb=q("#cal2TblBtn");if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
  };
  const paint=()=>{paintScene();paintCal2Data(session);};
  session._cal2Paint=paint;
  const fitSample=ix=>{
    const keys=Object.keys(LAB_MATS);
    if(b.heating||keys[ix]===b.mat)return;
    b.mat=keys[ix];newCal2Sample(session);paint();
    hint.textContent=T("ركّبت عينة «","You fitted the sample «")+(LANG==="en"?LAB_MATS[b.mat].en:LAB_MATS[b.mat].ar)+T("»: كتلتها على الميزان كما وُلّدت أول مرة، وصفوف كل معدن محفوظة في جدوله ولا تتداخل أبدًا.","»: its mass is on the balance exactly as first generated, and every metal's rows are kept in its own table and never mix.");
  };
  session._orbFitSample=fitSample;
  session._orbMenuControls=()=>{
    const rows=(session.rows||[]).filter(r=>r.mat===b.mat);
    const distinct=new Set(rows.map(r=>r.Q)).size;
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[{label:T("مصدر الطاقة","Power supply"),sub:b.powerOn?T("يعمل","ON"):T("مطفأ","OFF"),on:!!b.powerOn}],
       pick:()=>{if(!session.finished)togglePower();}},
      {title:T("محطات زمن التسخين","Heating time stations"),
       options:[60,90,120,150,180].map(tv=>({label:"t = "+tv+" s",
         sub:tv===b.tSec?T("القرص هنا الآن","Knob here now")
           :(rows.some(r=>r.t===tv)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:tv===b.tSec})),
       pick:i=>{if(!session.finished&&b.powerOn)setTSec([60,90,120,150,180][i]);}},
      {title:T("المعدن قيد القياس","Metal in use"),
       lines:[(LANG==="en"?LAB_MATS[b.mat].en:LAB_MATS[b.mat].ar)+" · m = "+(b.massG/1000).toFixed(3)+" kg",
         T("طاقات مختلفة ","Different energies ")+distinct+"/5"]}
    ];
  };
  const setTSec=v=>{b.tSec=Math.max(CAL2.TMIN,Math.min(CAL2.TMAX,Math.round(v/CAL2.TSTEP)*CAL2.TSTEP));paintScene();};
  const togglePower=()=>{
    b.powerOn=!b.powerOn;
    if(!b.powerOn&&b.heating)b.heating=false;
    paintScene();
    hint.textContent=b.powerOn?T("شُغّل مصدر الطاقة: أضاءت لمبته، ويمكنك الآن ضبط زمن التسخين بالقرص وتشغيل السخان وتسجيل الصفوف.","The power supply is on: its lamp is lit, and you can now set the heating time with the knob, run the heater and record rows."):T("أُطفئ مصدر الطاقة: توقف التسخين وثبتت حرارة العينة حيث هي، والتسجيل متوقف حتى تشغّله من جديد.","The power supply is off: heating has stopped, the sample temperature holds where it is, and recording is paused until you switch it on again.");
  };
  const startHeat=()=>{
    if(!b.powerOn){hint.textContent=T("مصدر الطاقة مطفأ: شغّله أولًا بلمس مفتاحه المتأرجح المرسوم على واجهة المصدر.","The power supply is off: switch it on first by tapping the drawn rocker switch on the front of the supply.");return;}
    if(b.heated||b.heating)return;
    if(b.runT2==null){
      b.tUsed=b.tSec;
      const Q=P*b.tUsed,dTtrue=Q/((b.massG/1000)*LAB_MATS[b.mat].c)
        *(1+((typeof orbScatter==="function")?orbScatter("cal3:"+b.mat+":"+b.tUsed,0.012):0));
      b.runT2=b.T1+Math.max(1,Math.round(dTtrue));
      b.T1held=Math.round(b.dispT);
    }
    b.heating=true;paintScene();
    const t0=performance.now(),from=b.dispT,to=b.runT2;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(!b.powerOn){b.heating=false;paintScene();return;}
      const p=Math.min(1,(now-t0)/1100);
      b.dispT=from+(to-from)*p;
      paintScene();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{b.heating=false;b.heated=true;b.dispT=to;paintScene();}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cal2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cal2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through the
     letterbox aware transform, so the repaints (which replace
     only the inner content) never drop a tap. Every tap acts at
     pointerdown itself. Hit areas cover the whole drawing of
     each control: the whole rocker, the whole knob disc, each
     whole step pad, the whole heater pad and each whole tray
     cell. The knob drag is tracked by its pointer id and ends
     only at pointerup or pointercancel for that same id: a
     move that reports buttons = 0 never cancels it. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/CAL2.GEO.W,r.height/CAL2.GEO.H);
    const ox=(r.width-CAL2.GEO.W*sc)/2,oy=(r.height-CAL2.GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  let drag=null;
  const knobSet=p=>{
    let a=Math.atan2(p.x-CAL2.GEO.KNOB.cx,-(p.y-CAL2.GEO.KNOB.cy))*180/Math.PI;
    a=Math.max(-135,Math.min(135,a));
    setTSec(CAL2.TMIN+(a+135)/270*(CAL2.TMAX-CAL2.TMIN));
  };
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished||drag)return;
      const p=svgPt(e),G=CAL2.GEO,RK=G.ROCKER,KB=G.KNOB,PD=G.PADS,HT=G.HEAT;
      if(p.x>=RK.x&&p.x<=RK.x+RK.w&&p.y>=RK.y&&p.y<=RK.y+RK.h){b.sel="P";togglePower();return;}
      const dk=Math.hypot(p.x-KB.cx,p.y-KB.cy);
      if(dk<=KB.r+12){
        if(!b.powerOn){hint.textContent=T("مصدر الطاقة مطفأ: شغّله أولًا بلمس مفتاحه المتأرجح، فقرص الزمن لا يعمل والمصدر مطفأ.","The power supply is off: switch it on first by tapping its rocker, for the time knob does not work while the supply is off.");return;}
        /* The knob turns incrementally from the grab point
           (Round 5 drag audit): the same 270 degree sweep and the
           same 5 s grid through setTSec, but grabbing it away from
           its pointer never snaps the time. */
        b.sel="K";drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,startT:b.tSec};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();return;
      }
      if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){b.sel="K";if(b.powerOn)setTSec(b.tSec-CAL2.TSTEP);return;}
      if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){b.sel="K";if(b.powerOn)setTSec(b.tSec+CAL2.TSTEP);return;}
      if(p.x>=HT.x&&p.x<=HT.x+HT.w&&p.y>=HT.y&&p.y<=HT.y+HT.h){b.sel="H";startHeat();return;}
    });
    /* The knob math, factored out so the release point can be run
       through it at pointerup (Round 5 drag audit). */
    const applyKnob=p=>{
      const KB=CAL2.GEO.KNOB;
      const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
      let d=a-drag.last;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      setTSec(drag.startT+drag.acc*(CAL2.TMAX-CAL2.TMIN)/270);
    };
    svg.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      applyKnob(svgPt(e));
    });
    const endDrag=e=>{
      if(drag&&e.pointerId===drag.id){
        if(e.type==="pointerup"){const p=svgPt(e);if(p)applyKnob(p);}
        drag=null;paintScene();
      }
    };
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
  }
  const sceneBox=q("#cal2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["P","K","H"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=2;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="K"){if(b.powerOn)setTSec(b.tSec+d*CAL2.TSTEP);}
      else if(b.sel==="P")togglePower();
      else if(b.sel==="H")startHeat();
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="P")togglePower();
      else if(b.sel==="H")startHeat();
    }
  });
  q("#cal2New").onclick=()=>{
    if(session.finished||b.heating)return;
    newCal2Sample(session);paint();
    hint.textContent=T("تشغيل جديد جاهز: العينة نفسها بردت إلى حرارة ابتدائية جديدة، وكتلتها كما هي.","A new run is ready: the same sample has cooled to a fresh initial temperature, with its mass unchanged.");
  };
  q("#cal2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.powerOn){hint.textContent=T("مصدر الطاقة مطفأ: شغّله أولًا بلمس مفتاحه المتأرجح المرسوم، فما دام مطفأ لا تسخن العينة ولا يمكن تسجيل أي صف.","The power supply is off: switch it on first by tapping its drawn rocker switch, because while it is off the sample does not heat and no row can be recorded.");return;}
    if(b.heating){hint.textContent=T("انتظر حتى ينتهي التسخين ويستقر الترمومتر.","Wait until the heating finishes and the thermometer settles.");return;}
    if(!b.heated){hint.textContent=T("شغّل السخان أولًا من وسادته المرسومة وانتظر الحرارة النهائية، ثم سجّل الصف.","Run the heater first from its drawn pad and wait for the final temperature, then record the row.");return;}
    const mTrue=b.massG,t1True=b.T1held,t2True=Math.round(b.dispT);
    typeRec([
      {title:"Sample mass m",unit:"g",min:1,max:500,_true:mTrue,
       hint:T("اقرأ كتلة العينة عند إبرة الميزان القرصي واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the sample mass at the dial balance needle and type it yourself; recorded as typed.")},
      {title:"Initial temperature T1",unit:"°C",min:0,max:110,_true:t1True,
       hint:T("اقرأ الحرارة الابتدائية المحفوظة على شاشة المصدر واكتبها بنفسك.","Read the held initial temperature on the supply display and type it yourself.")},
      {title:"Final temperature T2",unit:"°C",min:0,max:110,_true:t2True,
       hint:T("اقرأ الحرارة النهائية عند قمة عمود الترمومتر على الشريط المكبر واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the final temperature at the top of the thermometer column on the magnified strip and type it yourself; recorded as typed.")}],
    function(vals){
    const mG=vals[0],t1=vals[1],t2=vals[2],dT=t2-t1;
    if(dT<=0){hint.textContent=T("قراءة مستحيلة: الحرارة النهائية التي كتبتها ليست أعلى من الابتدائية والسخان سلّم طاقة للعينة. اقرأ الترمومتر وشاشة المصدر واكتب القيمتين الحقيقيتين.","Impossible reading: the final temperature you typed is not above the initial one, yet the heater delivered energy to the sample. Read the thermometer and the supply display and type the true values.");return;}
    const Q=P*b.tUsed;
    session.rows.push({mat:b.mat,m:mG/1000,t:b.tUsed,Q:Q,dT:dT});
    const runMat=b.mat;
    newCal2Sample(session);paint();
    const dn=new Set(session.rows.filter(r=>r.mat===runMat).map(r=>r.Q)).size;
    const mn2=LANG==="en"?LAB_MATS[runMat].en:LAB_MATS[runMat].ar;
    hint.textContent=T("سُجّل الصف في الجدول بالقيم التي كتبتها بنفسك، والعينة نفسها جاهزة لتشغيل جديد. غيّر زمن التسخين بقرص الزمن وكرّر القياس على المعدن نفسه: عندك الآن ","Row recorded in the table with the values you typed yourself, and the same sample is ready for a new run. Change the heating time with the time knob and measure again on the same metal: you now have ")+dn+T(" من ٦ طاقات مختلفة لمعدن "," of 6 different energies for ")+mn2+".";
    });
  };
  paint();
}
function paintCal2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cal2TblPanel"),pD=stage.querySelector("#cal2Data");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  let th=`<p class="small" style="margin:8px 0 0">${T("كل صف من كتلة وحرارتين كتبتها بنفسك من الميزان والترمومتر وشاشة المصدر، وزمن التسخين من قرص الزمن المضبوط، وصفوف كل معدن محفوظة وإكمال معدن واحد يكفي، والاستخراج بعد ست طاقات مختلفة.","Every row is the mass and two temperatures you typed yourself from the balance, thermometer and supply display, with the heating time from the set time knob; every metal's rows are kept, completing one metal is enough, and extraction opens after six different energies.")}</p>`;
  {
    th+=`<table class="tt"><thead><tr><th>${T("المعدن","Metal")}</th><th>${T("الكتلة m (كجم)","Mass m (kg)")}</th><th>${T("زمن التسخين t (ث)","Heating time t (s)")}</th><th>${T("الطاقة Q (جول)","Energy Q (J)")}</th><th>${T("ارتفاع الحرارة ΔT (K)","Rise ΔT (K)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_MATS[r.mat].en:LAB_MATS[r.mat].ar}</td><td dir="ltr">${r.m.toFixed(3)}</td><td dir="ltr">${r.t}</td><td dir="ltr">${r.Q}</td><td dir="ltr">${r.dT.toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcal2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delcal2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.delcal2,1);if(session._cal2Paint)session._cal2Paint();});
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج: الحرارة النوعية من مقلوب ميل خط الارتفاع ضد الطاقة","Graph and extraction: the specific heat from the reciprocal of the slope of the rise against energy")}</h3>`;
  const mats=Object.keys(LAB_MATS).filter(mk=>rows.some(r=>r.mat===mk));
  if(!mats.length){
    out+=labPlot12([],{prefix:"cal2G",aria:T("رسم ارتفاع الحرارة مقابل الطاقة من قياساتك","Graph of the temperature rise against energy from your rows"),xTitle:T("الطاقة Q (جول)","Energy Q (J)"),yTitle:T("ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)"),xMin:0,yMin:0,xMax:4800,yMax:60,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ست طاقات مختلفة لمعدن واحد: شغّل مصدر الطاقة واختر زمنًا وسخّن وسجّل، وتظهر نقاطك على الرسم مع كل قياس.","The extraction opens after six different energies for one metal: switch the supply on, choose a time, heat and record, and your points appear on the graph with every run.")}</p>`;
    pD.innerHTML=out;return;
  }
  if(!b.xMat||mats.indexOf(b.xMat)<0){
    let best=mats[0],bn=0;
    mats.forEach(mk=>{const c=rows.filter(r=>r.mat===mk).length;if(c>bn){bn=c;best=mk;}});
    b.xMat=best;
  }
  out+=`<div class="lab-matrow" id="cal2XMats">${mats.map(mk=>`<button type="button" class="lab-chip${mk===b.xMat?" on":""}" data-xmat2="${mk}">${LANG==="en"?LAB_MATS[mk].en:LAB_MATS[mk].ar} (${rows.filter(r=>r.mat===mk).length})</button>`).join("")}</div>`;
  const rs=rows.filter(r=>r.mat===b.xMat);
  const distinct=new Set(rs.map(r=>r.Q)).size;
  const mn=LANG==="en"?LAB_MATS[b.xMat].en:LAB_MATS[b.xMat].ar;
  if(distinct<6){
    out+=labPlot12(rs.map(r=>({x:r.Q,y:r.dT})),{prefix:"cal2G",aria:T("رسم ارتفاع الحرارة مقابل الطاقة من قياساتك","Graph of the temperature rise against energy from your rows"),xTitle:T("الطاقة Q (جول)","Energy Q (J)"),yTitle:T("ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)"),xMin:0,yMin:0,xMax:4800,yMax:60,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:8px 0 0">${T("سجّل ٦ تشغيلات على الأقل لمعدن واحد بطاقات مختلفة (أزمنة تسخين مختلفة) لفتح الرسم والاستخراج. معدنك المختار «","Record at least 6 runs for one metal at different energies (different heating times) to unlock the graph and extraction. Your selected metal «")}${mn}${T("» له الآن ","» currently has ")}${distinct}${T(" من ٦ طاقات مختلفة."," of 6 different energies.")}</p>`;
    pD.innerHTML=out;
    pD.querySelectorAll("button[data-xmat2]").forEach(x=>x.onclick=()=>{b.xMat=x.dataset.xmat2;paintCal2Data(session);});
    return;
  }
  /* Through-origin least squares, the shipped fit: slope =
     sum(Q dT) / sum(Q^2), because no energy means no rise. */
  let sxx=0,sxy=0;rs.forEach(r=>{sxx+=r.Q*r.Q;sxy+=r.Q*r.dT;});
  const slope=sxx?sxy/sxx:0;
  if(!(slope>0)){
    out+=`<p class="small" style="margin:8px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pD.innerHTML=out;
    pD.querySelectorAll("button[data-xmat2]").forEach(x=>x.onclick=()=>{b.xMat=x.dataset.xmat2;paintCal2Data(session);});
    return;
  }
  const mCount={};rs.forEach(r=>{const k=r.m.toFixed(3);mCount[k]=(mCount[k]||0)+1;});
  let mMode=rs[0].m,mBn=0;Object.keys(mCount).forEach(k=>{if(mCount[k]>mBn){mBn=mCount[k];mMode=parseFloat(k);}});
  const cVal=1/(mMode*slope),acc=LAB_MATS[b.xMat].c;
  const pctErr=Math.abs(cVal-acc)/acc*100;
  const score=orbGradeB(pctErr);
  out+=labPlot12(rs.map(r=>({x:r.Q,y:r.dT})),{prefix:"cal2G",aria:T("رسم ارتفاع الحرارة مقابل الطاقة مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of temperature rise against energy with a best fit line through the origin"),xTitle:T("الطاقة Q (جول)","Energy Q (J)"),yTitle:T("ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)"),xMin:0,yMin:0,xMax:4800,yMax:60,fit:{slope:slope,inter:0},xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">ΔT = ${slope.toFixed(5)} · Q</p>`;
  let qMin=Infinity,qMax=0;rs.forEach(r=>{qMin=Math.min(qMin,r.Q);qMax=Math.max(qMax,r.Q);});
  const qSpan=qMax-qMin,dRise=slope*qSpan;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("كتلة عينتك m","Mass of your sample m")}</span><b dir="ltr">${mMode.toFixed(3)} kg</b></div>
   <div class="lab-xrow"><span>${T("تغيّر ارتفاع الحرارة على مدى طاقاتك Δ(ΔT)","Change of the temperature rise across your energies, Δ(ΔT)")}</span><b dir="ltr">${dRise.toFixed(2)} K</b></div>
   <div class="lab-xrow"><span>${T("مدى الطاقة لتشغيلاتك ΔQ","Energy span of your runs, ΔQ")}</span><b dir="ltr">${qSpan} J</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δ(ΔT) ÷ ΔQ","Slope of the best fit line = Δ(ΔT) ÷ ΔQ")}</span><b dir="ltr">slope = ${dRise.toFixed(2)} ÷ ${qSpan} = ${slope.toFixed(5)} K/J</b></div>
   <div class="lab-xrow"><span>${T("الحرارة النوعية c التي استخرجتها","Your extracted specific heat c")}</span><b dir="ltr">${cVal.toFixed(0)} J/(kg·K)</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">c = 1 / (m × slope)</p>
   <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc} J/(kg·K)</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>
  <button class="btn primary block" id="cal2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  pD.querySelectorAll("button[data-xmat2]").forEach(x=>x.onclick=()=>{b.xMat=x.dataset.xmat2;paintCal2Data(session);});
  const fb=pD.querySelector("#cal2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:3,rows:rs.map(r=>[r.mat,+r.m.toFixed(3),r.t,r.Q,r.dT]),meta:{mat:b.xMat,slope:+slope.toFixed(5),cExt:+cVal.toFixed(0),cAcc:acc},result:{sym:"c",value:+cVal.toFixed(0),unit:"J/(kg·K)",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "رسمت ارتفاع الحرارة ΔT مقابل الطاقة Q من تشغيلاتك أنت على عينة "+mn+"، فجاء ميل خط أفضل مطابقة المار بنقطة الأصل "+slope.toFixed(5)+" K/J. ولأن الميل يساوي ١ ÷ (m × c) وكتلة عينتك "+mMode.toFixed(3)+" كجم، استخرجت c مساوية "+cVal.toFixed(0)+" جول/(كجم·K)، مقابل القيمة المقبولة "+acc+" جول/(كجم·K)، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. أكبر مصادر الخطأ هنا هما قراءة الترمومتر ذات التدريج الواحد وفقد جزء من الحرارة إلى الوسط المحيط أثناء التسخين، وتوزيع تشغيلاتك على طاقات مختلفة هو ما جعل الميل المستخرج من خطك دقيقًا.",
      "You plotted the temperature rise ΔT against the energy Q from your own runs on the "+mn+" sample, and the slope of the best fit line through the origin came out as "+slope.toFixed(5)+" K/J. Because the slope equals 1 / (m × c) and your sample mass is "+mMode.toFixed(3)+" kg, you extracted c as "+cVal.toFixed(0)+" J/(kg·K), against the accepted value of "+acc+" J/(kg·K), a percentage error of "+pctErr.toFixed(1)+"%. The largest error sources here are the one-degree graduations of the thermometer and heat lost to the surroundings during heating, and spreading your runs over different energies is what made the slope extracted from your line accurate.");
    completeExp(session.exp,score,explain);
    if(session._cal2Paint)session._cal2Paint();
  };
}

/* ---------- Exp 3 extraction, calc and gate mirrors ----------
   Pure views over the session state, mirroring paintCal2Data
   and the shipped record handler exactly (same rows of the
   extraction metal, same distinct-energy gate, same
   through-origin fit, same modal mass, accepted value, error
   and score arithmetic, same gate order in the record
   handler), for the workspace rail, the Orbi guidance strip,
   the sound block and tests. They name gates and state only:
   the specific heat of a metal appears only inside extract
   once that metal's gate is open, where the bench's own
   extraction already reveals it, and calc carries only the
   stated heater power, the standing knob time, balance mass
   and thermometer temperature the scene itself displays, the
   metal names, the learner's own row counts and gate
   booleans, mirroring the missing list the bench itself
   prints. */
function cal2XMatOf(session){
  const rows=session.rows||[],b=session.bench;
  const mats=Object.keys(LAB_MATS).filter(mk=>rows.some(r=>r.mat===mk));
  if(!mats.length)return null;
  if(b.xMat&&mats.indexOf(b.xMat)>=0)return b.xMat;
  let best=mats[0],bn=0;
  mats.forEach(mk=>{const c=rows.filter(r=>r.mat===mk).length;if(c>bn){bn=c;best=mk;}});
  return best;
}
function cal2ExtractBench(session){
  const rows=session.rows||[],xMat=cal2XMatOf(session);
  const rs=xMat?rows.filter(r=>r.mat===xMat):[];
  const distinct=new Set(rs.map(r=>r.Q)).size;
  const base={ok:false,xMat:xMat,n:rs.length,distinct:distinct,total:rows.length};
  if(!xMat||distinct<6)return base;
  let sxx=0,sxy=0;rs.forEach(r=>{sxx+=r.Q*r.Q;sxy+=r.Q*r.dT;});
  const slope=sxx?sxy/sxx:0;
  if(!(slope>0))return base;
  const mCount={};rs.forEach(r=>{const k=r.m.toFixed(3);mCount[k]=(mCount[k]||0)+1;});
  let mMode=rs[0].m,mBn=0;Object.keys(mCount).forEach(k=>{if(mCount[k]>mBn){mBn=mCount[k];mMode=parseFloat(k);}});
  const cVal=1/(mMode*slope),acc=LAB_MATS[xMat].c;
  const pctErr=Math.abs(cVal-acc)/acc*100;
  const score=orbGradeB(pctErr);
  let qMin=Infinity,qMax=0;rs.forEach(r=>{qMin=Math.min(qMin,r.Q);qMax=Math.max(qMax,r.Q);});
  return {ok:true,xMat:xMat,n:rs.length,distinct:distinct,total:rows.length,
    slope:slope,mMode:mMode,c:cVal,cAcc:acc,pctErr:pctErr,score:score,
    qSpan:qMax-qMin,dRise:slope*(qMax-qMin)};
}
function cal2CalcOf(session){
  const b=session.bench,rows=session.rows||[];
  const ex=cal2ExtractBench(session);
  const cur=rows.filter(r=>r.mat===b.mat);
  return {mat:b.mat,xMat:ex.xMat,powerOn:!!b.powerOn,heating:!!b.heating,
    heated:!!b.heated,tSec:b.tSec,massG:b.massG,dispT:b.dispT,
    T1held:(b.T1held==null?null:b.T1held),
    n:cur.length,distinct:new Set(cur.map(r=>r.Q)).size,total:rows.length,
    perMetal:Object.keys(LAB_MATS).map(function(k){
      const r=rows.filter(x=>x.mat===k);
      const d=new Set(r.map(x=>x.Q)).size;
      return {key:k,ar:LAB_MATS[k].ar,en:LAB_MATS[k].en,
        n:r.length,distinct:d,gateOk:d>=6,current:k===b.mat};
    }),
    complete:ex.ok,ok:ex.ok,c:ex.ok?ex.c:null,
    slope:ex.ok?ex.slope:null,score:ex.ok?ex.score:null};
}
/* The shipped record gate, pure: it mirrors what a press of
   the record button does at the bench's current state, in the
   handler's own order, and returns the name of the gate that
   would refuse it (or null when the press lands). */
function cal2GateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.powerOn)return "powerOff";
  if(b.heating)return "heating";
  if(!b.heated)return "notHeated";
  const dT=Math.round(b.dispT)-b.T1held;
  if(dT<1)return "riseTooSmall";
  return null;
}

/* ---------- Exp 3 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[3]=buildCal2Bench;
window.ORB_LAB_3={meta:{id:3,engine:"1.0"},
  mount:function(session){return buildCal2Bench(session);},
  paintData:function(session){return paintCal2Data(session);},
  extract:cal2ExtractBench,calc:cal2CalcOf,gateKey:cal2GateKey};
