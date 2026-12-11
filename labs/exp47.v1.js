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
/* ---------- Exp 47 flagship scene: a realistic laser and
   Michelson bench in a 720 x 640 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell (Optics Realism
   Batch 6, the final optics batch). The laser unit (its
   wavelength is never stated on this bench, so it wears the
   red HeNe default and no wavelength is engraved) stands
   cabled to its power supply at the top left, in the space
   the retired in-scene units tray and targets panel used
   to take: unit switching lives in the dock sample popover
   and target selection in the glass side menu, exposed
   through session._orbMenuControls with the bench's own
   handlers; the scene shows only the apparatus and its
   instruments. Stage 1: the laser on the metre rail, the
   screen riding its carrier between the two stated
   distances on the rail's engraved scale, and below it the
   front face of the screen with the spot drawn live from
   laserD itself, the printed millimetre ruler and the
   measuring cursor with its magnifier ring, dragged by
   hand in 0.5 mm steps. Stage 2: the Michelson
   interferometer on its optical table, beam splitter cube,
   fixed mirror, and the movable mirror on its carriage
   dragged by hand along the vertical rail, the fringe
   window whose ring visibility is michV itself, and the
   magnified micrometer strip along the bottom drawn at the
   standing mirror position. The analog meter at the top
   reads the standing marker in the spot stage and the
   fringe visibility in the Michelson stage. Every value
   comes from laserD and michV, the same formulas the
   extraction uses. Scene drawing only: hit areas, drag
   mapping, physics, gates and scoring live outside this
   function and are untouched (the pointer changes are that
   the retired tray and targets panel tap zones are gone
   with the panels; the dock switches units through the
   bench's own fitUnit, published as session._orbFitSample,
   and the side menu drives the target, wired in the
   builder below). */
function lz2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="lz2";
  const u=lzUnit(b),on=!!b.power;
  const Ld=u.dist==="L1"?b.L1:b.L2, D=laserD(u,Ld);
  const tgt=b.target||"E";
  const V=michV(u,u.mx);
  const col="#ef4444",unitNames=["A","B","C"];
  /* ----- stage 1 front view: spot from laserD (geometry
     unchanged) ----- */
  const pxMm=1.7,cxF=360,cyF=272,rPx=D/2*pxMm,mx=cxF+u.marker*pxMm;
  let ruler="";
  for(let v=-45;v<=45;v++){
    const x=cxF+v*pxMm,h=v%10===0?11:(v%5===0?7:4);
    ruler+=`<line x1="${x.toFixed(1)}" y1="356" x2="${x.toFixed(1)}" y2="${356+h}" stroke="#39414b" stroke-width="${v%5===0?1:0.6}"/>`;
    if(v%20===0)ruler+=`<text x="${x.toFixed(1)}" y="380" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
  }
  /* ----- stage 2 fringe rings, visibility from michV ----- */
  let rings="";
  [10,19,28,37,46].forEach(r=>{rings+=`<circle cx="592" cy="486" r="${r}" fill="none" stroke="${col}" stroke-width="3.4"/>`;});
  rings+=`<circle cx="592" cy="486" r="3" fill="${col}"/>`;
  const mirY=452-(u.mx-u.x0)*6;
  let mrail="";
  for(let k=0;k<=10;k++){const y=452-k*4;mrail+=`<line x1="238" y1="${y}" x2="${k%5===0?230:234}" y2="${y}" stroke="#aeb9c4" stroke-width="0.8"/>`;}
  /* ----- micrometer strip ticks (geometry unchanged) ----- */
  let microTicks="";
  for(let k=-14;k<=14;k++){
    const val=u.mx+k*0.05, x=420+k*13, big=k%10===0, mid=k%5===0;
    microTicks+=`<line x1="${x}" y1="600" x2="${x}" y2="${big?622:(mid?616:610)}" stroke="#aeb9c4" stroke-width="${big?1.2:0.7}"/>`;
    if(big)microTicks+=`<text x="${x}" y="596" text-anchor="middle" font-size="8" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${val.toFixed(1)}</text>`;
  }
  const railX=L=>120+L*144, scrX=railX(Ld), halfSide=D/2*0.5;
  const meterE=tgt==="E";
  return `
   ${OK.defs(P)}
   <defs>
    <radialGradient id="lz2spotG"><stop offset="0%" stop-color="${col}" stop-opacity="0.95"/><stop offset="78%" stop-color="${col}" stop-opacity="0.88"/><stop offset="92%" stop-color="${col}" stop-opacity="0.4"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></radialGradient>
    <clipPath id="lz2ViewClip"><circle cx="592" cy="486" r="58"/></clipPath>
   </defs>
   <rect x="0" y="0" width="720" height="640" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="330" rx="350" ry="300" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="566" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="566" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="566" width="720" height="74" fill="url(#${P}-bench)"/>
   <rect x="0" y="566" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:120,y1:94,x2:44,y2:130,sag:26})}
   ${OK.psu({p:P,x:20,y:14,w:150,h:80,on:on,label:"LASER PSU"})}
   ${OK.meter({p:P,x:186,y:14,w:514,h:96,
     value:meterE?u.marker+45:Math.round(V*100),max:meterE?90:100,
     label:meterE?T("علامة القياس","MEASURING MARKER"):T("رؤية الأهداب","FRINGE VISIBILITY"),
     zones:meterE?[[0,45,"#3d5a73"],[45,90,"#7a5a1e"]]:[[0,50,"#7a5a1e"],[50,100,"#2e6b4f"]],
     digital:meterE?(u.marker.toFixed(1)+" mm"):(Math.round(V*100)+" %"),digCol:"#57e389",
     foot:meterE?((u.dist==="L1"?"L1 = "+b.L1.toFixed(2):"L2 = "+b.L2.toFixed(2))+" m · "+(u.edge==="L"?T("الحافة اليسرى","LEFT EDGE"):T("الحافة اليمنى","RIGHT EDGE"))):("x = "+u.mx.toFixed(2)+" mm"),
     footCol:"#f0b93e"})}
   <text x="690" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#d7dee6">${T("المرحلة 1: انحراف الشعاع","Stage 1: beam divergence")}</text>
   ${on?`<polygon points="94,143.6 ${scrX.toFixed(1)},${(146-halfSide).toFixed(1)} ${scrX.toFixed(1)},${(146+halfSide).toFixed(1)} 94,148.4" fill="${col}" opacity="0.14"/>`:""}
   ${on?OK.beam({x1:94,y1:146,x2:scrX,y2:146,color:col,w:1.8}):""}
   ${OK.rail({p:P,x0:88,x1:716,y:164,h:26,feet:false,
     scale:{cm0:120,px:144,from:0,to:4,step:0.25,compact:true,numEvery:1}})}
   <text x="696" y="186" text-anchor="middle" font-size="9.5" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">4</text><text x="706" y="186" font-size="9" font-weight="700" fill="#d7dee6" dir="ltr">m</text>
   ${OK.carrier({p:P,x:scrX,y:164,w:46,h:26,index:false,selected:true,hlH:56,screwRot:Ld*160})}
   <line x1="${scrX.toFixed(1)}" y1="164" x2="${scrX.toFixed(1)}" y2="190" stroke="#f0b93e" stroke-width="1.8"/>
   ${OK.laser({p:P,x:24,y:146,len:70,h:40,on:on,color:col,band:col,label:"LASER "+unitNames[b.ix||0],baseY:164})}
   ${OK.screen({p:P,x:scrX,axisY:146,w:30,h:56,stemY:164,imgH:0})}
   <text x="${scrX.toFixed(1)}" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">L = ${Ld.toFixed(2)} m</text>
   ${OK.screenFace({p:P,x:160,y:190,w:400,h:180,face:{x:185,y:198,w:350,h:150},faceCol:"#0b1a21"})}
   <text x="193" y="216" font-size="9.5" font-weight="700" fill="#9fd8bb">${T("الشاشة من الأمام: اسحب علامة القياس على حافتي البقعة","Screen, front view: drag the measuring marker onto the two edges of the spot")}</text>
   ${on?`<circle cx="360" cy="272" r="${rPx.toFixed(1)}" fill="url(#lz2spotG)"/>`:`<text x="360" y="277" text-anchor="middle" font-size="13" font-weight="700" fill="#54707c">${T("الليزر مطفأ","LASER OFF")}</text>`}
   <rect x="268" y="354" width="184" height="14" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width=".8"/>
   ${ruler}
   ${OK.measuringCursor({p:P,x:mx,top:192,bottom:370,col:"#f0b93e",ringY:272,ringR:20,selected:meterE,rot:u.marker*24})}
   <text x="${Math.max(196,Math.min(524,mx)).toFixed(1)}" y="392" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">${u.marker.toFixed(1)} mm</text>
   <text x="552" y="384" text-anchor="end" font-size="9" fill="#8b96a1">${T("مسطرة الشاشة · أصغر قراءة ","Screen ruler · LC ")}<tspan dir="ltr">0.5 mm</tspan></text>
   <text x="30" y="404" font-size="11" font-weight="700" fill="#d7dee6">${T("المرحلة 2: طول التماسك، مقياس تداخل مايكلسون","Stage 2: coherence length, Michelson interferometer")}</text>
   ${OK.opticalTable({p:P,x:20,y:412,w:450,h:140})}
   ${on?OK.beam({x1:88,y1:500,x2:254,y2:500,color:col,w:1.8}):""}
   ${on?OK.beam({x1:254,y1:500,x2:392,y2:500,color:col,w:1.8}):""}
   ${on?OK.beam({x1:254,y1:500,x2:254,y2:mirY+16,color:col,w:1.8}):""}
   ${on?OK.beam({x1:254,y1:500,x2:254,y2:530,color:col,w:1.8}):""}
   ${OK.laser({p:P,x:20,y:500,len:66,h:38,on:on,color:col,band:col,label:"LASER",baseY:540})}
   ${OK.beamSplitter({p:P,x:254,y:500,size:40,stemY:540})}
   <text x="292" y="486" font-size="9.5" fill="#aeb9c4">${T("مقسّم الشعاع","beam splitter")}</text>
   ${OK.stem({p:P,x:243,y0:418,y1:470})}
   ${mrail}
   <text x="150" y="428" text-anchor="middle" font-size="9.5" fill="#aeb9c4">${T("المرآة المتحركة (اسحب العربة)","movable mirror (drag the carriage)")}</text>
   ${OK.mirrorCarriage({p:P,x:254,y:mirY,w:44,railX:243,rot:u.mx*720})}
   ${OK.plate({x:336,y:mirY+7,w:104,h:17,label:"x = "+u.mx.toFixed(2)+" mm",fs:9.5})}
   ${OK.mirror({p:P,x:400,y:500,ry:26,rx:12,stemY:540,label:T("المرآة الثابتة","FIXED MIRROR"),labelW:118})}
   <g>
     <rect x="234" y="526" width="40" height="14" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
     <rect x="238" y="528" width="32" height="10" fill="url(#${P}-matte)" stroke="#0e1114" stroke-width=".8"/>
     <text x="254" y="548" text-anchor="middle" font-size="9" fill="#aeb9c4">${T("الشاشة","screen")}</text>
   </g>
   <text x="592" y="420" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("الأهداب على الشاشة","fringes on the screen")}</text>
   ${OK.eyepieceView({p:P,cx:592,cy:486,r:58,clipId:"lz2ViewClip",
     inner:`<g opacity="${(on?V:0).toFixed(3)}">${rings}</g>`})}
   <text x="592" y="562" text-anchor="middle" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">V = ${Math.round(V*100)}%</text>
   <g>
    <rect x="30" y="576" width="660" height="52" rx="10" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <rect x="30" y="576" width="660" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
    <text x="42" y="594" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("ميكرومتر المرآة المتحركة (اسحبه يمينًا ويسارًا، خطوة 0.05 mm)","Movable mirror micrometer (drag it left and right, step 0.05 mm)")}</text>
    ${microTicks}
    <line x1="420" y1="598" x2="420" y2="624" stroke="#f0b93e" stroke-width="2.4"/>
    <text x="678" y="618" text-anchor="end" font-size="11" font-weight="700" fill="#e8eef4" dir="ltr">x = ${u.mx.toFixed(2)} mm</text>
    <text x="42" y="618" font-size="9.5" fill="#aeb9c4">${T("أفضل رؤية عند ","best visibility at ")}x0 = ${u.x0.toFixed(2)} mm</text>
    ${OK.knob({p:P,x:664,y:602,r:9,rot:u.mx*720})}
    ${OK.screw(44,586,2.4,30,P)}${OK.screw(676,586,2.4,115,P)}
   </g>`;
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
   <div class="lab-scene" id="lzScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة الليزر والتماسك: اضغط جسم الليزر للطاقة، واسحب الشاشة على السكة بين المسافتين المعلنتين، واسحب علامة القياس على حافتي البقعة في منظر الشاشة الأمامي، واسحب عربة مرآة مايكلسون أو شريط الميكرومتر المكبر لضبط موضع المرآة، وبدّل الوحدة من قائمة العينات في الدوك واختر الهدف من القائمة الجانبية، واستخدم الأسهم للضبط الدقيق","The laser and coherence workspace: tap the laser body for power, drag the screen on the rail between the two stated distances, drag the measuring marker onto the two edges of the spot in the front view of the screen, drag the Michelson mirror carriage or the magnified micrometer strip to set the mirror position, switch the unit from the dock sample popover and choose the target in the side menu, and use the arrow keys for fine adjustment")}"><svg id="lz2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة ليزر وتماسك واقعية: ليزر موصول بمصدر طاقته على سكة مدرجة بالمتر وشاشة منزلقة عليها، ومنظر أمامي للشاشة ببقعة الليزر ومسطرة مليمترية وعلامة قياس، ومقياس تداخل مايكلسون على طاولة بصرية بمقسّم شعاع ومرآة ثابتة ومرآة متحركة على عربة ونافذة أهداب رؤيتها هي رؤية النموذج نفسها، وعداد أنالوج، وشريط ميكرومتر مكبر عند موضع المرآة الواقف","A realistic laser and coherence bench: a laser cabled to its power supply on a rail graduated in metres with a sliding screen, a front view of the screen with the laser spot, a millimetre ruler and a measuring marker, a Michelson interferometer on an optical table with a beam splitter cube, a fixed mirror, a movable mirror on a carriage and a fringe window whose visibility is the model visibility itself, an analog meter, and a magnified micrometer strip at the standing mirror position")}"></svg></div>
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
  /* Unit switching lives in the dock sample popover only
     (Mohamed's correction, 2026-12-11): the room shell calls
     this bench's own fitUnit through the session, never a
     tap zone inside the scene. */
  session._orbFitSample=fitUnit;
  /* Contextual controls for the side menu (Mohamed's menu
     direction): target selection with the standing values,
     and the mounted unit's data, with the same target state
     the retired targets panel set. */
  session._orbMenuControls=()=>{
    const u=lzUnit(b),ex=lz2Extract(b,u),V=michV(u,u.mx);
    const cnt=ex.edges+(u.clearX!=null?1:0)+(u.washX!=null?1:0);
    return [
      {title:T("الهدف","Target"),
       options:[
         {label:T("حافة البقعة","Spot edge"),
          sub:(u.dist==="L1"?"L1 = "+b.L1.toFixed(2)+" m":"L2 = "+b.L2.toFixed(2)+" m")+" · "+(u.edge==="L"?T("اليسرى","left"):T("اليمنى","right"))+" · "+u.marker.toFixed(1)+" mm",
          on:b.target==="E"},
         {label:T("الأهداب واضحة","Fringes clear"),
          sub:u.clearX!=null?T("سُجّلت ","recorded ")+u.clearX.toFixed(2)+" mm":"V = "+Math.round(V*100)+"%",
          on:b.target==="C"},
         {label:T("الأهداب انغسلت","Fringes washed out"),
          sub:u.washX!=null?T("سُجّلت ","recorded ")+u.washX.toFixed(2)+" mm":"V = "+Math.round(V*100)+"%",
          on:b.target==="W"}],
       pick:i=>{
         if(session.finished)return;
         const k=["E","C","W"][i];
         if(k!==b.target){b.target=k;paintAll();}
       }},
      {title:T("الوحدة المركّبة","Mounted unit"),
       lines:["Laser "+unitNames[b.ix||0]+"/3",
         "L1 = "+b.L1.toFixed(2)+" m · L2 = "+b.L2.toFixed(2)+" m · x0 = "+u.x0.toFixed(2)+" mm",
         T("القراءات المسجلة ","Readings recorded ")+cnt+"/6"]}
    ];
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
