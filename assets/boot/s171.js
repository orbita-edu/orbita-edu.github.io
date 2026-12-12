
"use strict";
/* ============================================================
   WAVES ROUND W2 REBUILD — Experiments 64 and 89.
   Registration proof (checked against the built page before
   this rebuild): LAB_DEFS[64] and LAB_DEFS[89] both exist,
   are method-form (init(session){...}, not a return-style
   init), carry full Arabic and English five-part
   instructions (aim, idea, steps, extract, watch), and their
   builders were registered (LAB_BENCH_BUILDERS[64]=
   buildKundtBench, LAB_BENCH_BUILDERS[89]=buildMwiBench).
   This block replaces both descriptors and both builders
   with the rebuilt ku2/mwi2 pair below; no other experiment
   is touched. Neighbours 63, 65, 88 and 90 are untouched.

   SINGLE SOURCE OF TRUTH (the Experiment 34 rule): every
   physical constant stays in the ONE shipped definition
   (LAB_KUNDT for Exp 64: generator range and step, piston
   travel, resonance width, minimum span, cursor tolerance,
   rod ring decay, the four rod metals; LAB_MWI for Exp 89:
   the stated frequency, the hidden accepted wavelength,
   D, d, the track range, the 0.1 cm step, the 0.3 cm
   tolerance, the minimum window, the five-maxima gate), the
   shipped physics (kuVair, kuResp, kuAtPeak, kuHeaps,
   kuHeapAt, kuEnv, kuSounding, kuRodF, kuFreq, kuHalf for
   Exp 64; mwiDY, mwiPeak, mwiMin, mwiI, mwiExtract for
   Exp 89) is reused unchanged, and every measurement-
   geometry value of the new workspaces is defined EXACTLY
   ONCE in KU2_GEO / MWI2_GEO (and the pad/rocker/knob
   rectangles beside them), read alike by the scene drawing,
   the pointer conversion, the hit tests and the row stamps.
   Values are kept at full internal precision; rounding is
   only the shipped instrument rounding (Exp 64 positions
   are whole millimetres on the ruler; Exp 89 positions snap
   to the 0.1 cm track step), and the recorded value is
   always the standing displayed value: Exp 89's row stamps
   the receiver position exactly as it stands on the
   magnified ruler, and Exp 64's row stamps the standing
   cursor span and the standing generator frequency.

   SAMPLES RULE: Exp 64's measured unknowns are the rod
   metals of LAB_KUNDT.METALS (accepted speeds 5000, 5100,
   3900, 3500 m/s). The rod rack holds THREE rods: the rod
   the shipped generator dealt at init (b.mi) plus the pair
   of remaining metals chosen so the three accepted speeds
   are as widely separated as the shipped set allows (the
   smallest pairwise separation is 400 m/s for every deal;
   e.g. dealt steel 5000 carries copper 3900 and brass 3500,
   never aluminium 5100 beside steel 5000). Stage 1 (the air
   calibration) is one shared bench measurement, not a
   sample; each rod keeps its own preserved stage-2 row and
   its own stage-2 extraction, and completing ONE rod (with
   stage 1 complete) satisfies the goal. Exp 89 has NO
   measured sample by nature, stated explicitly: its
   transmitter wavelength is one fixed physical constant of
   the apparatus (LAB_MWI.LAM = 2.857 cm from the stated
   10.5 GHz), not drawn from any per-session generator
   range, so there is nothing to sample; the learner's own
   recorded maxima are the measurement.

   DECLARED MODEL CHANGES: none to any generator, gate,
   tolerance or scoring formula. The paradigm changes are
   interaction only: (a) Exp 64's four HTML sliders
   (frequency, piston, cursor A, cursor B) are gone: the
   frequency is set by dragging the drawn generator knob
   circularly or by its drawn +-5/+-25 Hz pads, the piston
   and the two cursors are dragged by hand in the scene,
   and the drawn step pads (+-1/+-10 mm) fine-adjust
   whichever of piston/cursor A/cursor B is selected
   (selection by tapping the control itself, shown by a
   dashed teal frame); the HTML power chip becomes the
   drawn rocker on the generator panel, and the HTML dust
   and stroke buttons become the drawn dust tray and the
   drawn rod/stroke pad (both were already tappable in the
   scene). (b) Exp 89's HTML receiver slider and its typed
   reading box are gone: the receiver is dragged by hand,
   fine-adjusted by the drawn +-0.1/+-1.0 cm pads on the
   control panel, and the record button stamps the standing
   position itself, so the old typed-reading match check
   (typed value within 0.051 cm of the standing position)
   has no counterpart: the recorded value IS the standing
   displayed value by construction. The HTML power button
   becomes the drawn rocker on the control panel, and
   tapping the transmitter body toggles it too. All gates
   (resonance peak, heap sitting, 250 mm span, minimum and
   offset exclusions, five-maxima gate, transmitter-off
   refusal), both extractions and both scoring formulas
   (Exp 64: 100 - 10 * max(errAir, errMetal); Exp 89:
   100 - 8 * errPct) are exactly the shipped ones.
   ============================================================ */

/* ================= EXP 64: KUNDT'S TUBE (ku2) ================= */
/* The ONE reading geometry of the rebuilt Exp 64 bench, plus
   the drawn control rectangles. The scene drawing, the
   pointer conversion and every hit test read these same
   numbers, so the control the hand touches is the control
   the bench operates. */
const KU2_GEO={W:360,H:376,X0:54,PX:0.28};
const KU2_ROCKER={x:146,y:198,w:52,h:34};
const KU2_KNOB={cx:272,cy:216,r:30};
const KU2_STROKE={x:16,y:198,w:110,h:34};
const KU2_FPADS=[{s:-25,x:14},{s:-5,x:98},{s:5,x:182},{s:25,x:266}];
const KU2_FPADS_Y=264,KU2_FPADS_H=24;
const KU2_SPADS=[{s:-10,x:14},{s:-1,x:100},{s:1,x:186},{s:10,x:272}];
const KU2_SPADS_Y=330,KU2_SPADS_H=30;
const KU2_RACK={x:8,y:5,w:94,h:30,dx:98};
function ku2X(mm){return KU2_GEO.X0+mm*KU2_GEO.PX;}
function ku2MM(x){return (x-KU2_GEO.X0)/KU2_GEO.PX;}
/* The three rack rods: the dealt metal first, then the pair
   of remaining metals that makes the three accepted speeds
   as widely separated as the shipped set allows (the best
   pair maximises the smallest pairwise separation, which is
   400 m/s for every deal; ties break toward the pair farthest
   from the dealt speed in total). */
function ku2SamplesFor(dealt){
  const others=LAB_KUNDT.METALS.map((m,i)=>i).filter(i=>i!==dealt);
  const V=i=>LAB_KUNDT.METALS[i].v;
  let best=null,bestScore=-1,bestSum=-1;
  for(let a=0;a<others.length;a++)for(let c=a+1;c<others.length;c++){
    const trio=[dealt,others[a],others[c]];
    const sep=Math.min(Math.abs(V(trio[0])-V(trio[1])),Math.abs(V(trio[0])-V(trio[2])),Math.abs(V(trio[1])-V(trio[2])));
    const sum=Math.abs(V(others[a])-V(dealt))+Math.abs(V(others[c])-V(dealt));
    if(sep>bestScore||(sep===bestScore&&sum>bestSum)){bestScore=sep;bestSum=sum;best=[others[a],others[c]];}
  }
  return [dealt,best[0],best[1]].map(mi=>({mi:mi,rod:null}));
}
function ku2CurSample(b){return b.samples[b.ix||0];}
function ku2SlopeOf(rows){
  let sxy=0,sxx=0;
  rows.forEach(r=>{const x=1/r.f,lam=2*(r.span/r.N)/1000;sxy+=x*lam;sxx+=x*x;});
  return {sxy:sxy,sxx:sxx,slope:sxx>0?sxy/sxx:0};
}
function ku2Adopted(b){
  const cur=ku2CurSample(b);
  if(cur&&cur.rod)return {ix:b.ix||0,smp:cur};
  const ix=b.samples.findIndex(s=>s.rod);
  return ix>=0?{ix:ix,smp:b.samples[ix]}:null;
}
function ku2SceneInner(b){
  const X=ku2X;
  const mode=b.mode,m=kuMetal(b);
  const exc=mode==="rod"?kuEnv(b):(b.power?1:0);
  const strength=kuResp(b,b.L)*exc;
  const amp=b.amp;
  const h=kuHalf(b);
  let wave="",envp="";
  if(amp>0.02&&b.L>0){
    const N=44;let pts=[],ptp=[],ptm=[];
    for(let i=0;i<=N;i++){
      const mm=b.L*i/N,x=X(mm),s=Math.sin(Math.PI*(b.L-mm)/h);
      pts.push(x.toFixed(1)+","+(96-amp*13*s*Math.sin(b.phase)).toFixed(1));
      ptp.push(x.toFixed(1)+","+(96-amp*13*s).toFixed(1));
      ptm.push(x.toFixed(1)+","+(96+amp*13*s).toFixed(1));
    }
    envp=`<polyline points="${ptp.join(" ")}" fill="none" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/><polyline points="${ptm.join(" ")}" fill="none" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/>`;
    wave=`<polyline points="${pts.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2"/>`;
  }else{
    wave=`<line x1="${X(0)}" y1="96" x2="${X(b.L)}" y2="96" stroke="#38bdf8" stroke-width="1.6" opacity="0.55"/>`;
  }
  let dust="";
  if(b.dust){
    let dots="";
    for(let mm=8;mm<b.L;mm+=17)dots+=`<circle cx="${X(mm).toFixed(1)}" cy="110.5" r="1.2" fill="#d9b45c" opacity="0.5"/>`;
    let heaps="";
    kuHeaps(b).forEach(x=>{
      const hh=2.5+6.5*strength;
      heaps+=`<path d="M ${(X(x)-6).toFixed(1)} 111.5 Q ${X(x).toFixed(1)} ${(111.5-hh).toFixed(1)} ${(X(x)+6).toFixed(1)} 111.5 Z" fill="#e3c565" stroke="var(--ink)" stroke-width="0.5" opacity="${(0.4+0.6*Math.max(strength,0.2)).toFixed(2)}"/>`;
    });
    dust=dots+heaps;
  }
  let ruler="";
  for(let mm=0;mm<=1000;mm+=25){
    const x=X(mm),big=mm%100===0,mid=mm%50===0;
    ruler+=`<line x1="${x.toFixed(1)}" y1="126" x2="${x.toFixed(1)}" y2="${big?136:mid?132:129}" class="ins-tick"/>`;
    if(big)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="147" text-anchor="middle">${mm/10}</text>`;
  }
  const cursor=(pos,color,letter,sel)=>`
    ${sel?`<rect x="${(X(pos)-11).toFixed(1)}" y="42" width="22" height="112" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
    <line x1="${X(pos).toFixed(1)}" y1="58" x2="${X(pos).toFixed(1)}" y2="150" stroke="${color}" stroke-width="${sel?2.6:1.8}"/>
    <polygon points="${(X(pos)-6).toFixed(1)},58 ${X(pos)+6},58 ${X(pos).toFixed(1)},66" fill="${color}" stroke="var(--ink)" stroke-width="0.7"/>
    <text x="${X(pos).toFixed(1)}" y="50" text-anchor="middle" style="font-size:10px;font-weight:800" fill="${color}">${letter}</text>`;
  const tY=50-(b.tempC/50)*38;
  let thScale="";
  for(let tv=0;tv<=40;tv+=10){
    const y=50-(tv/50)*38;
    thScale+=`<line x1="324" y1="${y.toFixed(1)}" x2="328" y2="${y.toFixed(1)}" class="ins-tick"/><text class="ins-num-sm" x="322" y="${(y+3).toFixed(1)}" text-anchor="end">${tv}</text>`;
  }
  const thermo=`<g>
    <rect x="330" y="8" width="6" height="44" rx="3" fill="var(--surface2)" stroke="var(--muted)" stroke-width="0.9"/>
    <rect x="331.5" y="${tY.toFixed(1)}" width="3" height="${(56-tY).toFixed(1)}" fill="#dc2626"/>
    <circle cx="333" cy="56" r="6.5" fill="#dc2626" stroke="var(--muted)" stroke-width="0.9"/>
    ${thScale}
    <text class="ins-num-sm" x="333" y="76" text-anchor="middle" dir="ltr">${b.tempC} °C</text>
    <text class="ins-num-sm" x="333" y="88" text-anchor="middle">${T("الترمومتر","thermometer")}</text>
  </g>`;
  let head="";
  if(mode==="air"){
    head=`<g opacity="${b.power?1:0.55}">
      <rect x="12" y="78" width="16" height="36" rx="3" class="ins-metal"/>
      <polygon points="28,84 50,74 50,118 28,108" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>
      <circle cx="47" cy="96" r="4" class="ins-hub"/>
      ${b.power?`<path d="M 20 66 A 34 34 0 0 1 44 66" fill="none" stroke="var(--amber)" stroke-width="1.6" opacity="0.8"/><path d="M 14 60 A 44 44 0 0 1 50 60" fill="none" stroke="var(--amber)" stroke-width="1.4" opacity="0.5"/>`:""}
      <text class="ins-num-sm" x="31" y="130" text-anchor="middle">${T("مكبر الصوت","loudspeaker")}</text>
    </g>`;
  }else{
    const ring=exc>=LAB_KUNDT.SND;
    head=`<g>
      ${ring?`<line x1="4" y1="91" x2="58" y2="91" stroke="var(--amber)" stroke-width="1.2" opacity="0.55"/><line x1="4" y1="101" x2="58" y2="101" stroke="var(--amber)" stroke-width="1.2" opacity="0.55"/>`:""}
      <line x1="4" y1="96" x2="58" y2="96" stroke="var(--ink)" stroke-width="3.4"/>
      <rect x="26" y="88" width="10" height="16" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>
      <rect x="52" y="80" width="7" height="32" rx="2" fill="#b45309"/>
      <rect x="59" y="82" width="4" height="28" fill="var(--ink)"/>
      <text class="ins-num-sm" x="31" y="130" text-anchor="middle">${T("القضيب المعدني (المسه لفركه)","metal rod (tap it to stroke it)")}</text>
      <text class="ins-num-sm" x="31" y="52" text-anchor="middle">${LANG==="en"?m.en:m.ar}</text>
      <text class="ins-num-sm" x="31" y="63" text-anchor="middle" dir="ltr">L = ${(m.Lrod/1000).toFixed(2)} m</text>
    </g>`;
  }
  const tray=b.dust?"":`<g>
    <path d="M 12 158 L 20 150 L 28 158 L 36 150 L 44 158 Z" fill="#e3c565" stroke="var(--ink)" stroke-width="0.8"/>
    <text class="ins-num-sm" x="28" y="146" text-anchor="middle">${T("رشّ الغبار","sprinkle dust")}</text>
  </g>`;
  /* rod rack: three sample rods, rod mode only */
  let rack="";
  if(mode==="rod"){
    rack=`<rect x="4" y="2" width="302" height="36" rx="8" fill="var(--surface)" stroke="var(--line)"/>`;
    b.samples.forEach((smp,i)=>{
      const x=KU2_RACK.x+i*KU2_RACK.dx,sel=i===(b.ix||0),mm=LAB_KUNDT.METALS[smp.mi];
      rack+=`<rect x="${x}" y="${KU2_RACK.y}" width="${KU2_RACK.w}" height="${KU2_RACK.h}" rx="6" fill="var(--amber)" opacity="${sel?0.25:0.04}"/>`;
      rack+=`<rect x="${x}" y="${KU2_RACK.y}" width="${KU2_RACK.w}" height="${KU2_RACK.h}" rx="6" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
      if(b.sel==="R"+i)rack+=`<rect x="${x-3}" y="${KU2_RACK.y-2}" width="${KU2_RACK.w+6}" height="${KU2_RACK.h+4}" rx="8" fill="none" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="5 4"/>`;
      rack+=`<text class="ins-num-sm" x="${x+KU2_RACK.w/2}" y="${KU2_RACK.y+13}" text-anchor="middle">${LANG==="en"?mm.en:mm.ar}${smp.rod?" ✓":""}</text>`;
      rack+=`<text class="ins-num-sm" x="${x+KU2_RACK.w/2}" y="${KU2_RACK.y+26}" text-anchor="middle" dir="ltr">L = ${(mm.Lrod/1000).toFixed(2)} m</text>`;
    });
  }
  /* instrument panel band */
  let panel=`<rect x="6" y="182" width="348" height="114" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  if(mode==="air"){
    const frac=(b.freq-LAB_KUNDT.FMIN)/(LAB_KUNDT.FMAX-LAB_KUNDT.FMIN);
    const ka=-2.4+frac*4.2;
    panel+=`<rect class="b13-body" x="14" y="190" width="340" height="98" rx="8"/>
    <rect x="22" y="198" width="114" height="34" rx="4" fill="#0f1b24"/>
    <text x="79" y="221" text-anchor="middle" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:15px;font-weight:700" fill="${b.power?"#7dd3fc":"#33503f"}">${b.power?b.freq+" Hz":"OFF"}</text>
    <text class="ins-num-sm" x="79" y="246" text-anchor="middle">${T("شاشة المولّد","generator display")}</text>
    <rect x="${KU2_ROCKER.x}" y="${KU2_ROCKER.y}" width="${KU2_ROCKER.w}" height="${KU2_ROCKER.h}" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="${b.sel==="F"?"#0d9488":"var(--ink)"}" stroke-width="${b.sel==="F"?2:1.1}"/>
    <text class="ins-num" x="${KU2_ROCKER.x+KU2_ROCKER.w/2}" y="${KU2_ROCKER.y+21}" text-anchor="middle">${b.power?"ON":"OFF"}</text>
    <text class="ins-num-sm" x="${KU2_ROCKER.x+KU2_ROCKER.w/2}" y="246" text-anchor="middle">${T("مفتاح الطاقة (المسه)","power (tap it)")}</text>
    <circle cx="${KU2_KNOB.cx}" cy="${KU2_KNOB.cy}" r="${KU2_KNOB.r}" fill="var(--surface2)" stroke="${b.sel==="F"?"#0d9488":"var(--ink)"}" stroke-width="${b.sel==="F"?2.2:1.4}"/>
    <line x1="${KU2_KNOB.cx}" y1="${KU2_KNOB.cy}" x2="${(KU2_KNOB.cx+(KU2_KNOB.r-6)*Math.cos(ka)).toFixed(1)}" y2="${(KU2_KNOB.cy+(KU2_KNOB.r-6)*Math.sin(ka)).toFixed(1)}" stroke="var(--ink)" stroke-width="2.4"/>
    <circle cx="${KU2_KNOB.cx}" cy="${KU2_KNOB.cy}" r="4" class="ins-hub"/>
    <text class="ins-num-sm" x="${KU2_KNOB.cx}" y="260" text-anchor="middle">${T("قرص التردد: اسحبه دائريًا","frequency knob: drag it round")}</text>`;
    KU2_FPADS.forEach(p=>{
      panel+=`<rect x="${p.x}" y="${KU2_FPADS_Y}" width="78" height="${KU2_FPADS_H}" rx="6" fill="var(--surface2)" stroke="var(--line)"/><text class="ins-num" x="${p.x+39}" y="${KU2_FPADS_Y+16}" text-anchor="middle" dir="ltr">${p.s>0?"+":"−"}${Math.abs(p.s)} Hz</text>`;
    });
  }else{
    const pct=Math.round(exc*100);
    panel+=`<rect x="${KU2_STROKE.x}" y="${KU2_STROKE.y}" width="${KU2_STROKE.w}" height="${KU2_STROKE.h}" rx="6" fill="var(--amber)" opacity="0.85" stroke="var(--ink)" stroke-width="1.1"/>
    <text class="ins-num" x="${KU2_STROKE.x+KU2_STROKE.w/2}" y="${KU2_STROKE.y+21}" text-anchor="middle">${T("افرك القضيب","STROKE")}</text>
    <text class="ins-num-sm" x="71" y="246" text-anchor="middle">${T("وسادة الفرك","stroke pad")}</text>
    <rect x="16" y="252" width="180" height="12" rx="6" fill="var(--surface2)" stroke="var(--line)"/>
    <rect x="16" y="252" width="${(180*Math.max(0,Math.min(1,exc))).toFixed(1)}" height="12" rx="6" fill="var(--amber)"/>
    <text class="ins-num-sm" x="106" y="278" text-anchor="middle">${T("ما بقي من رنين القضيب","ring remaining")}</text>
    <text class="ins-num" x="262" y="212" text-anchor="middle">${LANG==="en"?m.en:m.ar}</text>
    <text class="ins-num-sm" x="262" y="230" text-anchor="middle" dir="ltr">L = ${(m.Lrod/1000).toFixed(2)} m</text>
    <text class="ins-num-sm" x="262" y="248" text-anchor="middle">${exc>=LAB_KUNDT.SND?T("يرنّ ويقود الهواء: ","ringing, driving the air: ")+pct+"%":T("ساكن: افركه ليرنّ","silent: stroke it")}</text>
    <text class="ins-num-sm" x="262" y="266" text-anchor="middle">${T("اختر قضيبًا آخر من الرف أعلى المشهد","pick another rod on the rack above")}</text>`;
  }
  /* selection step pads band */
  const selName=b.sel==="L"?T("المكبس العاكس","the reflector piston"):b.sel==="A"?T("المؤشر A","cursor A"):b.sel==="B"?T("المؤشر B","cursor B"):T("قرص التردد","the frequency knob");
  let pads=`<rect x="6" y="304" width="348" height="64" rx="10" fill="var(--surface)" stroke="var(--line)"/>
  <text class="ins-num-sm" x="180" y="320" text-anchor="middle">${T("التحكم المختار (المس المكبس أو مؤشرًا لاختياره): ","Selected control (tap the piston or a cursor to select it): ")}${selName}${T(" · وسادات الخطوات بالمليمتر"," · step pads in millimetres")}</text>`;
  KU2_SPADS.forEach(p=>{
    pads+=`<rect x="${p.x}" y="${KU2_SPADS_Y}" width="80" height="${KU2_SPADS_H}" rx="6" fill="var(--surface2)" stroke="var(--line)"/><text class="ins-num" x="${p.x+40}" y="${KU2_SPADS_Y+19}" text-anchor="middle" dir="ltr">${p.s>0?"+":"−"}${Math.abs(p.s)} mm</text>`;
  });
  return `${rack}${thermo}${head}
   <rect x="50" y="76" width="300" height="40" rx="9" fill="url(#ku2Glass)" stroke="var(--muted)" stroke-width="1.2"/>
   ${envp}${wave}
   ${dust}
   ${b.sel==="L"?`<rect x="${(X(b.L)-5).toFixed(1)}" y="72" width="19" height="48" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <rect x="${X(b.L).toFixed(1)}" y="79" width="7" height="34" rx="2" class="ins-metal"/>
   <line x1="${(X(b.L)+7).toFixed(1)}" y1="96" x2="350" y2="96" stroke="var(--muted)" stroke-width="2"/>
   <circle cx="350" cy="96" r="3.4" class="ins-hub"/>
   <text class="ins-num-sm" x="356" y="161" text-anchor="end">${T("المكبس العاكس: اسحبه","reflector piston: drag it")}</text>
   ${ruler}
   ${cursor(b.curA,"#f59e0b","A",b.sel==="A")}
   ${cursor(b.curB,"#38bdf8","B",b.sel==="B")}
   ${tray}
   ${panel}
   ${pads}
   <rect class="b13-bench" x="0" y="370" width="360" height="6"/>`;
}
function buildKundt2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one dealt
     rod, HTML sliders) into the rack shape: the dealt rod
     becomes rack rod 1 with its recorded row preserved, and
     the other two rack places carry the metals farthest in
     accepted speed from it. */
  if(!Array.isArray(b.samples)){
    b.samples=ku2SamplesFor(b.mi||0);
    if(session.rod){const s0=b.samples.find(s=>s.mi===b.mi);if(s0)s0.rod=session.rod;}
    b.ix=0;
  }
  if(b.sel===undefined)b.sel="L";
  if(b.tblOpen===undefined)b.tblOpen=false;
  b.mi=ku2CurSample(b).mi;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <div class="lab-matrow" id="ku2Modes" style="align-items:center"></div>
   <p class="small" id="ku2State" style="margin:6px 0 0"></p>
   <div class="lab-scene" id="ku2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل أنبوبة كوندت: المس مفتاح الطاقة على لوحة المولّد، وأدر قرص التردد بسحبه دائريًا أو بوساداته، والمس صينية الغبار لرشّه، واسحب المكبس العاكس والمؤشرين A وB بيدك، ودقّق بوسادات الخطوات أسفل المشهد، وفي وضع القضيب المس قضيبًا على الرف لاختياره والمسه أو المس وسادة الفرك لفركه، والأسهم تنقّل الاختيار وتحرّكه","The Kundt's tube workspace: tap the power rocker on the generator panel, turn the frequency knob by dragging it round or with its pads, tap the dust tray to sprinkle, drag the reflector piston and the cursors A and B by hand, fine-adjust with the step pads below the scene, in rod mode tap a rod on the rack to choose it and tap it or the stroke pad to stroke it, and the arrow keys move the selection and the selected control")}"><svg id="ku2Svg" viewBox="0 0 ${KU2_GEO.W} ${KU2_GEO.H}" role="img" aria-label="${T("منصة أنبوبة كوندت واقعية: أنبوبة زجاجية يقودها مكبر صوت من مولّد إشارات بلوحة فيها شاشة ومفتاح طاقة وقرص تردد ووسادات، أو قضيب معدني من رف فيه ثلاثة قضبان، ومكبس عاكس ينزلق على مسطرة ومؤشرا قياس وترمومتر ووسادات خطوات للتحكم المختار","A realistic Kundt's tube bench: a glass tube driven by a loudspeaker from a signal generator whose panel carries a display, a power rocker, a frequency knob and pads, or by a metal rod from a rack of three rods, a reflector piston sliding on a ruler, two measuring cursors, a thermometer, and step pads for the selected control")}"><defs><linearGradient id="ku2Glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bae6fd" stop-opacity="0.35"/><stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.10"/><stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.25"/></linearGradient></defs></svg></div>
   <div id="ku2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ku2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ku2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="ku2Hint"></p>
   <div id="ku2TblPanel" style="display:none"></div>
   <div id="ku2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ku2Hint");
  const svg=q("#ku2Svg");
  let sceneKey="";
  const paintScene=()=>{
    const exc=kuEnv(b),snd=kuSounding(b);
    const key=[b.mode,b.power?1:0,b.dust?1:0,b.freq,b.L,b.curA,b.curB,b.tempC,b.mi,b.ix||0,b.sel,Math.round(b.amp*50),snd?1:0,Math.round(b.phase*2),Math.round(exc*20)].join("|");
    if(key!==sceneKey){sceneKey=key;if(svg)svg.innerHTML=ku2SceneInner(b);}
    const rd=q("#ku2Read");
    if(rd){
      const span=Math.abs(b.curB-b.curA),sharp=Math.round(kuResp(b,b.L)*100);
      const hA=kuHeapAt(b,b.curA),hB=kuHeapAt(b,b.curB);
      const onTxt=hh=>hh.d<=LAB_KUNDT.CURTOL?T("على كومة","on a heap"):T("بين الكومات (يبعد ","between heaps (")+hh.d.toFixed(1)+T(" مم عن أقرب كومة)"," mm from the nearest heap)");
      if(b.mode==="air"&&!b.power)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("المولّد مطفأ: لا مجال صوتي في الأنبوبة ولا نمط غبار. شغّله بلمس مفتاح الطاقة على لوحته.","The generator is off: there is no sound field in the tube and no dust pattern. Switch it on by tapping the power rocker on its panel.")}</p>`;
      else if(b.mode==="rod"&&!snd)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("القضيب ساكن: المسه أو المس وسادة الفرك فيرنّ ويقود عمود الهواء ما دام صوته باقيًا.","The rod is silent: tap it or the stroke pad and it rings and drives the air column while its ring lasts.")}</p>`;
      else rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("حدة الرنين عند هذا الطول: ","Resonance sharpness at this length: ")}<b dir="ltr">${sharp}%</b>${T(" · طول العمود: "," · column length: ")}<b dir="ltr">L = ${b.L} mm</b>${T(" · المؤشر A: "," · cursor A: ")}<b dir="ltr">${b.curA} mm</b> (${onTxt(hA)})${T(" · المؤشر B: "," · cursor B: ")}<b dir="ltr">${b.curB} mm</b> (${onTxt(hB)})${T(" · المدى بين المؤشرين: "," · span between the cursors: ")}<b dir="ltr">${span} mm</b>${T(" · حرارة المنصة: "," · bench temperature: ")}<b dir="ltr">${b.tempC} °C</b></p>`;
    }
    const st=q("#ku2State");
    if(st)st.textContent=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :b.mode==="air"
      ?(b.power?T("المولّد يعمل عند ","The generator is running at ")+b.freq+" Hz"+(b.dust?T("، والغبار مرشوش"," and the dust is sprinkled"):T("، والغبار لم يُرشّ بعد"," and the dust is not sprinkled yet")):T("المولّد مطفأ","The generator is off"))
      :(snd?T("القضيب يرنّ الآن: اصطد وقِس وسجّل قبل أن يخفت رنينه","The rod is ringing now: hunt, measure and record before its ring fades"):T("القضيب ساكن الآن","The rod is silent now"));
    const rb=q("#ku2Rec");
    if(rb)rb.textContent=b.mode==="air"?T("تسجيل الصف (التردد والمدى وعدد الفترات من المؤشرين)","Record the row (frequency, span and interval count from the cursors)"):T("تسجيل صف القضيب (المدى وعدد الفترات من المؤشرين)","Record the rod row (span and interval count from the cursors)");
    const tb=q("#ku2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+" + "+b.samples.filter(s=>s.rod).length+")";
  };
  const paint=()=>{paintScene();paintKu2Data(session);};
  session._ku2Paint=paint;
  const md=q("#ku2Modes");
  if(md){
    md.innerHTML=`<span class="small" style="align-self:center">${T("وضع المنصة:","Bench mode:")}</span>`
      +`<button type="button" class="lab-chip${b.mode==="air"?" on":""}" data-mode="air">${T("المرحلة الأولى: الهواء والمولّد","Stage 1: air and the generator")}</button>`
      +`<button type="button" class="lab-chip${b.mode==="rod"?" on":""}" data-mode="rod">${T("المرحلة الثانية: القضيب المعدني","Stage 2: the metal rod")}</button>`;
    md.querySelectorAll("button[data-mode]").forEach(ch=>ch.onclick=()=>{b.mode=ch.dataset.mode;b.struckAt=0;sceneKey="";paint();hint.textContent=b.mode==="rod"?T("انتقلت إلى وضع القضيب: اختر قضيبًا من الرف أعلى المشهد، وافركه بلمسه أو بوسادة الفرك، والمكبس والمؤشران والمسطرة نفسها تقيس أكوام الهواء عند تردد القضيب.","You switched to rod mode: choose a rod on the rack above the scene, stroke it by tapping it or the stroke pad, and the same piston, cursors and ruler measure the air heaps at the rod frequency."):T("عدت إلى وضع الهواء والمولّد: أدر قرص التردد واصطد الرنين بسحب المكبس.","You are back in air and generator mode: turn the frequency knob and hunt the resonance by dragging the piston.");});
  }
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ku2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ku2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const setSample=i=>{
    if(i===(b.ix||0))return;
    b.ix=i;b.mi=ku2CurSample(b).mi;b.struckAt=0;sceneKey="";paint();
    const mm=kuMetal(b);
    hint.textContent=T("ركّبت قضيب ","You fitted the ")+(LANG==="en"?mm.en:mm.ar)+T(" من الرف: قياسه المحفوظ "," rod from the rack: its preserved measurement is ")+(ku2CurSample(b).rod?T("موجود كما تركته","there exactly as you left it"):T("غير مسجل بعد، فافركه واصطد وقِس وسجّل","not recorded yet, so stroke it, hunt, measure and record"))+T(". قضبان الرف الأخرى تحتفظ بقياساتها كما هي.",". The other rods on the rack keep their measurements exactly as they are.");
  };
  const stroke=()=>{b.struckAt=Date.now();kuBeep(kuRodF(b),5,0.10);sceneKey="";paintScene();hint.textContent=T("رنّ القضيب بتردده الطولي ويقود عمود الهواء: اصطد الرنين بسحب المكبس وقِس بالمؤشرين وسجّل وهو يرنّ.","The rod is ringing at its longitudinal frequency and driving the air column: hunt the resonance by dragging the piston, measure with the cursors and record while it rings.");};
  const sprinkle=()=>{if(b.dust)return;b.dust=true;sceneKey="";paintScene();hint.textContent=T("انتشر الغبار على قاع الأنبوبة: الآن اصطد الرنين بسحب المكبس حتى تتجمع الأكوام عند العقد.","The dust is spread over the bottom of the tube: now hunt the resonance by dragging the piston until the heaps gather at the nodes.");};
  const togglePower=()=>{b.power=!b.power;if(b.power)kuBeep(b.freq,0.35,0.08);sceneKey="";paintScene();};
  const stepSel=d=>{
    /* The pads always answer: if the keyboard selection sits
       on the knob, a pad tap re-selects the piston (the pads'
       own default control) and applies its step at once. */
    if(b.sel!=="L"&&b.sel!=="A"&&b.sel!=="B")b.sel="L";
    if(b.sel==="L")b.L=Math.max(LAB_KUNDT.LMIN,Math.min(LAB_KUNDT.LMAX,b.L+d));
    else if(b.sel==="A")b.curA=Math.max(0,Math.min(1000,b.curA+d));
    else if(b.sel==="B")b.curB=Math.max(0,Math.min(1000,b.curB+d));
    sceneKey="";paintScene();
  };
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a tap. Every
     tap acts at pointerdown itself. Hit areas cover the
     whole drawing of each control: the full rocker, the
     full knob disc, each full pad, the full rack cell, the
     piston body together with its rod and hub, and a band
     around each cursor line over its whole drawn height. A
     drag is tracked by its pointer id and ends only at
     pointerup or pointercancel for that same id: a move
     that reports buttons = 0 never cancels it. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/KU2_GEO.W,r.height/KU2_GEO.H);
    const ox=(r.width-KU2_GEO.W*sc)/2,oy=(r.height-KU2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  let drag=null;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished||drag)return;
      const p=svgPt(e);
      if(b.mode==="rod"&&p.y>=KU2_RACK.y-3&&p.y<=KU2_RACK.y+KU2_RACK.h+3&&p.x>=KU2_RACK.x-4&&p.x<=KU2_RACK.x+3*KU2_RACK.dx){
        const i=Math.max(0,Math.min(2,Math.floor((p.x-KU2_RACK.x)/KU2_RACK.dx)));
        b.sel="R"+i;setSample(i);paintScene();return;
      }
      if(b.mode==="air"){
        if(p.x>=KU2_ROCKER.x&&p.x<=KU2_ROCKER.x+KU2_ROCKER.w&&p.y>=KU2_ROCKER.y&&p.y<=KU2_ROCKER.y+KU2_ROCKER.h){togglePower();return;}
        const dk=Math.hypot(p.x-KU2_KNOB.cx,p.y-KU2_KNOB.cy);
        if(dk<=KU2_KNOB.r+8){
          /* The knob turns incrementally from the grab point
             (Round 5 drag audit): the same 4.2 radian sweep and
             the same 5 Hz grid, but grabbing it away from its
             pointer never snaps the frequency. The cursors were
             relative already and only gain the release application
             in endDrag below. */
          drag={id:e.pointerId,type:"knob",last:Math.atan2(p.y-KU2_KNOB.cy,p.x-KU2_KNOB.cx),acc:0,startF:b.freq};
          try{svg.setPointerCapture(e.pointerId);}catch(err){}
          sceneKey="";paintScene();e.preventDefault();return;
        }
        for(const fp of KU2_FPADS){
          if(p.x>=fp.x&&p.x<=fp.x+78&&p.y>=KU2_FPADS_Y&&p.y<=KU2_FPADS_Y+KU2_FPADS_H){
            b.freq=Math.max(LAB_KUNDT.FMIN,Math.min(LAB_KUNDT.FMAX,b.freq+fp.s));sceneKey="";paintScene();return;
          }
        }
      }else{
        if(p.x>=KU2_STROKE.x&&p.x<=KU2_STROKE.x+KU2_STROKE.w&&p.y>=KU2_STROKE.y&&p.y<=KU2_STROKE.y+KU2_STROKE.h){stroke();return;}
        if(p.x>=0&&p.x<=66&&p.y>=40&&p.y<=134){stroke();return;}
      }
      if(!b.dust&&p.x>=4&&p.x<=58&&p.y>=140&&p.y<=170){sprinkle();return;}
      for(const sp of KU2_SPADS){
        if(p.x>=sp.x&&p.x<=sp.x+80&&p.y>=KU2_SPADS_Y&&p.y<=KU2_SPADS_Y+KU2_SPADS_H){stepSel(sp.s);return;}
      }
      if(p.y>=40&&p.y<=176){
        const mm=ku2MM(p.x);
        if(Math.abs(p.x-ku2X(b.curA))<=10){drag={id:e.pointerId,type:"A",off:mm-b.curA};b.sel="A";}
        else if(Math.abs(p.x-ku2X(b.curB))<=10){drag={id:e.pointerId,type:"B",off:mm-b.curB};b.sel="B";}
        else if(p.x>=ku2X(b.L)-8&&p.x<=358&&p.y>=68&&p.y<=126){drag={id:e.pointerId,type:"L",off:mm-b.L};b.sel="L";}
        if(drag){
          try{svg.setPointerCapture(e.pointerId);}catch(err){}
          const v=Math.round(mm-drag.off);
          if(drag.type==="L")b.L=Math.max(LAB_KUNDT.LMIN,Math.min(LAB_KUNDT.LMAX,v));
          else if(drag.type==="A")b.curA=Math.max(0,Math.min(1000,v));
          else b.curB=Math.max(0,Math.min(1000,v));
          sceneKey="";paintScene();e.preventDefault();return;
        }
      }
    });
    /* The drag math, factored out so the release point can be run
       through it at pointerup (Round 5 drag audit). */
    const applyDrag=p=>{
      if(drag.type==="knob"){
        const ang=Math.atan2(p.y-KU2_KNOB.cy,p.x-KU2_KNOB.cx);
        let d=ang-drag.last;
        if(d>Math.PI)d-=2*Math.PI;else if(d<-Math.PI)d+=2*Math.PI;
        drag.last=ang;drag.acc+=d;
        b.freq=Math.max(LAB_KUNDT.FMIN,Math.min(LAB_KUNDT.FMAX,Math.round((drag.startF+drag.acc/4.2*(LAB_KUNDT.FMAX-LAB_KUNDT.FMIN))/LAB_KUNDT.FSTEP)*LAB_KUNDT.FSTEP));
      }
      else{
        const v=Math.round(ku2MM(p.x)-drag.off);
        if(drag.type==="L")b.L=Math.max(LAB_KUNDT.LMIN,Math.min(LAB_KUNDT.LMAX,v));
        else if(drag.type==="A")b.curA=Math.max(0,Math.min(1000,v));
        else b.curB=Math.max(0,Math.min(1000,v));
      }
      sceneKey="";paintScene();
    };
    svg.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      applyDrag(svgPt(e));
    });
    const endDrag=e=>{
      if(drag&&e.pointerId===drag.id){
        if(e.type==="pointerup"){const p=svgPt(e);if(p)applyDrag(p);}
        drag=null;paintScene();
      }
    };
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
  }
  const sceneBox=q("#ku2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       vertical arrows move the selection between the
       frequency knob (air mode), the piston and the two
       cursors (the selected control carries the dashed teal
       frame), the horizontal arrows move the selected
       control by one step (1 mm, or 5 Hz at the knob), with
       Shift ten steps, and Enter on the knob toggles the
       power. */
    const order=b.mode==="air"?["F","L","A","B"]:["L","A","B"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];sceneKey="";paintScene();return;
    }
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=(e.key==="ArrowRight"?1:-1)*(e.shiftKey?10:1);
      if(b.sel==="F"&&b.mode==="air"){b.freq=Math.max(LAB_KUNDT.FMIN,Math.min(LAB_KUNDT.FMAX,b.freq+d*5));sceneKey="";paintScene();}
      else stepSel(d);
      return;
    }
    if((e.key==="Enter"||e.key===" ")&&b.sel==="F"&&b.mode==="air"){e.preventDefault();togglePower();}
  });
  q("#ku2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.dust){hint.textContent=T("لا غبار داخل الأنبوبة بعد: رشّ غبار الليكوبوديوم أولًا بلمس صينيته في المشهد، فمن غير غبار لا أكوام تُقاس ولا تسجيل.","There is no dust inside the tube yet: sprinkle the lycopodium dust first by tapping its tray in the scene, for without dust there are no heaps to measure and no recording.");return;}
    if(b.mode==="air"&&!b.power){hint.textContent=T("المولّد مطفأ فلا مجال صوتي ولا موجة واقفة: شغّله بلمس مفتاح الطاقة على لوحته، فالتسجيل يكون من مجال صوتي قائم فعلًا.","The generator is off, so there is no sound field and no standing wave: switch it on by tapping the power rocker on its panel, for a recording is made from a sound field actually present.");return;}
    if(b.mode==="rod"&&!kuSounding(b)){hint.textContent=T("القضيب ساكن أو خفت رنينه حتى لم يعد يقود الهواء: افركه من جديد بلمسه أو بوسادة الفرك وسجّل وهو يرنّ، فالتسجيل يكون من قيادة فعلية لا من ذاكرة رنين قديم.","The rod is silent or its ring has faded until it no longer drives the air: stroke it again by tapping it or the stroke pad and record while it rings, for a recording is made from an actual drive, not from the memory of an old ring.");return;}
    if(b.mode==="rod"&&new Set(session.rows.map(r=>r.f)).size<3){hint.textContent=T("المرحلة الثانية تحتاج سرعتك المستخرجة من المرحلة الأولى أولًا: أكمل ثلاثة صفوف على الأقل عند ثلاثة ترددات مختلفة في وضع الهواء حتى يفتح الاستخراج، ثم عد وسجّل صف القضيب.","Stage 2 needs your extracted speed from stage 1 first: complete at least three rows at three different frequencies in air mode until the extraction opens, then come back and record the rod row.");return;}
    if(!kuAtPeak(b)){
      const up=kuResp(b,Math.min(LAB_KUNDT.LMAX,b.L+1))>kuResp(b,Math.max(LAB_KUNDT.LMIN,b.L-1));
      hint.textContent=up
        ?T("الأكوام لم تبلغ أقصى حدّتها عند هذا الطول بعد، وما زالت تحتدّ كلما زاد طول العمود: اسحب المكبس أو حرّكه بوسادات الخطوات نحو أطوال أكبر حتى تقف الحدة عن النمو وتبدأ النقصان، فالقمة هي موضع التسجيل.","The heaps have not reached their greatest sharpness at this length yet, and they still sharpen as the column lengthens: drag the piston or move it with the step pads toward longer lengths until the sharpness stops growing and starts to fall; the peak is the recording position.")
        :T("تجاوزت قمة الرنين: الحدة عند الطول الأقصر بخطوة كانت أكبر. اسحب المكبس أو حرّكه بوسادات الخطوات نحو أطوال أقصر حتى تقف الحدة عن النمو وتبدأ النقصان في الاتجاهين، فالقمة هي موضع التسجيل.","You have passed the resonance peak: the sharpness one step shorter was greater. Drag the piston or move it with the step pads toward shorter lengths until the sharpness stops growing and starts to fall in both directions; the peak is the recording position.");
      return;
    }
    const hA=kuHeapAt(b,b.curA),hB=kuHeapAt(b,b.curB);
    if(hA.d>LAB_KUNDT.CURTOL||hB.d>LAB_KUNDT.CURTOL){
      const bad=hA.d>LAB_KUNDT.CURTOL?"A":"B";
      hint.textContent=T("المؤشر "+bad+" ليس على كومة: اسحبه أو حرّكه بوسادات الخطوات حتى يجلس على أقرب كومة غبار (يُقرأ وضعه في سطر القراءة)، فالمدى المقاس لا بد أن يبدأ من كومة وينتهي عند كومة.","Cursor "+bad+" is not on a heap: drag it or move it with the step pads until it sits on the nearest dust heap (its state is read in the readout line), for the measured span must start at a heap and end at a heap.");
      return;
    }
    const N=Math.abs(hB.i-hA.i),span=Math.abs(b.curB-b.curA);
    if(N<1){hint.textContent=T("المؤشران على الكومة نفسها: حرّك أحدهما إلى كومة أخرى بينها وبين الأولى عدة فترات.","Both cursors are on the same heap: move one of them to another heap several intervals away from the first.");return;}
    if(span<LAB_KUNDT.MINSPAN){hint.textContent=T("المدى بين المؤشرين "+span+" مم، وهو أقصر من الحد الأدنى 250 مم: خطأ الملليمتر الواحد في قراءة المسطرة يقع كله في مدى قصير فيكبر أثره النسبي. وسّع المدى إلى كومة أبعد حتى يتجاوز 250 مم.","The span between the cursors is "+span+" mm, shorter than the 250 mm minimum: the one millimetre ruler reading error falls entirely within a short span and its relative effect grows. Widen the span to a farther heap until it exceeds 250 mm.");return;}
    if(b.mode==="air"){
      const row={f:b.freq,span:span,N:N};
      const ex=session.rows.find(r=>r.f===b.freq);
      if(ex){Object.assign(ex,row);hint.textContent=T("حُدّث صف التردد "+b.freq+" Hz في جدول المرحلة الأولى بقياسك الجديد. واصل إلى تردد مختلف لم تسجّله بعد.","The row of frequency "+b.freq+" Hz in the stage 1 table has been updated with your new measurement. Move on to a different frequency you have not recorded yet.");}
      else{session.rows.push(row);hint.textContent=T("سُجّل صف التردد "+b.freq+" Hz: مدى "+span+" مم على "+N+" فترات، فنصف الطول الموجي "+(span/N).toFixed(1)+" مم. اختر ترددًا مختلفًا وكرر الصيد والقياس.","The row of frequency "+b.freq+" Hz is recorded: a span of "+span+" mm over "+N+" intervals, so the half wavelength is "+(span/N).toFixed(1)+" mm. Choose a different frequency and repeat the hunt and measurement.");}
    }else{
      const smp=ku2CurSample(b);
      smp.rod={span:span,N:N};
      session.rod=smp.rod;
      const lamA=2*(span/N)/10;
      hint.textContent=T("سُجّل صف قضيب "+(LANG==="en"?kuMetal(b).en:kuMetal(b).ar)+": مدى "+span+" مم على "+N+" فترات، فالطول الموجي في الهواء عند تردد القضيب "+lamA.toFixed(2)+" cm. انزل إلى الرسم والاستخراج أسفل مساحة العمل لترى تردد القضيب وسرعة الصوت في معدنه.","The row of the "+(LANG==="en"?kuMetal(b).en:kuMetal(b).ar)+" rod is recorded: a span of "+span+" mm over "+N+" intervals, so the wavelength in air at the rod frequency is "+lamA.toFixed(2)+" cm. Go down to the graph and extraction below the workspace to see the rod frequency and the speed of sound in its metal.");
    }
    paint();
  };
  paint();
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    const target=kuResp(b,b.L)*kuEnv(b);
    b.amp+=(target-b.amp)*0.35;
    if(Math.abs(target-b.amp)<0.01)b.amp=target;
    if(kuEnv(b)>0||b.amp>0.01)b.phase+=0.45;
    paintScene();
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintKu2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ku2TblPanel"),pD=stage.querySelector("#ku2Data");
  if(!pT||!pD)return;
  const b=session.bench,rows=session.rows;
  if(!Array.isArray(b.samples))return;
  const distinct=new Set(rows.map(r=>r.f));
  const vAcc=kuVair(b.tempC);
  const sl=distinct.size>=3?ku2SlopeOf(rows):null;
  const errV=sl?Math.abs(sl.slope-vAcc)/vAcc*100:null;
  const ad=ku2Adopted(b);
  let th=`<p class="small" style="margin:8px 0 0">${T("حرارة المنصة على الترمومتر: ","Bench temperature on the thermometer: ")}<b dir="ltr">${b.tempC} °C</b>${T(" · سرعة الصوت المقبولة عندها تُحسب عند الاستخراج من "," · the accepted speed of sound at it is computed at extraction from ")}<b dir="ltr">v = 331.3 + 0.606 × ${b.tempC}</b></p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:8px 0 0">${T("لا صفوف بعد: رشّ الغبار، وشغّل المولّد، واضبط ترددًا، واصطد الرنين بسحب المكبس، وقِس مدى عدة فترات بالمؤشرين، وسجّل.","No rows yet: sprinkle the dust, switch the generator on, set a frequency, hunt the resonance by dragging the piston, measure the span of several intervals with the cursors, and record.")}</p>`;
  }else{
    const body=rows.map((r,i)=>{const lam2=r.span/r.N;return `<tr><td dir="ltr">${r.f}</td><td dir="ltr">${r.span}</td><td dir="ltr">${r.N}</td><td dir="ltr">${(lam2/10).toFixed(2)}</td><td dir="ltr">${(2*lam2/10).toFixed(2)}</td><td dir="ltr">${(r.f*2*lam2/1000).toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-ku2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("");
    th+=`<h4 style="margin:10px 0 6px">${T("المرحلة الأولى: الطول الموجي عند ترددات المولّد","Stage 1: wavelength at the generator frequencies")}</h4><table class="tt"><thead><tr><th>${T("f (Hz)","f (Hz)")}</th><th>${T("المدى (mm)","Span (mm)")}</th><th>${T("الفترات N","Intervals N")}</th><th>${T("λ/2 (cm)","λ/2 (cm)")}</th><th>${T("λ (cm)","λ (cm)")}</th><th>${T("v = fλ (m/s)","v = fλ (m/s)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  const rodBody=b.samples.map((smp,i)=>{
    const mm=LAB_KUNDT.METALS[smp.mi];
    if(!smp.rod)return `<tr><td>${LANG==="en"?mm.en:mm.ar}</td><td dir="ltr">${(mm.Lrod/1000).toFixed(2)}</td><td colspan="3">${T("لا قياس بعد لهذا القضيب","No measurement yet for this rod")}</td><td></td></tr>`;
    const lamA=2*(smp.rod.span/smp.rod.N)/10;
    return `<tr><td>${LANG==="en"?mm.en:mm.ar}${i===(b.ix||0)?T(" (على المنصة)"," (on the bench)"):""}</td><td dir="ltr">${(mm.Lrod/1000).toFixed(2)}</td><td dir="ltr">${smp.rod.span}</td><td dir="ltr">${smp.rod.N}</td><td dir="ltr">${lamA.toFixed(2)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-ku2rdel="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
  }).join("");
  th+=`<h4 style="margin:12px 0 6px">${T("المرحلة الثانية: قضبان الرف الثلاثة، لكل قضيب قياسه المحفوظ","Stage 2: the three rack rods, each with its preserved measurement")}</h4><table class="tt"><thead><tr><th>${T("القضيب","Rod")}</th><th>${T("طوله (m)","Its length (m)")}</th><th>${T("المدى (mm)","Span (mm)")}</th><th>${T("الفترات N","Intervals N")}</th><th>${T("λ في الهواء (cm)","λ in air (cm)")}</th><th></th></tr></thead><tbody>${rodBody}</tbody></table>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-ku2del]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.ku2del,1);if(session._ku2Paint)session._ku2Paint();});
  pT.querySelectorAll("button[data-ku2rdel]").forEach(bt=>bt.onclick=()=>{b.samples[+bt.dataset.ku2rdel].rod=null;if(session.rod&&ku2CurSample(b)&&!ku2CurSample(b).rod)session.rod=null;if(session._ku2Paint)session._ku2Paint();});
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")}</h3>`;
  if(rows.length>=2){
    const pts=rows.map(r=>({x:1/r.f,y:2*(r.span/r.N)/1000})).sort((a,z)=>a.x-z.x);
    out+=labPlot12(pts,{prefix:"ku2G",aria:T("رسم الطول الموجي λ مقابل مقلوب التردد 1/f من صفوفك، مع خط الميل المار بالأصل عند اكتمال الاستخراج","Graph of the wavelength lambda against the reciprocal of the frequency 1/f from your rows, with the slope line through the origin once the extraction is complete"),xTitle:T("مقلوب التردد 1/f (10⁻³ s)","Reciprocal of the frequency 1/f (10⁻³ s)"),yTitle:T("الطول الموجي λ (m)","Wavelength λ (m)"),xMin:0,yMin:0,xMax:0.0021,yMax:0.72,fit:sl?{slope:sl.slope,inter:0}:null,xFmt:v=>(v*1000).toFixed(1),yFmt:v=>v.toFixed(2)});
  }
  if(!sl){
    const need=3-distinct.size;
    out+=`<p class="small" style="margin:8px 0 0">${rows.length===0
      ?T("يفتح الاستخراج حين تسجّل صفوفًا عند ثلاثة ترددات مختلفة على الأقل للمولّد، لأن ميل خط λ مقابل 1/f يحتاج نقاطًا عند ترددات متباعدة. لا صفوف مرحلة أولى بعد.","The extraction unlocks when you record rows at at least three different generator frequencies, because the slope of the λ against 1/f line needs points at spread frequencies. No stage 1 rows yet.")
      :T("يفتح الاستخراج حين تسجّل صفوفًا عند ثلاثة ترددات مختلفة على الأقل للمولّد، لأن ميل خط λ مقابل 1/f يحتاج نقاطًا عند ترددات متباعدة. سجّلت حتى الآن صفوفًا عند "+AR(distinct.size)+(distinct.size===1?" تردد واحد.":" ترددات مختلفة.")+" الناقص: "+AR(need)+(need===1?" تردد مختلف جديد.":" ترددات مختلفة جديدة."),"The extraction unlocks when you record rows at at least three different generator frequencies, because the slope of the λ against 1/f line needs points at spread frequencies. So far you have recorded rows at "+distinct.size+(distinct.size===1?" frequency.":" different frequencies.")+" Still missing: "+need+(need===1?" new different frequency.":" new different frequencies."))}</p>`;
    pD.innerHTML=out;return;
  }
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة الميل من أرقامك: مجموع ((1/f) × λ) على صفوفك","Slope step from your numbers: the sum of ((1/f) × λ) over your rows")}</span><b dir="ltr">${(sl.sxy*1e6).toFixed(3)} ×10⁻⁶</b></div>
     <div class="lab-xrow"><span>${T("ومجموع ((1/f) × (1/f)) على صفوفك","And the sum of ((1/f) × (1/f)) over your rows")}</span><b dir="ltr">${(sl.sxx*1e6).toFixed(4)} ×10⁻⁶</b></div>
     <div class="lab-xrow"><span>${T("الميل = المجموع الأول ÷ المجموع الثاني، وهو سرعة الصوت v نفسها","Slope = the first sum divided by the second sum, and it is the speed of sound v itself")}</span><b dir="ltr">${sl.slope.toFixed(2)} m/s</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة عند حرارة منضتك ","The accepted value at your bench temperature of ")}${b.tempC} °C: v = 331.3 + 0.606 × ${b.tempC}</span><b dir="ltr">${vAcc.toFixed(2)} m/s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في سرعة الهواء","Your percentage error in the air speed")}</span><b dir="ltr">${errV.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errV<=3.5?T("حكم الاستخراج: سرعتك المستخرجة تطابق القيمة المقبولة عند حرارة منضتك ضمن حد الدقة المطلوب (3.5٪)، وصفوف تردداتك المختلفة متسقة على خط واحد يمر بالأصل.","Extraction verdict: your extracted speed matches the accepted value at your bench temperature within the required accuracy bound (3.5%), and your rows at the different frequencies are consistent on one line through the origin."):T("حكم الاستخراج: سرعتك المستخرجة أبعد من حد الدقة المطلوب (3.5٪) عن القيمة المقبولة عند حرارة منضتك: راجع صفوفك، فالصف الشاذ عن الخط هو غالبًا قياس سُجّل بمؤشر لم يجلس على كومة أو بمدى قصير.","Extraction verdict: your extracted speed is farther than the required accuracy bound (3.5%) from the accepted value at your bench temperature: review your rows, for the row off the line is most likely a measurement recorded with a cursor not sitting on a heap or with a short span.")}</p>`;
  if(!ad){
    out+=`<p class="small" style="margin:10px 0 0">${T("بقيت المرحلة الثانية قبل الإنهاء: بدّل إلى وضع القضيب المعدني، واختر قضيبًا من الرف، وافركه حتى يرنّ، واصطد رنين عمود الهواء بالمكبس عند تردده، وقِس مدى عدة فترات بالمؤشرين وسجّل صف القضيب، فيُستخرج تردد القضيب وسرعة الصوت في معدنه من طوله وسرعتك المستخرجة. إكمال قضيب واحد يكفي.","Stage 2 remains before finishing: switch to the metal rod mode, choose a rod from the rack, stroke it until it rings, hunt the air column resonance with the piston at its frequency, measure the span of several intervals with the cursors and record the rod row, and the rod frequency and the speed of sound in its metal are extracted from its length and your extracted speed. Completing one rod is enough.")}</p>`;
    pD.innerHTML=out;return;
  }
  const smp=ad.smp,mm=LAB_KUNDT.METALS[smp.mi];
  const lamAm=2*(smp.rod.span/smp.rod.N)/1000;
  const fRod=sl.slope/lamAm;
  const vMet=2*(mm.Lrod/1000)*fRod;
  const errM=Math.abs(vMet-mm.v)/mm.v*100;
  out+=`<div class="lab-extract" style="margin-top:10px">
     <div class="lab-xrow"><span>${T("القضيب المعتمد في هذا الاستخراج: ","The rod adopted in this extraction: ")}${LANG==="en"?mm.en:mm.ar}</span><b dir="ltr">L = ${(mm.Lrod/1000).toFixed(2)} m</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي في الهواء عند تردد القضيب من قياسك","The wavelength in air at the rod frequency, from your measurement")}</span><b dir="ltr">λ = ${(lamAm*100).toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("تردد القضيب من سرعتك المستخرجة: f = v ÷ λ","The rod frequency from your extracted speed: f = v / λ")}</span><b dir="ltr">${sl.slope.toFixed(2)} / ${lamAm.toFixed(4)} = ${fRod.toFixed(1)} Hz</b></div>
     <div class="lab-xrow"><span>${T("سرعة الصوت في المعدن: vm = 2 × طول القضيب × تردده (طول القضيب نصف طول موجته)","Speed of sound in the metal: vm = 2 × rod length × its frequency (the rod length is half its wavelength)")}</span><b dir="ltr">2 × ${(mm.Lrod/1000).toFixed(2)} × ${fRod.toFixed(1)} = ${vMet.toFixed(0)} m/s</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لقضيب ","The accepted value for the ")}${LANG==="en"?mm.en:mm.ar}${T(" (تُكشف الآن)"," rod (revealed now)")}</span><b dir="ltr">${mm.v} m/s</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطئك في سرعة المعدن","Your percentage error in the metal speed")}</span><b dir="ltr">${errM.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 0">${errM<=3.5?T("حكم المرحلة الثانية: سرعة المعدن التي استخرجتها تطابق قيمة قضيبك المقبولة ضمن حد الدقة (3.5٪)، فطريقة كوندت نقلت قياسك من أكوام غبار على مسطرة إلى سرعة صوت في معدن لا تراه يهتز.","Stage 2 verdict: the metal speed you extracted matches the accepted value of your rod within the accuracy bound (3.5%), so Kundt's method carried your measurement from dust heaps on a ruler to a speed of sound in a metal whose vibration you cannot see."):T("حكم المرحلة الثانية: سرعة المعدن التي استخرجتها أبعد من حد الدقة (3.5٪) عن قيمة قضيبك المقبولة: أعد قياس تباعد الأكوام في وضع القضيب بمدى واسع والمؤشران على كومتين، وهو يرنّ والمكبس عند قمة الرنين.","Stage 2 verdict: the metal speed you extracted is farther than the accuracy bound (3.5%) from the accepted value of your rod: remeasure the heap spacing in rod mode with a wide span, both cursors on heaps, while it rings and the piston is at the resonance peak.")}</p>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const m2=LAB_KUNDT.METALS[s2.mi];
    return (LANG==="en"?m2.en:m2.ar)+": "+(s2.rod?T("مقاس ✓","measured ✓"):T("لا قياس بعد","not measured yet"));
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم قضبان الرف: ","Rack rods progress: ")}${sumLine}</p>`;
  const errScore=Math.max(errV,errM);
  const score=Math.max(0,Math.min(100,Math.round(100-10*errScore)));
  out+=`<button class="btn primary block" id="ku2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ku2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست سرعة الصوت في الهواء بأنبوبة كوندت بيدك عند "+AR(distinct.size)+" ترددات مختلفة للمولّد: رششت الغبار، وشغّلت المولّد من مفتاحه، وأدرت قرص تردده، واصطدت رنين عمود الهواء بسحب المكبس العاكس على المسطرة حتى أقصى حدة للأكوام، وقست مدى عدة فترات بين كومتين بالمؤشرين بدقة 1 مم عند كل صف. ومن رسمك λ مقابل 1/f جاء ميل خطك المار بالأصل بخطوته الصريحة من أرقامك "+AR(sl.slope.toFixed(2))+" m/s، مقابل القيمة المقبولة عند حرارة منضتك "+AR(b.tempC)+" °C وهي "+AR(vAcc.toFixed(2))+" m/s بنسبة خطأ "+AR(errV.toFixed(2))+"٪. ثم فركت قضيب "+mm.ar+" طوله "+AR((mm.Lrod/1000).toFixed(2))+" m حتى رنّ وقاد الهواء، وقست طول موجة الهواء عنده "+AR((lamAm*100).toFixed(2))+" cm، فخرج تردده "+AR(fRod.toFixed(1))+" Hz وسرعة الصوت في معدنه "+AR(vMet.toFixed(0))+" m/s مقابل المقبولة "+AR(mm.v)+" m/s بنسبة خطأ "+AR(errM.toFixed(2))+"٪. الدرس: أكوام غبار ساكنة على مسطرة تحمل طول موجة موجة واقفة بدقة الملليمتر، ومنها ومن تردد معلوم تخرج سرعة الصوت في وسطين مختلفين تمامًا، في الهواء وفي معدن صلب.",
      "You measured the speed of sound in air with a Kundt's tube by hand at "+distinct.size+" different generator frequencies: you sprinkled the dust, switched the generator on at its rocker, turned its frequency knob, hunted the resonance of the air column by dragging the reflector piston along the ruler to the greatest sharpness of the heaps, and measured the span of several intervals between two heaps with the cursors to 1 mm at every row. From your plot of lambda against 1/f, the slope of your line through the origin came out, by its explicit step from your own numbers, as "+sl.slope.toFixed(2)+" m/s, against the accepted value at your bench temperature of "+b.tempC+" °C, which is "+vAcc.toFixed(2)+" m/s, a percentage error of "+errV.toFixed(2)+"%. Then you stroked a "+mm.en+" rod of length "+(mm.Lrod/1000).toFixed(2)+" m until it rang and drove the air, measured the air wavelength at it as "+(lamAm*100).toFixed(2)+" cm, giving its frequency as "+fRod.toFixed(1)+" Hz and the speed of sound in its metal as "+vMet.toFixed(0)+" m/s against the accepted "+mm.v+" m/s, a percentage error of "+errM.toFixed(2)+"%. The lesson: still dust heaps on a ruler carry the wavelength of a standing wave to millimetre accuracy, and from them and a known frequency the speed of sound comes out in two entirely different media, in air and in a solid metal.");
    completeExp(session.exp,score,explain);
    if(session._ku2Paint)session._ku2Paint();
  };
}

/* ---------- W2 descriptor: Exp 64 ---------- */
Object.assign(LAB_DEFS,{
  64:{
    n:64,kind:"bench",
    formula:"v = f\\lambda \\qquad v(T) = 331.3 + 0.606\\,T \\qquad v_m = 2 L_r f_r",
    init(session){
      session.rod=null;
      session.bench={mode:"air",power:false,dust:false,freq:1000,L:500,curA:150,curB:550,tempC:LAB_KUNDT.TEMPS[ri(0,LAB_KUNDT.TEMPS.length-1)],mi:ri(0,LAB_KUNDT.METALS.length-1),struckAt:0,amp:0,phase:0};
      const b=session.bench;
      b.samples=ku2SamplesFor(b.mi);b.ix=0;b.sel="L";b.tblOpen=false;
    },
    instructions:{
      ar:{
        aim:"قياس سرعة الصوت في الهواء بأنبوبة كوندت بيدك: ضبط مولّد الإشارات على ثلاثة ترددات مختلفة على الأقل، واصطياد رنين عمود الهواء بسحب المكبس العاكس، وقياس تباعد أكوام الغبار بمسطرة المنصة، واستخراج السرعة من ميل خط λ مقابل 1/f عند حرارة منضتك، ثم استخراج سرعة الصوت في قضيب معدني من رنينه الطولي وطول موجة الهواء عنده.",
        idea:"موجة صوتية تسير في الأنبوبة وتنعكس عن المكبس الصلب فتتراكب مع نفسها موجة واقفة: عقد إزاحة يسكن عندها الهواء وبطون تهتز بينها، وتباعد العقد المتجاورة نصف الطول الموجي بالضبط. وغبار الليكوبوديوم الخفيف شاهد العقد: تقذفه البطون المهتزة ويستقر حيث يسكن الهواء، فيرسم أكوامًا حادة متباعدة بمقدار λ/2. وحدة الأكوام لا تبلغ أقصاها إلا حين يناسب طول عمود الهواء عددًا صحيحًا من أنصاف الطول الموجي، أي عند رنين العمود، ولهذا تحرّك المكبس حتى تصطاد الرنين ثم تقيس. وعلى هذه المنصة يُحسب موضع كل كومة وحدة النمط لحظيًا من v = fλ بسرعة الهواء الحقيقية عند حرارة جلستك، فالقياس الذي تسجّله من المسطرة قياسك أنت.",
        steps:[
          "اقرأ حرارة المنصة على الترمومتر في المشهد أولًا: سرعة الصوت التي ستستخرجها تُقارن بالقيمة المقبولة عند هذه الحرارة بالذات بعلاقة v = 331.3 + 0.606 T، فالحرارة جزء من نتيجتك.",
          "رشّ الغبار: المس صينية الغبار في المشهد فينتشر مسحوق الليكوبوديوم على قاع الأنبوبة. من غير غبار لا أكوام ولا قياس، والمنصة ترفض التسجيل قبله.",
          "شغّل مولّد الإشارات بلمس مفتاح الطاقة المرسوم على لوحة المولّد أسفل المشهد، ثم أدر قرص التردد بسحبه دائريًا حول مركزه، أو دقّق قيمته بوسادات التردد المرسومة بجانبه (±5 و±25 Hz)، واقرأ قيمته من شاشة المولّد الرقمية في اللوحة: هذا هو تردد صفّك. والمولّد مطفأ لا يوجد مجال صوتي ولا نمط ولا تسجيل.",
          "اصطد الرنين بالمكبس: اسحب المكبس العاكس نفسه في المشهد مقتربًا، ثم دقّق بوسادات الخطوات أسفل المشهد (±1 و±10 مم) وأنت تراقب حدة أكوام الغبار ونسبة الرنين في سطر القراءة: تبلغ الأكوام أقصى حدّتها عند أطوال الرنين L = nλ/2، وتنقص الحدة في الاتجاهين عند خطوة 1 مم من القمة. اللمس يختار عنصر التحكم (المكبس أو المؤشر A أو المؤشر B أو قرص التردد) ويظهر اختياره بإطار أخضر متقطع حوله، ووسادات الخطوات تحرّك العنصر المختار وحده. التسجيل يكون عند القمة وحدها.",
          "قِس التباعد بالمسطرة: اسحب المؤشرين A وB في المشهد حتى يجلس كل منهما على كومة، ودقّق موضعهما بوسادات الخطوات بعد لمس المؤشر لاختياره، واجعل بينهما عدة فترات لا فترة واحدة، واقرأ موضعيهما ومداهما بالملليمتر من سطر القراءة. المنصة تعدّ الفترات بين الكومتين من موضعيهما وتحسب λ/2 = المدى ÷ عدد الفترات، وترفض مدى أقصر من 250 مم لأن خطأ الملليمتر فيه كبير نسبيًا.",
          "اضغط زر التسجيل فيحفظ الصف: التردد والمدى وعدد الفترات ونصف الطول الموجي وسرعة الصف v = fλ. المنصة لا تقبل التسجيل إلا والمولّد يعمل والغبار مرشوش والمكبس عند قمة رنين والمؤشران على كومتين بمدى كافٍ.",
          "كرر الصيد والقياس والتسجيل عند ثلاثة ترددات مختلفة على الأقل حتى يكتمل جدول المرحلة الأولى، ولاحظ أن حاصل f × λ شبه ثابت في صفوفك لأنه سرعة الصوت نفسها. وافتح جدول القراءات بزر الجدول داخل مساحة العمل لمراجعة صفوفك وحذف أي صف في أي وقت.",
          "انزل إلى الرسم والاستخراج أسفل مساحة العمل واقرأ ميل خطك بخطواته الصريحة من أرقامك ومقارنة سرعتك بالقيمة المقبولة عند حرارتك. ثم نفّذ المرحلة الثانية: بدّل إلى وضع القضيب المعدني من شريحة الوضع، واختر قضيبًا من رف القضبان أعلى المشهد بلمسه (ثلاثة قضبان بمعادن مختلفة، لكل قضيب قياسه واستخراجه المحفوظان، وإكمال قضيب واحد يكفي)، وافرك القضيب بلمسه نفسه أو بلمس وسادة الفرك على اللوحة فيرنّ ويقود الهواء ما دام يرنّ، واصطد رنين العمود بسحب المكبس من جديد وقِس تباعد الأكوام وسجّل صف القضيب، فيُستخرج تردد القضيب وسرعة الصوت في معدنه وتُقارن بقيمته المقبولة، ثم اضغط زر إنهاء التجربة. وبلوحة المفاتيح: ركّز على المشهد، فالأسهم الرأسية تنقّل الاختيار بين قرص التردد والمكبس والمؤشرين، والأسهم الأفقية تحرّك العنصر المختار خطوة واحدة (1 مم، أو 5 Hz عند القرص) ومع Shift عشر خطوات، وEnter والاختيار على القرص يبدّل الطاقة."
        ],
        extract:"من صفوف المرحلة الأولى تحسب المنصة لكل صف الطول الموجي λ = ضعف (المدى ÷ عدد الفترات)، وترسم λ مقابل مقلوب التردد 1/f فتظهر نقاطك على خط يمر بالأصل. ويُحسب الميل أمامك بخطوته الصريحة: الميل يساوي مجموع ((1/f) × λ) مقسومًا على مجموع ((1/f) × (1/f)) من صفوفك أنت، وهذا الميل هو سرعة الصوت في الهواء نفسها. ثم تُعرض القيمة المقبولة عند حرارة منضتك المقاسة من v = 331.3 + 0.606 T بأرقامك ونسبة خطئك أمامها. وفي المرحلة الثانية يخرج تردد القضيب المعتمد من سرعتك المستخرجة وطول موجة الهواء الذي قسته له (f = v/λ)، ثم سرعة المعدن vm = 2 × طول القضيب × تردده، لأن طول القضيب نصف طول موجته الطولية، وتُقارن بقيمة المعدن المقبولة التي تُكشف عند الاستخراج.",
        watch:"أخطاء شائعة: التسجيل والمولّد مطفأ أو قبل رشّ الغبار، فلا مجال صوتي ولا أكوام أصلًا والمنصة ترفض. وقياس فترة واحدة بين كومتين متجاورتين: خطأ الملليمتر الواحد يقع كله في فترة واحدة، بينما مدى عدة فترات يوزّعه؛ ولهذا ترفض المنصة مدى أقصر من 250 مم. والتسجيل عند أول طول تبدو فيه الأكوام واضحة من غير تجربة خطوة الملليمتر في الاتجاهين: الرنين هو الموضع الذي تنقص عنده الحدة في الاتجاهين معًا. ووضع مؤشر في مسافة بين كومتين لا على كومة نفسها، فالمدى حينها لا يساوي عددًا صحيحًا من الفترات. ومقارنة سرعتك بقيمة كتابية عند حرارة مختلفة عن حرارة منضتك: السرعة تكبر بنحو 0.6 m/s مع كل درجة. ونسيان أن وسادات الخطوات تحرّك العنصر المختار وحده: المس العنصر نفسه أولًا حتى يحمل الإطار المتقطع ثم اضغط الوسادات."
      },
      en:{
        aim:"To measure the speed of sound in air with a Kundt's tube by hand: setting the signal generator to at least three different frequencies, hunting the resonance of the air column by dragging the reflector piston, measuring the spacing of the dust heaps with the bench ruler, extracting the speed from the slope of the lambda against 1/f line at your bench temperature, and then extracting the speed of sound in a metal rod from its longitudinal resonance and the air wavelength at it.",
        idea:"A sound wave travels down the tube, reflects from the rigid piston, and superposes with itself into a standing wave: displacement nodes where the air is still and antinodes vibrating between them, with neighbouring nodes spaced exactly half a wavelength apart. The light lycopodium dust is the witness of the nodes: the vibrating antinodes throw it away and it settles where the air is still, drawing sharp heaps spaced lambda/2 apart. The sharpness of the heaps reaches its maximum only when the length of the air column fits a whole number of half wavelengths, that is at the resonance of the column, which is why you move the piston until you hunt the resonance down and then measure. On this bench the position of every heap and the sharpness of the pattern are computed live from v = f lambda at the true speed of air at your session temperature, so the measurement you record from the ruler is your own.",
        steps:[
          "Read the bench temperature on the thermometer in the scene first: the speed of sound you extract is compared with the accepted value at this very temperature by v = 331.3 + 0.606 T, so the temperature is part of your result.",
          "Sprinkle the dust: tap the dust tray in the scene and the lycopodium powder spreads over the bottom of the tube. Without dust there are no heaps and no measurement, and the bench refuses recording before it.",
          "Switch the signal generator on by tapping the power rocker drawn on the generator panel below the scene, then turn the frequency knob by dragging it round its centre, or fine-adjust its value with the frequency pads drawn beside it (±5 and ±25 Hz), and read its value from the digital display of the generator on the panel: this is the frequency of your row. With the generator off there is no sound field, no pattern and no recording.",
          "Hunt the resonance with the piston: drag the reflector piston itself in the scene to approach, then fine-tune with the step pads below the scene (±1 and ±10 mm) while watching the sharpness of the dust heaps and the resonance percentage in the readout line: the heaps are sharpest at the resonance lengths L = n lambda/2, and the sharpness falls in both directions at the 1 mm step from the peak. A tap selects a control (the piston, cursor A, cursor B or the frequency knob) and shows the selection with a dashed teal frame around it, and the step pads move the selected control alone. Recording happens at the peak alone.",
          "Measure the spacing with the ruler: drag the cursors A and B in the scene until each sits on a heap, fine-adjust them with the step pads after tapping a cursor to select it, and put several intervals between them, not a single one, and read their positions and span in millimetres from the readout line. The bench counts the intervals between the two heaps from their positions and computes lambda/2 = span divided by the number of intervals, and refuses a span shorter than 250 mm because the millimetre error in it is relatively large.",
          "Press the record button and the row is stored: the frequency, the span, the number of intervals, the half wavelength and the row speed v = f lambda. The bench accepts a recording only with the generator running, the dust sprinkled, the piston at a resonance peak and both cursors on heaps with a sufficient span.",
          "Repeat the hunt, measurement and recording at at least three different frequencies until the stage 1 table is complete, and note that the product f × lambda is nearly constant across your rows, because it is the speed of sound itself. Open the readings table with the table button inside the workspace to review your rows and delete any row at any time.",
          "Go down to the graph and extraction below the workspace and read the slope of your line with its explicit steps from your numbers and the comparison of your speed with the accepted value at your temperature. Then carry out stage 2: switch to the metal rod mode with the mode chip, choose a rod from the rod rack above the scene by tapping it (three rods of different metals, each rod with its own preserved measurement and extraction, and completing one rod is enough), stroke the rod by tapping the rod itself or the stroke pad on the panel so it rings and drives the air while it rings, hunt the resonance of the column by dragging the piston again, measure the heap spacing and record the rod row, and the rod frequency and the speed of sound in its metal are extracted and compared with its accepted value; then press the finish button. On the keyboard: focus the scene, the vertical arrows move the selection between the frequency knob, the piston and the two cursors, the horizontal arrows move the selected control by one step (1 mm, or 5 Hz at the knob), ten steps with Shift, and Enter with the knob selected toggles the power."
        ],
        extract:"From your stage 1 rows the bench computes the wavelength of each row, lambda = twice (span divided by the number of intervals), and plots lambda against the reciprocal of the frequency 1/f, so your points appear on a line through the origin. The slope is computed in front of you with its explicit step: the slope equals the sum of ((1/f) × lambda) divided by the sum of ((1/f) × (1/f)), from your own rows, and this slope is the speed of sound in air itself. Then the accepted value at your measured bench temperature is shown from v = 331.3 + 0.606 T with your numbers and your percentage error against it. In stage 2 the frequency of the adopted rod comes out of your extracted speed and the air wavelength you measured for it (f = v/lambda), then the metal speed vm = 2 × rod length × its frequency, because the rod length is half its longitudinal wavelength, and it is compared with the accepted value of the metal, revealed at extraction.",
        watch:"Common mistakes: recording with the generator off or before sprinkling the dust, for then there is no sound field and no heaps at all and the bench refuses. Measuring a single interval between two neighbouring heaps: the one millimetre error falls entirely within one interval, while a span of several intervals spreads it; that is why the bench refuses a span shorter than 250 mm. Recording at the first length where the heaps look clear without trying the millimetre step in both directions: resonance is the position where the sharpness falls in both directions together. Placing a cursor in a gap between heaps instead of on a heap itself, for then the span does not equal a whole number of intervals. Comparing your speed with a book value at a temperature different from your bench temperature: the speed grows by about 0.6 m/s with every degree. And forgetting that the step pads move the selected control alone: tap the control itself first, until it carries the dashed frame, then press the pads."
      }
    }
  }
});
LAB_BENCH_BUILDERS[64]=buildKundt2Bench;

/* ================= EXP 89: MICROWAVE INTERFERENCE (mwi2) ================= */
/* The ONE reading geometry of the rebuilt Exp 89 bench, plus
   the drawn control rectangles of its control panel. The
   scene drawing, the pointer conversion and every hit test
   read these same numbers. CY is the track centre line and
   PXC the scene pixels per centimetre of track travel, the
   very factors the shipped scene drew with. */
const MWI2_GEO={W:360,H:492,CY:140,PXC:1.4};
const MWI2_ROCKER={x:14,y:446,w:96,h:30};
const MWI2_PADS=[{s:-1,x:126,w:50},{s:-0.1,x:180,w:50},{s:0.1,x:234,w:50},{s:1,x:288,w:56}];
const MWI2_PADS_Y=446,MWI2_PADS_H=30;
function mwi2YOf(pos){return MWI2_GEO.CY-pos*MWI2_GEO.PXC;}
function mwi2PosOf(y){return (MWI2_GEO.CY-y)/MWI2_GEO.PXC;}
function mwi2SceneInner(b){
  const cy=MWI2_GEO.CY,pxC=MWI2_GEO.PXC,pyOf=mwi2YOf;
  const ry=pyOf(b.pos);
  const I=b.power?mwiI(b.pos):0;
  let top="";
  top+=`<rect x="16" y="124" width="36" height="32" rx="3" fill="${b.power?"#0e7c9c":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<polygon points="52,128 52,152 68,160 68,120" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.2"/>`;
  top+=`<circle cx="34" cy="140" r="3.2" fill="${b.power?"#7dd3e8":"var(--muted)"}"/>`;
  top+=`<text class="ins-num-sm" x="42" y="176" text-anchor="middle" style="font-size:9px">${T("مرسل موجات دقيقة (المسه للطاقة)","Microwave transmitter (tap it for power)")}</text>`;
  top+=`<text class="ins-num-sm" x="42" y="189" text-anchor="middle" style="font-size:9px" dir="ltr">10.5 GHz</text>`;
  if(b.power){
    top+=`<polygon points="68,133 128,136 128,144 68,147" fill="var(--teal)" opacity="0.10"/>`;
    [26,52,78].forEach((r,ri)=>{
      [cy-5.6,cy+5.6].forEach(sy=>{
        const a1=-48*Math.PI/180,a2=48*Math.PI/180;
        const x1=128+r*Math.cos(a1),y1=sy+r*Math.sin(a1),x2=128+r*Math.cos(a2),y2=sy+r*Math.sin(a2);
        top+=`<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--teal)" stroke-width="1.1" opacity="${(0.30-ri*0.09).toFixed(2)}"/>`;
      });
    });
    top+=`<line x1="128" y1="${(cy-5.6).toFixed(1)}" x2="292" y2="${ry.toFixed(1)}" stroke="var(--teal)" stroke-width="1" opacity="0.45"/>`;
    top+=`<line x1="128" y1="${(cy+5.6).toFixed(1)}" x2="292" y2="${ry.toFixed(1)}" stroke="var(--teal)" stroke-width="1" opacity="0.45"/>`;
  }
  top+=`<line x1="68" y1="140" x2="292" y2="140" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="5 4"/>`;
  top+=`<rect x="124" y="44" width="8" height="192" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<rect x="124" y="${(cy-8.6).toFixed(1)}" width="8" height="6" fill="var(--surface)"/>`;
  top+=`<rect x="124" y="${(cy+2.6).toFixed(1)}" width="8" height="6" fill="var(--surface)"/>`;
  top+=`<line x1="116" y1="${(cy-5.6).toFixed(1)}" x2="116" y2="${(cy+5.6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/><line x1="112" y1="${(cy-5.6).toFixed(1)}" x2="120" y2="${(cy-5.6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/><line x1="112" y1="${(cy+5.6).toFixed(1)}" x2="120" y2="${(cy+5.6).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/>`;
  top+=`<text class="ins-num-sm" x="128" y="34" text-anchor="middle" style="font-size:9px">${T("حاجز معدني بشقين: ","Metal barrier with two slits: ")}<tspan dir="ltr">d = 8.0 cm</tspan></text>`;
  top+=`<line x1="292" y1="42" x2="292" y2="238" stroke="var(--ink)" stroke-width="2.4"/>`;
  top+=`<line x1="284" y1="42" x2="300" y2="42" stroke="var(--ink)" stroke-width="2"/><line x1="284" y1="238" x2="300" y2="238" stroke="var(--ink)" stroke-width="2"/>`;
  top+=`<text class="ins-num-sm" x="292" y="30" text-anchor="middle" style="font-size:9px">${T("المستقبِل: اسحبه على المسار","Receiver: drag it along the track")}</text>`;
  if(b.kbd==="rx")top+=`<rect x="264" y="${(ry-24).toFixed(1)}" width="56" height="48" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  top+=`<rect x="283" y="${(ry-9).toFixed(1)}" width="18" height="18" rx="2" fill="${b.power?"#fdf6e3":"var(--surface)"}" stroke="var(--ink)" stroke-width="1.6"/>`;
  top+=`<polygon points="283,${(ry-4).toFixed(1)} 276,${ry.toFixed(1)} 283,${(ry+4).toFixed(1)}" fill="var(--ink)"/>`;
  let ruler=`<line x1="310" y1="42" x2="310" y2="238" stroke="var(--ink)" stroke-width="1.2"/>`;
  for(let v=-70;v<=70;v+=5){
    const py=pyOf(v),maj=v%10===0;
    ruler+=`<line x1="310" y1="${py.toFixed(1)}" x2="${maj?318:314}" y2="${py.toFixed(1)}" stroke="var(--ink)" stroke-width="${maj?1.1:0.7}"/>`;
    if(maj)ruler+=`<text class="ins-num-sm" x="321" y="${(py+3).toFixed(1)}" style="font-size:8px" dir="ltr">${v}</text>`;
  }
  ruler+=`<text class="ins-num-sm" x="330" y="30" text-anchor="middle" style="font-size:8px" dir="ltr">cm</text>`;
  top+=ruler;
  top+=`<text class="ins-num-sm" x="210" y="250" text-anchor="middle" style="font-size:9px">${T("بعد المسار عن الحاجز: ","Distance of the track from the barrier: ")}<tspan dir="ltr">D = 60 cm</tspan></text>`;
  top+=`<line x1="132" y1="256" x2="288" y2="256" stroke="var(--muted)" stroke-width="0.9"/><line x1="132" y1="252" x2="132" y2="260" stroke="var(--muted)" stroke-width="0.9"/><line x1="288" y1="252" x2="288" y2="260" stroke="var(--muted)" stroke-width="0.9"/>`;
  const winC=Math.max(-62,Math.min(62,b.pos)),winLo=winC-8;
  const Xr=v=>16+(v-winLo)/16*328;
  let mag=`<text class="ins-num-sm" x="16" y="282">${T("مسطرة المسار مكبرة (بالسنتيمتر): اقرأ موضع المستقبِل عند العلامة الخضراء","The track ruler, magnified (in centimetres): read the position of the receiver at the teal mark")}</text>`;
  mag+=`<line x1="16" y1="298" x2="344" y2="298" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let k=Math.ceil(winLo*10);k<=Math.floor((winLo+16)*10);k++){
    const v=k/10,x=Xr(v),isInt=Math.abs(v-Math.round(v))<1e-9,isHalf=Math.abs(v*2-Math.round(v*2))<1e-9;
    const hh=isInt?11:(isHalf?8:5);
    mag+=`<line x1="${x.toFixed(1)}" y1="298" x2="${x.toFixed(1)}" y2="${298+hh}" stroke="var(--ink)" stroke-width="${isInt?1.2:0.8}"/>`;
    if(isInt)mag+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="322" text-anchor="middle" style="font-size:9px" dir="ltr">${Math.round(v)}</text>`;
  }
  const mx=Xr(b.pos);
  mag+=`<line x1="${mx.toFixed(1)}" y1="288" x2="${mx.toFixed(1)}" y2="312" stroke="var(--teal)" stroke-width="1.8"/><polygon points="${(mx-5).toFixed(1)},288 ${(+mx+5).toFixed(1)},288 ${mx.toFixed(1)},295" fill="var(--teal)"/>`;
  const mcx=180,mcy=424,R=76;
  const pt=(Iv,r)=>{const th=Math.PI*(1-Iv);return [mcx+r*Math.cos(th),mcy-r*Math.sin(th)];};
  let meter=`<text class="ins-num-sm" x="16" y="344">${T("مقياس الإشارة التناظري: الإبرة تتبع شدة التداخل الحقيقية عند موضع المستقبِل الآن","The analog signal meter: the needle follows the true interference intensity at the present position of the receiver")}</text>`;
  const pL=pt(0,R),pR=pt(1,R);
  meter+=`<path d="M ${pL[0].toFixed(1)} ${pL[1].toFixed(1)} A ${R} ${R} 0 0 1 ${pR[0].toFixed(1)} ${pR[1].toFixed(1)} Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>`;
  for(let v=0;v<=10;v++){
    const Iv=v/10,maj=v%5===0;
    const t1=pt(Iv,R-2),t2=pt(Iv,R-2-(maj?14:9));
    meter+=`<line x1="${t1[0].toFixed(1)}" y1="${t1[1].toFixed(1)}" x2="${t2[0].toFixed(1)}" y2="${t2[1].toFixed(1)}" stroke="var(--ink)" stroke-width="${maj?1.2:0.8}"/>`;
    if(maj){const tn=pt(Iv,R-30);meter+=`<text class="ins-num-sm" x="${tn[0].toFixed(1)}" y="${(tn[1]+3).toFixed(1)}" text-anchor="middle" style="font-size:9px" dir="ltr">${v*10}</text>`;}
  }
  meter+=`<text class="ins-num-sm" x="180" y="392" text-anchor="middle" style="font-size:9px">${b.power?T("شدة نسبية","Relative intensity"):T("لا إشارة: المرسل مطفأ","No signal: the transmitter is off")}</text>`;
  const nd=pt(I,R-18);
  const tail=pt(I,-14);
  meter+=`<line x1="${tail[0].toFixed(1)}" y1="${tail[1].toFixed(1)}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}" stroke="var(--red)" stroke-width="2.4" stroke-linecap="round"/>`;
  meter+=`<circle cx="${mcx}" cy="${mcy}" r="6" class="ins-hub"/>`;
  /* control panel: drawn power rocker and step pads */
  let panel=`<rect x="6" y="438" width="348" height="46" rx="9" fill="var(--surface)" stroke="var(--line)"/>
  <rect x="${MWI2_ROCKER.x}" y="${MWI2_ROCKER.y}" width="${MWI2_ROCKER.w}" height="${MWI2_ROCKER.h}" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.1"/>
  <text class="ins-num" x="${MWI2_ROCKER.x+MWI2_ROCKER.w/2}" y="${MWI2_ROCKER.y+19}" text-anchor="middle">${b.power?"POWER ON":"POWER OFF"}</text>`;
  MWI2_PADS.forEach(p=>{
    panel+=`<rect x="${p.x}" y="${MWI2_PADS_Y}" width="${p.w}" height="${MWI2_PADS_H}" rx="6" fill="var(--surface2)" stroke="var(--line)"/><text class="ins-num" x="${p.x+p.w/2}" y="${MWI2_PADS_Y+19}" text-anchor="middle" dir="ltr">${p.s>0?"+":"−"}${Math.abs(p.s)} cm</text>`;
  });
  return `<text class="ins-num-sm" x="180" y="16" text-anchor="middle">${T("منظر علوي: مرسل وحاجز بشقين ومسار المستقبِل","Top view: a transmitter, a two-slit barrier and the receiver track")}</text>
   ${top}
   ${mag}
   ${meter}
   ${panel}
   <rect class="b13-bench" x="0" y="486" width="360" height="6"/>`;
}
function buildMwi2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="rx";
  if(b.tab)delete b.tab;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="mwi2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="mwi2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تداخل الموجات الدقيقة: المس المرسل أو مفتاح الطاقة على لوحة التحكم لتشغيله، واسحب المستقبِل على مساره بيدك، ودقّق موضعه بوسادات الخطوات على اللوحة أو بالأسهم، واقرأ موضعه من مسطرة المسار المكبرة","The microwave interference workspace: tap the transmitter or the power rocker on the control panel to switch it on, drag the receiver along its track by hand, fine-adjust its position with the step pads on the panel or with the arrow keys, and read its position from the magnified track ruler")}"><svg id="mwi2Svg" viewBox="0 0 ${MWI2_GEO.W} ${MWI2_GEO.H}" role="img" aria-label="${T("منصة تداخل موجات دقيقة واقعية: مرسل تردده 10.5 GHz وحاجز معدني بشقين فاصلُهما 8.0 cm ومسار مستقبِل موازٍ للحاجز على بعد 60 cm بمسطرة سنتيمتر مكبرة ومقياس إشارة تناظري ولوحة تحكم فيها مفتاح طاقة ووسادات خطوات","A realistic microwave interference bench: a transmitter of frequency 10.5 GHz, a metal barrier with two slits separated by 8.0 cm, a receiver track parallel to the barrier at a distance of 60 cm with a magnified centimetre ruler, an analog signal meter, and a control panel with a power rocker and step pads")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="mwi2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="mwi2Rec" style="flex:1;min-height:52px">${T("تسجيل هذا الموضع","Record this position")}</button>
     <button type="button" class="btn ghost" id="mwi2Redo" style="min-height:52px;display:none">${T("مسح الكل","Clear all")}</button>
   </div>
   <p class="small lab-hint" id="mwi2Hint"></p>
   <div id="mwi2TblPanel" style="display:none"></div>
   <div id="mwi2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#mwi2Hint");
  const svg=q("#mwi2Svg");
  const paintScene=()=>{if(svg)svg.innerHTML=mwi2SceneInner(b);};
  const paint=()=>{
    if(!q("#mwi2Svg"))return;
    const ex=mwiExtract(b.runs);
    const tb=q("#mwi2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+b.runs.length+")";
    const rd=q("#mwi2Redo");if(rd)rd.style.display=b.runs.length>0&&!session.finished?"":"none";
    const stx=q("#mwi2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("المرسل ","The transmitter is ")+(b.power?T("يعمل","on"):T("مطفأ","off"))+T(". نهاياتك العظمى المحسوبة المميزة عددها ",". Your counted distinct maxima number ")+ex.gates.distinct+T(" من "," of ")+LAB_MWI.NEED+T(" مطلوبة بينها المركزية، ومجموع مواضعك المسجلة "," required, the central one among them, and your total recorded positions are ")+b.runs.length+T(" من أصل "," of at most ")+LAB_MWI.MAXRUNS+T(". والمستقبِل واقف الآن عند الموضع الذي تقرؤه على مسطرة المسار المكبرة عند العلامة الخضراء، وهو الموضع نفسه الذي سيُختم إن سجّلت الآن.",". The receiver now stands at the position you read on the magnified track ruler at the teal mark, and that very position is what will be stamped if you record now.");
    paintScene();
    paintMwi2Data(session);
  };
  session._mwi2Paint=paint;
  const snap=v=>Math.round(v*10)/10;
  const setPos=v=>{b.pos=Math.max(LAB_MWI.TRANGE[0],Math.min(LAB_MWI.TRANGE[1],snap(v)));paintScene();};
  const togglePower=()=>{b.power=!b.power;paint();hint.textContent=b.power?T("المرسل يعمل: ازحلق المستقبِل على المسار وراقب إبرة المقياس تصعد وتهبط مع شدة التداخل الحقيقية، وقف به حيث تبلغ الإبرة قمتها.","The transmitter is on: slide the receiver along the track and watch the needle of the meter rise and fall with the true interference intensity, and stop where the needle reaches its peak."):T("المرسل مطفأ: لا إشارة عند المستقبِل وإبرة المقياس على الصفر، والتسجيل مستحيل حتى تشغّله.","The transmitter is off: there is no signal at the receiver, the needle of the meter rests at zero, and recording is impossible until you switch it on.");};
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#mwi2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#mwi2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform. Every tap acts at
     pointerdown itself. Hit areas cover the whole drawing
     of each control: the full transmitter body with its
     horn, the full power rocker, each full step pad, and
     the receiver together with its horn and a margin around
     it over the whole height of its travel band. The drag
     is tracked by its pointer id and ends only at
     pointerup or pointercancel for that same id: a move
     that reports buttons = 0 never cancels it. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/MWI2_GEO.W,r.height/MWI2_GEO.H);
    const ox=(r.width-MWI2_GEO.W*sc)/2,oy=(r.height-MWI2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  let drag=null;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished||drag)return;
      const p=svgPt(e);
      if(p.x>=MWI2_ROCKER.x&&p.x<=MWI2_ROCKER.x+MWI2_ROCKER.w&&p.y>=MWI2_ROCKER.y&&p.y<=MWI2_ROCKER.y+MWI2_ROCKER.h){togglePower();return;}
      for(const pd of MWI2_PADS){
        if(p.x>=pd.x&&p.x<=pd.x+pd.w&&p.y>=MWI2_PADS_Y&&p.y<=MWI2_PADS_Y+MWI2_PADS_H){setPos(b.pos+pd.s);return;}
      }
      if(p.x>=6&&p.x<=78&&p.y>=106&&p.y<=200){togglePower();return;}
      const ry=mwi2YOf(b.pos);
      if(p.x>=258&&p.x<=324&&Math.abs(p.y-ry)<=26){
        /* The receiver keeps its grab offset (Round 5 drag audit):
           the hit band is 26 units tall around its standing
           position, and the absolute mapping used to snap it. */
        drag={id:e.pointerId,off:p.y-ry};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();return;
      }
    });
    /* The drag math, factored out so the release point can be run
       through it at pointerup (Round 5 drag audit). */
    const applyDrag=p=>{setPos(mwi2PosOf(p.y-drag.off));};
    svg.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      applyDrag(svgPt(e));
    });
    const endDrag=e=>{
      if(drag&&e.pointerId===drag.id){
        if(e.type==="pointerup"){const p=svgPt(e);if(p)applyDrag(p);}
        drag=null;paint();
      }
    };
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
  }
  const sceneBox=q("#mwi2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       vertical arrows move the receiver by one 0.1 cm step,
       by 1.0 cm with Shift. */
    if(e.key==="ArrowUp"||e.key==="ArrowDown"||e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=(e.key==="ArrowUp"||e.key==="ArrowRight"?1:-1)*(e.shiftKey?1:0.1);
      setPos(b.pos+d);
    }
  });
  const record=()=>{
    if(session.finished)return;
    if(!b.power){
      hint.textContent=T("التسجيل مستحيل الآن: المرسل مطفأ فلا إشارة عند المستقبِل أصلًا وإبرة المقياس على الصفر. شغّل المرسل بلمس جسمه أو مفتاح الطاقة على لوحة التحكم أولًا، ثم اصطاد نهاية عظمى بإبرة المقياس وسجّل.","Recording is impossible now: the transmitter is off, so there is no signal at the receiver at all and the needle of the meter rests at zero. Switch the transmitter on by tapping its body or the power rocker on the control panel first, then hunt a maximum with the meter needle and record.");
      return;
    }
    if(b.runs.length>=LAB_MWI.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للمواضع: أكمل من الرسم والاستخراج أسفل مساحة العمل، أو احذف موضعًا من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of positions: continue from the graph and extraction below the workspace, or delete a position from the table, or clear all and start afresh.");return;}
    let dMin=Infinity,dPeak=Infinity;
    for(let k=-4;k<=3;k++)dMin=Math.min(dMin,Math.abs(b.pos-mwiMin(k)));
    for(let m=-4;m<=4;m++)dPeak=Math.min(dPeak,Math.abs(b.pos-mwiPeak(m)));
    let cause=null,off=null;
    if(dMin<=LAB_MWI.MINWIN)cause="minimum";
    else if(dPeak>LAB_MWI.TOL){cause="offset";off=dPeak;}
    const run={y:b.pos,counted:!cause,cause:cause,off:off};
    b.runs.push(run);
    if(cause==="minimum")hint.textContent=T("سجّلت الموضع "+b.runs.length+"، لكنه مستبعد من الاستخراج: الإبرة هنا عند نهاية صغرى شدتها قريبة من الصفر، فهذه نهاية صغرى اختلطت بنهاية عظمى. المطلوب: حرّك المستقبِل ببطء حتى تبلغ الإبرة قمتها الحقيقية وتبدأ الهبوط من الجهتين، فموضع القمة وحده هو موضع النهاية العظمى، وسجّل من جديد.","You recorded position "+b.runs.length+", but it is excluded from the extraction: the needle here sits at a minimum whose intensity is near zero, so this is a minimum mistaken for a maximum. What is required: move the receiver slowly until the needle reaches its true peak and begins to fall on both sides, for the position of the peak alone is the position of the maximum, then record afresh.");
    else if(cause==="offset")hint.textContent=T("سجّلت الموضع "+b.runs.length+"، لكنه مستبعد من الاستخراج: هذا الموضع يبعد "+mwiFmt1(off)+" cm عن أقرب نهاية عظمى حقيقية، أي أكثر من التسامح المعلن 0.3 cm، فهو نقطة على منحدر النمط لا قمة فيه. المطلوب: حرّك المستقبِل ببطء بسحبه أو بوسادات الخطوات وهو يعمل حتى تستقر الإبرة عند أعلى قمة لها، وسجّل عند القمة بالضبط من جديد.","You recorded position "+b.runs.length+", but it is excluded from the extraction: this position stands "+mwiFmt1(off)+" cm from the nearest true maximum, which is more than the stated tolerance of 0.3 cm, so it is a point on the slope of the pattern, not a peak in it. What is required: move the receiver slowly by dragging it or with the step pads while it is on, until the needle settles at its highest peak, and record exactly at the peak afresh.");
    else hint.textContent=T("سجّلت الموضع "+b.runs.length+": نهاية عظمى عند y يساوي "+mwiFmt1(b.pos)+" cm، وهي محسوبة في الاستخراج. أكمل صيد النهايات العظمى: المركزية ونهايتين على الأقل في كل جهة، خمس مميزة على الأقل في المجموع.","You recorded position "+b.runs.length+": a maximum at y equal to "+mwiFmt1(b.pos)+" cm, and it counts in the extraction. Continue hunting the maxima: the central one and at least two on each side, at least five distinct in total.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.runs=[];b.pos=0;
    hint.textContent=T("مسحت كل المواضع وبدأت من جديد: شغّل المرسل، وازحلق المستقبِل على المسار واصطاد النهايات العظمى بقمم إبرة المقياس، واقرأ مواضعها على مسطرة المسار المكبرة وسجّل، بداية بالمركزية ثم نهايتين على الأقل في كل جهة.","You cleared all the positions and started afresh: switch the transmitter on, slide the receiver along the track and hunt the maxima by the peaks of the meter needle, read their positions on the magnified track ruler and record, beginning with the central one, then at least two on each side.");
    paint();
  };
  session._mwi2Redo=redo;
  q("#mwi2Redo").onclick=redo;
  q("#mwi2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    record();
  };
  paint();
}
function paintMwi2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#mwi2TblPanel"),pD=stage.querySelector("#mwi2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  const ex=mwiExtract(b.runs);
  const causeTxt=c=>c==="minimum"?T("مستبعد: سُجّل عند نهاية صغرى شدتها قريبة من الصفر، نهاية صغرى اختلطت بنهاية عظمى","Excluded: recorded at a minimum whose intensity is near zero, a minimum mistaken for a maximum")
    :c==="offset"?T("مستبعد: بعيد عن أقرب نهاية عظمى حقيقية بأكثر من التسامح 0.3 cm","Excluded: away from the nearest true maximum by more than the 0.3 cm tolerance")
    :T("محسوب","Counted");
  const orderOf=y=>{
    if(!ex.pts||!ex.pts.length)return null;
    let best=null,bd=Infinity;
    ex.pts.forEach(p=>{const d=Math.abs(p.y-y);if(d<bd){bd=d;best=p;}});
    return bd<=LAB_MWI.TOL+0.06?best.m:null;
  };
  const g=ex.gates;
  const gateLine=T("بوابات الاستخراج: مواضع محسوبة ","Extraction gates: counted positions ")+AR(g.counted)+T(" لنهايات عظمى مميزة عددها "," for distinct maxima numbering ")+AR(g.distinct)+T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")+(g.centre?T("، والنهاية المركزية بينها"," , and the central maximum is among them"):T("، والنهاية المركزية ليست بينها بعد"," , and the central maximum is not among them yet"))+(ex.ok?" ✓":"")
    +(g.minimum?T("، ويوجد موضع مستبعد لأنه سُجّل عند نهاية صغرى"," , and there is a position excluded because it was recorded at a minimum"):"")
    +(g.offset?T("، ويوجد موضع مستبعد لانحرافه عن قمته الحقيقية"," , and there is a position excluded for its offset from its true peak"):"");
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: مرسل تردده ","The stated bench constants: a transmitter of frequency ")}<b dir="ltr">10.5 GHz</b>${T(" مكتوب على بطاقته، وحاجز معدني فاصل شقيه "," on its label, a metal barrier whose slit separation is ")}<b dir="ltr">d = 8.0 cm</b>${T("، ومسار مستقبِل على بعد "," , and a receiver track at a distance of ")}<b dir="ltr">D = 60 cm</b>${T(" من الحاجز، ومسطرة مسار خطوتها "," from the barrier, a track ruler of step ")}<b dir="ltr">0.1 cm</b>${T("، وتسامح وقوف على قمة النهاية العظمى "," , and a placement tolerance on the peak of a maximum of ")}<b dir="ltr">0.3 cm</b>${T(". الطول الموجي للمرسل مخفي حتى الاستخراج. الموضع المحسوب هو ما سُجّل والمرسل يعمل والإبرة عند نهاية عظمى في حدود التسامح، والمطلوب 5 نهايات عظمى محسوبة مميزة بينها المركزية. كل القيم في الجدول من أرقامك أنت."," . The wavelength of the transmitter is hidden until the extraction. A position counts when it was recorded with the transmitter on and the needle at a maximum within the tolerance, and 5 counted distinct maxima with the central one among them are required. Every value in the table comes from your own numbers.")}</p>`;
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("الموضع","Position")}</th><th>${T("الموضع y (cm)","Position y (cm)")}</th><th>${T("الرتبة m","Order m")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      const m=r.counted?orderOf(r.y):null;
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${mwiFmt1(r.y)}</td><td dir="ltr">${m==null?"·":m}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)+(r.cause==="offset"&&r.off!=null?T(" (الانحراف "," (offset ")+mwiFmt1(r.off)+T(" cm)"," cm)"):"")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmwi2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا مواضع بعد: شغّل المرسل، واسحب المستقبِل على المسار، واصطاد نهاية عظمى ببلوغ إبرة المقياس قمتها، واقرأ موضعها بعينك من مسطرة المسار المكبرة وسجّل، بداية بالنهاية المركزية ثم نهايتين على الأقل في كل جهة.","No positions yet: switch the transmitter on, drag the receiver along the track, hunt a maximum by the peak of the meter needle, read its position with your eye from the magnified track ruler and record, beginning with the central maximum, then at least two on each side.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmwi2]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delmwi2,1);if(session._mwi2Paint)session._mwi2Paint();});
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج: الطول الموجي هو ميل خط المواضع ضد الرتب في فاصل الشقين على بعد المسار","Graph and extraction: the wavelength is the slope of the line of positions against orders, times the slit separation, over the track distance")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.m,y:p.y})),{prefix:"mwi2G",aria:T("رسم المواضع ضد الرتب من قراءاتك","Graph of the positions against the orders from your readings"),xTitle:T("الرتبة m","Order m"),yTitle:T("الموضع y (cm)","Position y (cm)"),fit:fit,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة نهاية عظمى محسوبة من قراءاتك أنت: إحداثيها الأفقي رتبتها بعدّها من النهاية المركزية إلى الخارج، وإحداثيها الرأسي موضعها الذي قرأته على مسطرة المسار، والخط هو خط القانون المار بالأصل لأن النهاية المركزية عند الموضع صفر، وميله هو تباعد الهدب نفسه.","Every point is a counted maximum from your own readings: its horizontal coordinate is its order, counted outward from the central maximum, and its vertical coordinate is its position, which you read on the track ruler, and the line is the line of the law through the origin, because the central maximum stands at position zero, and its slope is the fringe spacing itself.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 نهايات عظمى محسوبة مميزة بينها المركزية: نهاياتك المميزة الآن ","The extraction opens after 5 counted distinct maxima with the central one among them: your distinct maxima now are ")}${AR(g.distinct)}${!g.centre?T("، والنهاية المركزية ليست بينها بعد: سجّل النهاية العظمى الواقفة على المحور المركزي عند y يساوي صفرًا تقريبًا، فمنها تبدأ الرتب"," , and the central maximum is not among them yet: record the maximum standing on the central axis at y near zero, for the orders start from it"):""}${T(". أكمل صيدك والمرسل يعمل، وقفًا عند قمم الإبرة في حدود 0.3 cm.",". Complete your hunt with the transmitter on, standing at the peaks of the needle within 0.3 cm.")}</p>`;
    if(g.minimum){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك موضع مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل عند نهاية صغرى اختلطت بنهاية عظمى. عند النهاية الصغرى يكون فرق المسار نصف طول موجي فرديًا فتلغي الموجتان إحداهما الأخرى وتسكن الإبرة عند الصفر؛ فهذا الموضع نقطة إلغاء تام لا نقطة تعزيز، وإدخاله في الخط بوصفه نهاية عظمى يزيح نقطة كاملة عن مواضع النهايات المنتظمة فيفسد الميل. المطلوب بالضبط: لا تسجّل حيث تسكن الإبرة عند الصفر، بل حرّك المستقبِل حتى تبلغ الإبرة قمة حقيقية ترتفع إليها وتهبط منها في الجهتين، وسجّل هناك.","The honesty gate: your table holds an excluded position, and the cause of the exclusion is specific and stated: it was recorded at a minimum mistaken for a maximum. At a minimum the path difference is an odd number of half wavelengths, so the two waves cancel each other and the needle rests at zero; this position is a point of complete cancellation, not of reinforcement, and entering it in the line as a maximum displaces a whole point from the regular positions of the maxima and corrupts the slope. Exactly what is required: do not record where the needle rests at zero; move the receiver until the needle reaches a true peak, rising to it and falling from it on the two sides, and record there.")}</p>`;
    }
    if(g.offset){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك موضع مستبعد، وسبب الاستبعاد محدد ومعلن: موضع يقف بعيدًا عن قمته الحقيقية بأكثر من التسامح المعلن 0.3 cm، وانحرافه مسمّى في الجدول. موضع النهاية العظمى معرَّف بأنه موضع قمة الشدة بالضبط، فأي وقوف على منحدر النمط يقيس موضعًا آخر غيره، ويدخل في ميل الخط خطأً بقدر انحرافه كله. المطلوب بالضبط: حرّك المستقبِل ببطء بسحبه أو بوسادات خطوات 0.1 cm حتى تستقر الإبرة عند أعلى قمة لها حيث تنعكس حركتها، ثم سجّل.","The honesty gate: your table holds an excluded position, and the cause of the exclusion is specific and stated: a position standing away from its true peak by more than the stated tolerance of 0.3 cm, its offset named in the table. The position of a maximum is defined as exactly the position of the peak of the intensity, so any stop on the slope of the pattern measures a different position, entering the slope of the line with an error of the whole of its offset. Exactly what is required: move the receiver slowly by dragging it or in 0.1 cm steps until the needle settles at its highest peak, where its motion reverses, then record.")}</p>`;
    }
    pD.innerHTML=out;return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": الرتبة "," : order ")}${p.m}${T("، فالموضع من قراءاتك "," , so the position from your readings is ")}${mwiFmt1(p.y)} cm</span><b dir="ltr">m·y = ${(p.m*p.y).toFixed(2)}, m² = ${p.m*p.m}</b></div>`;
  });
  const errPct=ex.err;
  const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات الرتب عبر نقاطك كلها","The sums of the products and of the squares of the orders across all your points")}</span><b dir="ltr">Σ(m·y) = ${ex.smy.toFixed(2)}, Σ(m²) = ${ex.smm}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو تباعد الهدب Δy نفسه لأن القانون y يساوي Δy في m","The slope of the line through the origin fitted to your points, which is the fringe spacing Delta y itself, because the law is y equals Delta y times m")}</span><b dir="ltr">slope = ${ex.smy.toFixed(2)} / ${ex.smm} = ${ex.slope.toFixed(4)} cm</b></div>
   <div class="lab-xrow"><span>${T("فحص مستقل: متوسط التباعد من أول وآخر نهاية عظمى سجّلتَهما، فرق موضعيهما على فرق رتبتيهما","An independent cross-check: the mean spacing from the first and last maxima you recorded, the difference of their positions over the difference of their orders")}</span><b dir="ltr">Δy check = ${ex.cross.toFixed(2)} cm</b></div>
   <div class="lab-xrow"><span>${T("الطول الموجي المستخرج: الميل في فاصل الشقين d على بعد المسار D","The extracted wavelength: the slope times the slit separation d over the track distance D")}</span><b dir="ltr">λ = ${ex.slope.toFixed(4)} × 8.0 / 60 = ${ex.lam.toFixed(4)} cm</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة من تردد المرسل المعلن 10.5 GHz إذ الطول الموجي يساوي سرعة الضوء على التردد، ونسبة خطأ طولك الموجي المستخرج عنها","The accepted value from the stated transmitter frequency of 10.5 GHz, the wavelength being the speed of light over the frequency, and the percentage error of your extracted wavelength against it")}</span><b dir="ltr">λ accepted = 2.857 cm, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="mwi2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#mwi2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows89=ex.pts.map(p=>[p.m,p.y]);window.LAB_REPORT={n:89,rows:rows89,cols:{m:["الرتبة m","Order m"],y:["الموضع y (cm)","Position y (cm)"]},meta:{runs:ex.gates.counted,slope:+ex.slope.toFixed(4),cross:+ex.cross.toFixed(2),lamExt:+ex.lam.toFixed(4),lamAcc:LAB_MWI.LAM},graph:{pts:rows89},result:{sym:"λ",value:+ex.lam.toFixed(4),unit:"cm",accepted:LAB_MWI.LAM,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الطول الموجي لموجات دقيقة من تداخل شقين: شغّلت مرسلًا تردده المعلن 10.5 GHz يشع عبر حاجز فاصل شقيه 8.0 cm، وسحبت المستقبِل على مساره الذي على بعد 60 cm واصطدت النهايات العظمى بقمم إبرة مقياس الإشارة، وقرأت مواضعها بعينك من مسطرة المسار فبنيت جدول الموضع y ضد الرتبة m من قراءاتك أنت. رسمت y ضد m فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(4)+" cm وهو تباعد الهدب، وضربته في فاصل الشقين وقسمته على بعد المسار فخرج طولك الموجي المستخرج "+ex.lam.toFixed(4)+" cm، ضد القيمة المقبولة 2.857 cm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، وأكّد الفحص من أول وآخر نهاية التباعد نفسه "+ex.cross.toFixed(2)+" cm. الدرس: تباعد نهايات تداخل الشقين يتناسب مع الطول الموجي نفسه، وبموجات سنتيمترية يصير النمط بحجم منصة كاملة تقيسه مسطرة عادية، وبميل خط من عدة نهايات يُقاس الطول الموجي بدقة تفوق قراءة الموضع الواحد بمراحل.",
      "You measured the wavelength of microwaves from two-slit interference: you switched on a transmitter of stated frequency 10.5 GHz radiating through a barrier whose slit separation is 8.0 cm, dragged the receiver along its track at a distance of 60 cm, hunted the maxima by the peaks of the signal meter needle, and read their positions with your eye from the track ruler, building your table of the position y against the order m from your own readings. You plotted y against m and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+" cm, the fringe spacing, and multiplying it by the slit separation and dividing by the track distance gave your extracted wavelength of "+ex.lam.toFixed(4)+" cm, against the accepted value of 2.857 cm, with an error of "+ex.err.toFixed(2)+" percent, and the cross-check from the first and last maxima confirmed the same spacing, "+ex.cross.toFixed(2)+" cm. The lesson: the spacing of the maxima in two-slit interference is proportional to the wavelength itself, and with centimetre waves the pattern becomes the size of a whole bench that an ordinary ruler measures, and from the slope of a line through several maxima the wavelength is measured with an accuracy far beyond that of a single position reading.");
    completeExp(session.exp,score,explain);
    if(session._mwi2Paint)session._mwi2Paint();
  };
}

/* ---------- W2 descriptor: Exp 89 ---------- */
Object.assign(LAB_DEFS,{
  89:{
    n:89,kind:"bench",
    formula:"\\Delta y = \\dfrac{\\lambda D}{d} \\qquad \\lambda = \\dfrac{slope \\cdot d}{D} \\qquad slope = \\dfrac{\\sum m\\, y}{\\sum m^{2}}",
    init(session){
      session.bench={power:false,pos:0,runs:[],tblOpen:false,kbd:"rx"};
    },
    instructions:{
      ar:{
        aim:"قياس الطول الموجي لموجات دقيقة من تباعد نهاياتها العظمى في تداخل شقين: مرسل مكتوب على بطاقته تردده 10.5 GHz (وطوله الموجي المقبول 2.857 cm يبقى مخفيًا عنك حتى الاستخراج) يشع عبر حاجز معدني فيه شقان ضيقان فاصلُهما المعلن d يساوي 8.0 cm، فتتداخل الموجتان خلف الحاجز، ومستقبِل موصّل بمقياس إشارة تناظري ينزلق على مسار مستقيم موازٍ للحاجز على بعد معلن D يساوي 60 cm. تقف النهايات العظمى حيث فرق المسار عدد صحيح من الأطوال الموجية، وتباعدها المنتظم Δy يساوي λD/d. تسحب المستقبِل بيدك، وتصطاد كل نهاية عظمى ببلوغ إبرة المقياس قمتها، وتقرأ موضعها y بعينك على مسطرة المسار، لخمس نهايات عظمى على الأقل بينها المركزية، ثم ترسم y ضد رتبتها m من المركز فيخرج خط مستقيم يمر بالأصل ميله Δy نفسه، فتستخرج الطول الموجي من الميل في d على D وتقارنه بالمقبول 2.857 cm.",
        idea:"الفكرة أن الشقين مصدران متماسكان لموجة واحدة: الموجة الصادرة من المرسل تصل الشقين بطور واحد، فتنطلق من كل شق موجة ثانوية، وتسير الموجتان خلف الحاجز إلى نقطة المستقبِل على المسار بمسارين مختلفَي الطول. فإن كان فرق المسار عددًا صحيحًا من الأطوال الموجية وصلت الموجتان متفقتَي الطور فتعزز إحداهما الأخرى ووقفت نهاية عظمى ترتفع عندها إبرة المقياس إلى قمتها، وإن كان الفرق نصف طول موجي فرديًا وصلتا متعاكستَي الطور فألغت إحداهما الأخرى ووقفت نهاية صغرى تهبط عندها الإبرة إلى الصفر. وبمسار على بعد D من حاجز فاصل شقيه d، وتقريب الزوايا الصغيرة الذي يفرضه كبر D على d، يصير فرق المسار عند موضع y على المسار هو d في y على D، فتقف النهايات العظمى عند مواضع منتظمة التباعد Δy يساوي λD/d: التباعد نفسه يحمل الطول الموجي، وقياسه بميل خط من عدة نهايات يقسم خطأ قراءة الملليمتر الواحد على مدى النمط كله.",
        steps:[
          "شغّل المرسل بلمس جسمه في المشهد أو بلمس مفتاح الطاقة المرسوم على لوحة التحكم أسفل المشهد حتى يصير «تعمل»، فبلا طاقة لا إشارة عند المستقبِل أصلًا وإبرة المقياس على الصفر والتسجيل مستحيل.",
          "اسحب المستقبِل نفسه على المسار في المشهد بيدك أعلى وأسفل، أو دقّق موضعه بوسادات الخطوات المرسومة على لوحة التحكم (±0.1 و±1.0 cm)، أو بالأسهم الرأسية بعد التركيز على المشهد (خطوة 0.1 cm، ومع Shift خطوة 1.0 cm)، وراقب إبرة مقياس الإشارة أسفل المشهد: الإبرة تتبع شدة التداخل الحقيقية عند موضع المستقبِل الآن، تصعد كلما اقتربت من نهاية عظمى وتهبط إلى الصفر عند النهايات الصغرى. والمستقبِل هو التحكم المختار دائمًا ويظهر حوله إطار أخضر متقطع.",
          "اصطاد نهاية عظمى: حرّك المستقبِل ببطء حتى تبلغ الإبرة قمتها ثم تبدأ الهبوط من الجهتين، فموضع القمة هو موضع النهاية العظمى، واثبت عنده في حدود التسامح المعلن 0.3 cm من القمة الحقيقية.",
          "اقرأ الموضع y بعينك من مسطرة المسار المكبرة أسفل المنظر العلوي عند العلامة الخضراء: المسطرة بالسنتيمتر وقراءتها لأقرب ملليمتر (0.1 cm). الموضع الذي يقف عنده المستقبِل الآن هو نفسه ما سيُختم على صفّك عند التسجيل، فلا خانة كتابة في هذه المنصة ولا يظهر y رقميًا في أي مكان آخر.",
          "اضغط زر «تسجيل هذا الموضع»: يُختم الموضع الواقف نفسه فيُسجَّل محسوبًا إن كانت الإبرة عند نهاية عظمى في حدود التسامح، أو مستبعدًا بسبب معلن إن سجّلت والإبرة عند نهاية صغرى قريبة من الصفر فتُسمّى نهاية صغرى اختلطت بنهاية عظمى، أو وقف المستقبِل بعيدًا عن قمته الحقيقية بأكثر من التسامح فيُسمّى انحرافه بالسنتيمتر.",
          "ابدأ بالنهاية العظمى المركزية عند y يساوي صفرًا تقريبًا على المحور، ثم اصطاد نهايتين عظميين على الأقل في كل جهة، حتى تجمع خمس نهايات عظمى محسوبة مميزة على الأقل بينها المركزية: هذا هو شرط الاستخراج المعلن. وافتح جدول القراءات بزر الجدول داخل مساحة العمل لمراجعة مواضعك وحذف أي موضع.",
          "انزل إلى الرسم والاستخراج أسفل مساحة العمل واقرأ خطوات الاستخراج بأرقامك: نقاط الموضع y ضد الرتبة m، ومجموعا حواصل الضرب والمربعات، وميل الخط المار بالأصل وهو تباعد الهدب Δy، والفحص المستقل من أول وآخر نهاية عظمى، والطول الموجي المستخرج من الميل في d على D، ومقارنته بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: تجمع المنصة نهاياتك العظمى المحسوبة، وتتوسط التسجيلات المتكررة للنهاية الواحدة، وتُسند إلى كل نهاية رتبتها m بعدّها من النهاية المركزية إلى الخارج (المركزية صفر، والتي تليها في كل جهة واحد، ثم اثنان، وهكذا)، ثم ترسم نقاط y ضد m. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن النهاية المركزية عند الموضع صفر، وميله هو تباعد الهدب Δy نفسه، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب m في y مقسومًا على مجموع مربعات m عبر نقاطك، والطول الموجي المستخرج هو هذا الميل مضروبًا في فاصل الشقين d مقسومًا على بعد المسار D، ويُقارن بالقيمة المقبولة 2.857 cm الخارجة من تردد المرسل المعلن 10.5 GHz. وكفحص مستقل يعرض الاستخراج أيضًا متوسط التباعد من أول وآخر نهاية عظمى سجّلتَهما: فرق موضعيهما على فرق رتبتيهما. والبوابات معلنة وصادقة: موضع سُجّل والإبرة عند نهاية صغرى لا يُحسب، لأن شدته صفر فهو نقطة إلغاء تام لا تعزيز، وتسمّيه البوابة نهاية صغرى اختلطت بنهاية عظمى؛ وموضع يبعد عن قمته الحقيقية بأكثر من التسامح المعلن 0.3 cm لا يُحسب، لأن موضعه عندئذ ليس موضع نهاية عظمى بل نقطة على منحدر النمط، ويُسمّى انحرافه؛ ولا استخراج قبل 5 نهايات عظمى محسوبة مميزة بينها المركزية.",
        watch:"أخطاء شائعة: التسجيل عند نهاية صغرى لأن الإبرة سكنت عند الصفر فظننت السكون قمة، والحقيقة أن القمة ارتفاع لا سكون، والنهاية الصغرى نقطة إلغاء شدتها صفر. والتوقف على منحدر النمط قبل بلوغ القمة الحقيقية، فيدخل الموضع منحرفًا عن موضع النهاية بأكثر من التسامح ويُستبعد بانحراف مسمّى. والاكتفاء بالنهاية المركزية ونهاية واحدة في كل جهة، فالميل يحتاج خمس نهايات مميزة على الأقل ليثبت. ونسيان النهاية المركزية نفسها، فبلا رتبة صفر لا تُسند الرتب ولا استخراج. وقراءة مسطرة المسار من صفر خاطئ: المواضع موقعة بالإشارة، ما فوق المحور المركزي موجب وما تحته سالب. والظن أن التباعد بين النهايات يتغير على طول المسار، والحقيقة أنه ثابت Δy في هذا النموذج لأن فرق المسار خطي في الموضع. وحذف مواضع من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the wavelength of microwaves from the spacing of their maxima in two-slit interference: a transmitter whose label states its frequency, 10.5 GHz (its accepted wavelength 2.857 cm stays hidden from you until the extraction), radiates through a metal barrier with two narrow slits of stated separation d equal to 8.0 cm, and the two waves interfere beyond the barrier, while a receiver connected to an analog signal meter slides along a straight track parallel to the barrier at the stated distance D equal to 60 cm. The maxima stand where the path difference is a whole number of wavelengths, and their regular spacing Delta y equals lambda D over d. You drag the receiver by hand, hunt each maximum by the peak of the meter needle, and read its position y with your eye on the track ruler, for at least five maxima with the central one among them, then plot y against its order m from the centre, obtaining a straight line through the origin whose slope is Delta y itself, extract the wavelength as the slope times d over D, and compare it with the accepted 2.857 cm.",
        idea:"The idea is that the two slits are two coherent sources of one wave: the wave from the transmitter reaches the two slits in one phase, a secondary wave sets out from each slit, and the two waves travel beyond the barrier to the point of the receiver on the track along two paths of different lengths. If the path difference is a whole number of wavelengths, the two waves arrive in phase and reinforce each other, and a maximum stands there, at which the needle of the meter rises to its peak; if the difference is an odd number of half wavelengths, they arrive in opposite phases and cancel each other, and a minimum stands there, at which the needle falls to zero. With the track at a distance D from a barrier whose slit separation is d, and the small-angle approximation that the largeness of D over d imposes, the path difference at a position y on the track becomes d times y over D, so the maxima stand at regularly spaced positions with spacing Delta y equal to lambda D over d: the spacing itself carries the wavelength, and measuring it from the slope of a line through several maxima divides the error of a single millimetre reading over the span of the whole pattern.",
        steps:[
          "Switch the transmitter on by tapping its body in the scene or the power rocker drawn on the control panel below the scene until it reads ON, for with no power there is no signal at the receiver at all, the needle of the meter rests at zero, and recording is impossible.",
          "Drag the receiver itself along the track in the scene by hand, up and down, or fine-adjust its position with the step pads drawn on the control panel (±0.1 and ±1.0 cm), or with the vertical arrow keys after focusing the scene (a 0.1 cm step, 1.0 cm with Shift), and watch the needle of the signal meter below the scene: the needle follows the true interference intensity at the present position of the receiver, rising as you approach a maximum and falling to zero at the minima. The receiver is the permanently selected control and carries a dashed teal frame.",
          "Hunt a maximum: move the receiver slowly until the needle reaches its peak and begins to fall on both sides, for the position of the peak is the position of the maximum, and settle there within the stated tolerance of 0.3 cm of the true peak.",
          "Read the position y with your eye from the magnified track ruler below the top view at the teal mark: the ruler is in centimetres and is read to the nearest millimetre (0.1 cm). The position the receiver now stands at is itself what will be stamped on your row when you record, for there is no typing box on this bench, and y is shown digitally nowhere else.",
          "Press the record this position button: the standing position itself is stamped, recorded as counted if the needle stands at a maximum within the tolerance, or excluded with a stated cause if you recorded with the needle at a minimum near zero, which is named a minimum mistaken for a maximum, or the receiver stood away from its true peak by more than the tolerance, in which case its offset is named in centimetres.",
          "Begin with the central maximum at y near zero on the axis, then hunt at least two maxima on each side, until you have gathered at least five counted distinct maxima with the central one among them: this is the stated extraction gate. Open the readings table with the table button inside the workspace to review your positions and delete any of them.",
          "Go down to the graph and extraction below the workspace and read the extraction steps with your numbers: the points of the position y against the order m, the two sums of products and squares, the slope of the line through the origin, which is the fringe spacing Delta y, the independent cross-check from the first and last maxima, the extracted wavelength from the slope times d over D, and its comparison with the accepted value, revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: the bench gathers your counted maxima, averages repeated recordings of one maximum, assigns to each maximum its order m by counting outward from the central maximum (the central one is zero, the next on each side is one, then two, and so on), then plots your points of y against m. The line the law imposes must pass through the origin, because the central maximum stands at position zero, and its slope is the fringe spacing Delta y itself, so the extraction fits this line to your points: the slope equals the sum of the products of m times y divided by the sum of the squares of m across your points, and the extracted wavelength is this slope multiplied by the slit separation d and divided by the track distance D, compared with the accepted value of 2.857 cm that follows from the stated transmitter frequency of 10.5 GHz. As an independent cross-check the extraction also shows the mean spacing from the first and last maxima you recorded: the difference of their positions over the difference of their orders. The gates are stated and honest: a position recorded with the needle at a minimum does not count, because its intensity is zero, so it is a point of complete cancellation, not of reinforcement, and the gate names it a minimum mistaken for a maximum; a position away from its true peak by more than the stated tolerance of 0.3 cm does not count, because its position is then not the position of a maximum but a point on the slope of the pattern, and its offset is named; and there is no extraction before 5 counted distinct maxima with the central one among them.",
        watch:"Common mistakes: recording at a minimum because the needle rested at zero and you mistook the rest for a peak, when in truth a peak is a rise, not a rest, and a minimum is a point of cancellation whose intensity is zero. Stopping on the slope of the pattern before reaching the true peak, so the position enters off the position of the maximum by more than the tolerance and is excluded with a named offset. Settling for the central maximum and one maximum on each side, for the slope needs at least five distinct maxima to be pinned down. Forgetting the central maximum itself, for without order zero no orders are assigned and there is no extraction. Reading the track ruler from a wrong zero: the positions are signed, above the central axis positive and below it negative. Thinking the spacing between the maxima changes along the track, when in truth it is the constant Delta y in this model, because the path difference is linear in the position. And deleting positions from the table until the extraction gate falls after it was complete."
      }
    }
  }
});
LAB_BENCH_BUILDERS[89]=buildMwi2Bench;
