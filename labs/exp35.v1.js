/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 35 (the Franck-Hertz
   experiment. The learner fits one of three mercury tube samples,
   peak current scales 9, 11 and 13 uA stated on the tray, each
   with a hidden contact voltage that shifts all its peaks
   together, switches the bench power at the accelerating supply
   rocker and the oven heater by tapping the oven body, sets the
   accelerating voltage by hand on its 0.1 V grid from 0 to 15 V
   and reads it on the ranged voltmeter, and records the standing
   collector current on the digital panel at each step. At least
   14 points spanning two marked current peaks with a real dip
   between them unlock the graph of current against voltage: the
   mean spacing between successive peaks, marked from the
   learner's own rows, is the excitation energy in electron
   volts, and completing any one sample satisfies the goal).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, model,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the first
   time a learner enters Experiment 35; it is cached by the
   browser after that first load. The single deliberate
   difference from the inline original is text composition only:
   the bench state line (#fhState) is composed as the batch
   standard three short lines (Step / Recorded / Next) by the new
   fhStageText, every value still read from the same bench state.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[35] = buildFhBench) and publishes
   window.ORB_LAB_35 = { meta: { id: 35, engine: "1.0" }, mount,
   paintData, extract, calc, gateKey } for the loader and for
   tests.

   What stays in index.html on purpose, mirroring the Exp 34
   split: the LAB_DEFS[35] descriptor, with its init and
   instructions (platform registry data; its init runs only
   through startBenchLab, which the loader wraps, so this
   module's functions exist by the time the bench is built), the
   theory, quiz and numeric content for experiment 35, and the
   fs35 workspace shell, prep contract and prediction, free play,
   sound and Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards.
   Shared primitives that stay in the shell and are named here:
   peNest (the instrument nesting helper, also called by the
   benches of Experiments 33, 34 and others, so it stays inline),
   the standing-rule helper b15DarkPanel and the kit
   voltmeterR, and the platform helpers T, AR, ri, b14Screw,
   feedbackBox, typesetInlineTex, renderLabInstructions and
   completeExp. No other fh helper is called directly by any
   other experiment's bench.
   ===================================================================== */
"use strict";
/* ============================================================
   EXP 35: THE FRANCK-HERTZ EXPERIMENT
   A mercury vapour tube on a safe stylized model. The
   collector current follows I0 times a saturating rise times
   a cosine modulation of period E0 = 4.9 V in the effective
   voltage V - Vc, so the current peaks repeat every 4.9 V
   and the dips sit between them. The session draws a peak
   current scale I0 and a contact offset Vc, both hidden;
   the peaks sit at Vc + n times 4.9 V, so the first peak
   alone is NOT the excitation energy (it would err by
   4.1 to 12.2 percent over the Vc set); the SPACING of
   the peaks, which is what the learner extracts, cancels
   the offset and is 4.9 V whatever the session drew, and
   the bench states this openly in its extraction text.
   PERFECTION PASS (2026-12-01): the scene is rebuilt to
   the high-detail standard (the tube inside its oven
   housing with a window, vents, screws and a heater coil,
   a detailed cathode, grid mesh and collector, and an
   accelerating supply whose knob follows the set voltage),
   and the oven heater is a real control in the pattern of
   Experiment 34's gun heater: its state b.heat lives in
   the bench state and survives repaints, the vapour
   density factor fhHeatF (1 hot, 0.05 cold) multiplies
   the model current from the single source fhI, so with
   the oven cold the panel current collapses to a few
   percent, the scene shows the cold oven and thin vapour,
   and recording is refused with bilingual guidance,
   because peaks cannot be located on a collapsed curve.
   RE-AUDIT on the final basis (all 9 sessions of I0 in
   9, 11, 13 uA by Vc in 0.2, 0.4, 0.6 V, perfect readings
   at the real granularity: voltage the supply setting on
   its stated 0.1 V grid, current the panel value at
   0.01 uA): uniform sweeps at 0.5, 0.25, 0.2 and 0.1 V
   steps to 12 and 15 V, phase-shifted grids at steps up
   to 1.05 V, partial-scan windows holding two peaks, a
   mixed survey-plus-fine strategy, 60,000 random subsets
   of the survey and fine grids and a hill-climbing
   adversary: the worst extracted spacing error is
   1.21 percent (a 57 percent subset of the 0.5 V grid,
   I0 13, Vc 0.4, spacing 4.959 V); the worst single
   marked peak position error is 0.6 percent; the worst
   per-row current deviation from the 0.01 uA rounding is
   1.19 percent, at the smallest currents near 0.4 uA.
   Sparse sets that cannot mark two peaks honestly keep
   the extraction locked with guidance, and every session
   can still complete on the stated survey. Displayed
   equals stored equals scored: the recorded voltage is
   the supply setting itself (the slider, the voltmeter
   needle position and the row all read the one value
   b.Vset), and the recorded current is fhIDisp, the
   panel's own rounded value. The bench text no longer
   claims the voltage is read off the analog voltmeter:
   on the 15 V range that meter's least count is 0.5 V,
   so it confirms the setting coarsely, while on the 3 V
   range (least count 0.1 V) every set step sits exactly
   on a minor tick. Recording is refused while the set
   voltage is above the selected voltmeter range, in the
   pattern of Experiment 34, since a pinned needle is
   not a reading. Instrument spans: current panel 0 to
   20 uA against a 13 uA session maximum, voltmeter 15 V
   range covering the full 0 to 15 V sweep.
   ============================================================ */
const LAB_FH={E0:4.9,I0set:[9,11,13],VcSet:[0.2,0.4,0.6]};
/* The oven heater factor, from the single bench source:
   the vapour density, and with it the whole curve, follows
   the heater state. Hot the factor is 1 and the model is
   exactly the shipped one; cold it is 0.05, so the curve
   collapses and no peak can be located. The panel, the
   scene and every recorded row all read fhI, so what is
   displayed is always what is used. */
function fhHeatF(b){return b.heat===false?0.05:1;}
function fhI(b,V){
  if(!b.power)return 0;
  const w=V-b.Vc;if(w<=0)return 0;
  const G=w>=3.2?1:w/3.2;
  const M=0.68+0.32*Math.cos(2*Math.PI*w/LAB_FH.E0);
  return b.I0*G*M*fhHeatF(b);
}
function fhIDisp(b){return Math.round(fhI(b,b.Vset)*100)/100;}
/* ============================================================
   EXP 35 REBUILT to the flagship realistic bench paradigm in
   Modern Physics Round M2, in the pattern of Experiments 33
   and 34: one unified workspace whose only contents are the
   apparatus scene and a slim toolbar (the readings table
   behind its button, with the row count on the button, and
   one record button). The graph and the extraction sit below
   the workspace and update on their own. Direct manipulation
   only: the accelerating voltage is set by dragging the
   supply knob in a circle in the scene on its shipped 0.1 V
   grid, the oven heater is switched by tapping the oven body,
   the power by tapping the rocker on the supply, and the
   voltmeter range by tapping the voltmeter body; there are
   no sliders and no typed readings anywhere. PARADIGM
   CHANGES, declared: (1) the shipped slider control of the
   accelerating voltage becomes a circular drag of the drawn
   knob on the same 0.1 V grid, and the recorded voltage is
   still the supply setting itself, confirmed on the same
   ranged voltmeter, so the model, the gates, the peak
   marking, the tolerances and the scoring formula are all
   exactly the shipped ones; (2) SAMPLES RULE: the tray holds
   three tube samples pairing the generator's own sets
   diagonally (peak current scales 9, 11 and 13 uA with
   contact offsets 0.2, 0.4 and 0.6 V, in an order that
   changes every session), each keeping its own preserved
   table, graph and extraction, and completing any one sample
   satisfies the goal; b.I0 and b.Vc are always synced to the
   fitted sample, so the shipped LAB_FH constants and the fhI
   model below are reused unchanged. Helper names carry the
   fh2 prefix. */
/* The ONE reading geometry of this bench, defined here once
   and shared by every component that touches the knob: the
   scene drawing (the knob and its pointer in fh2SceneInner)
   and the pointer conversion of the drag handlers in
   buildFhBench (phiK) read these same numbers, so the angle
   the hand draws is the angle the setting follows. */
const FH_KNOB={x:566,y:574};
function fh2Sample(b){return b.samples[b.ix||0];}
/* The fitted sample and its extraction, pure: the shipped
   paintFhData mathematics (the peaks marked by fhPeaks from
   the sample's own rows, the mean spacing of successive
   peaks, its percentage error against the accepted 4.9 eV
   and the shipped score of 100 minus that error), computed
   per sample from its own rows, with the shipped gates of
   at least 14 points and at least two marked peaks. */
function fh2Extract(smp){
  const rows=smp.rows,peaks=fhPeaks(rows);
  const gate=rows.length>=14&&peaks.length>=2;
  let spacing=null,err=null,score=null;
  if(gate){
    spacing=(peaks[peaks.length-1].pos-peaks[0].pos)/(peaks.length-1);
    err=Math.abs(spacing-LAB_FH.E0)/LAB_FH.E0*100;
    score=Math.max(0,Math.min(100,Math.round(100-err)));
  }
  return {rows:rows,peaks:peaks,gate:gate,spacing:spacing,err:err,score:score};
}
function fhPanelSVG(b){
  if(!b.power)return b15DarkPanel("COLLECTOR CURRENT",T("شغّل طاقة المنصة لتشغيل عدّاد تيار المجمّع","Switch the bench power on to run the collector current meter"));
  return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة تيار مجمّع رقمية تعرض التيار بالميكروأمبير","A digital collector current panel displaying the current in microamperes")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <circle class="ins-hub" cx="30" cy="26" r="3"/><circle class="ins-hub" cx="330" cy="26" r="3"/><circle class="ins-hub" cx="30" cy="144" r="3"/><circle class="ins-hub" cx="330" cy="144" r="3"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">COLLECTOR CURRENT</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${fhIDisp(b).toFixed(2)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">µA</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 20 µA</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.01 µA</text>
  </svg>`;
}
function fh2SceneInner(b){
  const smp=fh2Sample(b);
  const sampleNames=["A","B","C"];
  const hot=b.heat!==false,I=fhI(b,b.Vset),frac=b.power?I/Math.max(1,b.I0):0;
  /* ----- samples tray ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("عينات أنبوبة الزئبق (اضغط عينة لتركيبها)","Mercury tube samples (tap one to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const ex=fh2Extract(ss),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${ex.gate?"#4ade80":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("عينة","Sample")} ${sampleNames[i]} · <tspan dir="ltr">${T("تيار الذروة","peak")} ${ss.I0} µA</tspan></text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ss.rows.length} ${T("نقاط","points")}${ex.gate?T(" · اكتملت"," · done"):""}</text>`;
  });
  /* ----- bench state panel ----- */
  let ip=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  ip+=`<text class="ins-num-sm" x="326" y="33">${T("أنبوبة فرانك هيرتز في فرنها، نموذج مبسّط وآمن","The Franck-Hertz tube in its oven, a safe stylized model")}</text>`;
  ip+=`<text class="ins-num" x="326" y="58">${T("العينة المركبة: ","Fitted sample: ")}${sampleNames[b.ix||0]}${T(" ، تيار ذروتها "," , its peak current is ")}<tspan dir="ltr">${smp.I0} µA</tspan>${T(" وجهد تلامسها مخفي"," and its contact voltage is hidden")}</text>`;
  ip+=`<text class="ins-num-sm" x="326" y="80" style="font-weight:700;fill:${hot?"#b45309":"var(--red)"}">${hot?T("سخّان الفرن يعمل (اضغط جسم الفرن لتبديله)","Oven heater on (tap the oven body to switch it)"):T("سخّان الفرن مطفأ: البخار رقيق والمنحنى منهار (اضغط الفرن لتشغيله)","Oven heater off: the vapour is thin and the curve collapsed (tap the oven to switch it on)")}</text>`;
  ip+=`<text class="ins-num-sm" x="326" y="100">${T("جهد التسريع المضبوط ","Set accelerating voltage ")}<tspan dir="ltr">${b.Vset.toFixed(1)} V</tspan>${T(" على شبكة 0.1 فولت، وتيار المجمّع الواقف "," on a 0.1 V grid, and the standing collector current is ")}<tspan dir="ltr">${fhIDisp(b).toFixed(2)} µA</tspan></text>`;
  /* ----- the oven and the tube ----- */
  let dots="";
  if(b.power&&I>0.3){
    const nd=Math.max(1,Math.round(7*frac));
    for(let i=0;i<nd;i++){
      const x=352+i*22+(i%2)*4,y=248+((i*29)%17)-8;
      dots+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#fbbf24" opacity="${(0.3+0.65*frac).toFixed(2)}"/>`;
    }
  }
  let vapour="";
  const nv=hot?13:3;
  for(let i=0;i<nv;i++){
    vapour+=`<circle cx="${154+i*(hot?33:150)}" cy="${222+((i*41)%52)}" r="2.2" fill="#a5f3fc" opacity="${hot?0.5:0.14}"/>`;
  }
  let vents="";
  for(let k=0;k<6;k++)vents+=`<line x1="${150+k*14}" y1="160" x2="${150+k*14}" y2="169" stroke="var(--muted)" stroke-width="2.2" opacity="0.7"/>`;
  let mesh="";
  for(let gx=0;gx<6;gx++)mesh+=`<line x1="${318+gx*4}" y1="216" x2="${318+gx*4}" y2="296" stroke="var(--ink)" stroke-width="0.9"/>`;
  for(let gy=0;gy<5;gy++)mesh+=`<line x1="315" y1="${224+gy*16}" x2="341" y2="${224+gy*16}" stroke="var(--ink)" stroke-width="0.9"/>`;
  let coil="M 146 344";
  for(let k=0;k<28;k++)coil+=` q 8 ${k%2?8:-8} 16 0`;
  let s1=`<text class="ins-num-sm" x="360" y="138" text-anchor="middle">${T("الفرن وأنبوبة بخار الزئبق (اضغط جسم الفرن لتبديل سخّانه)","The oven and the mercury vapour tube (tap the oven body to switch its heater)")}</text>
   <rect class="b13-body" x="110" y="146" width="500" height="250" rx="12"/>
   <rect class="b13-shade" x="110" y="146" width="500" height="16" rx="12"/>
   ${b14Screw(122,158)}${b14Screw(598,158)}${b14Screw(122,384)}${b14Screw(598,384)}
   ${vents}
   <circle cx="566" cy="182" r="5" fill="${hot?"#f59e0b":"#3a4a52"}" stroke="var(--ink)" stroke-width="1" opacity="${hot?1:0.6}"/>
   <text class="ins-num-sm" x="550" y="186" text-anchor="end" style="font-weight:700;fill:${hot?"#b45309":"var(--red)"}">${hot?T("الفرن ساخن","oven hot"):T("الفرن بارد","oven cold")}</text>
   <rect x="130" y="200" width="460" height="118" rx="14" fill="var(--surface2)" stroke="var(--line)" stroke-width="1"/>
   <rect x="134" y="204" width="452" height="110" rx="12" class="ins-glass"/>
   ${vapour}
   <path d="M 150 218 A 110 26 0 0 1 262 210" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.20" stroke-linecap="round"/>
   <rect x="150" y="222" width="12" height="66" rx="2" class="ins-metal"/>
   <path d="M 153 278 l 2.5 -6 l 2.5 12 l 2.5 -12 l 2 6" fill="none" stroke="${b.power?"#f59e0b":"var(--muted)"}" stroke-width="1.8" stroke-linecap="round" opacity="${b.power?1:0.5}"/>
   ${b.power?`<circle cx="156" cy="255" r="10" fill="#f59e0b" opacity="0.20"/>`:""}
   <text class="ins-num-sm" x="156" y="306" text-anchor="middle">${T("الكاثود","cathode")}</text>
   <g opacity="0.8">${mesh}</g>
   <text class="ins-num-sm" x="328" y="306" text-anchor="middle">${T("شبكة التسريع","accelerating grid")}</text>
   <rect x="528" y="220" width="9" height="72" fill="var(--muted)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="530.5" y="225" width="3" height="62" fill="#ffffff" opacity="0.3"/>
   <text class="ins-num-sm" x="532" y="306" text-anchor="middle">${T("المجمّع","collector")}</text>
   ${dots}
   <path d="${coil}" fill="none" stroke="${hot?"#f97316":"var(--muted)"}" stroke-width="2.4" stroke-linecap="round" opacity="${hot?0.95:0.4}"/>
   <text class="ins-num-sm" x="360" y="372" text-anchor="middle">${T("ملف سخّان الفرن","oven heater coil")}</text>
   ${hot?"":`<text class="ins-num-sm" x="360" y="252" text-anchor="middle" style="font-weight:700;fill:var(--red)">${T("بخار رقيق جدًا: المنحنى منهار","Vapour too thin: the curve has collapsed")}</text>`}
   <rect class="ins-metal" x="200" y="396" width="12" height="40"/>
   <rect class="ins-metal" x="508" y="396" width="12" height="40"/>
   <rect class="b13-bench" x="0" y="436" width="720" height="6"/>`;
  /* ----- the instruments row ----- */
  const knobAng=(-135+270*Math.min(15,Math.max(0,b.Vset))/15).toFixed(1);
  let s2=peNest(LAB_INSTRUMENTS.voltmeterR(b.power?b.Vset:0,b.range),16,484,204,182);
  s2+=peNest(fhPanelSVG(b),240,516,224,122);
  s2+=`<rect class="b13-body" x="492" y="492" width="212" height="148" rx="10"/>
   <rect class="b13-shade" x="492" y="492" width="212" height="14" rx="10"/>
   ${b14Screw(500,632)}${b14Screw(696,632)}
   <text class="ins-num-sm" x="598" y="520" text-anchor="middle">ACCELERATING SUPPLY</text>
   ${b.sel==="knob"?`<circle cx="${FH_KNOB.x}" cy="${FH_KNOB.y}" r="35" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <circle cx="${FH_KNOB.x}" cy="${FH_KNOB.y}" r="29" class="ins-metal"/>
   <circle cx="${FH_KNOB.x}" cy="${FH_KNOB.y}" r="21" fill="var(--surface)" stroke="var(--muted)" stroke-width="1"/>
   <g transform="rotate(${knobAng} ${FH_KNOB.x} ${FH_KNOB.y})"><line x1="${FH_KNOB.x}" y1="${FH_KNOB.y-1}" x2="${FH_KNOB.x}" y2="${FH_KNOB.y-17}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></g>
   <circle cx="${FH_KNOB.x}" cy="${FH_KNOB.y}" r="3.5" class="ins-hub"/>
   <text class="ins-num-sm" x="${FH_KNOB.x}" y="626" text-anchor="middle">${T("مقبض الجهد (اسحبه دائريًا)","voltage knob (drag it in a circle)")}</text>
   <rect x="652" y="540" width="38" height="68" rx="6" fill="var(--surface2)" stroke="var(--line)" stroke-width="1.2"/>
   <circle cx="671" cy="${b.power?552:596}" r="9" class="ins-metal"/>
   <text class="ins-num-sm" x="671" y="626" text-anchor="middle">${T("الطاقة","power")}</text>
   <text class="ins-num-sm" x="118" y="678" text-anchor="middle">${T("الفولتميتر (اضغطه لتبديل مداه)","voltmeter (tap it to switch its range)")}</text>
   <text class="ins-num-sm" x="352" y="656" text-anchor="middle">${T("عدّاد تيار المجمّع الرقمي","digital collector current meter")}</text>
   <text class="ins-num-sm" x="598" y="656" text-anchor="middle">${T("مصدر التسريع (المفتاح للطاقة)","accelerating supply (rocker for power)")}</text>`;
  if(b.power&&b.Vset>b.range)s2+=`<text class="ins-num-sm" x="352" y="676" text-anchor="middle" style="font-weight:700;fill:var(--red)">${T("زيادة حمل: الإبرة مثبتة عند نهاية التدريج، فبدّل المدى بضغط الفولتميتر","Overload: the needle is pinned at full scale, so tap the voltmeter to switch its range")}</text>`;
  return tray+ip+s1+s2;
}

function fhPeaks(rows){
  if(rows.length<3)return [];
  let mx=0;rows.forEach(r=>{mx=Math.max(mx,r.I);});
  const thr=0.5*mx,cand=[];
  for(let i=1;i<rows.length-1;i++){
    const r=rows[i];
    if(!(r.I>rows[i-1].I&&r.I>=rows[i+1].I&&r.I>=thr))continue;
    cand.push({pos:r.V,I:r.I,ix:i,ok:(r.V-rows[i-1].V<=1.05&&rows[i+1].V-r.V<=1.05)});
  }
  const marked=cand.filter(p=>p.ok);
  const out=[];
  marked.forEach(p=>{
    if(out.length){
      const last=out[out.length-1];
      if(p.pos-last.pos<3){if(p.I>last.I)out[out.length-1]=p;return;}
      if(cand.some(c=>!c.ok&&c.pos>last.pos&&c.pos<p.pos))return;
      let mn=Infinity;
      for(let j=last.ix+1;j<p.ix;j++)mn=Math.min(mn,rows[j].I);
      if(!(mn<=0.7*Math.min(last.I,p.I)))return;
      for(let j=last.ix+1;j<p.ix;j++)if(rows[j].V-rows[j-1].V>3)return;
    }
    let pos=p.pos;
    const a=rows[p.ix-1],r=rows[p.ix],c=rows[p.ix+1];
    const den=(a.V-r.V)*(a.V-c.V)*(r.V-c.V);
    if(den!==0){
      const A=(c.V*(r.I-a.I)+r.V*(a.I-c.I)+a.V*(c.I-r.I))/den;
      const B=(c.V*c.V*(a.I-r.I)+r.V*r.V*(c.I-a.I)+a.V*a.V*(r.I-c.I))/den;
      if(A<0){const vx=-B/(2*A);if(Math.abs(vx-r.V)<=1.05)pos=vx;}
    }
    out.push({pos:pos,I:p.I,ix:p.ix,ok:true});
  });
  return out;
}
function fhPlotSVG(rows,peaks){
  const W=360,H=300,ml=54,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let my=0;rows.forEach(r=>{my=Math.max(my,r.I);});
  const xMin=0,xMax=16,yMin=0,yMax=Math.max(2,Math.ceil(my*1.2*2)/2);
  const X=v=>ml+(v-xMin)/(xMax-xMin)*pw,Y=v=>mt+ph-(v-yMin)/(yMax-yMin)*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMin+(xMax-xMin)*i/4,yv=yMin+(yMax-yMin)*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(0)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(1)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.V).toFixed(1)}" cy="${Y(r.I).toFixed(1)}" r="4"/>`).join("");
  const marks=peaks.map((p,k)=>`<line x1="${X(p.pos).toFixed(1)}" y1="${Y(p.I).toFixed(1)}" x2="${X(p.pos).toFixed(1)}" y2="${mt+ph}" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="4 3"/><circle class="lab-pt-peak" cx="${X(p.pos).toFixed(1)}" cy="${Y(p.I).toFixed(1)}" r="7"/><text class="lab-tick" x="${X(p.pos).toFixed(1)}" y="${(Y(p.I)-12).toFixed(1)}" text-anchor="middle" style="font-weight:700">P${k+1} ${p.pos.toFixed(1)} V</text>`).join("");
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم تيار المجمّع مقابل جهد التسريع من قراءاتك، وقمم التيار معلّمة من بياناتك","Graph of collector current against accelerating voltage from your readings, with the current peaks marked from your data")}">
     <defs><clipPath id="fhClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     <g clip-path="url(#fhClip)">${pts}${marks}</g>
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("جهد التسريع V (فولت)","Accelerating voltage V (V)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("تيار المجمّع I (µA)","Collector current I (µA)")}</text>
   </svg></div>`;
}
/* The stage card text, composed as the batch standard three
   short lines (Step / Recorded / Next) from the same bench
   state the shipped long state line read: the fitted sample
   and its stated peak current, the power, the oven heater,
   the set voltage and voltmeter range, the recorded points
   and marked peaks of this sample, and the completed count.
   It never states the hidden contact voltage or the accepted
   excitation energy. */
function fhStageText(session,b,ex,done){
  const smp=fh2Sample(b),names=["A","B","C"];
  const rec=T("سجّلت: عينة ","Recorded: sample ")+names[b.ix||0]
    +T(" نقاطها "," points ")+smp.rows.length+T(" من 14 مطلوبة"," of 14 required")
    +T(" · قممها المعلّمة "," · marked peaks ")+ex.peaks.length+T(" من 2 مطلوبة"," of 2 required")
    +T(" · عينات مكتملة "," · completed samples ")+done+T(" من 3"," of 3");
  let step,next;
  if(session.finished){
    step=T("الخطوة: انتهت التجربة وحُفظت نتيجتها","Step: the experiment is finished and its result is saved");
    next=T("التالي: راجع جدولك ورسمك واستخراجك من لوحتيهما","Next: review your table, graph and extraction from their panels");
  }else if(!b.power){
    step=T("الخطوة: المنصة مطفأة والعينة المركّبة ","Step: the bench is off and the fitted sample is ")+names[b.ix||0]+T(" بتيار ذروة "," with a peak current of ")+smp.I0+" µA";
    next=T("التالي: شغّل الطاقة من مفتاح مصدر التسريع المتأرجح، وتأكد أن سخّان الفرن يعمل","Next: switch the power on at the rocker of the accelerating supply, and make sure the oven heater is on");
  }else if(!b.heat){
    step=T("الخطوة: الطاقة تعمل وسخّان الفرن مطفأ فالبخار رقيق والمنحنى منهار","Step: the power is on and the oven heater is off, so the vapour is thin and the curve has collapsed");
    next=T("التالي: اضغط جسم الفرن لتشغيل السخّان حتى يثخن البخار ويعود المنحنى","Next: tap the oven body to switch the heater on so the vapour thickens and the curve returns");
  }else if(b.Vset>b.range){
    step=T("الخطوة: جهد التسريع ","Step: the accelerating voltage ")+b.Vset.toFixed(1)+T(" V فوق مدى الفولتميتر "," V is above the voltmeter range ")+b.range+" V";
    next=T("التالي: اضغط جسم الفولتميتر لتبديل مداه حتى تقع الإبرة داخل التدريج","Next: tap the voltmeter body to switch its range until the needle is on scale");
  }else if(ex.gate){
    step=T("الخطوة: استخراج عينة ","Step: the extraction of sample ")+names[b.ix||0]+T(" مكتمل من نقاطك"," is complete from your points");
    next=T("التالي: افتح لوحة الرسم والاستخراج واقرأ طاقة الإثارة من أرقامك ثم اضغط زر الإنهاء","Next: open the graph and extraction panel, read the excitation energy from your numbers, then press the finish button");
  }else{
    step=T("الخطوة: مسح جهد التسريع عند ","Step: sweeping the accelerating voltage at ")+b.Vset.toFixed(1)+T(" V وتيار المجمّع الواقف "," V with a standing collector current of ")+fhIDisp(b).toFixed(2)+" µA";
    next=T("التالي: اضبط الجهد بسحب مقبض المصدر وسجّل النقطة، بخطوات أدق حول القمم والهبوطات","Next: set the voltage by dragging the supply knob and record the point, with finer steps around the peaks and dips");
  }
  return step+"\n"+rec+"\n"+next;
}
function buildFhBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one hidden I0 and Vc pair and one shared row
     list) into the samples shape: the saved pair becomes the
     first sample and keeps the saved rows, the other two
     samples are the remaining diagonal pairs of the
     generator's own sets, and the apparatus state (power,
     heater, voltage, range) carries over as it was. */
  if(!Array.isArray(b.samples)){
    const pairs=LAB_FH.I0set.map((v,k)=>({I0:v,Vc:LAB_FH.VcSet[k]}));
    const oldI0=b.I0!=null?b.I0:11,oldVc=b.Vc!=null?b.Vc:0.4;
    const rest=pairs.filter(p=>!(p.I0===oldI0&&p.Vc===oldVc));
    while(rest.length<2)rest.push(pairs[rest.length%pairs.length]);
    b.samples=[{I0:oldI0,Vc:oldVc,rows:session.rows||[]},Object.assign({rows:[]},rest[0]),Object.assign({rows:[]},rest[1])];
    b.ix=0;b.tblOpen=false;b.sel="knob";
    delete b.tab;
  }
  if(b.heat==null)b.heat=true; /* benches created before the oven heater switch default to heater on */
  if(b.power===undefined)b.power=false;
  if(b.Vset===undefined)b.Vset=0;
  if(b.range===undefined)b.range=15;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="knob";
  b.I0=fh2Sample(b).I0;b.Vc=fh2Sample(b).Vc;
  session.rows=fh2Sample(b).rows;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="fhState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="fhScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل فرانك هيرتز: اضغط عينة أنبوبة على الصينية لتركيبها، واضغط جسم الفرن لتبديل سخّانه، واسحب مقبض مصدر التسريع بحركة دائرية لضبط جهد التسريع وقراءته على الفولتميتر، واضغط مفتاح المصدر المتأرجح للطاقة، واضغط الفولتميتر لتبديل مداه، واستخدم الأسهم لضبط المقبض خطوة بخطوة","The Franck-Hertz workspace: tap a tube sample on the tray to fit it, tap the oven body to switch its heater, drag the accelerating supply knob in a circle to set the accelerating voltage and read it on the voltmeter, tap the supply rocker for power, tap the voltmeter to switch its range, and use the arrow keys to step the knob")}"><svg id="fh2Svg" viewBox="0 0 720 680" role="img" aria-label="${T("منصة فرانك هيرتز واقعية: صينية عليها ثلاث عينات أنابيب زئبق، وفرن فيه أنبوبة زجاجية بكاثود وشبكة تسريع ومجمّع وملف سخّان، وفولتميتر تناظري بمدى قابل للتبديل وعدّاد تيار مجمّع رقمي ومصدر تسريع بمقبض ومفتاح طاقة","A realistic Franck-Hertz bench: a tray with three mercury tube samples, an oven holding a glass tube with a cathode, an accelerating grid and a collector and a heater coil, an analog voltmeter with a switchable range, a digital collector current meter and an accelerating supply with a knob and a power rocker")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="fhTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="fhRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="fhHint"></p>
   <div id="fhTblPanel" style="display:none"></div>
   <div id="fhData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#fhHint");
  const svg=q("#fh2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=fh2SceneInner(b);};
  const paintState=()=>{
    const smp=fh2Sample(b),ex=fh2Extract(smp);
    const done=b.samples.filter(ss=>fh2Extract(ss).gate).length;
    const tb=q("#fhTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#fhRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل هذه النقطة (الجهد المضبوط وتيار العدّاد الواقف)","Record this point (the set voltage and the standing meter current)");
    const stx=q("#fhState");
    if(stx)stx.textContent=fhStageText(session,b,ex,done);
  };
  const paintAll=()=>{paintScene();paintState();paintFhData(session);};
  session._fh2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    b.I0=fh2Sample(b).I0;b.Vc=fh2Sample(b).Vc;
    session.rows=fh2Sample(b).rows;
    paintAll();
    const sm=fh2Sample(b),ex=fh2Extract(sm);
    hint.textContent=T("ركّبت عينة الأنبوبة ","You fitted tube sample ")+sampleNames[ix]+T(" بتيار ذروة "," with a peak current of ")+sm.I0+" µA"+T(": نقاطها المسجلة "," : its recorded points are ")+sm.rows.length+T(" وقممها المعلّمة "," and its marked peaks ")+ex.peaks.length+T("، محفوظة كما تركتها، وجهد تلامسها مختلف عن غيرها فيزيح قممها كلها معًا من غير أن يغيّر تباعدها. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," , preserved exactly as you left them, and its contact voltage differs from the others, shifting all its peaks together without changing their spacing. The data of the other samples are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#fhTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#fhTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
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
    const sc=Math.min(r.width/720,r.height/680);
    const ox=(r.width-720*sc)/2,oy=(r.height-680*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const phiK=p=>Math.atan2(-(p.y-FH_KNOB.y),p.x-FH_KNOB.x)*180/Math.PI;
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
    if(Math.hypot(p.x-FH_KNOB.x,p.y-FH_KNOB.y)<=38){
      drag={role:"knob",pid:e.pointerId,startV:b.Vset,lastPhi:phiK(p),acc:0};
      b.sel="knob";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    if(p.x>=644&&p.x<=698&&p.y>=532&&p.y<=616){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("تعمل المنصة: الفولتميتر وعدّاد التيار يعملان، ويمكنك القياس والتسجيل ما دام سخّان الفرن يعمل.","The bench is on: the voltmeter and the current meter work, and you can measure and record while the oven heater is on.")
        :T("أُطفئت المنصة: إبرة الفولتميتر عند الصفر والعدّاد مظلم، والتسجيل مرفوض حتى تعيد تشغيلها من مفتاح المصدر. نقاطك المسجلة محفوظة كما هي.","The bench is off: the voltmeter needle is at zero and the meter is dark, and recording is refused until you switch it back on at the supply rocker. Your recorded points are kept as they are.");
      paintAll();
      return;
    }
    if(p.x>=10&&p.x<=226&&p.y>=478&&p.y<=672){
      b.range=b.range===3?15:3;
      hint.textContent=b.range===3
        ?T("مدى الفولتميتر الآن 3 فولت وأصغر تدريج فيه 0.1 فولت: فوق 3 فولت تثبت الإبرة عند نهاية التدريج ويُرفض التسجيل، فارجع إلى مدى 15 فولت لمسح القمم.","The voltmeter range is now 3 volts with a least count of 0.1 volt: above 3 volts the needle pins at full scale and recording is refused, so return to the 15 volt range to sweep the peaks.")
        :T("مدى الفولتميتر الآن 15 فولت وأصغر تدريج فيه 0.5 فولت: يغطي مسح التسريع كله حتى 15 فولت.","The voltmeter range is now 15 volts with a least count of 0.5 volt: it covers the whole accelerating sweep up to 15 volts.");
      paintAll();
      return;
    }
    if(p.x>=104&&p.x<=616&&p.y>=140&&p.y<=402){
      b.heat=!b.heat;
      hint.textContent=b.heat
        ?T("يعمل سخّان الفرن: البخار كثيف والمنحنى بكامل ارتفاعه، ويمكنك تحديد القمم والتسجيل.","The oven heater is on: the vapour is dense and the curve is at its full height, and you can locate the peaks and record.")
        :T("أُطفئ سخّان الفرن: بخار الزئبق رقيق جدًا فانهار منحنى التيار إلى بضعة بالمئة من ارتفاعه، ولا يمكن تحديد أي قمة على منحنى منهار، والتسجيل مرفوض حتى يعمل السخّان. نقاطك المسجلة محفوظة كما هي.","The oven heater is off: the mercury vapour is far too thin, so the current curve has collapsed to a few percent of its height, and no peak can be located on a collapsed curve, and recording is refused until the heater runs. Your recorded points are kept as they are.");
      paintAll();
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
    if(drag.role==="knob")applyKnob(p);
    paintSoon();
  });
  const applyKnob=p=>{
    const phi=phiK(p);
    let d=phi-drag.lastPhi;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.acc+=d;drag.lastPhi=phi;
    b.Vset=Math.max(0,Math.min(15,Math.round((drag.startV-drag.acc*(15/270))*10)/10));
  };
  const endDrag=e=>{
    if(!drag)return;
    /* The release point is the last segment of the drag:
       apply it, so a short genuine drag whose travel is
       delivered with the pointerup itself (moves coalesced
       away) still moves the voltage on its 0.1 V grid
       instead of being silently swallowed. */
    if(e&&e.type==="pointerup"&&drag.role==="knob"&&e.pointerId===drag.pid)applyKnob(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#fhScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const d=up?1:-1;
    b.Vset=Math.max(0,Math.min(15,Math.round((b.Vset+d*0.1)*10)/10));
    paintAll();
  });
  q("#fhRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها من مفتاح مصدر التسريع المتأرجح أولًا، فمن غير طاقة لا تيار ولا قراءة ولا تسجيل.","The power is off: switch it on at the rocker of the accelerating supply first; with no power there is no current, no reading and no recording.");return;}
    if(!b.heat){hint.textContent=T("سخّان الفرن مطفأ: بخار الزئبق رقيق جدًا فانهار منحنى التيار إلى بضعة بالمئة من ارتفاعه، ولا يمكن تحديد أي قمة على منحنى منهار. شغّل سخّان الفرن بضغط جسم الفرن أولًا ودَع البخار يثخن.","The oven heater is off: the mercury vapour is far too thin, so the current curve has collapsed to a few percent of its height, and no peak can be located on a collapsed curve. Switch the oven heater on by tapping the oven body first and let the vapour thicken.");return;}
    if(b.Vset>b.range){hint.textContent=T("الفولتميتر فوق مداه المختار والإبرة مثبتة عند نهاية التدريج، والإبرة المثبتة ليست قراءة. بدّل إلى مدى أكبر بضغط الفولتميتر أولًا.","The voltmeter is above its selected range and the needle is pinned at full scale, and a pinned needle is not a reading. Switch to a higher range by tapping the voltmeter first.");return;}
    const smp=fh2Sample(b);
    const row={V:b.Vset,I:fhIDisp(b)};
    const ix=smp.rows.findIndex(r=>Math.abs(r.V-row.V)<1e-9);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((x,y)=>x.V-y.V);
    paintAll();
    hint.textContent=T("سُجّلت النقطة في جدول هذه العينة: جهد "+row.V.toFixed(1)+" فولت وتيار "+row.I.toFixed(2)+" ميكروأمبير، وهو الإعداد الواقف نفسه الذي رسمته إبرة الفولتميتر وعدّاد التيار. حرّك الجهد إلى الخطوة التالية وكرر، وتذكّر الخطوات الأدق حول القمم والهبوطات.","The point is recorded in the table of this sample: a voltage of "+row.V.toFixed(1)+" volts and a current of "+row.I.toFixed(2)+" microamperes, the standing setting itself, the one the voltmeter needle and the current meter drew. Move the voltage to the next step and repeat, and remember the finer steps around the peaks and dips.");
  };
  paintAll();
}
function paintFhData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#fhTblPanel"),pD=stage.querySelector("#fhData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=fh2Sample(b),ex=fh2Extract(smp),rows=smp.rows;
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة الأنبوبة ","Table of tube sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(" بتيار ذروة "," with a peak current of ")}<b dir="ltr">${smp.I0} µA</b>${T(". كل صف يُختم بجهد التسريع المضبوط نفسه على شبكته من 0.1 فولت وتيار المجمّع الذي عرضه العدّاد لحظتها، وجهد تلامس هذه العينة مخفي ويزيح قممها كلها معًا فلا يظهر إلا في مواضع القمم لا في تباعدها."," . Every row is stamped with the set accelerating voltage itself on its 0.1 volt grid and the collector current the meter showed at that moment, and the contact voltage of this sample is hidden and shifts all its peaks together, so it shows in the peak positions only, never in their spacing.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا نقاط بعد لهذه العينة: شغّل المنصة وسخّان الفرن، واضبط أول جهد بسحب مقبض المصدر، واقرأ التيار على العدّاد، ثم اضغط زر التسجيل.","No points yet for this sample: switch the bench and the oven heater on, set a first voltage by dragging the supply knob, read the current on the meter, then press the record button.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${r.V.toFixed(1)}</td><td dir="ltr">${r.I.toFixed(2)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-fhdel="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("جهد التسريع V (فولت)","Accelerating voltage V (V)")}</th><th>${T("تيار المجمّع I (µA)","Collector current I (µA)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="fhClearSample" style="margin-top:8px;min-height:44px">${T("مسح نقاط هذه العينة والبدء من جديد","Clear the points of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-fhdel]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.fhdel,1);if(session._fh2Paint)session._fh2Paint();};});
  const clrS=pT.querySelector("#fhClearSample");
  if(clrS)clrS.onclick=()=>{smp.rows.length=0;if(session._fh2Paint)session._fh2Paint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Sample ${sampleNames[b.ix||0]}${T(" : تيار المجمّع مقابل جهد التسريع، ومتوسط تباعد القمم هو طاقة الإثارة"," : collector current against accelerating voltage, and the mean peak spacing is the excitation energy")}</h3>`;
  if(rows.length>=3)out+=fhPlotSVG(rows,ex.peaks);
  if(!ex.gate){
    const miss=[];
    if(rows.length<14)miss.push(T("نقاط مسجلة: "+AR(rows.length)+" من "+AR(14),"recorded points: "+rows.length+" of 14"));
    if(ex.peaks.length<2)miss.push(T("قمّتا تيار معلّمتان من بياناتك نفسها: امسح حتى 15 فولت بخطوات منتظمة وأضف نقاطًا بخطوات 0.1 فولت حول كل قمة حتى تُعلَّم قمّتان بهبوط حقيقي بينهما","two current peaks marked from your own data: sweep to 15 V in regular steps and add points at 0.1 V steps around each peak until two peaks are marked with a real dip between them"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل بيانات هذه العينة. الناقص الآن: ","The extraction unlocks when the data of this sample is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  const peakRows=ex.peaks.map((p,k)=>`<div class="lab-xrow"><span>${T("موضع القمة ","Position of peak ")}P${k+1}${T(" من بياناتك"," from your data")}</span><b dir="ltr">${p.pos.toFixed(2)} V</b></div>`).join("");
  out+=`<div class="lab-extract">
     ${peakRows}
     <div class="lab-xrow"><span>${T("متوسط التباعد بين القمم المتتالية","Mean spacing between successive peaks")}</span><b dir="ltr">${ex.spacing.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("طاقة الإثارة التي قستها (التباعد في eV)","Your excitation energy (the spacing in eV)")}</span><b dir="ltr">${ex.spacing.toFixed(2)} eV</b></div>
     <div class="lab-xrow"><span>${T("طاقة إثارة الزئبق المقبولة","Accepted mercury excitation energy")}</span><b dir="ltr">4.90 eV</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${ex.err.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="fhFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=fh2Extract(ss);
    return "Sample "+sampleNames[i2]+": "+(e2.gate?T("مكتملة، تباعدها ","complete, its spacing is ")+e2.spacing.toFixed(2)+" V"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("نقاط ","points ")+ss.rows.length+"/14");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#fhFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "أعدت تجربة فرانك هيرتز بنفسك على عينة الأنبوبة "+sampleNames[b.ix||0]+": رفعت جهد التسريع في بخار الزئبق بسحب مقبض مصدر التسريع بيدك بخطوات دقيقة وسجّلت تيار المجمّع عند "+AR(rows.length)+" نقطة، فرسمت نقاطك منحنى يرتفع ثم يهبط ثم يرتفع من جديد. وعلّمت المنصة قمم التيار من بياناتك نفسها عند "+ex.peaks.map(p=>AR(p.pos.toFixed(2))).join(" و")+" فولت، فجاء متوسط التباعد بين القمم المتتالية "+AR(ex.spacing.toFixed(2))+" فولت، أي طاقة إثارة "+AR(ex.spacing.toFixed(2))+" إلكترون فولت مقابل المقبولة 4.90 للزئبق، بنسبة خطأ "+AR(ex.err.toFixed(1))+"٪. الدرس: الهبوط يعني أن الإلكترونات سلّمت طاقتها دفعة واحدة لإثارة ذرات الزئبق في تصادم غير مرن، وتكرار التباعد نفسه عند كل قمة هو الدليل المباشر على أن مستويات طاقة الذرة مكمّاة ومتساوية البعد هنا.",
      "You repeated the Franck-Hertz experiment yourself on tube sample "+sampleNames[b.ix||0]+": you raised the accelerating voltage in the mercury vapour by dragging the knob of the accelerating supply by hand in fine steps and recorded the collector current at "+rows.length+" points, and your points drew a curve that rises, dips, and rises again. The bench marked the current peaks from your own data at "+ex.peaks.map(p=>p.pos.toFixed(2)).join(" and ")+" volts, so the mean spacing between successive peaks came out as "+ex.spacing.toFixed(2)+" V, an excitation energy of "+ex.spacing.toFixed(2)+" eV against the accepted 4.90 eV for mercury, a percentage error of "+ex.err.toFixed(1)+"%. The lesson: a dip means the electrons handed over their energy in one lump to excite mercury atoms in an inelastic collision, and the same spacing repeating at every peak is the direct evidence that the atom's energy levels are quantized and equally spaced here.");
    completeExp(session.exp,ex.score,explain);
    if(session._fh2Paint)session._fh2Paint();
  };
}

/* ---------- Exp 35 read-only views for the Lab System V2 shell,
   guidance and tests. They only read the bench state; the shipped
   extraction above is unchanged and is what extract runs on the
   fitted sample's recorded rows. calc states only what the bench
   shows openly and what the learner's own work shows: the fitted
   sample and its stated peak current, the power, the oven
   heater, the set voltage, the voltmeter range and whether it is
   overloaded, the standing collector current the panel shows,
   and the recorded point counts, marked peak counts and
   completed counts per sample, with the learner's own extracted
   spacing once the extraction is open. It never states the
   hidden contact voltage or the accepted excitation energy. */
function fhExtractBench(b){
  if(!b||!Array.isArray(b.samples))return {ok:false,gate:false,rows:[],peaks:[]};
  const ex=fh2Extract(fh2Sample(b));
  ex.ok=ex.gate;
  return ex;
}
function fhCalcOf(b){
  const names=["A","B","C"];
  const smp=fh2Sample(b),ex=fh2Extract(smp);
  const per=b.samples.map(function(ss,k){
    const e2=fh2Extract(ss);
    return {k:k,name:names[k],I0:ss.I0,rows:ss.rows.length,
      peaks:e2.peaks.length,ok:e2.gate};
  });
  return {ix:b.ix||0,sample:names[b.ix||0],I0:smp.I0,
    power:!!b.power,heat:b.heat!==false,Vset:b.Vset,range:b.range,
    overload:!!(b.power&&b.Vset>b.range),current:fhIDisp(b),
    rows:smp.rows.length,peaks:ex.peaks.length,ok:ex.gate,
    spacingHat:ex.gate?ex.spacing:null,
    completed:per.filter(function(x){return x.ok;}).length,per:per};
}
/* The shipped record gate, pure: mirrors, in the shipped order,
   what a press of the record button does at the bench's current
   state, and returns the name of the gate that would refuse it
   (or null when the press lands a recorded point). It computes
   with the bench state only and names gates only. */
function fhGateKey(session){
  const b=session&&session.bench;if(!b)return null;
  if(session.finished)return null;
  if(!b.power)return "powerOff";
  if(!b.heat)return "heaterOff";
  if(b.Vset>b.range)return "overload";
  return null;
}

/* ---------- Exp 35 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[35]=buildFhBench;
window.ORB_LAB_35={meta:{id:35,engine:"1.0"},
  mount:function(session){return buildFhBench(session);},
  paintData:function(session){return paintFhData(session);},
  extract:fhExtractBench,calc:fhCalcOf,gateKey:fhGateKey};
