/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 47 (laser beam
   divergence and temporal coherence length: the divergence
   from the growth of the spot diameter between two stated
   distances on the rail, and the coherence length from twice
   the travel of the Michelson mirror from the position of
   best fringe visibility to the position where the fringes
   wash out). This file is the bench code that used to live
   inline in index.html, MOVED here unchanged (same constants,
   generators, gates, tolerances, scoring and extraction) and
   loaded on demand by the small loader in index.html the
   first time a learner enters Experiment 47; it is cached by
   the browser after that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[47] = buildLaserBench) and publishes
   window.ORB_LAB_47 = { meta: { id: 47, engine: "1.0" }, mount,
   paintData, extract, scene, unit, gen, D, V, mxMax }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84, 85, 31, 32, 45, 88 and 46
   splits: the LAB_DEFS[47] descriptor in the Batch 14
   descriptor block (its init is self-contained, carrying its
   own inline unit generator on the same shipped grids, and
   runs only through startBenchLab, which the loader wraps,
   so this module's functions exist by the time the bench is
   built), the theory, quiz and numeric content for
   experiment 47, and the fs47 workspace shell, the accordion
   prep contract and prediction, free play, sound and the
   Orbi guidance blocks, which read this module's functions at
   run time behind their existing typeof guards, exactly as
   the fs83, fs62, fs40, fs86, fs84, fs85, fs31, fs32, fs45,
   fs88 and fs46 shells read their modules' functions.
   Shared-helper check: one helper this bench uses IS called
   directly by other experiments' benches, so it stays in
   index.html as a shared primitive: b14Screw, the batch 14
   screw glyph, defined in the monolith directly above where
   the Experiment 46 bench used to live and drawn by
   Experiment 48's fibre scenes, Experiment 37's hydrogen
   spectrometer scenes and many later benches, as well as by
   this bench's own laser scenes; this module's scene
   (lz2SceneInner) likewise reads it at run time from the
   monolith global, exactly as the inline code did.
   filmScrew, the shared screw glyph other benches call, also
   stays in the monolith (the Exp 47 bench does not call it).
   No lz helper (lzGenUnit, lzUnit, lzMxMax, laserD, michV,
   lz2Extract, lz2SceneInner, buildLaserBench, paintLaserData)
   is called directly by any other experiment's bench: the
   only readers outside this module are Experiment 47's own
   fs47 shell and its Orbi guidance blocks in index.html, at
   run time behind their typeof guards, so nothing else had
   to stay behind for other benches. Everything else the
   bench needs from the platform (T, AR, ri, feedbackBox,
   labPlot12, typesetInlineTex, renderLabInstructions,
   completeExp, b14Screw, the session object) is likewise
   read at run time from the same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 47 constants and helpers ---------- */
/* One laser unit of the bench: its divergence th (mrad),
   starting diameter D0 (mm), best visibility micrometer
   position x0 (mm) and coherence travel T (mm), all drawn
   in LAB_DEFS[47].init and in the migration below from the
   shipped generator grids (th = 10.5 + 0.5k, k = 0..19;
   D0 in {3, 4, 5}; x0 = 3.0..4.4 in 0.1 steps; T = 3.0..5.5
   in 0.1 steps; Lc = 2T). The bench carries three units as
   its samples, each keeping its own preserved readings,
   graph and extraction, and completing any one unit
   satisfies the goal. laserD and michV are the single
   source of truth: the drawn spot, the drawn fringe rings
   and every extraction number come from these two
   formulas and from nothing else. */
function lzGenUnit(){
  const th=10.5+0.5*ri(0,19),D0=[3,4,5][ri(0,2)],x0=(30+ri(0,14))/10,T=(30+ri(0,25))/10;
  return {th:th,D0:D0,x0:x0,T:T,Lc:2*T,dist:"L1",edge:"L",marker:0,rec:{},mx:x0,clearX:null,washX:null};
}
function lzUnit(b){return b.units[b.ix||0];}
function lzMxMax(u){return +Math.min(9.95,u.x0+u.T+0.6).toFixed(2);}
function laserD(u,L){return u.D0+u.th*L;}
function michV(u,x){
  const q=Math.max(0,x-u.x0)/u.T;
  return q>=1-1e-9?0:1-Math.pow(q,8);
}
function lz2Extract(b,u){
  const rec=u.rec;
  const d1ok=rec.L1L!=null&&rec.L1R!=null, d2ok=rec.L2L!=null&&rec.L2R!=null;
  const D1=d1ok?rec.L1R-rec.L1L:null, D2=d2ok?rec.L2R-rec.L2L:null;
  const stage1Done=d1ok&&d2ok;
  const growOk=stage1Done&&D2>D1;
  const thHat=growOk?(D2-D1)/(b.L2-b.L1):null;
  const divErr=thHat==null?null:Math.abs(thHat-u.th)/u.th*100;
  const stage2Done=u.clearX!=null&&u.washX!=null;
  const travel=stage2Done?u.washX-u.x0:null;
  const LcHat=stage2Done?2*travel:null;
  const lcErr=LcHat==null?null:Math.abs(LcHat-u.Lc)/u.Lc*100;
  const ok=growOk&&stage2Done;
  const score=ok?Math.max(0,Math.min(100,Math.round(100-(divErr+lcErr)/2))):null;
  const edges=["L1L","L1R","L2L","L2R"].filter(k=>rec[k]!=null).length;
  return {D1:D1,D2:D2,stage1Done:stage1Done,growOk:growOk,thHat:thHat,divErr:divErr,stage2Done:stage2Done,travel:travel,LcHat:LcHat,lcErr:lcErr,ok:ok,score:score,edges:edges};
}
function lz2SceneInner(b){
  const u=lzUnit(b),on=!!b.power;
  const Ld=u.dist==="L1"?b.L1:b.L2, D=laserD(u,Ld);
  const tgt=b.target||"E";
  const V=michV(u,u.mx);
  /* ----- samples tray and targets panel ----- */
  const unitNames=["A","B","C"];
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("وحدات الليزر (اضغط وحدة لتركيبها)","Laser units (tap a unit to fit it)")}</text>`;
  b.units.forEach((uu,i)=>{
    const ex=lz2Extract(b,uu),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${on?"#f87171":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">Laser ${unitNames[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ex.edges}/4 ${T("حواف","edges")}${ex.stage2Done?T(" · التماسك تم"," · coherence done"):ex.edges===4?T(" · البقعة تمت"," · spot done"):""}</text>`;
  });
  let tg=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tg+=`<text class="ins-num-sm" x="326" y="33">${T("الهدف (ما يسجّله زر التسجيل)","Target (what the record button records)")}</text>`;
  const trow=(key,y,label,sub)=>{
    const sel=tgt===key;
    return `<rect x="322" y="${y}" width="376" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/><rect x="322" y="${y}" width="376" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/><text class="ins-num" x="334" y="${y+16}">${label}</text><text class="ins-num-sm" x="690" y="${y+16}" text-anchor="end">${sub}</text>`;
  };
  tg+=trow("E",40,T("حافة البقعة","Spot edge"),(u.dist==="L1"?"L1 = "+b.L1.toFixed(2)+" m":"L2 = "+b.L2.toFixed(2)+" m")+" · "+(u.edge==="L"?T("اليسرى","left"):T("اليمنى","right"))+" · "+u.marker.toFixed(1)+" mm");
  tg+=trow("C",66,T("الأهداب واضحة","Fringes clear"),u.clearX!=null?T("سُجّلت ","recorded ")+u.clearX.toFixed(2)+" mm":"V = "+Math.round(V*100)+"%");
  tg+=trow("W",92,T("الأهداب انغسلت","Fringes washed out"),u.washX!=null?T("سُجّلت ","recorded ")+u.washX.toFixed(2)+" mm":"V = "+Math.round(V*100)+"%");
  /* ----- stage 1 side view ----- */
  const railX=L=>120+L*144, scrX=railX(Ld);
  let rail="";
  for(let i=0;i<=16;i++){
    const L=i*0.25,x=railX(L),whole=i%4===0;
    rail+=`<line x1="${x.toFixed(1)}" y1="168" x2="${x.toFixed(1)}" y2="${whole?178:174}" stroke="var(--muted)" stroke-width="0.8"/>`;
    if(whole)rail+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="190" text-anchor="middle">${L}</text>`;
  }
  const halfSide=D/2*0.5;
  let s1=`<text class="ins-num" x="30" y="128">${T("المرحلة 1: انحراف الشعاع","Stage 1: beam divergence")}</text>`;
  s1+=`<text class="ins-num-sm" x="690" y="128" text-anchor="end">${T("اضغط جسم الليزر للطاقة، واسحب الشاشة على السكة بين المسافتين","Tap the laser body for power, drag the screen on the rail between the two distances")}</text>`;
  s1+=`${on?`<polygon points="94,143.6 ${scrX.toFixed(1)},${(146-halfSide).toFixed(1)} ${scrX.toFixed(1)},${(146+halfSide).toFixed(1)} 94,148.4" fill="#f87171" opacity="0.16"/><line x1="94" y1="146" x2="${scrX.toFixed(1)}" y2="146" stroke="#f87171" stroke-width="1.6" opacity="0.8"/>`:""}
   <g>
     <rect x="30" y="118" width="68" height="76" fill="#fff" opacity="0"/>
     <rect class="b13-body" x="42" y="128" width="36" height="36" rx="6"/>
     <rect class="b13-shade" x="42" y="128" width="36" height="10" rx="6"/>
     ${b14Screw(49,137)}${b14Screw(71,137)}
     <circle cx="71" cy="133" r="2.6" fill="${on?"#4ade80":"#475569"}" stroke="var(--ink)" stroke-width="0.8"/>
     <rect x="46" y="152" width="28" height="8" rx="1.5" fill="#facc15"/>
     <text x="60" y="158.6" text-anchor="middle" style="font-size:6px;font-weight:700" fill="#1f2937">LASER</text>
     <rect class="ins-metal" x="78" y="141" width="8" height="9"/>
     <circle cx="89" cy="146" r="3" fill="${on?"#f87171":"#64748b"}" stroke="var(--ink)" stroke-width="1"/>
     <rect class="ins-metal" x="54" y="164" width="12" height="6"/>
   </g>
   <text class="ins-num-sm" x="60" y="186" text-anchor="middle">Laser ${unitNames[b.ix||0]}</text>
   <g>
     <rect x="${(scrX-22).toFixed(1)}" y="112" width="44" height="84" fill="#fff" opacity="0"/>
     <rect class="ins-face" x="${scrX.toFixed(1)}" y="118" width="8" height="52"/>
     <rect class="b13-body" x="${(scrX-3).toFixed(1)}" y="170" width="16" height="11" rx="2"/>
   </g>
   <text class="ins-num-sm" x="${(scrX+4).toFixed(1)}" y="110" text-anchor="middle" dir="ltr">L = ${Ld.toFixed(2)} m</text>
   <rect class="b13-body" x="110" y="162" width="580" height="7" rx="3"/>
   ${rail}`;
  /* ----- stage 1 front view ----- */
  const pxMm=1.7,cxF=360,cyF=272,rPx=D/2*pxMm,mx=cxF+u.marker*pxMm;
  let ruler="";
  for(let v=-45;v<=45;v++){
    const x=cxF+v*pxMm,h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="356" x2="${x.toFixed(1)}" y2="${356+h}" stroke="var(--muted)" stroke-width="${v%5===0?1:0.6}"/>`;
    if(v%20===0)ruler+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="380" text-anchor="middle">${v}</text>`;
  }
  let s1f=`<rect x="185" y="198" width="350" height="150" fill="#0b1a21"/>
   <rect x="185" y="198" width="350" height="150" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text class="ins-num-sm" x="193" y="216" style="fill:#9fd8bb">${T("الشاشة من الأمام: اسحب علامة القياس على حافتي البقعة","Screen, front view: drag the measuring marker onto the two edges of the spot")}</text>
   <circle cx="193" cy="206" r="2.2" fill="rgba(125,211,252,.35)"/><circle cx="527" cy="206" r="2.2" fill="rgba(125,211,252,.35)"/><circle cx="193" cy="340" r="2.2" fill="rgba(125,211,252,.35)"/><circle cx="527" cy="340" r="2.2" fill="rgba(125,211,252,.35)"/>
   ${on?`<circle cx="360" cy="272" r="${rPx.toFixed(1)}" fill="url(#lz2spotG)"/>`:`<text x="360" y="277" text-anchor="middle" style="fill:#54707c;font-size:13px;font-weight:700">${T("الليزر مطفأ","LASER OFF")}</text>`}
   <rect x="268" y="354" width="184" height="14" class="b13-body"/>
   ${ruler}
   <line x1="${mx.toFixed(1)}" y1="192" x2="${mx.toFixed(1)}" y2="370" stroke="var(--amber)" stroke-width="2"/>
   <polygon points="${mx.toFixed(1)},186 ${(mx-5).toFixed(1)},196 ${(mx+5).toFixed(1)},196" fill="var(--amber)"/>
   <text class="ins-num" x="${Math.max(196,Math.min(524,mx)).toFixed(1)}" y="392" text-anchor="middle" dir="ltr">${u.marker.toFixed(1)} mm</text>
   <text class="ins-lc" x="360" y="638" text-anchor="middle">${T("مسطرة الشاشة: تدريج 1 mm، وتُقرأ المواضع لأقرب 0.5 mm","Screen ruler: 1 mm graduations, positions read to the nearest 0.5 mm")}</text>`;
  /* ----- stage 2 Michelson ----- */
  const carDy=-(u.mx-u.x0)*6, mirY=452+carDy;
  let rings="";
  [10,19,28,37,46].forEach(r=>{rings+=`<circle cx="592" cy="486" r="${r}" fill="none" stroke="#f87171" stroke-width="3.4"/>`;});
  rings+=`<circle cx="592" cy="486" r="3" fill="#f87171" stroke="none"/>`;
  let mrail="";
  for(let k=0;k<=10;k++){const y=452-k*4;mrail+=`<line x1="238" y1="${y}" x2="${k%5===0?230:234}" y2="${y}" stroke="var(--muted)" stroke-width="0.8"/>`;}
  let s2=`<text class="ins-num" x="30" y="404">${T("المرحلة 2: طول التماسك، مقياس تداخل مايكلسون","Stage 2: coherence length, Michelson interferometer")}</text>
   <rect class="b13-bench" x="30" y="412" width="440" height="140" rx="8"/>
   ${b14Screw(42,424)}${b14Screw(458,424)}${b14Screw(42,540)}${b14Screw(458,540)}
   ${on?`<line x1="88" y1="500" x2="246" y2="500" stroke="#f87171" stroke-width="2.2" opacity="0.55"/>
   <line x1="254" y1="${(mirY+8).toFixed(1)}" x2="254" y2="496" stroke="#f87171" stroke-width="2.2" opacity="0.55"/>
   <line x1="254" y1="500" x2="392" y2="500" stroke="#f87171" stroke-width="2.2" opacity="0.55"/>
   <line x1="254" y1="504" x2="254" y2="528" stroke="#f87171" stroke-width="2.2" opacity="0.55"/>`:""}
   <g transform="translate(64 500)">
     <rect class="b13-body" x="-16" y="-15" width="32" height="32" rx="6"/>
     <rect class="b13-shade" x="-16" y="-15" width="32" height="9" rx="6"/>
     ${b14Screw(-9,-7)}${b14Screw(9,-7)}
     <circle cx="10" cy="-9" r="2.4" fill="${on?"#4ade80":"#475569"}" stroke="var(--ink)" stroke-width="0.8"/>
     <rect x="-13" y="6" width="26" height="8" rx="1.5" fill="#facc15"/>
     <text x="0" y="12.6" text-anchor="middle" style="font-size:6px;font-weight:700" fill="#1f2937">LASER</text>
     <rect class="ins-metal" x="16" y="-3.5" width="6" height="7"/>
     <circle cx="24" cy="0" r="2.8" fill="${on?"#f87171":"#64748b"}" stroke="var(--ink)" stroke-width="1"/>
   </g>
   <text class="ins-num-sm" x="64" y="472" text-anchor="middle">${T("ليزر","laser")}</text>
   <rect class="ins-metal" x="246" y="506" width="16" height="10"/>
   <rect x="246" y="492" width="16" height="16" transform="rotate(45 254 500)" fill="rgba(125,211,252,.30)" stroke="var(--ink)" stroke-width="1.2"/>
   <text class="ins-num-sm" x="286" y="490">${T("مقسّم الشعاع","beam splitter")}</text>
   <rect class="ins-metal" x="240" y="412" width="6" height="52"/>
   ${mrail}
   <g>
     <rect x="222" y="${(mirY-10).toFixed(1)}" width="64" height="34" fill="#fff" opacity="0"/>
     <rect class="b13-body" x="232" y="${mirY.toFixed(1)}" width="44" height="13" rx="3"/>
     ${b14Screw(238,mirY+6.5)}${b14Screw(270,mirY+6.5)}
     <rect class="ins-metal" x="251" y="${(mirY+13).toFixed(1)}" width="6" height="7"/>
   </g>
   <text class="ins-num-sm" x="254" y="428" text-anchor="middle">${T("المرآة المتحركة (اسحب العربة)","movable mirror (drag the carriage)")}</text>
   <text class="ins-num" x="292" y="${(mirY+11).toFixed(1)}" dir="ltr">x = ${u.mx.toFixed(2)} mm</text>
   <rect class="ins-metal" x="392" y="482" width="6" height="36"/>
   <rect class="b13-body" x="398" y="490" width="10" height="20" rx="2"/>
   <text class="ins-num-sm" x="403" y="466" text-anchor="middle">${T("المرآة الثابتة","fixed mirror")}</text>
   <rect class="ins-face" x="238" y="528" width="32" height="10"/>
   <text class="ins-num-sm" x="254" y="548" text-anchor="middle" style="font-size:9px">${T("الشاشة","screen")}</text>
   <text class="ins-num-sm" x="592" y="420" text-anchor="middle">${T("الأهداب على الشاشة","fringes on the screen")}</text>
   <circle cx="592" cy="486" r="58" fill="#0b1a21"/>
   <circle cx="592" cy="486" r="58" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <g opacity="${(on?V:0).toFixed(3)}">${rings}</g>
   <text class="ins-num" x="592" y="562" text-anchor="middle" dir="ltr">V = ${Math.round(V*100)}%</text>`;
  /* ----- micrometer strip ----- */
  let micro=`<rect x="30" y="576" width="660" height="52" rx="10" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num-sm" x="42" y="594">${T("ميكرومتر المرآة المتحركة (اسحبه يمينًا ويسارًا، خطوة 0.05 mm)","Movable mirror micrometer (drag it left and right, step 0.05 mm)")}</text>`;
  for(let k=-14;k<=14;k++){
    const val=u.mx+k*0.05, x=420+k*13, big=k%10===0, mid=k%5===0;
    micro+=`<line x1="${x}" y1="600" x2="${x}" y2="${big?622:(mid?616:610)}" stroke="var(--muted)" stroke-width="${big?1.2:0.7}"/>`;
    if(big)micro+=`<text class="ins-num-sm" x="${x}" y="596" text-anchor="middle" style="font-size:8px">${val.toFixed(1)}</text>`;
  }
  micro+=`<line x1="420" y1="598" x2="420" y2="624" stroke="var(--amber)" stroke-width="2.4"/>
   <text class="ins-num" x="678" y="618" text-anchor="end" dir="ltr">x = ${u.mx.toFixed(2)} mm</text>
   <text class="ins-num-sm" x="42" y="618">${T("أفضل رؤية عند ","best visibility at ")}x0 = ${u.x0.toFixed(2)} mm</text>`;
  return `<defs><radialGradient id="lz2spotG"><stop offset="0%" stop-color="#f87171" stop-opacity="0.95"/><stop offset="78%" stop-color="#f87171" stop-opacity="0.88"/><stop offset="92%" stop-color="#f87171" stop-opacity="0.4"/><stop offset="100%" stop-color="#f87171" stop-opacity="0"/></radialGradient></defs>`
    +tray+tg+s1+s1f+s2+micro;
}
function buildLaserBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one laser whose readings were shared) into
     the samples shape: the three laser units become three
     samples, the first unit keeps the saved laser's values
     and readings, and every unit from now on keeps its own
     preserved readings, graph and extraction. */
  if(!Array.isArray(b.units)){
    const u0={th:b.th!=null?b.th:10.5,D0:b.D0!=null?b.D0:3,x0:b.x0!=null?b.x0:3,T:b.T!=null?b.T:3,dist:b.dist||"L1",edge:b.edge||"L",marker:b.marker||0,rec:b.rec||{},mx:b.mx!=null?b.mx:(b.x0||3),clearX:b.clearX!=null?b.clearX:null,washX:b.washX!=null?b.washX:null};
    u0.Lc=2*u0.T;
    b.units=[u0,lzGenUnit(),lzGenUnit()];
    b.ix=0;
    if(b.L1==null)b.L1=0.75;
    if(b.L2==null)b.L2=3.75;
    delete b.th;delete b.D0;delete b.x0;delete b.T;delete b.Lc;delete b.dist;delete b.edge;delete b.marker;delete b.rec;delete b.mx;delete b.clearX;delete b.washX;delete b.tab;
  }
  if(b.power===undefined)b.power=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.target)b.target="E";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="lzState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="lzScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة الليزر والتماسك: اضغط وحدة ليزر على الصينية لتركيبها، واضغط جسم الليزر للطاقة، واسحب الشاشة على السكة بين المسافتين المعلنتين، واسحب علامة القياس على حافتي البقعة في منظر الشاشة الأمامي، واسحب عربة مرآة مايكلسون أو شريط الميكرومتر المكبر لضبط موضع المرآة، واضغط هدفًا في لوحة الأهداف، واستخدم الأسهم للضبط الدقيق","The laser and coherence workspace: tap a laser unit on the tray to fit it, tap the laser body for power, drag the screen on the rail between the two stated distances, drag the measuring marker onto the two edges of the spot in the front view of the screen, drag the Michelson mirror carriage or the magnified micrometer strip to set the mirror position, tap a target in the targets panel, and use the arrow keys for fine adjustment")}"><svg id="lz2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة ليزر وتماسك واقعية: صينية عليها ثلاث وحدات ليزر دايود، ولوحة أهداف، وسكة مدرجة بالمتر عليها ليزر وشاشة منزلقة، ومنظر أمامي للشاشة ببقعة الليزر ومسطرة مليمترية وعلامة قياس، ومقياس تداخل مايكلسون بمرآة متحركة على عربة ونافذة أهداب رؤيتها هي رؤية النموذج نفسها، وشريط ميكرومتر مكبر عند موضع المرآة الواقف","A realistic laser and coherence bench: a tray with three diode laser units, a targets panel, a rail graduated in metres with a laser and a sliding screen, a front view of the screen with the laser spot, a millimetre ruler and a measuring marker, a Michelson interferometer with a movable mirror on a carriage and a fringe window whose visibility is the model visibility itself, and a magnified micrometer strip at the standing mirror position")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="lzTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="lzRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="lzHint"></p>
   <div id="lzTblPanel" style="display:none"></div>
   <div id="lzData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#lzHint");
  const svg=q("#lz2Svg");
  const unitNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=lz2SceneInner(b);};
  const paintState=()=>{
    const u=lzUnit(b),ex=lz2Extract(b,u),V=michV(u,u.mx);
    const done=b.units.filter(uu=>lz2Extract(b,uu).ok).length;
    const cnt=ex.edges+(ex.stage2Done?2:(u.clearX!=null?1:0)+(u.washX!=null?1:0));
    const tb=q("#lzTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+cnt+")";
    const rb=q("#lzRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.target==="C"?T("تسجيل: الأهداب واضحة عند هذا الموضع","Record: fringes clearly visible at this position")
      :b.target==="W"?T("تسجيل: الأهداب انغسلت عند هذا الموضع","Record: fringes washed out at this position")
      :T("تسجيل موضع هذه الحافة (العلامة الواقفة الآن)","Record this edge position (the standing marker)");
    const stx=q("#lzState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same lz2Extract as before. The
           divergence and coherence length of the unit stay
           unnamed, exactly as the bench keeps them. */
        const id47=T("وحدة الليزر ","laser unit ")+unitNames[b.ix||0]+"/3";
        const rec47=T("اتسجل: قراءات هذه الوحدة ","Recorded: readings of this unit ")+cnt+"/6"+T(" · وحدات مكتملة "," · completed units ")+done+"/3.";
        let step47,nxt47;
        if(ex.ok){
          step47=T("الخطوة: ","Step: ")+id47+T(": قراءاتها الست مكتملة والاستخراج مفتوح.",": its six readings are complete and the extraction is open.");
          nxt47=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(!b.power){
          step47=T("الخطوة: ","Step: ")+id47+T("، انحرافها وطول تماسكها مخفيان حتى استخراجها · الليزر مطفأ.",", its divergence and coherence length hidden until its extraction · the laser is off.");
          nxt47=T("شغّل الليزر بضغط جسمه في المشهد.","Switch the laser on by tapping its body in the scene.");
        }else if(b.target==="C"){
          step47=T("الخطوة: ","Step: ")+id47+T(" · مرآة مايكلسون عند "," · the Michelson mirror stands at ")+"x = "+u.mx.toFixed(2)+" mm"+T(" برؤية أهداب "," with fringe visibility ")+Math.round(V*100)+"%.";
          nxt47=T("سجّل وضوح الأهداب حيث الحلقات حادة تمامًا قرب موضع أفضل رؤية المعلن.","Record the fringe clarity where the rings are fully sharp, near the stated best visibility position.");
        }else if(b.target==="W"){
          step47=T("الخطوة: ","Step: ")+id47+T(" · مرآة مايكلسون عند "," · the Michelson mirror stands at ")+"x = "+u.mx.toFixed(2)+" mm"+T(" برؤية أهداب "," with fringe visibility ")+Math.round(V*100)+"%.";
          nxt47=T("تقدّم بالمرآة إلى الخارج بخطوات 0.05 mm وسجّل الانغسال عند أول موضع تختفي فيه الحلقات تمامًا.","Move the mirror outward in steps of 0.05 mm and record the washout at the first position where the rings have completely gone.");
        }else{
          step47=T("الخطوة: ","Step: ")+id47+T(" · الشاشة عند "," · the screen stands at ")+(u.dist==="L1"?"L1":"L2")+T(" والعلامة عند "," and the marker at ")+u.marker.toFixed(1)+" mm"+T(" على "," on the ")+(u.edge==="L"?T("الحافة اليسرى","left edge"):T("الحافة اليمنى","right edge"))+".";
          nxt47=ex.edges===0
            ?T("اسحب العلامة إلى حافة البقعة حيث يخبو التوهج وسجّل موضعها.","Drag the marker to the edge of the spot, where the glow fades out, and record its position.")
            :T("سجّل الحواف الناقصة عند المسافتين المعلنتين، ثم أكمل مرحلة مايكلسون.","Record the missing edges at the two stated distances, then complete the Michelson stage.");
        }
        stx.textContent=step47+"\n"+rec47+"\n"+T("اللي جاي: ","Next: ")+nxt47;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintLaserData(session);};
  session._lzPaint=paintAll;
  const fitUnit=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    paintAll();
    const u=lzUnit(b),ex=lz2Extract(b,u);
    hint.textContent=T("ركّبت وحدة الليزر ","You fitted laser unit ")+unitNames[ix]+T(": قراءاتها المحفوظة "," : its preserved readings are ")+(ex.edges+(u.clearX!=null?1:0)+(u.washX!=null?1:0))+T(" من 6 كما تركتها، وتغيّرت البقعة والأهداب إلى قيم هذه الوحدة. قراءات الوحدات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," of 6, exactly as you left them, and the spot and the fringes moved to the values of this unit. The readings of the other units are preserved exactly as they are and never mix.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#lzTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#lzTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state is cleared on
     pointerup and on pointercancel; a drag whose pointer
     lost capture without either is dropped as stale at
     the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*s)/2,oy=(r.height-640*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const setMarker=x=>{
    const u=lzUnit(b);
    u.marker=Math.max(-45,Math.min(45,Math.round(((x-360)/1.7)*2)/2));
    if(u.marker<0)u.edge="L";else if(u.marker>0)u.edge="R";
    b.target="E";
  };
  const setMx=v=>{
    const u=lzUnit(b);
    u.mx=+Math.max(u.x0,Math.min(lzMxMax(u),Math.round(v/0.05)*0.05)).toFixed(2);
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      /* A live captured drag blocks a second press; a drag
         whose pointer lost capture without an up or cancel
         reaching this root is stale and is dropped, never
         allowed to freeze the bench. */
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e),u=lzUnit(b);
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitUnit(row);
      return;
    }
    if(p.x>=314&&p.x<=706&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      const k=["E","C","W"][row];
      if(k!==b.target){b.target=k;paintAll();}
      return;
    }
    if(p.x>=30&&p.x<=98&&p.y>=118&&p.y<=194){
      b.power=!b.power;
      hint.textContent=b.power
        ?T("يعمل الليزر: الشعاع والبقعة والأهداب ظاهرة الآن، ويمكنك القياس والتسجيل.","The laser is on: the beam, the spot and the fringes are now showing, and you can measure and record.")
        :T("أُطفئ الليزر: لا شعاع ولا بقعة ولا أهداب، والتسجيل مرفوض حتى تشغّله من جديد. قراءاتك المسجلة محفوظة كما هي.","The laser is off: no beam, no spot and no fringes, and recording is refused until you switch it on again. Your recorded readings are kept as they are.");
      paintAll();
      return;
    }
    const Ld=u.dist==="L1"?b.L1:b.L2,scrX=120+Ld*144;
    if(p.x>=scrX-22&&p.x<=scrX+22&&p.y>=112&&p.y<=196){
      drag={role:"screen",pid:e.pointerId};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    if(p.x>=110&&p.x<=690&&p.y>=150&&p.y<=196){
      u.dist=Math.abs(p.x-(120+b.L1*144))<=Math.abs(p.x-(120+b.L2*144))?"L1":"L2";
      b.target="E";paintAll();
      return;
    }
    if(p.x>=185&&p.x<=535&&p.y>=192&&p.y<=388){
      /* The marker keeps its grab offset, so grabbing the screen
         away from the standing marker never snaps it (Round 5 drag
         audit); the mirror and micrometer drags are relative
         already and only gain the release application below. */
      drag={role:"marker",pid:e.pointerId,off:p.x-(360+u.marker*1.7)};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
    const mirY=452-(u.mx-u.x0)*6;
    if(p.x>=214&&p.x<=294&&p.y>=Math.max(390,mirY-30)&&p.y<=mirY+28){
      drag={role:"mirror",pid:e.pointerId,y:p.y,mx:u.mx};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
    if(p.x>=30&&p.x<=690&&p.y>=576&&p.y<=628){
      drag={role:"micro",pid:e.pointerId,x:p.x,mx:u.mx};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never
       at a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset, and the
       browser then drops the pointer capture on the first
       such move, before the real release arrives as a
       pointerup. Cancelling on buttons froze exactly the
       two relative drags of this bench, the mirror
       carriage and the micrometer strip, which apply
       nothing at pointerdown, while its press applied
       interactions (the rail snap, the marker) kept
       working. A stale drag is cleared at the next
       pointerdown instead (see above). */
    const p=svgPt(e);
    applyDrag(p);
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyDrag=p=>{
    const u=lzUnit(b);
    if(drag.role==="marker"){setMarker(p.x-drag.off);paintSoon();}
    else if(drag.role==="screen"){
      const nd=Math.abs(p.x-(120+b.L1*144))<=Math.abs(p.x-(120+b.L2*144))?"L1":"L2";
      if(nd!==u.dist){u.dist=nd;b.target="E";paintSoon();}
    }
    else if(drag.role==="mirror"){
      setMx(drag.mx-(p.y-drag.y)/6);
      /* The visibility-driven target suggestion applies only
         while the spot edge target is still selected: once the
         learner (or the record advance below) has chosen the
         clear or washout target, a mirror drag must never flip
         the selection back (Round 6 sweep fix K2b). */
      if(b.target==="E")b.target=michV(u,u.mx)<=0?"W":"C";
      paintSoon();
    }
    else if(drag.role==="micro"){
      setMx(drag.mx-(p.x-drag.x)/6*0.05);
      if(b.target==="E")b.target=michV(u,u.mx)<=0?"W":"C";
      paintSoon();
    }
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyDrag(p);}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#lzScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const u=lzUnit(b),d=up?1:-1;
    if(b.target==="E"){u.marker=Math.max(-45,Math.min(45,u.marker+d*0.5));if(u.marker<0)u.edge="L";else if(u.marker>0)u.edge="R";}
    else setMx(u.mx+d*0.05);
    paintAll();
  });
  q("#lzRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const u=lzUnit(b);
    if(!b.power){hint.textContent=T("الليزر مطفأ: لا بقعة ولا أهداب لتُقاس. شغّل الليزر بضغط جسمه في المشهد أولًا.","The laser is off: there is no spot and no fringes to measure. Switch the laser on by tapping its body in the scene first.");return;}
    if(b.target==="C"){
      if(michV(u,u.mx)<0.5){hint.textContent=T("الأهداب هنا باهتة أو منغسلة، لا واضحة: ارجع بالمرآة نحو موضع أفضل رؤية وسجّل حيث تراها حادة تمامًا.","The fringes here are faint or washed out, not clear: move the mirror back toward the best visibility position and record where you see them fully sharp.");return;}
      /* Rounded once, here at record time, to the
         micrometer's own 0.05 mm step: the stored value is
         the displayed value is the scored value. */
      u.clearX=Math.round(u.mx*20)/20;
      /* Advance predictably to the next unrecorded target, so
         the record button never falls back to a target the
         learner must re-select by hand (Round 6 sweep fix K2b). */
      if(u.washX==null)b.target="W";
      paintAll();
      hint.textContent=T("سُجّل موضع الوضوح، وهدف الانغسال محدد الآن من نفسه. تابع تحريك المرآة إلى الخارج بخطوات صغيرة حتى تنغسل الأهداب ثم سجّل.","Clear position recorded, and the washout target is now selected for you. Keep moving the mirror outward in small steps until the fringes wash out, then record.");
      return;
    }
    if(b.target==="W"){
      if(michV(u,u.mx)>0){hint.textContent=T("الأهداب ما زالت ظاهرة هنا ولو باهتة: تابع إلى الخارج بخطوات صغيرة حتى تختفي تمامًا ثم سجّل.","The fringes are still visible here, even if faint: continue outward in small steps until they have completely gone, then record.");return;}
      u.washX=Math.round(u.mx*20)/20;
      if(lz2Extract(b,u).edges<4)b.target="E";
      paintAll();
      hint.textContent=T("سُجّل موضع الانغسال. افتح الرسم والاستخراج أسفل مساحة العمل.","Washout position recorded. Open the graph and extraction below the workspace.");
      return;
    }
    if(u.edge==="L"&&!(u.marker<0)){hint.textContent=T("الحافة اليسرى تقع يسار مركز البقعة: حرّك العلامة إلى اليسار من الصفر.","The left edge sits to the left of the spot centre: move the marker to the left of zero.");return;}
    if(u.edge==="R"&&!(u.marker>0)){hint.textContent=T("الحافة اليمنى تقع يمين مركز البقعة: حرّك العلامة إلى اليمين من الصفر.","The right edge sits to the right of the spot centre: move the marker to the right of zero.");return;}
    /* Rounded once, here at record time, to the screen
       ruler's own 0.5 mm granularity: the stored value is
       the displayed value is the scored value. */
    u.rec[u.dist+u.edge]=Math.round(u.marker*2)/2;
    if(lz2Extract(b,u).edges===4&&u.clearX==null)b.target="C";
    paintAll();
    hint.textContent=T("سُجّل موضع الحافة. اسحب العلامة إلى الحافة الأخرى أو اسحب الشاشة إلى المسافة الأخرى وتابع.","Edge position recorded. Drag the marker to the other edge or drag the screen to the other distance and continue.");
  };
  paintAll();
}
function paintLaserData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#lzTblPanel"),pD=stage.querySelector("#lzData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.units))return;
  const u=lzUnit(b),rec=u.rec,ex=lz2Extract(b,u);
  const unitNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول وحدة الليزر ","Table of laser unit ")}<b>Laser ${unitNames[b.ix||0]}</b>${T(". مسطرة الشاشة أصغر قراءة لها "," . The screen ruler has a least count of ")}<b dir="ltr">0.5 mm</b>${T(" والميكرومتر أصغر قراءة له "," and the micrometer a least count of ")}<b dir="ltr">0.05 mm</b>${T("، وكل قيمة في الجدول هي القيمة الواقفة نفسها لحظة التسجيل، مقروءة على المسطرة وشريط الميكرومتر المكبرين في المشهد. انحراف هذه الوحدة وطول تماسكها مخفيان، والاستخراج يفتح حين تكتمل القراءات الست."," , and every value in the table is the standing value itself at the moment of recording, read on the ruler and the magnified micrometer strip in the scene. The divergence and coherence length of this unit are hidden, and the extraction opens when the six readings are complete.")}</p>`;
  const fmt=v=>v==null?T("لم تُسجّل","not recorded"):v.toFixed(1);
  const fmt2=v=>v==null?T("لم تُسجّل","not recorded"):v.toFixed(2);
  const dia=(l,r)=>l==null||r==null?"":(r-l).toFixed(1);
  th+=`<h3 style="margin-top:14px">${T("مواضع حواف البقعة","Spot edge positions")}</h3>
   <table class="tt"><thead><tr><th>${T("المسافة","Distance")}</th><th>${T("الحافة اليسرى (mm)","Left edge (mm)")}</th><th>${T("الحافة اليمنى (mm)","Right edge (mm)")}</th><th>${T("قطر البقعة (mm)","Spot diameter (mm)")}</th></tr></thead><tbody>
   <tr><td dir="ltr">L1 = ${b.L1.toFixed(2)} m</td><td dir="ltr">${fmt(rec.L1L)}</td><td dir="ltr">${fmt(rec.L1R)}</td><td dir="ltr">${dia(rec.L1L,rec.L1R)}</td></tr>
   <tr><td dir="ltr">L2 = ${b.L2.toFixed(2)} m</td><td dir="ltr">${fmt(rec.L2L)}</td><td dir="ltr">${fmt(rec.L2R)}</td><td dir="ltr">${dia(rec.L2L,rec.L2R)}</td></tr>
   </tbody></table>`;
  th+=`<h3 style="margin-top:14px">${T("مواضع المرآة على الميكرومتر","Mirror positions on the micrometer")}</h3>
   <table class="tt"><thead><tr><th>${T("الموضع","Position")}</th><th>${T("قراءة الميكرومتر (mm)","Micrometer reading (mm)")}</th></tr></thead><tbody>
   <tr><td>${T("أفضل رؤية (معلن)","Best visibility (stated)")}</td><td dir="ltr">${u.x0.toFixed(2)}</td></tr>
   <tr><td>${T("الأهداب واضحة (قراءتك)","Fringes clearly visible (your record)")}</td><td dir="ltr">${fmt2(u.clearX)}</td></tr>
   <tr><td>${T("الأهداب انغسلت (قراءتك)","Fringes washed out (your record)")}</td><td dir="ltr">${fmt2(u.washX)}</td></tr>
   </tbody></table>`;
  if((ex.edges||u.clearX!=null||u.washX!=null)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="lzClearUnit" style="margin-top:8px;min-height:44px">${T("مسح قراءات هذه الوحدة والبدء من جديد","Clear the readings of this unit and start afresh")}</button>`;
  pT.innerHTML=th;
  const clrU=pT.querySelector("#lzClearUnit");
  if(clrU)clrU.onclick=()=>{u.rec={};u.clearX=null;u.washX=null;if(session._lzPaint)session._lzPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Laser ${unitNames[b.ix||0]}${T(" : قطر البقعة مقابل المسافة، وطول التماسك من انتقال المرآة"," : spot diameter against distance, and the coherence length from the mirror travel")}</h3>`;
  if(!ex.stage1Done){
    const miss=[];
    if(rec.L1L==null)miss.push(T("الحافة اليسرى عند L1","the left edge at L1"));
    if(rec.L1R==null)miss.push(T("الحافة اليمنى عند L1","the right edge at L1"));
    if(rec.L2L==null)miss.push(T("الحافة اليسرى عند L2","the left edge at L2"));
    if(rec.L2R==null)miss.push(T("الحافة اليمنى عند L2","the right edge at L2"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الرسم والاستخراج حين تسجّل حواف البقعة الأربع لهذه الوحدة. الناقص الآن: ","The graph and extraction unlock when all four spot edges are recorded for this unit. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  if(!ex.growOk){
    out+=`<p class="small" style="margin:8px 0 0">${T("قطراك المسجلان لا يعطيان انحرافًا صالحًا: يجب أن تكون البقعة عند المسافة الأكبر أوسع من البقعة عند الأصغر. أعد قياس الحواف.","Your recorded diameters do not give a usable divergence: the spot at the larger distance must be wider than the spot at the smaller one. Remeasure the edges.")}</p>`;
    pD.innerHTML=out;return;
  }
  /* The graph plots the learner's own two recorded
     diameters against the stated distances, with the
     straight line through their two points: its slope is
     their divergence, and it is deliberately not forced
     through the origin, because the spot leaves the laser
     aperture with a real starting diameter, which the
     line's intercept on the diameter axis shows. */
  out+=labPlot12([{x:b.L1,y:ex.D1},{x:b.L2,y:ex.D2}],{prefix:"lzG",aria:T("رسم قطر البقعة المسجل مقابل المسافة من قراءاتك أنت، مع الخط المستقيم المار بنقطتيك وميله انحرافك","Graph of your recorded spot diameter against distance, from your own readings, with the straight line through your two points whose slope is your divergence"),xTitle:T("مسافة الشاشة L (m)","Screen distance L (m)"),yTitle:T("قطر البقعة D (mm)","Spot diameter D (mm)"),xMin:0,xMax:4.5,yMin:0,fit:{slope:ex.thHat,inter:ex.D1-ex.thHat*b.L1},xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<p class="small" style="margin:6px 0 0">${T("الخط يمر بنقطتيك أنت وميله انحرافك؛ وهو لا يُجبَر على المرور بنقطة الأصل، لأن البقعة تخرج من فتحة الليزر بقطر ابتدائي حقيقي يقرؤه تقاطع الخط مع محور القطر.","The line passes through your own two points and its slope is your divergence; it is not forced through the origin, because the spot leaves the laser aperture with a real starting diameter, read off where the line meets the diameter axis.")}</p>`;
  if(!ex.stage2Done){
    const miss=[];
    if(u.clearX==null)miss.push(T("موضع وضوح الأهداب","the clearly visible fringe position"));
    if(u.washX==null)miss.push(T("موضع انغسال الأهداب","the fringe washout position"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج طول التماسك حين تكتمل مرحلة مايكلسون لهذه الوحدة. الناقص الآن: ","The coherence length extraction unlocks when the Michelson stage is complete for this unit. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=`<h3 style="margin-top:14px">${T("الاستخراج","Extraction")}</h3>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("خطوة القطر عند L1: الحافة اليمنى ناقص اليسرى = ","Diameter step at L1: right edge minus left edge = ")}<span dir="ltr">${rec.L1R.toFixed(1)} − (${rec.L1L.toFixed(1)})</span></span><b dir="ltr">D1 = ${ex.D1.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة القطر عند L2: الحافة اليمنى ناقص اليسرى = ","Diameter step at L2: right edge minus left edge = ")}<span dir="ltr">${rec.L2R.toFixed(1)} − (${rec.L2L.toFixed(1)})</span></span><b dir="ltr">D2 = ${ex.D2.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة الانحراف: نمو القطر عبر فرق المسافتين المعلن = ","Divergence step: the growth of the diameter over the stated distance difference = ")}<span dir="ltr">(${ex.D2.toFixed(1)} − ${ex.D1.toFixed(1)}) / ${(b.L2-b.L1).toFixed(2)}</span></span><b dir="ltr">θ = ${ex.thHat.toFixed(2)} mrad</b></div>
     <div class="lab-xrow"><span>${T("الانحراف المقبول","Accepted divergence")}</span><b dir="ltr">${u.th.toFixed(1)} mrad</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الانحراف","Percentage error of the divergence")}</span><b dir="ltr">${ex.divErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("خطوة الانتقال: موضع الانغسال ناقص موضع أفضل رؤية المعلن = ","Travel step: washout position minus the stated best visibility position = ")}<span dir="ltr">${u.washX.toFixed(2)} − ${u.x0.toFixed(2)}</span></span><b dir="ltr">Δx = ${ex.travel.toFixed(2)} mm</b></div>
     <div class="lab-xrow"><span>${T("خطوة طول التماسك: ضعف الانتقال، لذهاب الضوء إلى المرآة وعودته = ","Coherence length step: twice the travel, for the round trip of the light = ")}<span dir="ltr">2 × ${ex.travel.toFixed(2)}</span></span><b dir="ltr">Lc = ${ex.LcHat.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("طول التماسك المقبول","Accepted coherence length")}</span><b dir="ltr">${u.Lc.toFixed(1)} mm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ طول التماسك","Percentage error of the coherence length")}</span><b dir="ltr">${ex.lcErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="laserFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine47=b.units.map((uu,i2)=>{
    const e2x=lz2Extract(b,uu);
    return "Laser "+unitNames[i2]+": "+(e2x.ok?T("مكتملة، انحرافها ","complete, its divergence ")+e2x.thHat.toFixed(2)+" mrad"+T(" بخطأ "," with an error of ")+e2x.divErr.toFixed(1)+"%":T("قراءات ","readings ")+(e2x.edges+(uu.clearX!=null?1:0)+(uu.washX!=null?1:0))+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم الوحدات: ","Units progress: ")}${sumLine47}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#laserFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست صفتي تماسك الليزر بنفسك على وحدة الليزر "+unitNames[b.ix||0]+". في مرحلة الانحراف حاذيت علامة القياس على حافتي البقعة عند المسافتين المعلنتين، فجاء قطراك "+AR(ex.D1.toFixed(1))+" مليمتر عند "+AR(b.L1.toFixed(2))+" متر و"+AR(ex.D2.toFixed(1))+" مليمتر عند "+AR(b.L2.toFixed(2))+" متر، وانحرافك من نمو القطر عبر فرق المسافة "+AR(ex.thHat.toFixed(2))+" ملي راديان مقابل المقبول "+AR(u.th.toFixed(1))+" ملي راديان، بنسبة خطأ "+AR(ex.divErr.toFixed(1))+"٪. وفي مرحلة التماسك أدرت ميكرومتر مرآة مايكلسون من موضع أفضل رؤية حتى انغسلت الأهداب، فكان انتقال المرآة "+AR(ex.travel.toFixed(2))+" مليمتر، وطول تماسكك بضعفه "+AR(ex.LcHat.toFixed(1))+" مليمتر مقابل المقبول "+AR(u.Lc.toFixed(1))+" مليمتر، بنسبة خطأ "+AR(ex.lcErr.toFixed(1))+"٪. الدرس: الانحراف تماسك مكاني تراه في نمو البقعة، وطول التماسك تماسك زمني تراه في بقاء الأهداب، والضعف في طول التماسك ليس اتفاقًا بل لأن الضوء يذهب إلى المرآة ويعود.",
      "You measured both coherence properties of the laser yourself, on laser unit "+unitNames[b.ix||0]+". In the divergence stage you aligned the marker on the two edges of the spot at the two stated distances, and your diameters came out as "+ex.D1.toFixed(1)+" mm at "+b.L1.toFixed(2)+" m and "+ex.D2.toFixed(1)+" mm at "+b.L2.toFixed(2)+" m, giving your divergence from the growth of the diameter across the distance difference as "+ex.thHat.toFixed(2)+" mrad against the accepted "+u.th.toFixed(1)+" mrad, a percentage error of "+ex.divErr.toFixed(1)+"%. In the coherence stage you turned the micrometer of the Michelson mirror from the position of best visibility until the fringes washed out, a mirror travel of "+ex.travel.toFixed(2)+" mm, and your coherence length, twice that travel, came out as "+ex.LcHat.toFixed(1)+" mm against the accepted "+u.Lc.toFixed(1)+" mm, a percentage error of "+ex.lcErr.toFixed(1)+"%. The lesson: divergence is spatial coherence seen in the growth of the spot, the coherence length is temporal coherence seen in the survival of the fringes, and the factor of two in the coherence length is no convention: the light goes to the mirror and comes back.");
    completeExp(session.exp,ex.score,explain);
    if(session._lzPaint)session._lzPaint();
  };
}

/* ---------- Exp 47 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[47]=buildLaserBench;
window.ORB_LAB_47={meta:{id:47,engine:"1.0"},
  mount:function(session){return buildLaserBench(session);},
  paintData:function(session){return paintLaserData(session);},
  extract:lz2Extract,scene:lz2SceneInner,unit:lzUnit,gen:lzGenUnit,
  D:laserD,V:michV,mxMax:lzMxMax};
