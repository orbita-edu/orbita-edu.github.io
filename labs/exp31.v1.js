/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 31 (thin films:
   light interference). This file is the bench code that used
   to live inline in index.html, MOVED here unchanged (same
   constants, generators, gates, tolerances, scoring and
   extraction) and loaded on demand by the small loader in
   index.html the first time a learner enters Experiment 31;
   it is cached by the browser after that first load.

   Registration: loading this file registers the bench with
   the platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[31] = buildFilmBench) and publishes
   window.ORB_LAB_31 = { meta: { id: 31, engine: "1.0" }, mount,
   paintData, extract, scene, smp, panelI, trueI, cosT, FILM }
   for the loader and for tests.

   What stays in index.html on purpose, mirroring the
   Experiment 83, 62, 40, 86, 84 and 85 splits: the
   LAB_DEFS[31] descriptor (its init runs only through
   startBenchLab, which the loader wraps, so LAB_FILM and
   filmCosT exist by the time it runs), the theory, quiz and
   numeric content for experiment 31, and the fs31 workspace
   shell, the accordion prep contract and prediction, free
   play, sound and the Orbi guidance blocks, which read this
   module's functions at run time behind their existing
   typeof guards, exactly as the fs83, fs62, fs40, fs86,
   fs84 and fs85 shells read their modules' functions. The
   intensity panel registry entry (LAB_INSTRUMENTS.intensityMeter)
   also stays in index.html: it is platform registry data
   defined beside the bench, not bench code. Shared-helper
   check: one film helper IS called directly by other
   experiments' benches, so it stays in index.html as a
   shared primitive: filmScrew, the screw glyph drawn by
   Experiment 32's wedge scene, Experiment 45's slit scene
   and their flagship rebuilds (and by later benches); this
   module's scene (film2SceneInner) likewise reads it at run
   time from the monolith global, exactly as the inline code
   did. No other film helper (LAB_FILM, filmCosT, filmTrueI,
   filmPanelI, film2Smp, film2PanelI, filmExtract,
   film2ArmPos, film2KnobPos, film2SceneInner, buildFilmBench,
   paintFilmData) is called directly by any other experiment's
   bench; the only readers outside this module are Experiment
   31's own LAB_DEFS[31] init (through the wrapped
   startBenchLab), its fs31 shell and its Orbi guidance
   blocks in index.html, at run time behind their typeof
   guards, so nothing else had to stay behind for other
   benches. Everything else the bench needs from the platform
   (T, AR, ri, snap-free helpers, labPlot12, feedbackBox,
   typesetInlineTex, completeExp, LAB_REPORT, the session
   object) is likewise read at run time from the same globals
   as before.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, optics batch): Record
   opens the Orbita keypad; the student reads the scale,
   marker, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. */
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

/* ---------- Exp 31 constants and helpers ---------- */
const LAB_FILM={
  films:[{ar:"الصابون",en:"soap",n:1.33},{ar:"فلوريد المغنيسيوم",en:"magnesium fluoride",n:1.38},{ar:"زيت السيليكون",en:"silicone oil",n:1.40},{ar:"زيت الزيتون",en:"olive oil",n:1.46}],
  sources:[{lam:532,col:"#4ade80",ar:"ليزر أخضر",en:"green laser"},{lam:546,col:"#4ade80",ar:"مصباح زئبق، الخط الأخضر",en:"mercury lamp, green line"},{lam:589,col:"#fbbf24",ar:"مصباح صوديوم",en:"sodium lamp"},{lam:633,col:"#f87171",ar:"ليزر هيليوم نيون",en:"helium neon laser"}],
  orders:[2,3]
};
function filmCosT(thDeg,n){const s=Math.sin(thDeg*Math.PI/180)/n;return Math.sqrt(Math.max(0,1-s*s));}
function filmTrueI(b,thDeg){const s=2*b.film.n*b.t*filmCosT(thDeg,b.film.n)/b.src.lam;return 100*Math.pow(Math.sin(Math.PI*s),2);}
function filmPanelI(b){if(b.shut)return 0;return Math.round(filmTrueI(b,b.ang)*2)/2;}
/* ---------- Exp 31 flagship helpers ---------- */
/* The current film sample of the bench, and the panel reading
   of a sample: the one source of truth is filmTrueI at the
   standing stage angle, rounded only at display to the panel
   granularity of 0.5 units, and zero while the shutter is
   closed, exactly as the shipped bench computed it. */
function film2Smp(b){return b.samples[b.ix];}
function film2PanelI(b,smp){
  if(b.shut)return 0;
  /* Per-session reading scatter at panel granularity: the
     displayed and recorded intensity carries a small seeded
     offset per film, source and angle, so no two students
     record identical stamped readings. */
  const sc=(typeof orbScatter==="function")?orbScatter("film31:"+smp.film.en+":"+smp.src.lam+":"+smp.ang,0.75):0;
  return Math.max(0,Math.round((filmTrueI({film:smp.film,src:smp.src,m:smp.m,t:smp.t},smp.ang)+sc)*2)/2);
}
/* The shipped extraction, pure: from the learner's own rows it
   takes the lowest panel reading, averages the angles that
   share it, and applies the shipped bracket gates (at least
   seven recorded angles, at least two recorded angles on each
   side of the lowest group, and the nearest recorded angle on
   each side within 3 degrees of it). */
function filmExtract(rows){
  if(!rows.length)return {ok:false,count:0,mn:null,at:[],thHat:null,below:0,above:0,gapB:Infinity,gapA:Infinity};
  let mn=Infinity;rows.forEach(r=>{mn=Math.min(mn,r.I);});
  const at=rows.filter(r=>r.I===mn).map(r=>r.a);
  const thHat=at.reduce((x,y)=>x+y,0)/at.length;
  const belowRows=rows.filter(r=>r.a<at[0]),aboveRows=rows.filter(r=>r.a>at[at.length-1]);
  const below=belowRows.length,above=aboveRows.length;
  const gapB=below?at[0]-Math.max.apply(null,belowRows.map(r=>r.a)):Infinity;
  const gapA=above?Math.min.apply(null,aboveRows.map(r=>r.a))-at[at.length-1]:Infinity;
  const ok=rows.length>=7&&below>=2&&above>=2&&gapB<=3&&gapA<=3;
  return {ok:ok,count:rows.length,mn:mn,at:at,thHat:thHat,below:below,above:above,gapB:gapB,gapA:gapA};
}
function film2ArmPos(ang,side){
  const C={x:330,y:296},rad=ang*Math.PI/180;
  return {x:C.x+side*158*Math.sin(rad),y:C.y-158*Math.cos(rad)};
}
/* The shutter lever knob of the source, at a fixed local
   offset on the source body: the scene draws it there and the
   bench hit tests taps there, one shared position. */
function film2KnobPos(ang){
  const S=film2ArmPos(ang,-1),rad=ang*Math.PI/180;
  return {x:S.x-30*Math.cos(rad)+6*Math.sin(rad),y:S.y+30*Math.sin(rad)+6*Math.cos(rad)};
}
/* ---------- Exp 31 flagship scene: a realistic rotating stage
   bench in a 720 x 500 workspace, drawn with the shared
   ORB_OPTICS_KIT from the shell (Optics Realism Batch 5).
   The protractor stage carries the film at its centre; the
   monochromatic source and the detector ride on two arms
   that stay symmetric as the stage is dragged by hand in
   1 degree steps, their heads wearing the source colour
   (green 532/546, amber 589, red 633 nm, the bench's own
   stated wavelengths); the protractor scale printed around
   the stage reads the angle of incidence, and the magnified
   scale strip along the bottom is drawn at the standing
   angle itself. The lamp supply on its shelf feeds the
   source by cable, and the analog intensity meter at the
   top right reads the reflected intensity at the standing
   angle, in 0.5 unit steps. Sample selection is not drawn
   in the scene (Mohamed's correction, 2026-12-11): it
   lives in the dock sample popover only, and the mounted
   film's data lives in the side menu, exposed through
   session._orbMenuControls. The shutter blade on the
   source is tapped in the scene. Every value in the scene
   comes from filmTrueI and filmExtract, the same formulas
   the extraction uses, at full precision. Scene drawing
   only: hit areas, drag mapping, physics, gates and
   scoring live outside this function and are untouched
   (the one pointer change of this batch is that the
   retired sample tray's tap zone is gone with the tray;
   the dock switches samples through the bench's own
   fitSample, wired in the builder below). */
function film2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="film2";
  const smp=film2Smp(b),rows=smp.rows;
  const ex=filmExtract(rows);
  const I=film2PanelI(b,smp);
  const th=smp.ang,C={x:330,y:296},rad=d=>d*Math.PI/180;
  const col=smp.src.col,shut=b.shut;
  const S=film2ArmPos(th,-1),D=film2ArmPos(th,1);
  const lensS={x:S.x+26*Math.sin(rad(th)),y:S.y+26*Math.cos(rad(th))};
  const winD={x:D.x-26*Math.sin(rad(th)),y:D.y+26*Math.cos(rad(th))};
  const knob=film2KnobPos(th);
  const thPos={x:C.x-80*Math.sin(rad(th/2)),y:C.y-80*Math.cos(rad(th/2))};
  const arcPt=(a,r)=>[(C.x+r*Math.sin(rad(a))).toFixed(1),(C.y-r*Math.cos(rad(a))).toFixed(1)];
  const arcS=arcPt(0,64),arcE=arcPt(-th,64);
  const ptr=(a)=>{const s=Math.sin(rad(a)),c=Math.cos(rad(a));return `<line x1="${(C.x+99*s).toFixed(1)}" y1="${(C.y-99*c).toFixed(1)}" x2="${(C.x+121*s).toFixed(1)}" y2="${(C.y-121*c).toFixed(1)}" stroke="#f0b93e" stroke-width="3"/>`;};
  const arm=(sgn)=>`<g transform="translate(${C.x} ${C.y}) rotate(${sgn*th})"><rect x="-7" y="-158" width="14" height="112" rx="4" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width="1"/><rect x="-7" y="-158" width="4" height="112" fill="#ffffff" opacity=".18"/><rect x="-10" y="-52" width="20" height="12" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/></g>`;
  /* ----- magnified stage scale strip, drawn at the standing angle ----- */
  let stripTicks="";
  for(let v=th-12;v<=th+12;v++){
    if(v<0||v>90)continue;
    const x=360+(v-th)*14,is5=v%5===0;
    stripTicks+=`<line x1="${x}" y1="466" x2="${x}" y2="${466-(is5?16:10)}" stroke="#aeb9c4" stroke-width="${is5?1.3:0.8}"/>`;
    if(is5)stripTicks+=`<text x="${x}" y="444" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
  }
  const sel=b.sel||"stage";
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="252" rx="350" ry="210" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="424" width="720" height="76" fill="url(#${P}-bench)"/>
   <rect x="0" y="424" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:252,y1:104,x2:S.x-14,y2:S.y-8,sag:26})}
   ${OK.cable({x1:470,y1:118,x2:D.x+16,y2:D.y-6,sag:22})}
   <rect x="14" y="118" width="262" height="6" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1"/>
   ${OK.lampSupply({p:P,x:20,y:20,w:248,h:96,on:true,label:"λ = "+smp.src.lam+" nm"})}
   ${OK.meter({p:P,x:452,y:14,w:248,h:120,value:I,max:100,
     label:T("الشدة المنعكسة","REFLECTED INTENSITY"),
     zones:[[0,25,"#3d5a73"],[25,100,"#7a5a1e"]],
     digital:"0-100",digCol:shut?"#8b96a1":"#57e389",
     foot:(shut?T("المصراع مغلق","SHUTTER CLOSED"):T("المصراع مفتوح","SHUTTER OPEN"))+" · LC 0.5",
     footCol:shut?"#d64545":"#57c98a"})}
   ${OK.protractorStage({p:P,x:C.x,y:C.y,selected:sel==="stage"})}
   ${arm(-1)}${arm(1)}
   ${ptr(-th)}${ptr(th)}
   ${shut?"":OK.beam({x1:lensS.x,y1:lensS.y,x2:C.x,y2:C.y,color:col,w:2.6})}
   ${shut?"":OK.beam({x1:C.x,y1:C.y,x2:winD.x,y2:winD.y,color:col,w:2.6})}
   <line x1="${C.x}" y1="${C.y}" x2="${C.x}" y2="${C.y-104}" stroke="#8b96a1" stroke-width="1.2" stroke-dasharray="4 3"/>
   <path d="M ${arcS[0]} ${arcS[1]} A 64 64 0 0 0 ${arcE[0]} ${arcE[1]}" fill="none" stroke="#8b96a1" stroke-width="1.2"/>
   <rect x="${C.x-6}" y="${C.y+22}" width="12" height="52" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width="1"/>
   <rect x="${C.x-46}" y="${C.y+12}" width="92" height="10" rx="3" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${C.x-13}" y="${C.y-2}" width="26" height="14" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   ${OK.knob({p:P,x:C.x+34,y:C.y+17,r:6.5,rot:th*3})}
   <rect x="${C.x-44}" y="${C.y-11}" width="88" height="9" fill="url(#${P}-glass)" opacity=".8" stroke="#0e1114" stroke-width="1"/>
   <rect x="${C.x-44}" y="${(C.y-14.5).toFixed(1)}" width="88" height="3.5" fill="#f0b93e" opacity="0.6"/>
   <rect x="${C.x-44}" y="${(C.y-15.6).toFixed(1)}" width="88" height="1.4" fill="#f0b93e"/>
   <path d="M ${C.x-38} ${C.y-9} L ${C.x-8} ${C.y-9}" stroke="#ffffff" stroke-opacity=".75" stroke-width="1.4" stroke-linecap="round"/>
   ${shut?"":`<circle cx="${C.x}" cy="${C.y-13}" r="4.5" fill="${col}" opacity="0.9"/>`}
   <g transform="translate(${S.x.toFixed(1)} ${S.y.toFixed(1)}) rotate(${-th})">${OK.armHead({p:P,kind:"source",col:col,on:!shut,label:smp.src.lam+" nm"})}</g>
   <g transform="translate(${D.x.toFixed(1)} ${D.y.toFixed(1)}) rotate(${th})">${OK.armHead({p:P,kind:"detector",col:col,on:!shut,label:"Si PD"})}</g>
   <g>
     <line x1="${S.x.toFixed(1)}" y1="${S.y.toFixed(1)}" x2="${knob.x.toFixed(1)}" y2="${knob.y.toFixed(1)}" stroke="#0e1114" stroke-width="3.4" stroke-linecap="round"/>
     ${shut?`<line x1="${(knob.x-9).toFixed(1)}" y1="${(knob.y-9).toFixed(1)}" x2="${(knob.x+9).toFixed(1)}" y2="${(knob.y+9).toFixed(1)}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`:`<rect x="${(knob.x-4).toFixed(1)}" y="${(knob.y-11).toFixed(1)}" width="8" height="22" rx="2" fill="#dc2626" stroke="#0e1114" stroke-width=".8"/>`}
     ${OK.knob({p:P,x:knob.x,y:knob.y,r:7,rot:shut?45:0})}
   </g>
   <circle cx="24" cy="152" r="4" fill="${col}"/>
   <text x="34" y="156" font-size="10" fill="#aeb9c4">${T(smp.src.ar,smp.src.en)}</text>
   <text x="696" y="156" text-anchor="end" font-size="10" fill="#aeb9c4">${T("الكاشف","detector")}</text>
   <text x="${thPos.x.toFixed(1)}" y="${thPos.y.toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="#e8eef4">θ</text>
   ${OK.plate({x:C.x,y:398,w:252,h:19,label:T("الغشاء","FILM")+" · "+T(smp.film.ar,smp.film.en)+" · n = "+smp.film.n.toFixed(2)+" · m = "+smp.m,fs:9.5})}
   <g>
    <text x="40" y="432" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("تدريج المنصة مكبرًا عند موضع الوقوف · أصغر قسم ","STAGE SCALE, MAGNIFIED AT THE STANDING POSITION · LC ")}<tspan dir="ltr">1°</tspan></text>
    <rect x="32" y="440" width="656" height="56" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <rect x="32" y="440" width="656" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
    <line x1="40" y1="466" x2="680" y2="466" stroke="#4a545f" stroke-width="1.4"/>
    ${stripTicks}
    <line x1="360" y1="448" x2="360" y2="490" stroke="#57c98a" stroke-width="1.8"/>
    <text x="360" y="492" text-anchor="middle" font-size="8.5" fill="#57c98a" font-family="ui-monospace,Menlo,Consolas,monospace">${th}°</text>
    ${OK.screw(44,452,2.4,30,P)}${OK.screw(676,452,2.4,115,P)}
   </g>`;
}

function buildFilmBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one session film, rows on the session) into
     the samples shape: the old film becomes the first sample
     on the tray and keeps its source, its order, its stage
     angle and its recorded rows. */
  if(!Array.isArray(b.samples)){
    const rest=[0,1,2,3].filter(x=>LAB_FILM.films[x]!==b.film);
    const mk=fi=>{
      const f=LAB_FILM.films[fi],src=LAB_FILM.sources[ri(0,LAB_FILM.sources.length-1)],m=LAB_FILM.orders[ri(0,LAB_FILM.orders.length-1)];
      const thStar=28+0.25*ri(0,96);
      return {film:f,src:src,m:m,thStar:thStar,t:m*src.lam/(2*f.n*filmCosT(thStar,f.n)),ang:25,rows:[]};
    };
    const first={film:b.film,src:b.src,m:b.m,thStar:b.thStar,t:b.t,ang:b.ang!=null?b.ang:25,rows:(session.rows||[]).map(r=>({a:r.a,I:r.I}))};
    b.samples=[first,mk(rest[0]),mk(rest[1])];
    b.ix=0;b.tblOpen=false;b.shut=!!b.shut;b.sel="stage";
    session.rows=[];
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="filmState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="filmScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منصة الغشاء الرقيق: اسحب المنصة الدوارة بيدك لتدويرها درجة درجة، واضغط مصراع المصدر في المشهد لفتحه وإغلاقه، وبدّل العينات من قائمة العينات في الدوك، واستخدم الأسهم لتحريك المنصة","The thin film stage workspace: drag the rotating stage by hand to turn it degree by degree, tap the source shutter in the scene to open and close it, switch samples from the dock sample popover, and use the arrow keys to turn the stage")}"><svg id="film2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة دوارة واقعية تحمل غشاء رقيقًا: مصدر أحادي اللون بمصراع وكاشف على ذراعين متماثلين، وتدريج زوايا مطبوع حول المنصة، ولوحة شدة رقمية، وتدريج مكبر عند موضع الوقوف، ووحدة تغذية المصدر موصولة بكابل وعداد شدة أنالوج","A realistic rotating stage carrying a thin film: a monochromatic source with a shutter and a detector on two symmetric arms, a printed angle scale around the stage, a digital intensity panel, a magnified scale at the standing position, with the source supply cabled to the source and an analog intensity meter")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="filmTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="filmRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="filmHint"></p>
   <div id="filmTblPanel" style="display:none"></div>
   <div id="filmData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#filmHint");
  const svg=q("#film2Svg");
  const smp=()=>film2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=film2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=filmExtract(sm.rows);
    const done=b.samples.filter(s2=>filmExtract(s2.rows).ok).length;
    const tb=q("#filmTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#filmRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل الصف (الزاوية والشدة الواقفتان الآن)","Record the row (the standing angle and intensity)");
    const stx=q("#filmState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           bench state and the same filmExtract as before. The
           accepted thickness and the true minimum angle stay
           unnamed, exactly as the bench keeps them. */
        let step31,rec31,nxt31;
        if(b.shut){
          step31=T("الخطوة: عينة غشاء "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3): المصراع مغلق واللوحة تقرأ صفرًا من العتمة.","Step: film sample of "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3): the shutter is closed and the panel reads zero from darkness.");
          rec31=T("اتسجل: صفوف ","Recorded: rows ")+sm.rows.length+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
          nxt31=T("اضغط مفتاح المصراع الأحمر في المشهد لفتحه وبدء القياس.","Tap the red shutter switch in the scene to open it and start measuring.");
        }else if(ex.ok){
          step31=T("الخطوة: عينة غشاء "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3): اقرأ الزاوية والشدة واكتبهما عند التسجيل، ومقابلة الحد الأدنى مكتملة.","Step: film sample of "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3): read the angle and intensity and type both when recording; the bracket of the minimum is complete.");
          rec31=T("اتسجل: صفوف ","Recorded: rows ")+sm.rows.length+T(" · أدنى قراءة "," · lowest reading ")+ex.mn+T(" عند "," at ")+ex.at.join(", ")+"°"+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
          nxt31=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(sm.rows.length){
          step31=T("الخطوة: عينة غشاء "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3)، n = "+sm.film.n.toFixed(2)+"، m = "+sm.m+": اقرأ الزاوية على التدريج والشدة على إبرة العداد واكتبهما عند التسجيل.","Step: film sample of "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3), n = "+sm.film.n.toFixed(2)+", m = "+sm.m+": read the angle on the scale and the intensity on the meter needle and type both when recording.");
          rec31=T("اتسجل: صفوف ","Recorded: rows ")+sm.rows.length+T(" · المطلوب 7 على الأقل · أدنى قراءة "," · at least 7 needed · lowest reading ")+ex.mn+T(" عند "," at ")+ex.at.join(", ")+"°"+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
          nxt31=T("املأ الدرجات حول أدنى قراءة: زاويتان على الأقل في كل جانب وفجوات لا تتجاوز 3 درجات.","Fill in the degrees around the lowest reading: at least two angles on each side and gaps of no more than 3 degrees.");
        }else{
          step31=T("الخطوة: عينة غشاء "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3)، n = "+sm.film.n.toFixed(2)+"، مصدر "+T(sm.src.ar,sm.src.en)+" "+sm.src.lam+" nm، m = "+sm.m+".","Step: film sample of "+T(sm.film.ar,sm.film.en)+" ("+(b.ix+1)+"/3), n = "+sm.film.n.toFixed(2)+", the "+T(sm.src.ar,sm.src.en)+" source of "+sm.src.lam+" nm, m = "+sm.m+".");
          rec31=T("اتسجل: لا صفوف بعد · عينات مكتملة ","Recorded: no rows yet · completed samples ")+done+"/3.";
          nxt31=T("أدر المنصة إلى نحو 25 درجة وسجّل أول صف، ثم تقدّم نحو القاع.","Turn the stage to about 25 degrees and record the first row, then step toward the dip.");
        }
        stx.textContent=step31+"\n"+rec31+"\n"+T("اللي جاي: ","Next: ")+nxt31;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintFilmData(session);};
  session._filmPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=smp();
    hint.textContent=T("انتقلت إلى عينة غشاء "+T(sm.film.ar,sm.film.en)+": جدولها ورسمها واستخراجها محفوظة كما تركتها ("+sm.rows.length+" صفوف). بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to the film sample of "+T(sm.film.ar,sm.film.en)+": its table, graph and extraction are preserved exactly as you left them ("+sm.rows.length+" rows). The data of the other samples are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock sample popover only
     (Mohamed's correction, 2026-12-11): the room shell calls
     this bench's own fitSample through the session, never a
     tap zone inside the scene. */
  session._orbFitSample=fitSample;
  /* Contextual controls for the side menu (Mohamed's menu
     direction): the mounted film's stated data. */
  session._orbMenuControls=()=>{
    const sm=smp(),ex=filmExtract(sm.rows);
    return [
      {title:T("الغشاء المركّب","Mounted film"),
       lines:[T(sm.film.ar,sm.film.en)+" · n = "+sm.film.n.toFixed(2),
         T(sm.src.ar,sm.src.en)+" · λ = "+sm.src.lam+" nm · m = "+sm.m,
         T("صفوف ","Rows ")+sm.rows.length+T(" · تحت الأدنى "," · below ")+(ex.count?ex.below:0)+T(" · فوق الأدنى "," · above ")+(ex.count?ex.above:0),
         b.shut?T("المصراع مغلق","Shutter closed"):T("المصراع مفتوح","Shutter open")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#filmTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#filmTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A tap on the shutter acts at
     pointerdown itself. Drag state is tracked
     by pointerId and cleared on that pointer's pointerup or
     pointercancel; a move never cancels it. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const angFromPt=p=>{
    const phi=Math.atan2(p.x-330,-(p.y-296))*180/Math.PI;
    return Math.max(10,Math.min(65,Math.round(Math.abs(phi))));
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    const knob=film2KnobPos(sm.ang);
    if(Math.hypot(p.x-knob.x,p.y-knob.y)<=20){
      b.shut=!b.shut;paintAll();
      hint.textContent=b.shut?T("أُغلق المصراع: انقطعت الإضاءة عن الغشاء، واللوحة تقرأ صفرًا، والتسجيل متوقف حتى تفتحه.","The shutter is closed: the illumination is cut from the film, the panel reads zero, and recording is paused until you open it."):T("فُتح المصراع: عادت الإضاءة إلى الغشاء واللوحة تقرأ من جديد.","The shutter is open: the illumination is back on the film and the panel reads again.");
      return;
    }
    const distC=Math.hypot(p.x-330,p.y-296);
    const phi=Math.atan2(p.x-330,-(p.y-296))*180/Math.PI;
    if(distC>=36&&distC<=196&&Math.abs(phi)>=4&&Math.abs(phi)<=78){
      /* SWEEP FIX ROUND 5: the annulus path used to map the
         pointer ABSOLUTELY (ang = |phi|), but its hit region is
         the whole annulus sector, not just the drawn arm, so a
         grab on empty annulus space snapped the stage angle at
         the press itself. It now takes the same relative path
         as the rest of the disc (H6b below). */
      drag={role:"stageRel",pid:e.pointerId,lastX:p.x,lastY:p.y,sgn:phi<0?-1:1,acc:sm.ang};
      b.sel="stage";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
    }
    else if(distC<=124){
      /* SWEEP FIX (H6b): the parts of the drawn disc the
         annulus above misses (its hub inside 36 units, the
         wedge beside the normal within 4 degrees, and the
         lower rim beyond 78 degrees, which carries the
         drawn handle stem under the centre) started no
         drag at all, so the platform could only be turned
         from its arms and its scale. A grab anywhere else
         on the drawn disc now turns it RELATIVELY: the
         stage follows the pointer's tangential travel around
         the centre from the grab point, mirrored at the
         centre like the absolute path's |phi| mapping, so
         the stage never jumps on the grab itself. */
      drag={role:"stageRel",pid:e.pointerId,lastX:p.x,lastY:p.y,sgn:phi<0?-1:1,acc:sm.ang};
      b.sel="stage";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
    }
  });
  /* The stage math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). SWEEP FIX
     ROUND 8: the conversion is TANGENTIAL, not angular — the hub
     branch of the hit test reaches the disc centre itself, where
     an angle-around-the-pivot gain explodes (a one-unit move at
     the centre sweeps tens of degrees). Each move's travel along
     the tangent at the pointer's own angle turns the stage by a
     fixed 0.5 degrees per scene unit, accumulated in drag.acc
     and snapped once to the stage's 1 degree steps; the grab
     side's mirror sign is kept, so the stage turns the same way
     it always did from either side. The drag is tracked by
     pointerId: moves from other pointers are ignored and a move
     never cancels the drag. */
  const applyStage=p=>{
    const phi=Math.atan2(p.x-330,-(p.y-296));
    const tang=(p.x-drag.lastX)*Math.cos(phi)+(p.y-drag.lastY)*Math.sin(phi);
    drag.lastX=p.x;drag.lastY=p.y;
    drag.acc+=drag.sgn*tang*0.5;
    smp().ang=Math.max(10,Math.min(65,Math.round(drag.acc)));
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyStage(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyStage(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#filmScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const sm=smp();
    sm.ang=Math.max(10,Math.min(65,sm.ang+(up?1:-1)));
    paintAll();
  });
  q("#filmRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    if(b.shut){hint.textContent=T("المصراع مغلق: اللوحة تقرأ صفرًا لأنه لا ضوء يصل إلى الكاشف. افتح مصراع المصدر بضغطه في المشهد أولًا ثم سجّل.","The shutter is closed: the panel reads zero because no light reaches the detector. Open the source shutter by tapping it in the scene first, then record.");return;}
    typeRec([
      {title:"Angle of incidence",unit:"deg",min:0,max:90,_true:sm.ang,
       hint:T("اقرأ زاوية السقوط على تدريج المنصة المكبر واكتبها بنفسك.","Read the angle of incidence on the magnified stage scale and type it yourself.")},
      {title:"Reflected intensity I",unit:"a.u.",min:0,max:100,_true:film2PanelI(b,sm),
       hint:T("اقرأ إبرة عداد الشدة على تدريج 0-100 واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the intensity meter needle on the 0-100 scale and type it yourself; recorded as typed.")}],
    function(vals){
    const row={a:vals[0],I:vals[1]};
    const ix=sm.rows.findIndex(r=>r.a===row.a);
    if(ix>=0)sm.rows.splice(ix,1,row);else sm.rows.push(row);
    sm.rows.sort((x,y)=>x.a-y.a);
    const ex=filmExtract(sm.rows);
    hint.textContent=T((ix>=0?"استُبدل صف الزاوية نفسها بقراءتك الجديدة: زاوية سقوط ":"سُجّل الصف كما كتبته: زاوية سقوط ")+row.a+"° وشدة "+row.I+" وحدة اختيارية. "+(ex.ok?"اكتملت مقابلة الحد الأدنى من الجانبين: استخراج هذه العينة مفتوح أسفل مساحة العمل.":"الصفوف الآن "+sm.rows.length+"، وأدنى قراءة "+ex.mn+" وحدة عند زوايا "+ex.at.join(" و")+"°: واصل السحب والتسجيل حتى تحيط قراءات أعلى بأدنى قراءة من الجانبين بسبع زوايا على الأقل وفجوات لا تتجاوز 3 درجات."),(ix>=0?"The row at the same angle was replaced by your new reading: angle of incidence ":"Row recorded: angle of incidence ")+row.a+" degrees and intensity "+row.I+" arbitrary units, from the panel itself. "+(ex.ok?"The bracket of the minimum from both sides is complete: the extraction of this sample is open below the workspace.":"The rows are now "+sm.rows.length+", and the lowest reading is "+ex.mn+" units at angles "+ex.at.join(" and ")+" degrees: keep dragging and recording until higher readings surround the lowest one from both sides, with at least seven angles and gaps of no more than 3 degrees."));
    paintAll();
    });
  };
  paintAll();
}
function paintFilmData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#filmTblPanel"),pD=stage.querySelector("#filmData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=film2Smp(b),rows=smp.rows;
  const ex=filmExtract(rows);
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة غشاء ","Table of the film sample of ")}<b>${T(smp.film.ar,smp.film.en)}</b>${T(". ثوابت المنصة المعلنة: غشاء معامل انكساره "," . The stated bench constants: a film of refractive index ")}<b dir="ltr">n = ${smp.film.n.toFixed(2)}</b>${T(" تحت مصدر "," under a source of ")}<b dir="ltr">λ = ${smp.src.lam} nm</b>${T("، ورتبة الحد الأدنى المعلنة "," , and the stated order of the minimum ")}<b dir="ltr">m = ${smp.m}</b>${T("، وتدريج المنصة أصغر قسم فيه درجة واحدة، ولوحة الشدة تقرأ بوحدات اختيارية بخطوات 0.5. كل صف زاوية قرأتها على التدريج وشدة قرأتها على اللوحة عند وقوف المنصة نفسه، والاستخراج يفتح حين تقابل صفوفك الحد الأدنى: سبع زوايا مسجلة على الأقل، وزاويتان على الأقل في كل جانب من أدنى قراءة، وأقرب زاوية مسجلة في كل جانب على بعد 3 درجات أو أقل منها."," , the stage scale has a least count of one degree, and the intensity panel reads in arbitrary units in steps of 0.5. Every row is an angle you read on the scale and an intensity you read on the panel at the same standing position of the stage, and the extraction opens when your rows bracket the minimum: at least seven recorded angles, at least two angles on each side of the lowest reading, and the nearest recorded angle on each side within 3 degrees of it.")}</p>`;
  if(rows.length){
    th+=`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>${T("زاوية السقوط θ (درجة)","Angle of incidence θ (deg)")}</th><th>${T("الشدة المنعكسة I (وحدة اختيارية)","Reflected intensity I (a.u.)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td dir="ltr">${r.a}</td><td dir="ltr">${(+r.I).toFixed(1)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delfilm="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table></div>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه العينة: اسحب المنصة الدوارة بيدك إلى زاوية، واقرأ الزاوية على تدريجها والشدة على لوحتها، ثم اضغط زر تسجيل الصف.","No rows yet for this sample: drag the rotating stage by your hand to an angle, read the angle on its scale and the intensity on its panel, then press the record row button.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${T("بوابات استخراج هذه العينة: زوايا مسجلة ","Extraction gates of this sample: recorded angles ")}${AR(ex.count)}${T(" من 7، وزوايا تحت أدنى قراءة "," of 7, angles below the lowest reading ")}${AR(ex.count?ex.below:0)}${T(" من 2، وزوايا فوقها "," of 2, angles above it ")}${AR(ex.count?ex.above:0)}${T(" من 2"," of 2")}${ex.ok?" ✓":""}</p>`;
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="filmClearSmp" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delfilm]").forEach(bt=>bt.onclick=()=>{rows.splice(+bt.dataset.delfilm,1);if(session._filmPaint)session._filmPaint();});
  const clrF=pT.querySelector("#filmClearSmp");
  if(clrF)clrF.onclick=()=>{smp.rows=[];if(session._filmPaint)session._filmPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} — ${T(smp.film.ar,smp.film.en)}${T(" : الشدة المنعكسة مقابل زاوية السقوط، وقاع المنحنى هو زاوية الحد الأدنى"," : reflected intensity against angle of incidence, and the bottom of the curve is the angle of the minimum")}</h3>`;
  if(rows.length){
    out+=labPlot12(rows.map(r=>({x:r.a,y:r.I})),{prefix:"filmIA",aria:T("رسم الشدة المنعكسة مقابل زاوية السقوط من قراءاتك","Graph of reflected intensity against angle of incidence from your readings"),xTitle:T("زاوية السقوط θ (درجة)","Angle of incidence θ (deg)"),yTitle:T("الشدة المنعكسة I (وحدة اختيارية)","Reflected intensity I (a.u.)"),xMin:5,xMax:70,yMin:0,yMax:105,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0),mark:ex.ok?{x:ex.thHat,y:ex.mn}:null});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة صف من صفوفك أنت: زاوية قرأتها على تدريج المنصة وشدة قرأتها على اللوحة عند الوقوف نفسه، وقاع النقاط هو موضع تحقق شرط الرتبة المعلنة.","Every point is a row of your own: an angle you read on the stage scale and an intensity you read on the panel at the same standing position, and the bottom of the points is where the condition of the stated order is met.")}</p>`;
  }
  if(!ex.ok){
    const miss=[];
    if(ex.count<7)miss.push(T("زوايا مسجلة: "+AR(ex.count)+" من "+AR(7),"recorded angles: "+ex.count+" of 7"));
    if(ex.count&&ex.below<2)miss.push(T("زوايا تحت أدنى قراءة: "+AR(ex.below)+" من "+AR(2),"angles below the lowest reading: "+ex.below+" of 2"));
    if(ex.count&&ex.above<2)miss.push(T("زوايا فوق أدنى قراءة: "+AR(ex.above)+" من "+AR(2),"angles above the lowest reading: "+ex.above+" of 2"));
    if(ex.below>=2&&ex.gapB>3)miss.push(T("أقرب زاوية مسجلة تحت أدنى قراءة تبعد "+AR(ex.gapB)+" درجات (المطلوب 3 أو أقل: املأ الزوايا درجة درجة حول القاع)","the nearest recorded angle below the lowest reading is "+ex.gapB+" degrees away (3 or fewer required: fill in the angles one degree at a time around the dip)"));
    if(ex.above>=2&&ex.gapA>3)miss.push(T("أقرب زاوية مسجلة فوق أدنى قراءة تبعد "+AR(ex.gapA)+" درجات (المطلوب 3 أو أقل: املأ الزوايا درجة درجة حول القاع)","the nearest recorded angle above the lowest reading is "+ex.gapA+" degrees away (3 or fewer required: fill in the angles one degree at a time around the dip)"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح استخراج هذه العينة حين تقابل بياناتك الحد الأدنى من الجانبين. الناقص الآن: ","The extraction of this sample opens when your data brackets the minimum from both sides. Still missing: ")}${miss.length?miss.join(T(" · "," · ")):T("سجّل أول صف لهذه العينة","record the first row of this sample")}${T(".",".")}</p>`;
  }else{
    const ct=filmCosT(ex.thHat,smp.film.n);
    const thT=Math.asin(Math.sin(ex.thHat*Math.PI/180)/smp.film.n)*180/Math.PI;
    const tHat=smp.m*smp.src.lam/(2*smp.film.n*ct);
    const pctErr=Math.abs(tHat-smp.t)/smp.t*100;
    const score=orbGradeB(pctErr);
    out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("زاوية الحد الأدنى من بياناتك (متوسط الزوايا ذات أدنى قراءة)","Extremum angle from your data (mean of the angles sharing your lowest reading)")}</span><b dir="ltr">${ex.thHat.toFixed(1)}°</b></div>
     <div class="lab-xrow"><span>${T("خطوة سنل: ","Snell step: ")}<span dir="ltr">sin θt = sin θi / n = sin(${ex.thHat.toFixed(1)}°) / ${smp.film.n.toFixed(2)} = ${(Math.sin(ex.thHat*Math.PI/180)/smp.film.n).toFixed(3)}</span></span><b dir="ltr">θt = ${thT.toFixed(1)}°, cos θt = ${ct.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("رتبة الحد الأدنى المعلنة","Stated order of the minimum")}</span><b dir="ltr">m = ${smp.m}</b></div>
     <div class="lab-xrow"><span>${T("خطوة التعويض في شرط الحد الأدنى: ","Substitution in the minimum condition: ")}<span dir="ltr">t = mλ / (2n cos θt) = (${smp.m} × ${smp.src.lam} nm) / (2 × ${smp.film.n.toFixed(2)} × ${ct.toFixed(3)})</span></span><b dir="ltr">t = ${tHat.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("السماكة المقبولة","Accepted thickness")}</span><b dir="ltr">${smp.t.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="filmFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    const sumLine31=b.samples.map((s2,i2)=>{
      const e2x=filmExtract(s2.rows);
      return T("العينة ","Sample ")+(i2+1)+" ("+T(s2.film.ar,s2.film.en)+"): "+(e2x.ok?T("مكتملة","complete"):T("صفوف ","rows ")+s2.rows.length);
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine31}</p>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#filmFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{window.LAB_REPORT={n:31,rows:rows.map(r=>[r.a,r.I]),cols:{a:["زاوية السقوط θ (درجة)","Angle of incidence θ (deg)"],I:["الشدة المنعكسة I (وحدة اختيارية)","Reflected intensity I (a.u.)"]},meta:{film:T(smp.film.ar,smp.film.en),n:smp.film.n,lam:smp.src.lam,m:smp.m,thHat:+ex.thHat.toFixed(1),tExt:+tHat.toFixed(0),tAcc:+smp.t.toFixed(0)},graph:{pts:rows.map(r=>[r.a,r.I])},result:{sym:"t",value:+tHat.toFixed(0),unit:"nm",accepted:+smp.t.toFixed(0),errPct:pctErr}};}catch(e){}
      const explain=T(
        "اصطدت حد التداخل الأدنى بنفسك لعينة غشاء "+T(smp.film.ar,smp.film.en)+": أدرت المنصة الدوارة بيدك وقرأت زاوية السقوط على تدريجها المطبوع والشدة المنعكسة على لوحة الشدة، عند "+AR(rows.length)+" زاوية قابلت بها الحد الأدنى من الجانبين. فجاءت زاوية الحد الأدنى من بياناتك "+AR(ex.thHat.toFixed(1))+" درجة، وبقانون سنل زاوية الانكسار داخل الغشاء "+AR(thT.toFixed(1))+" درجة، فأعطى شرط الحد الأدنى للرتبة "+AR(smp.m)+" سماكة "+AR(tHat.toFixed(0))+" نانومتر مقابل السماكة المقبولة "+AR(smp.t.toFixed(0))+" نانومتر، بنسبة خطأ "+AR(pctErr.toFixed(1))+"٪. الدرس: انعكاس واحد معكوس الطور يقلب شروط التداخل، فالحدود الدنيا في الانعكاس تقع حيث كانت الحدود العليا ستقع لولا الانعكاس، والمقابلة الضيقة حول القاع هي ما يجعل زاويتك صادقة.",
        "You hunted the interference minimum yourself for the film sample of "+T(smp.film.ar,smp.film.en)+": you turned the rotating stage by your hand and read the angle of incidence on its printed scale and the reflected intensity on the intensity panel, at "+rows.length+" angles bracketing the minimum from both sides. The extremum angle from your own data came out as "+ex.thHat.toFixed(1)+" degrees, and by Snell's law the refraction angle inside the film is "+thT.toFixed(1)+" degrees, so the minimum condition for order "+smp.m+" gave a thickness of "+tHat.toFixed(0)+" nm against the accepted thickness of "+smp.t.toFixed(0)+" nm, a percentage error of "+pctErr.toFixed(1)+"%. The lesson: a single phase reversed reflection swaps the interference conditions, so reflected minima sit where maxima would have sat without the reversal, and tight bracketing around the bottom of the dip is what makes your angle honest.");
      completeExp(session.exp,score,explain);
      if(session._filmPaint)session._filmPaint();
    };
    return;
  }
  const sumLine31=b.samples.map((s2,i2)=>{
    const e2x=filmExtract(s2.rows);
    return T("العينة ","Sample ")+(i2+1)+" ("+T(s2.film.ar,s2.film.en)+"): "+(e2x.ok?T("مكتملة","complete"):T("صفوف ","rows ")+s2.rows.length);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine31}</p>`;
  pD.innerHTML=out;
}

/* ---------- Exp 31 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[31]=buildFilmBench;
window.ORB_LAB_31={meta:{id:31,engine:"1.0"},
  mount:function(session){return buildFilmBench(session);},
  paintData:function(session){return paintFilmData(session);},
  extract:filmExtract,scene:film2SceneInner,smp:film2Smp,
  panelI:film2PanelI,trueI:filmTrueI,cosT:filmCosT,FILM:LAB_FILM};
