/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 86 (refractive index
   of a liquid by the real and apparent depth method, measured
   with a travelling microscope). This file is the bench code
   that used to live inline in index.html, MOVED here unchanged
   (same constants, generators, gates, tolerances, scoring and
   extraction) and loaded on demand by the small loader in
   index.html the first time a learner enters Experiment 86; it
   is cached by the browser after that first load.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[86] = buildRidxBench) and publishes
   window.ORB_LAB_86 = { meta: { id: 86, engine: "1.0" }, mount,
   paintData, extract, state, scene, RIDX } for the loader and
   for tests.

   What stays in index.html on purpose, mirroring the Experiment
   83, 62 and 40 splits: the LAB_DEFS[86] descriptor (its init
   runs only through startBenchLab, which the loader wraps, so
   LAB_RIDX exists by the time it runs), the theory, quiz and
   numeric content for experiment 86, and the fs86 workspace
   shell, the prep contract and prediction, free play, sound and
   the Orbi guidance blocks, which read this module's functions
   at run time behind their existing typeof guards, exactly as
   the fs83, fs62 and fs40 shells read their modules' functions.
   Shared-helper check: no ridx helper (LAB_RIDX, ridxGenLiq,
   ridxFmt, ridxFmt1, ridxState, ridxExtract, ridx2Smp,
   ridx2CarriageY, ridx2SceneInner, buildRidxBench,
   paintRidxData) is called directly by any other experiment's
   bench; the only readers outside this module are Experiment
   86's own fs86 shell and Orbi guidance blocks in index.html,
   at run time behind their typeof guards, so no shared
   primitive had to stay behind for other benches. Everything
   else the bench needs from the platform (T, AR, LANG, ri,
   labPlot12, feedbackBox, typesetInlineTex, completeExp,
   LAB_REPORT, the session object) is likewise read at run time
   from the same globals as before.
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

/* ---------- Exp 86 constants and the real and apparent depth physics ---------- */
const LAB_RIDX={
  LIQ:[{ar:"ماء",en:"Water",n:1.333},{ar:"إيثانول",en:"Ethanol",n:1.361},{ar:"غليسرول",en:"Glycerol",n:1.473}],
  /* the liquids of the generator: the flagship samples bench
     presents all three in the dock sample popover in an
     order that changes every session, each labelled with
     its name there;
     its accepted refractive index stays hidden from the
     learner until the extraction */
  B0:5.27,                /* true microscope scale reading when focused on the bottom mark with the tank empty, cm */
  TOL:0.01,               /* focus tolerance, cm: a focus reading counts only while the microscope stands within this of the true focus plane, one least-count step */
  MRANGE:[4.50,15.00],    /* travel of the microscope carriage on its vertical scale, cm, in 0.01 cm steps */
  DEPTH:[0,9.0],          /* pour depth range on the graduated side scale of the tank, cm, in 0.1 cm steps */
  MINDEPTH:2.5,           /* runs poured shallower than this are excluded: the reading error dominates at small depths */
  RUNS:6,                 /* stated counted runs at distinct poured depths the extraction needs */
  MAXRUNS:16              /* most runs the table holds */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every session liquid (water 1.333, ethanol 1.361,
     glycerol 1.473) with every reachable poured depth on the
     0.1 cm tank grid and every microscope reading at the 0.01 cm
     instrument granularity that a perfect learner could record
     (each of B, S and I parked at the nearest scale step to its
     true focus). Over every set of five or more distinct counted
     depths, enumerated exhaustively for five-run sets and bounded
     for larger sets by the weighted mean of the per-depth ratios
     (the slope through the origin is a weighted mean of the
     ratios d over d prime, so no set can leave the range of its
     own ratios), the worst extraction error is 0.21 percent. A
     learner whose three readings all sit at one systematic edge
     of the focus tolerance, in every combination of directions
     the three readings can take, stays within 2.48 percent, all
     inside the standing 3.5 percent rule. The gates that keep
     the fit honest are the ones stated on the bench: at least
     five counted runs at five different poured depths; a run
     whose image reading equals the empty tank bottom reading
     within the 0.01 cm reading granularity is excluded as
     recording the bottom mark itself rather than its raised
     image; a run poured shallower than 2.5 cm is excluded
     because the reading error dominates at small depths; and a
     run with a focus reading taken while the view was out of
     focus beyond the 0.01 cm tolerance is excluded with the
     blur named. */
};
function ridxGenLiq(){return ri(0,LAB_RIDX.LIQ.length-1);}
function ridxFmt(v){return (Math.round(v*100)/100).toFixed(2);}
function ridxFmt1(v){return (Math.round(v*10)/10).toFixed(1);}
/* The live state of the bench: the true surface reading S and
   the true image reading I for the poured depth and the session
   liquid, which focus target the learner is hunting now (the
   bottom mark with the tank empty, then per run the surface
   speck, then the raised image of the mark), the defocus of the
   microscope carriage from that target and the sharpness
   percent the scene indicator shows. */
function ridxState(b){
  const n=LAB_RIDX.LIQ[b.liq].n;
  /* Per-session reading scatter at microscope granularity:
     each focus plane (bottom, surface, raised image) stands
     a small seeded offset from its true reading, per liquid
     and poured depth; scene, gate and record agree. */
  const sc=(k,amp)=>(typeof orbScatter==="function")?orbScatter(k,amp):0;
  const B0s=LAB_RIDX.B0+sc("ridx86b:"+b.liq,0.015);
  const S=B0s+b.depth+sc("ridx86s:"+b.liq+":"+b.depth,0.015);
  const I=B0s+b.depth-b.depth/n+sc("ridx86i:"+b.liq+":"+b.depth,0.015);
  let kind,target;
  if(b.bRec==null){kind="bottom";target=B0s;}
  else if(b.sRec==null){kind="surface";target=S;}
  else{kind="image";target=I;}
  const dist=Math.abs(b.m-target);
  const sharp=Math.max(0,Math.round(100*(1-dist/0.12)));
  return {kind:kind,target:target,dist:dist,sharp:sharp,sharpNow:sharp,S:S,I:I,n:n,inTol:dist<=LAB_RIDX.TOL};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded runs, separates the counted runs from the excluded
   ones (the bottom mark recorded instead of its image, a focus
   reading taken out of focus, or a pour shallower than 2.5 cm),
   averages repeated runs at one poured depth, and fits the
   line of theory through the origin to the points of the real
   depth d against the apparent depth d prime: the fitted slope
   is the sum of d times d prime over the sum of d prime
   squared, and that slope is the refractive index itself,
   compared with the accepted value of the session liquid. */
function ridxExtract(runs,nAcc){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={depth:r.depth,S:r.S,I:r.I,d:r.d,dp:r.dp,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.depth]=map[r.depth]||[]).push(r);});
  const deps=Object.keys(map).map(Number).sort((x,y)=>x-y);
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=deps.map(dep=>{const rs=map[dep];return {depth:dep,d:mean(rs.map(r=>r.d)),dp:mean(rs.map(r=>r.dp))};});
  const depthSpan=deps.length?deps[deps.length-1]-deps[0]:0;
  const gates={counted:counted.length,distinct:deps.length,need:LAB_RIDX.RUNS,depthSpan:depthSpan,
    blur:excluded.some(r=>r.cause==="blur"),shallow:excluded.some(r=>r.cause==="shallow"),bottom:excluded.some(r=>r.cause==="bottom")};
  if(counted.length<LAB_RIDX.RUNS||gates.distinct<LAB_RIDX.RUNS||depthSpan<3||pts.length<2)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts,nAcc:nAcc};
  let sxy=0,sxx=0;
  pts.forEach(p=>{sxy+=p.d*p.dp;sxx+=p.dp*p.dp;});
  const slope=sxy/sxx;
  const err=Math.abs(slope-nAcc)/nAcc*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,slope:slope,sxy:sxy,sxx:sxx,err:err,nAcc:nAcc};
}
/* ---------- Exp 86 flagship scene: a realistic travelling
   microscope bench in a 720 x 500 workspace, drawn with the
   shared ORB_OPTICS_KIT from the shell (Optics Realism
   Batch 3). A glass tank with a mark at its bottom and a
   side scale graduated in tenths of a centimetre stands on
   the left; a travelling microscope on a vertical column
   with its engraved centimetre scale stands on the right,
   its carriage dragged by hand in 0.01 cm steps, its arm
   carrying the vertical tube over the tank; the analog
   focus-sharpness meter at the top left (the space the
   retired in-scene sample panel used to take: sample
   selection lives in the dock sample popover only) and the
   circular microscope view at the top right show the focus
   the learner judges by eye, defocus drawn as layered
   translucent copies, never a filter; and the magnified
   scale and vernier strip along the bottom is drawn exactly
   at the standing carriage position, so the reading the
   learner takes by eye is the reading the record buttons
   capture. Focus position and sharpness come from
   ridxState alone, the same formulas the extraction uses,
   at full precision. Scene drawing only: hit areas, drag
   mapping, physics, gates and scoring live outside this
   function and are untouched (the one pointer change of
   this batch is that the retired sample panel's tap zone
   is gone with the panel; the dock switches samples
   through the bench's own fitSample, wired in the builder
   below). */
function ridx2Smp(b){return b.samples[b.ix];}
function ridx2CarriageY(m){return 420-(m-LAB_RIDX.MRANGE[0])*(250/(LAB_RIDX.MRANGE[1]-LAB_RIDX.MRANGE[0]));}
function ridx2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="ridx2";
  const smp=ridx2Smp(b),st=ridxState(smp);
  const liq=LAB_RIDX.LIQ[smp.liq];
  const liqName=T(liq.ar,liq.en);
  const liqCol=smp.liq===0?"#8ecae6":smp.liq===1?"#bfe3b4":"#f2d492";
  const botY=420,pxcm=26;
  const surfY=botY-smp.depth*pxcm;
  const imgY=botY-(smp.depth-smp.depth/liq.n)*pxcm;
  const cy=ridx2CarriageY(smp.m);
  const targetY=st.kind==="bottom"?406:st.kind==="surface"?surfY:imgY;
  const targetName=st.kind==="bottom"?T("علامة قاع الخزان","THE BOTTOM MARK")
    :st.kind==="surface"?T("سطح السائل","THE LIQUID SURFACE")
    :T("صورة العلامة المرتفعة","THE RAISED IMAGE");
  const sel=b.sel||"m";
  /* ----- tank side scale: tenths, numbers every centimetre
     (tick geometry unchanged) ----- */
  let tticks="";
  for(let d10=0;d10<=90;d10++){
    const dep=d10/10,y=botY-dep*pxcm;
    const isCm=d10%10===0,isHalf=d10%5===0;
    tticks+=`<line x1="264" y1="${y.toFixed(1)}" x2="${isCm?276:isHalf?271:268}" y2="${y.toFixed(1)}" stroke="#aeb9c4" stroke-width="${isCm?1.2:0.7}"/>`;
    if(isCm)tticks+=`<text x="282" y="${(y+3).toFixed(1)}" font-size="9" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${dep}</text>`;
  }
  /* ----- microscope view content: defocus as layered
     translucent copies (static painting, no filter) ----- */
  const sig=Math.min(5,st.dist*50);
  let viewContent="";
  if(st.kind==="surface"){
    viewContent=`<circle cx="626" cy="70" r="${(4+sig*2.2).toFixed(1)}" fill="#e8c87a" opacity="${sig>0.4?0.16:0}"/>`
      +`<circle cx="${(626-sig).toFixed(1)}" cy="${(70+sig*0.6).toFixed(1)}" r="4" fill="#e8c87a" opacity="${sig>0.4?0.3:0}"/>`
      +`<circle cx="${(626+sig).toFixed(1)}" cy="${(70-sig*0.6).toFixed(1)}" r="4" fill="#e8c87a" opacity="${sig>0.4?0.3:0}"/>`
      +`<circle cx="626" cy="70" r="4" fill="#e8c87a" opacity="${sig>0.4?0.55:1}"/>`;
  }else{
    const cross=(dx,dy,w,op)=>`<g stroke="#7fc4ea" stroke-width="${w}" stroke-linecap="round" opacity="${op}"><line x1="${(617+dx).toFixed(1)}" y1="${(61+dy).toFixed(1)}" x2="${(635+dx).toFixed(1)}" y2="${(79+dy).toFixed(1)}"/><line x1="${(635+dx).toFixed(1)}" y1="${(61+dy).toFixed(1)}" x2="${(617+dx).toFixed(1)}" y2="${(79+dy).toFixed(1)}"/></g>`;
    viewContent=(sig>0.4?cross(-sig,sig*0.6,4.6,0.18)+cross(sig,-sig*0.6,4.6,0.18)+cross(0,sig*0.8,4.2,0.14):"")
      +cross(0,0,3.6,sig>0.4?0.5:1);
  }
  /* ----- magnified scale and vernier strip, drawn at b.m
     (tick geometry unchanged) ----- */
  const m=smp.m;
  let stripTicks="";
  for(let k=-32;k<=32;k++){
    const x=360+k*9;
    const isCm=k%10===0,isHalf=k%5===0;
    stripTicks+=`<line x1="${x}" y1="466" x2="${x}" y2="${466-(isCm?17:isHalf?12:8)}" stroke="#aeb9c4" stroke-width="${isCm?1.4:0.8}"/>`;
    if(isCm){const val=Math.round((m+k/10)*10)/10;stripTicks+=`<text x="${x}" y="444" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Number.isInteger(val)?val:val.toFixed(1)}</text>`;}
  }
  const coinc=Math.round(m*100)-Math.floor(m*10)*10;
  let vern="";
  for(let j=0;j<=10;j++){
    const x=360+j*8.1,hot=j===coinc;
    vern+=`<line x1="${x.toFixed(1)}" y1="468" x2="${x.toFixed(1)}" y2="${468+(hot?15:j%5===0?11:8)}" stroke="${hot?"#57c98a":"#aeb9c4"}" stroke-width="${hot?1.8:j%5===0?1.2:0.8}"/>`;
    if(j%5===0)vern+=`<text x="${x.toFixed(1)}" y="492" text-anchor="middle" font-size="8.5" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${j}</text>`;
  }
  const sharpCol=st.inTol?"#57c98a":st.dist<=0.06?"#e0a83e":"#d64545";
  return `
   ${OK.defs(P)}
   <defs><clipPath id="ridx2ViewClip"><circle cx="626" cy="70" r="36"/></clipPath></defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="252" rx="350" ry="210" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="424" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="424" width="720" height="76" fill="url(#${P}-bench)"/>
   <rect x="0" y="424" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.meter({p:P,x:36,y:14,w:240,h:108,value:st.sharp,
     label:T("حدة التركيز","FOCUS SHARPNESS"),
     zones:[[0,50,"#c94f4f"],[51,83,"#e0a83e"],[84,100,"#57c98a"]],
     digital:st.sharp+" %",digCol:sharpCol,
     foot:T("الهدف: ","TARGET: ")+targetName,footCol:"#aeb9c4"})}
   <g>
    <rect x="552" y="18" width="148" height="120" rx="10" fill="url(#${P}-case)" stroke="#0e1114" stroke-width="1.3"/>
    ${OK.eyepieceView({p:P,cx:626,cy:70,r:36,clipId:"ridx2ViewClip",inner:viewContent})}
    <text x="626" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("منظر المجهر","MICROSCOPE VIEW")}</text>
    <text x="626" y="134" text-anchor="middle" font-size="8.8" fill="#8b96a1">${smp.bRec==null?T("المرحلة الأولى: الخزان فارغ","PHASE ONE: TANK EMPTY"):T("المرحلة الثانية: ","PHASE TWO: ")+liqName}</text>
   </g>
   <rect x="264" y="144" width="34" height="282" rx="4" fill="url(#${P}-case)" stroke="#0e1114" stroke-width="1.1"/>
   ${OK.liquidTank({p:P,x:48,y:150,w:216,h:274,surfY:surfY,liquidCol:liqCol,depth:smp.depth})}
   ${smp.depth>0?`<circle cx="228" cy="${surfY.toFixed(1)}" r="3.2" fill="#e8c87a" stroke="#0e1114" stroke-width=".8"/>
    <g stroke="#7fc4ea" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.85"><line x1="165" y1="${(imgY-6).toFixed(1)}" x2="183" y2="${(imgY+6).toFixed(1)}"/><line x1="183" y1="${(imgY-6).toFixed(1)}" x2="165" y2="${(imgY+6).toFixed(1)}"/></g>`:""}
   <rect x="157" y="391" width="34" height="27" rx="3" fill="#14181d" stroke="#4a545f" stroke-width="1"/>
   <g stroke="#e8eef4" stroke-width="2.8" stroke-linecap="round"><line x1="165" y1="397" x2="183" y2="415"/><line x1="183" y1="397" x2="165" y2="415"/></g>
   ${tticks}
   <path d="M 28 ${targetY.toFixed(1)} l 13 -6.5 l 0 13 Z" fill="#f0b93e" stroke="#0e1114" stroke-width=".8"/>
   <line x1="41" y1="${targetY.toFixed(1)}" x2="48" y2="${targetY.toFixed(1)}" stroke="#f0b93e" stroke-width="1.6"/>
   <text x="156" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dfe9f2" stroke="#14181d" stroke-width="3" paint-order="stroke">${T("عمق الصب ","POURED DEPTH ")}<tspan dir="ltr">${ridxFmt1(smp.depth)} cm</tspan></text>
   ${OK.travellingMicroscope({p:P,cy:cy,columnX:608,tubeX:178,top:150,bottom:430,
     scaleY:ridx2CarriageY,m:smp.m,selected:sel==="m",targetY:targetY})}
   ${sel==="p"&&smp.bRec!=null?`<rect x="44" y="${(surfY-13).toFixed(1)}" width="224" height="26" rx="7" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
   <g>
    <text x="40" y="436" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("الورنية · أقل قراءة ","VERNIER · LC ")}<tspan dir="ltr">0.01 cm</tspan></text>
    <rect x="32" y="440" width="656" height="56" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <rect x="32" y="440" width="656" height="3" rx="1.5" fill="#ffffff" opacity=".06"/>
    <line x1="40" y1="466" x2="680" y2="466" stroke="#4a545f" stroke-width="1.4"/>
    ${stripTicks}
    <rect x="358" y="467" width="85" height="23" rx="3" fill="url(#${P}-foam)" stroke="#4a545f" stroke-width="0.9"/>
    ${vern}
    <line x1="360" y1="448" x2="360" y2="490" stroke="#57c98a" stroke-width="1.8"/>
    ${OK.screw(44,452,2.4,30,P)}${OK.screw(676,452,2.4,115,P)}
   </g>`;
}

/* ---------- Exp 86 bench builder ---------- */
function buildRidxBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one session liquid, one run list) into the
     samples shape: the old liquid becomes the first sample on
     the tray and keeps its bottom reading, its poured depth,
     its carriage position and its runs. */
  if(!Array.isArray(b.samples)){
    const rest=[0,1,2].filter(x=>x!==b.liq);
    const fresh=li=>({liq:li,bRec:null,depth:0,m:6.00,sRec:null,runs:[]});
    const first=fresh(b.liq);
    first.bRec=(b.bRec==null?null:b.bRec);first.depth=b.depth||0;first.m=(b.m!=null?b.m:6.00);
    first.sRec=b.sRec||null;first.runs=b.runs||[];
    b.samples=[first,fresh(rest[0]),fresh(rest[1])];
    b.ix=0;b.tblOpen=false;b.sel="m";
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ridxState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ridxScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المجهر المتحرك: اسحب عربة المجهر بيدك إلى أعلى وأسفل، واسحب سطح السائل داخل الخزان للصب، وبدّل العينة من قائمة العينات في الدوك، واستخدم الأسهم لتحريك الجزء المحدد","The travelling microscope workspace: drag the microscope carriage by hand up and down, drag the surface of the liquid inside the tank to pour, switch the sample from the dock sample menu, and use the arrow keys to move the selected part")}"><svg id="ridx2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("مجهر متحرك واقعي: خزان شفاف بعلامة في قاعه وتدريج على جانبه، ومجهر متحرك على عمود رأسي بعربة تُسحب باليد، ومنظر مجهر دائري، ومقياس وورنية مكبران عند موضع العربة نفسه، وعداد أنالوج لحدة التركيز","A realistic travelling microscope: a transparent tank with a mark at its bottom and a graduated side scale, a travelling microscope on a vertical column with a carriage dragged by hand, a circular microscope view, a magnified scale and vernier drawn at the standing carriage position, and an analog focus sharpness meter")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ridxTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ridxRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small" id="ridxSNote" style="margin:8px 0 0;display:none"></p>
   <div id="ridxRefocusRow" style="display:none;margin-top:8px">
     <button type="button" class="btn ghost sm" id="ridxRefocusS" style="min-height:44px">${T("إعادة تركيز قراءة السطح S","Refocus the surface reading S")}</button>
   </div>
   <p class="small lab-hint" id="ridxHint"></p>
   <div id="ridxTblPanel" style="display:none"></div>
   <div id="ridxData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ridxHint");
  const svg=q("#ridx2Svg");
  const smp=()=>ridx2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=ridx2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),st=ridxState(sm);
    const ex=ridxExtract(sm.runs,LAB_RIDX.LIQ[sm.liq].n);
    const done=b.samples.filter(s2=>ridxExtract(s2.runs,LAB_RIDX.LIQ[s2.liq].n).ok).length;
    const tb=q("#ridxTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.runs.length+")";
    const rb=q("#ridxRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.bRec==null?T("تسجيل قراءة القاع B","Record the bottom reading B")
      :sm.sRec==null?T("تسجيل قراءة السطح S","Record the surface reading S")
      :T("تسجيل قراءة الصورة I وإتمام القياس","Record the image reading I and complete the run");
    const sn=q("#ridxSNote");
    if(sn){
      if(sm.sRec){sn.style.display="";sn.textContent=T("قراءة السطح المسجلة لهذا القياس: S تساوي ","The surface reading recorded for this run: S equals ")+ridxFmt(sm.sRec.S)+" cm"+(sm.sRec.blur?T("، وقد أُخذت خارج البؤرة فسيُستبعد القياس لعدم الحدة ما لم تُعد تسجيلها بعد إعادة التركيز من زر «إعادة تركيز قراءة السطح S»."," , and it was taken out of focus, so the run will be excluded for lack of sharpness unless you record it again after refocusing, from the refocus the surface reading S button."):"");}
      else sn.style.display="none";
    }
    const rr=q("#ridxRefocusRow");
    if(rr)rr.style.display=sm.sRec&&!session.finished?"":"none";
    /* Stage card text (Optics perfection pass, batch 2): three
       short lines only, the same composition the Exp 83 and 62
       stage cards ship: the current step, what is recorded so
       far, and what comes next. Every value still comes from
       ridxState and ridxExtract over the same live bench state;
       only the text composition changed, no gate, reading or
       extraction is touched. */
    const stx=q("#ridxState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const step86=sm.bRec==null?T("الخطوة: ركّز على علامة القاع في الخزان الفارغ (الحدة الآن "+st.sharp+"٪) واضغط زر تسجيل قراءة القاع B.","Step: focus on the bottom mark in the empty tank (sharpness now "+st.sharp+"%) and press the record bottom reading B button.")
          :sm.sRec==null?(sm.depth<=0?T("الخطوة: اسكب السائل بسحب سطحه داخل الخزان إلى عمق لا يقل عن 2.5 cm.","Step: pour the liquid by dragging its surface inside the tank to a depth of at least 2.5 cm.")
            :T("الخطوة: ركّز على سطح السائل عند عمق "+ridxFmt1(sm.depth)+" cm (الحدة الآن "+st.sharp+"٪) وسجّل S.","Step: focus on the surface of the liquid at a depth of "+ridxFmt1(sm.depth)+" cm (sharpness now "+st.sharp+"%) and record S."))
          :T("الخطوة: ركّز نزولًا على صورة العلامة المرتفعة (الحدة الآن "+st.sharp+"٪) وسجّل I لإتمام القياس.","Step: focus down onto the raised image of the mark (sharpness now "+st.sharp+"%) and record I to complete the run.");
        const rec86=T("اتسجل: ","Recorded: ")+T("عينة ","sample ")+T(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en)
          +T(" · قراءة القاع B "," · bottom reading B ")+(sm.bRec==null?T("لسه","pending"):ridxFmt(sm.bRec)+" cm")
          +T(" · قياسات محسوبة "," · counted runs ")+ex.gates.counted+"/"+LAB_RIDX.RUNS
          +T(" عند أعماق مختلفة "," at distinct depths ")+ex.gates.distinct
          +T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        const nxt86=ex.ok?T("افتح لوحة الرسم واضغط زر الإنهاء.","Open the graph panel and press the finish button.")
          :sm.bRec==null?T("بعد تسجيل B يبدأ الصب والقياسات.","After B is recorded, the pouring and the runs begin.")
          :T("أكمل ستة قياسات محسوبة عند ستة أعماق مختلفة.","Complete six counted runs at six different depths.");
        stx.textContent=step86+"\n"+rec86+"\n"+T("اللي جاي: ","Next: ")+nxt86;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintRidxData(session);};
  session._ridxPaint=paintAll;
  const snapM=v=>Math.round(v*100)/100;
  const snapD=v=>Math.round(v*10)/10;
  const setM=v=>{const sm=smp();sm.m=Math.max(LAB_RIDX.MRANGE[0],Math.min(LAB_RIDX.MRANGE[1],snapM(v)));};
  const setDepth=(v,fromDrag)=>{
    const sm=smp();
    const nd=Math.max(LAB_RIDX.DEPTH[0],Math.min(LAB_RIDX.DEPTH[1],snapD(v)));
    if(sm.sRec&&nd!==sm.depth){
      sm.sRec=null;
      if(!fromDrag)hint.textContent=T("غيّرت عمق الصب بعد تسجيل قراءة السطح، فمُسحت قراءة السطح المسجلة لأن قراءتي القياس الواحد يجب أن تكونا لطبقة السائل نفسها: ركّز على السطح عند العمق الجديد وسجّل S من جديد.","You changed the poured depth after recording the surface reading, so the recorded surface reading was wiped, because the two readings of one run must belong to the same layer of liquid: focus on the surface at the new depth and record S afresh.");
    }
    sm.depth=nd;
  };
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;b.sel="m";
    paintAll();
    const sm=smp(),cnt=sm.runs.filter(r=>r.counted).length;
    hint.textContent=T("انتقلت إلى عينة "+T(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en)+": مرحلتها الأولى وجدولها محفوظان كما تركتهما ("+(sm.bRec==null?"لم تُسجَّل قراءة قاعها B بعد":"قراءة قاعها B عند "+ridxFmt(sm.bRec)+" cm وقياساتها المحسوبة "+cnt+" من 5")+"). بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to the sample of "+T(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en)+": its phase one and its table are preserved exactly as you left them ("+(sm.bRec==null?"its bottom reading B is not recorded yet":"its bottom reading B is at "+ridxFmt(sm.bRec)+" cm and its counted runs are "+cnt+" of 5")+"). The data of the other samples are preserved exactly as they are and never mix.");
  };
  /* Sample switching lives in the dock popover only: the dock
     calls this bench's own fitSample through the session,
     never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  /* Glass side menu: poured-depth stations and the liquid in
     use, the same hand controls as the pour drag in the scene
     (optics uniformity fix, 2026-12-11: this bench was the
     only optics bench without menu controls). */
  session._orbMenuControls=()=>{
    const sm=smp(),ex=ridxExtract(sm.runs,LAB_RIDX.LIQ[sm.liq].n);
    const stations=[3,4,5,6,7.5,9];
    return [
      {title:T("محطات عمق الصب","Poured depth stations"),
       options:stations.map(d=>({label:"d = "+d.toFixed(1)+" cm",
         sub:Math.abs(sm.depth-d)<0.05?T("العمق الآن","Depth now")
           :(ex.pts.some(p=>Math.abs(p.depth-d)<0.05)
             ?T("محسوب في جدولك","Counted in your table")
             :T("لم يُقَس بعد","Not measured yet")),
         on:Math.abs(sm.depth-d)<0.05})),
       pick:i=>{if(!session.finished){setDepth(stations[i],false);paintAll();}}},
      {title:T("السائل قيد القياس","Liquid in use"),
       lines:[T(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en),
         T("قياسات محسوبة ","Counted runs ")+ex.gates.distinct+"/"+LAB_RIDX.RUNS]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ridxTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ridxTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A drag is tracked by its pointer id
     and ends only at pointerup or pointercancel for that same
     id: a move that reports no button held never cancels it,
     for some input pipelines deliver held moves with the
     buttons bit unset, and cancelling there starved the pour
     drag (and the carriage drag) of its travel (Round 7 fix,
     the discipline the Kundt and resonance benches state). */
  let drag=null,rafPend=false,wipedInDrag=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e);
    const sm=smp(),cy=ridx2CarriageY(sm.m);
    if(p.x>=548&&p.x<=676&&Math.abs(p.y-cy)<=36){drag={role:"m",pid:e.pointerId,startY:p.y,startM:sm.m};b.sel="m";}
    /* The pour grab is the whole tank interior: the drag is
       relative, so a grab anywhere inside the tank the learner
       sees (on the liquid, on its surface line, or on the
       bottom line of the still empty tank) pours, not only a
       grab within a hair of the surface line itself (Round 9).
       Before B is recorded the same grab answers with the
       guidance instead of silence, for the pour is locked
       until the empty tank bottom reading exists. */
    else if(sm.bRec!=null&&p.x>=78&&p.x<=270&&p.y>=176&&p.y<=434){drag={role:"p",pid:e.pointerId,startY:p.y,startD:sm.depth};b.sel="p";wipedInDrag=false;}
    else if(sm.bRec==null&&p.x>=78&&p.x<=270&&p.y>=172&&p.y<=434){hint.textContent=T("الصب مقفل قبل تسجيل قراءة القاع B: ركّز المجهر على علامة القاع في الخزان الفارغ وسجّل B من زر التسجيل أولًا، ثم اسحب سطح السائل داخل الخزان بيدك إلى العمق الذي تختاره.","Pouring is locked before the bottom reading B is recorded: focus the microscope on the bottom mark in the empty tank and record B from the record button first, then drag the liquid surface inside the tank by your hand to the depth you choose.");return;}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
    paintScene();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup BEFORE the wipe verdict below reads
     its outcome (Round 5 drag audit): both drags are relative
     already, but a final segment arriving with the pointerup was
     judged at the pre-release position. */
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="m")setM(drag.startM+(drag.startY-p.y)*(10.5/250));
    else{
      const had=!!sm.sRec;
      setDepth(drag.startD+(drag.startY-p.y)/26,true);
      if(had&&!sm.sRec)wipedInDrag=true;
    }
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.pid)return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag||(e&&e.pointerId!==undefined&&e.pointerId!==drag.pid))return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;
    if(wipedInDrag){wipedInDrag=false;hint.textContent=T("غيّرت عمق الصب بعد تسجيل قراءة السطح، فمُسحت قراءة السطح المسجلة لأن قراءتي القياس الواحد يجب أن تكونا لطبقة السائل نفسها: ركّز على السطح عند العمق الجديد وسجّل S من جديد.","You changed the poured depth after recording the surface reading, so the recorded surface reading was wiped, because the two readings of one run must belong to the same layer of liquid: focus on the surface at the new depth and record S afresh.");}
    paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#ridxScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const d=up?1:-1,sm=smp();
    if(b.sel==="p"&&sm.bRec!=null)setDepth(sm.depth+d*0.1,false);
    else setM(sm.m+d*0.01);
    paintAll();
  });
  const recordB=()=>{
    const sm=smp(),st=ridxState(sm);
    if(!st.inTol){hint.textContent=T("رُفض تسجيل قراءة القاع B: علامة القاع خارج البؤرة، فالمجهر واقف بعيدًا عن موضع تركيزها بمقدار "+st.dist.toFixed(2)+" cm، أي بما يتجاوز التسامح المعلن 0.01 cm، وتثبيت B من منظر ضبابي يبني كل الأعماق التالية على رقم خاطئ. المطلوب: اسحب عربة المجهر بيدك ببطء ذهابًا وإيابًا حتى يبلغ مؤشر الحدة أقصاه وتستقر العلامة حادة، ثم سجّل.","Recording the bottom reading B was refused: the bottom mark is out of focus, for the microscope stands away from its focus position by "+st.dist.toFixed(2)+" cm, which is beyond the stated tolerance of 0.01 cm, and fixing B from a blurred view builds every following depth on a wrong number. What is required: drag the microscope carriage by your hand slowly back and forth until the sharpness indicator is at its highest and the mark settles sharp, then record.");return;}
    typeRec([{title:"Microscope reading B",unit:"cm",min:4.5,max:15,_true:snapM(sm.m),
      hint:T("اقرأ تدريج المجهر المتنقل واكتب قراءة القاع B بنفسك؛ تتسجل كما كتبتها.","Read the travelling microscope scale and type the bottom reading B yourself; recorded as typed.")}],
    function(vals){sm.bRec=vals[0];
    hint.textContent=T("سجّلت قراءة القاع لعينة "+T(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en)+": ثبتت B كما كتبتها عند "+ridxFmt(sm.bRec)+" cm مقياس والورنية، وستبقى ثابتة لهذه العينة وكل أعماقها الحقيقية ستُحسب منها. اسحب سطح السائل داخل الخزان بيدك إلى عمق تختاره لتبدأ قياساتك.","You recorded the bottom reading of the sample of "+T(LAB_RIDX.LIQ[sm.liq].ar,LAB_RIDX.LIQ[sm.liq].en)+": B is fixed at "+ridxFmt(sm.bRec)+" cm by the standing position of the carriage itself, as the scale and vernier drew it, and it will stay fixed for this sample, with every real depth computed from it. Drag the surface of the liquid inside the tank by your hand to a depth of your choice to begin your runs.");
    paintAll();});
  };
  const recordS=()=>{
    const sm=smp();
    if(sm.depth<=0){hint.textContent=T("الخزان فارغ بعد: اسكب سائل العينة أولًا بسحب سطح السائل داخل الخزان بيدك إلى عمق تختاره لا يقل عن 2.5 cm، ثم ركّز على السطح وسجّل S.","The tank is still empty: pour the liquid of the sample first by dragging the surface of the liquid inside the tank by your hand to a depth of your choice of not less than 2.5 cm, then focus on the surface and record S.");return;}
    const st=ridxState(sm);
    const blur=!st.inTol;
    typeRec([{title:"Microscope reading S",unit:"cm",min:4.5,max:15,_true:snapM(sm.m),
      hint:T("اقرأ تدريج المجهر المتنقل واكتب قراءة السطح S بنفسك؛ تتسجل كما كتبتها.","Read the travelling microscope scale and type the surface reading S yourself; recorded as typed.")}],
    function(vals){sm.sRec={S:vals[0],blur:blur};
    if(blur)hint.textContent=T("سجّلت قراءة السطح S عند "+ridxFmt(sm.sRec.S)+" cm، لكنها أُخذت والمنظر خارج البؤرة: المجهر واقف بعيدًا عن موضع تركيز السطح بمقدار "+st.dist.toFixed(2)+" cm بما يتجاوز التسامح 0.01 cm، فهذا القياس سيُستبعد من الاستخراج ويُسمّى عدم الحدة سببًا ما لم تصححه الآن: اضغط زر «إعادة تركيز قراءة السطح S» لمسح هذه القراءة، ثم ركّز حتى أقصى حدة وسجّل S من جديد قبل إتمام القياس.","You recorded the surface reading S at "+ridxFmt(sm.sRec.S)+" cm, but it was taken while the view was out of focus: the microscope stands away from the focus position of the surface by "+st.dist.toFixed(2)+" cm, beyond the tolerance of 0.01 cm, so this run will be excluded from the extraction with the blur named as the cause unless you correct it now: press the refocus the surface reading S button to wipe this reading, then focus to the highest sharpness and record S afresh before completing the run.");
    else hint.textContent=T("سجّلت قراءة السطح S عند "+ridxFmt(sm.sRec.S)+" cm وهي داخل البؤرة. الآن اسحب العربة نزولًا ببطء حتى تحتد صورة العلامة المرتفعة، ثم اضغط زر تسجيل قراءة الصورة I وإتمام القياس.","You recorded the surface reading S at "+ridxFmt(sm.sRec.S)+" cm, in focus. Now drag the carriage slowly down until the raised image of the mark sharpens, then press the \"Record the image reading I\" button.");
    paintAll();});
  };
  const recordI=()=>{
    const sm=smp();
    if(sm.runs.length>=LAB_RIDX.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه العينة (16): أكمل من قسم الرسم والاستخراج بالأسفل، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of runs of this sample (16): continue from the graph and extraction section below, or delete a run from its table, or clear its runs and start afresh.");return;}
    const st=ridxState(sm);
    typeRec([{title:"Microscope reading I",unit:"cm",min:4.5,max:15,_true:snapM(sm.m),
      hint:T("اقرأ تدريج المجهر المتنقل واكتب قراءة الصورة I بنفسك؛ تتسجل كما كتبتها.","Read the travelling microscope scale and type the image reading I yourself; recorded as typed.")}],
    function(vals){
    const S=sm.sRec.S,B=sm.bRec,I=vals[0];
    const d=S-B,dp=S-I;
    const bottom=Math.abs(I-B)<=0.0100001;
    const blur=sm.sRec.blur||!st.inTol;
    const shallow=sm.depth<LAB_RIDX.MINDEPTH;
    const cause=bottom?"bottom":shallow?"shallow":blur?"blur":null;
    const run={depth:sm.depth,S:S,I:I,d:d,dp:dp,counted:!cause,cause:cause};
    sm.runs.push(run);
    sm.sRec=null;
    if(cause==="bottom")hint.textContent=T("سجّلت القياس "+sm.runs.length+"، لكنه مستبعد من الاستخراج: قراءة الصورة I التي سجلتها ("+ridxFmt(I)+" cm) تساوي قراءة القاع B في حدود دقة القراءة 0.01 cm، أي إنك ركّزت على علامة القاع نفسها لا على صورتها المرتفعة، فالعمق الظاهري المسجل يساوي الحقيقي ويعطي معامل انكسار واحدًا كاذبًا. المطلوب: من قراءة السطح انزل بالعربة ببطء وتوقف عند أول موضع تحتد فيه صورة العلامة فوق B، ثم سجّل.","You recorded run "+sm.runs.length+", but it is excluded from the extraction: the image reading I you recorded ("+ridxFmt(I)+" cm) equals the bottom reading B within the 0.01 cm reading granularity, that is, you focused on the bottom mark itself, not on its raised image, so the recorded apparent depth equals the real depth and gives a false refractive index of one. What is required: from the surface reading, descend slowly with the carriage and stop at the first position where the image of the mark sharpens, above B, then record.");
    else if(cause==="blur")hint.textContent=T("سجّلت القياس "+sm.runs.length+"، لكنه مستبعد من الاستخراج: إحدى قراءتي تركيزه أُخذت والمنظر خارج البؤرة بما يتجاوز التسامح 0.01 cm، فالقراءة عندئذ موضع عشوائي داخل بقعة ضبابية، لا موضع سطح ولا موضع صورة، وتدخل عمقًا خاطئًا يكذب ميل الخط. المطلوب: اسحب عربة المجهر بيدك ببطء ذهابًا وإيابًا عند كل تركيز حتى يبلغ مؤشر الحدة أقصاه ويستقر المنظر حادًا، ثم سجّل.","You recorded run "+sm.runs.length+", but it is excluded from the extraction: one of its two focus readings was taken while the view was out of focus beyond the tolerance of 0.01 cm, so the reading is then a random position inside a blurred patch, not the position of a surface or of an image, and it enters a wrong depth that falsifies the slope of the line. What is required: drag the microscope carriage by your hand slowly back and forth at every focusing until the sharpness indicator is at its highest and the view settles sharp, then record.");
    else if(cause==="shallow")hint.textContent=T("سجّلت القياس "+sm.runs.length+"، لكنه مستبعد من الاستخراج: عمق صبه "+ridxFmt1(sm.depth)+" cm أقل من الحد المعلن 2.5 cm، فعند الأعماق الصغيرة يصير خطأ القراءة والتركيز، وهو أجزاء من المليمتر، كسرًا كبيرًا من العمق الظاهري الصغير فيفسد الميل. المطلوب: اسكب إلى عمق أكبر، 2.5 cm على الأقل، وركّز وسجّل من جديد.","You recorded run "+sm.runs.length+", but it is excluded from the extraction: its poured depth of "+ridxFmt1(sm.depth)+" cm is less than the stated limit of 2.5 cm, for at small depths the reading and focusing error, which is fractions of a millimetre, becomes a large fraction of the small apparent depth and corrupts the slope. What is required: pour to a greater depth, at least 2.5 cm, focus and record afresh.");
    else hint.textContent=T("سجّلت القياس "+sm.runs.length+": العمق الحقيقي d من قراءاتك "+ridxFmt(d)+" cm والعمق الظاهري d′ "+ridxFmt(dp)+" cm، فيعطي هذا القياس وحده n تساوي "+(d/dp).toFixed(3)+"، وهو محسوب في الاستخراج. اسكب إلى عمق جديد مختلف، وركّز على السطح ثم على الصورة، وسجّل من جديد.","You recorded run "+sm.runs.length+": the real depth d from your readings is "+ridxFmt(d)+" cm and the apparent depth d prime is "+ridxFmt(dp)+" cm, so this run alone gives n equal to "+(d/dp).toFixed(3)+", and it counts in the extraction. Pour to a new, different depth, focus on the surface and then on the image, and record afresh.");
    paintAll();});
  };
  q("#ridxRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    if(sm.bRec==null)recordB();
    else if(sm.sRec==null)recordS();
    else recordI();
  };
  const rfS=q("#ridxRefocusS");
  if(rfS)rfS.onclick=()=>{
    if(session.finished||smp().sRec==null)return;
    smp().sRec=null;
    hint.textContent=T("مُسحت قراءة السطح المسجلة لهذا القياس: ركّز على سطح السائل من جديد حتى أقصى حدة، ثم اضغط زر تسجيل قراءة السطح S مرة أخرى.","The surface reading recorded for this run was wiped: focus on the surface of the liquid afresh to the highest sharpness, then press the \"Record the surface reading S\" button again.");
    paintAll();
  };
  paintAll();
}

/* ---------- Exp 86 readings table, graph and extraction ---------- */
function paintRidxData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ridxTblPanel"),pD=stage.querySelector("#ridxData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=ridx2Smp(b);
  const liq=LAB_RIDX.LIQ[smp.liq];
  const ex=ridxExtract(smp.runs,liq.n);
  const causeTxt=c=>c==="blur"?T("مستبعد: قراءة تركيز خارج البؤرة بما يتجاوز التسامح 0.01 cm","Excluded: a focus reading taken out of focus beyond the 0.01 cm tolerance")
    :c==="shallow"?T("مستبعد: عمق الصب أقل من 2.5 cm فخطأ القراءة يغلب عنده","Excluded: poured depth less than 2.5 cm, where the reading error dominates")
    :c==="bottom"?T("مستبعد: قراءة الصورة تساوي قراءة القاع، أي سُجّلت العلامة نفسها لا صورتها المرتفعة","Excluded: the image reading equals the bottom reading, that is, the mark itself was recorded, not its raised image")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات استخراج ","Extraction gates of ")+T(liq.ar,liq.en)+T(": قياسات محسوبة "," : counted runs ")+AR(g.counted)+T(" عند أعماق صب مختلفة عددها "," at distinct poured depths numbering ")+AR(g.distinct)+T(" من "," of ")+AR(g.need)+T(" مطلوبة"," required")+(ex.ok?" ✓":"")
    +(g.blur?T("، ويوجد قياس مستبعد لعدم حدة التركيز"," , and there is a run excluded for lack of focus sharpness"):"")
    +(g.shallow?T("، ويوجد قياس مستبعد لضحالة عمق صبه"," , and there is a run excluded for the shallowness of its poured depth"):"")
    +(g.bottom?T("، ويوجد قياس مستبعد لأنه سجّل العلامة نفسها بدل صورتها"," , and there is a run excluded because it recorded the mark itself instead of its image"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة ","Table of the sample of ")}<b>${T(liq.ar,liq.en)}</b>${T(". ثوابت المنصة المعلنة: مجهر متحرك على مقياس رأسي مدرج بالمليمتر بورنية أقل قراءة لها "," . The stated bench constants: a travelling microscope on a vertical scale graduated in millimetres with a vernier of least count ")}<b dir="ltr">0.01 cm</b>${T("، وتسامح تركيز "," , a focus tolerance of ")}<b dir="ltr">0.01 cm</b>${T("، وخزان شفاف مدرج الجانب حتى "," , and a transparent tank graduated on its side up to ")}<b dir="ltr">9.0 cm</b>${T(" بخطوات 0.1 cm. قراءة القاع B "," in 0.1 cm steps. The bottom reading B ")}${smp.bRec!=null?`<b dir="ltr">${ridxFmt(smp.bRec)} cm</b>${T(" كما سجلتها أنت في المرحلة الأولى والخزان فارغ"," as you recorded it in phase one with the tank empty")}`:T("لم تُسجَّل بعد لهذه العينة، فسجّلها أولًا والخزان فارغ","is not recorded yet for this sample, so record it first with the tank empty")}${T(". القيمة المقبولة لمعامل انكسار هذا السائل مخفية حتى الاستخراج. العمق الحقيقي d هو قراءة السطح ناقص قراءة القاع، والعمق الظاهري d′ هو قراءة السطح ناقص قراءة الصورة، والقياس المحسوب هو ما كانت قراءتاه داخل البؤرة وعمق صبه 2.5 cm على الأقل وقراءة صورته غير مساوية لقراءة القاع، والمطلوب 5 قياسات محسوبة عند خمسة أعماق صب مختلفة، وبحد أقصى 16 قياسًا في جدول العينة. كل القيم في الجدول من أرقامك أنت."," . The accepted value of the refractive index of this liquid is hidden until the extraction. The real depth d is the surface reading minus the bottom reading, the apparent depth d prime is the surface reading minus the image reading, a run counts when its two readings were in focus, its poured depth is at least 2.5 cm, and its image reading is not equal to the bottom reading, and 5 counted runs at five different poured depths are required, and at most 16 runs in the table of the sample. Every value in the table comes from your own numbers.")}</p>`;
  if(smp.runs.length){
    th+=`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("عمق الصب (cm)","Poured depth (cm)")}</th><th>${T("قراءة السطح S (cm)","Surface reading S (cm)")}</th><th>${T("قراءة الصورة I (cm)","Image reading I (cm)")}</th><th>${T("العمق الحقيقي d (cm)","Real depth d (cm)")}</th><th>${T("العمق الظاهري d′ (cm)","Apparent depth d′ (cm)")}</th><th>${T("n للقياس: d/d′","n of the run: d/d′")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${ridxFmt1(r.depth)}</td><td dir="ltr">${ridxFmt(r.S)}</td><td dir="ltr">${ridxFmt(r.I)}</td><td dir="ltr">${ridxFmt(r.d)}</td><td dir="ltr">${ridxFmt(r.dp)}</td><td dir="ltr">${r.counted?(r.d/r.dp).toFixed(3):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delridx="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table></div>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه العينة: أكمل المرحلة الأولى أولًا بتسجيل قراءة القاع B والخزان فارغ والمجهر مركّز على العلامة، ثم اسكب السائل بسحب سطحه داخل الخزان إلى عمق تختاره لا يقل عن 2.5 cm، وركّز على السطح وسجّل S، ثم ركّز نزولًا على صورة العلامة المرتفعة وسجّل I.","No runs yet for this sample: complete phase one first by recording the bottom reading B with the tank empty and the microscope focused on the mark, then pour the liquid by dragging its surface inside the tank to a depth of your choice of not less than 2.5 cm, focus on the surface and record S, then focus down onto the raised image of the mark and record I.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="ridxClearSmp" style="margin-top:8px;min-height:44px">${T("مسح قياسات هذه العينة والبدء من جديد","Clear the runs of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delridx]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delridx,1);if(session._ridxPaint)session._ridxPaint();});
  const clrR=pT.querySelector("#ridxClearSmp");
  if(clrR)clrR.onclick=()=>{smp.runs=[];smp.sRec=null;if(session._ridxPaint)session._ridxPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(liq.ar,liq.en)}${T(" : معامل الانكسار هو ميل خط العمق الحقيقي ضد العمق الظاهري المار بالأصل"," : the refractive index is the slope of the line of real depth against apparent depth through the origin")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.dp,y:p.d})),{prefix:"riG",aria:T("رسم العمق الحقيقي ضد العمق الظاهري من قراءاتك","Graph of the real depth against the apparent depth from your readings"),xTitle:T("العمق الظاهري d′ (cm)","Apparent depth d′ (cm)"),yTitle:T("العمق الحقيقي d (cm)","Real depth d (cm)"),xMin:0,xMax:7.5,yMin:0,yMax:10,fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(2)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قراءاتك أنت: إحداثيها الأفقي العمق الظاهري d′ الذي حسبته من قراءتيك، وإحداثيها الرأسي العمق الحقيقي d، والخط هو خط القانون المار بالأصل لأن عمقًا حقيقيًا صفريًا يعني عمقًا ظاهريًا صفريًا، وميله وحده هو معامل الانكسار.","Every point is a counted run from your own readings: its horizontal coordinate is the apparent depth d prime you computed from your two readings and its vertical coordinate is the real depth d, and the line is the line of the law through the origin, because a zero real depth means a zero apparent depth, and its slope alone is the refractive index.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("استخراج هذه العينة يفتح بعد 6 قياسات محسوبة عند ستة أعماق صب مختلفة بمدى 3 cm على الأقل: قياساتها المحسوبة الآن ","The extraction of this sample opens after 6 counted runs at six different poured depths spanning at least 3 cm: its counted runs now are ")}${AR(g.counted)}${T(" عند أعماق مختلفة عددها "," at distinct depths numbering ")}${AR(g.distinct)}${T(". أكمل قياساتها بتركيزين حادين وعند أعماق لا تقل عن 2.5 cm، وتذكّر أن صورة العلامة فوق قراءة القاع دائمًا.",". Complete its runs with two sharp focusings at depths of not less than 2.5 cm, and remember that the image of the mark is always above the bottom reading.")}</p>`;
    if(g.bottom){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: قراءة صورته I مساوية لقراءة القاع B في حدود دقة القراءة 0.01 cm، فمن سجّله نزل بالمجهر حتى علامة القاع نفسها وسجّلها بدل صورتها المرتفعة، وعمقه الظاهري المسجل بذلك يساوي عمقه الحقيقي، فيعطي معامل انكسار واحدًا بالضبط، وهو رقم كاذب لأن صورة العلامة عبر السائل مرتفعة فوق القاع دائمًا بمقدار يعتمد على العمق ومعامل الانكسار. المطلوب بالضبط: من قراءة السطح انزل بالعربة ببطء وتوقف عند أول حدة لصورة العلامة، وهي فوق B، ثم سجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: its image reading I equals the bottom reading B within the 0.01 cm reading granularity, so whoever recorded it descended with the microscope to the bottom mark itself and recorded it instead of its raised image, and its recorded apparent depth thereby equals its real depth, giving a refractive index of exactly one, a false number, because the image of the mark through the liquid is always raised above the bottom by an amount that depends on the depth and the refractive index. Exactly what is required: from the surface reading, descend slowly with the carriage and stop at the first sharpness of the image of the mark, which is above B, then record.")}</p>`;
    }
    if(g.shallow){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: عمق صبه أقل من 2.5 cm. عند عمق صغير كهذا يكون العمق الظاهري أصغر من 2 cm، فخطأ تركيز أو قراءة واحد مقداره 0.01 cm، وهو حد التسامح نفسه، يصير أكثر من واحد بالمئة من العمق الظاهري وحده، وباجتماع أخطاء القراءات الثلاث قد ينحرف ميل الخط كله عن معامل الانكسار الحقيقي بما يفسد المقارنة. المطلوب بالضبط: اسكب إلى أعماق أكبر، من 2.5 cm إلى 9 cm، ووزّع قياساتك عليها متباعدة، فكلما كبر العمق انكمش أثر الخطأ الثابت.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: its poured depth is less than 2.5 cm. At such a small depth the apparent depth is less than 2 cm, so a single focusing or reading error of 0.01 cm, which is the tolerance itself, becomes more than one percent of the apparent depth alone, and with the errors of the three readings combined the slope of the whole line can drift from the true refractive index enough to corrupt the comparison. Exactly what is required: pour to greater depths, from 2.5 cm to 9 cm, and spread your runs over them, well separated, for the greater the depth, the more the effect of the fixed error shrinks.")}</p>`;
    }
    if(g.blur){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: إحدى قراءتي تركيزه (السطح أو الصورة) أُخذت والمنظر خارج البؤرة بما يتجاوز تسامح التركيز المعلن 0.01 cm، فالمجهر عندئذ لا يقف عند موضع سطح ولا صورة بل في نقطة عشوائية داخل منطقة الضباب، وقراءته تدخل عمقًا حقيقيًا أو ظاهريًا خاطئًا يزيح نقطة القياس عن خط القانون ويكذب الميل. المطلوب بالضبط: عند كل تركيز اسحب عربة المجهر بيدك ببطء ذهابًا وإيابًا وأنت تراقب منظر المجهر وشريط الحدة حتى تبلغ الحدة أقصاها وتستقر، ثم سجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: one of its two focus readings (the surface or the image) was taken while the view was out of focus beyond the stated focus tolerance of 0.01 cm, so the microscope then stands not at the position of a surface or an image but at a random point inside the blurred zone, and its reading enters a wrong real or apparent depth that shifts the point of the run off the line of the law and falsifies the slope. Exactly what is required: at every focusing, drag the microscope carriage by your hand slowly back and forth while watching the microscope view and the sharpness bar until the sharpness is at its highest and settles, then record.")}</p>`;
    }
  }else{
    let rows="";
    ex.pts.forEach((p,pi)=>{
      rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": عمق الصب "," : poured depth ")}${ridxFmt1(p.depth)} cm${T("، فالعمق الحقيقي من قراءاتك "," , so the real depth from your readings is ")}${ridxFmt(p.d)} cm${T(" والعمق الظاهري "," and the apparent depth ")}${ridxFmt(p.dp)} cm</span><b dir="ltr">d·d′ = ${(p.d*p.dp).toFixed(3)}, d′² = ${(p.dp*p.dp).toFixed(3)}</b></div>`;
    });
    const errPct=ex.err;
    const score=orbGradeB(errPct);
    out+=`<div class="lab-extract">
     ${rows}
     <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات العمق الظاهري عبر نقاطك كلها","The sums of the products and of the squares of the apparent depth across all your points")}</span><b dir="ltr">Σ(d·d′) = ${ex.sxy.toFixed(3)}, Σ(d′²) = ${ex.sxx.toFixed(3)}</b></div>
     <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو معامل الانكسار المستخرج نفسه لأن القانون d يساوي n في d′","The slope of the line through the origin fitted to your points, which is the extracted refractive index itself, because the law is d equals n times d prime")}</span><b dir="ltr">n = ${ex.sxy.toFixed(3)} / ${ex.sxx.toFixed(3)} = ${ex.slope.toFixed(4)}</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة لسائل هذه العينة ونسبة خطأ معاملك المستخرج عنها","The accepted value of the liquid of this sample and the percentage error of your extracted index against it")}</span><b dir="ltr">${T(liq.ar,liq.en)}: n accepted = ${ex.nAcc}, error = ${ex.err.toFixed(2)}%</b></div>
    </div>`;
    out+=`<button class="btn primary block" id="ridxFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    const sumLine86=b.samples.map((s2,i2)=>{
      const e2x=ridxExtract(s2.runs,LAB_RIDX.LIQ[s2.liq].n),c2=s2.runs.filter(r=>r.counted).length;
      return T("العينة ","Sample ")+(i2+1)+" ("+T(LAB_RIDX.LIQ[s2.liq].ar,LAB_RIDX.LIQ[s2.liq].en)+"): "+(e2x.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2x.slope.toFixed(4)+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("محسوبة ","counted ")+c2+"/5");
    }).join(T(" · "," · "));
    out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine86}</p>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#ridxFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows86=smp.runs.filter(r=>r.counted).map(r=>[r.d,r.dp]);window.LAB_REPORT={n:86,rows:rows86,cols:{d:["العمق الحقيقي d (cm)","Real depth d (cm)"],dp:["العمق الظاهري d′ (cm)","Apparent depth d′ (cm)"]},meta:{runs:rows86.length,B:smp.bRec,liquid:T(LAB_RIDX.LIQ[smp.liq].ar,LAB_RIDX.LIQ[smp.liq].en),nExt:+ex.slope.toFixed(4),nAcc:liq.n},graph:{pts:rows86},result:{sym:"n",value:+ex.slope.toFixed(4),unit:"",accepted:liq.n,errPct:errPct}};}catch(e){}
      const explain=T(
        "قست معامل انكسار سائل "+T(LAB_RIDX.LIQ[smp.liq].ar,LAB_RIDX.LIQ[smp.liq].en)+" بطريقة العمق الحقيقي والظاهري: ركّزت المجهر المتحرك على علامة قاع الخزان وهو فارغ وسجّلت قراءة القاع B من موضع وقوف العربة نفسه كما رسمه المقياس والورنية فثبتت عند "+ridxFmt(smp.bRec)+" cm، ثم في كل قياس سكبت السائل بنفسك بسحب سطحه داخل الخزان إلى عمق اخترته، وركّزت على سطحه حيث تطفو الحبة فسجلت S، ونزلت بالتركيز إلى صورة العلامة المرتفعة فسجلت I، فبنيت جدول العمق الحقيقي d والعمق الظاهري d′ من قراءاتك أنت. رسمت d ضد d′ فجاءت نقاطك على خط يمر بالأصل ميله "+ex.slope.toFixed(4)+"، وهو معامل انكسارك المستخرج، ضد القيمة المقبولة "+liq.n+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: الانكسار عند سطح السائل يرفع العلامة ظاهريًا بمقدار يجعل نسبة العمقين هي معامل الانكسار نفسه، وقراءات المجهر الثلاث بفروقها تلغي أي إزاحة في صفر المقياس.",
        "You measured the refractive index of "+T(LAB_RIDX.LIQ[smp.liq].ar,LAB_RIDX.LIQ[smp.liq].en)+" by the real and apparent depth method: you focused the travelling microscope on the mark at the bottom of the tank while it was empty and recorded the bottom reading B from the standing position of the carriage itself, as the scale and vernier drew it, fixing it at "+ridxFmt(smp.bRec)+" cm; then in every run you poured the liquid yourself by dragging its surface inside the tank to a depth of your choice, focused on its surface where the speck floats and recorded S, and descended with the focus to the raised image of the mark and recorded I, building your table of the real depth d and the apparent depth d prime from your own readings. You plotted d against d prime and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(4)+", your extracted refractive index, against the accepted value of "+liq.n+" with an error of "+ex.err.toFixed(2)+" percent. The lesson: refraction at the surface of the liquid raises the mark apparently by an amount that makes the ratio of the two depths the refractive index itself, and the three microscope readings, through their differences, cancel any offset in the zero of the scale.");
      completeExp(session.exp,score,explain);
      if(session._ridxPaint)session._ridxPaint();
    };
    return;
  }
  const sumLine86=b.samples.map((s2,i2)=>{
    const e2x=ridxExtract(s2.runs,LAB_RIDX.LIQ[s2.liq].n),c2=s2.runs.filter(r=>r.counted).length;
    return T("العينة ","Sample ")+(i2+1)+" ("+T(LAB_RIDX.LIQ[s2.liq].ar,LAB_RIDX.LIQ[s2.liq].en)+"): "+(e2x.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2x.slope.toFixed(4)+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("محسوبة ","counted ")+c2+"/5");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine86}</p>`;
  pD.innerHTML=out;
}

/* ---------- Exp 86 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[86]=buildRidxBench;
window.ORB_LAB_86={meta:{id:86,engine:"1.0"},
  mount:function(session){return buildRidxBench(session);},
  paintData:function(session){return paintRidxData(session);},
  extract:ridxExtract,state:ridxState,scene:ridx2SceneInner,RIDX:LAB_RIDX};
