/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 84 (focal length of
   a combination of two thin lenses in contact). This file is
   the bench code that used to live inline in index.html, MOVED
   here unchanged (same constants, generators, gates,
   tolerances, scoring and extraction) and loaded on demand by
   the small loader in index.html the first time a learner
   enters Experiment 84; it is cached by the browser after that
   first load.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[84] = buildCmbBench) and publishes
   window.ORB_LAB_84 = { meta: { id: 84, engine: "1.0" }, mount,
   paintData, extract, state, scene, CMB } for the loader and
   for tests.

   What stays in index.html on purpose, mirroring the Experiment
   83, 62, 40 and 86 splits: the LAB_DEFS[84] descriptor (its
   init runs only through startBenchLab, which the loader wraps,
   so LAB_CMB exists by the time it runs), the theory, quiz and
   numeric content for experiment 84, and the fs84 workspace
   shell, the prep contract and prediction, free play, sound and
   the Orbi guidance blocks, which read this module's functions
   at run time behind their existing typeof guards, exactly as
   the fs83, fs62, fs40 and fs86 shells read their modules'
   functions. The shared optics primitives focVTrue, FOC2,
   foc2X and focFmt also stay in index.html: Experiment 83's
   module and Experiment 85's bench call them directly, so they
   remain monolith globals and this module simply uses them at
   run time, exactly as the inline code did. Shared-helper
   check: no cmb helper (LAB_CMB, cmb2F0, cmb2Smp, cmb2StageF,
   cmb2StageRuns, cmb2State, cmbFmt, cmbFs, cmbExtract,
   cmb2SceneInner, buildCmbBench, paintCmbData) is called
   directly by any other experiment's bench; the only readers
   outside this module are Experiment 84's own fs84 shell and
   Orbi guidance blocks in index.html, at run time behind their
   typeof guards, so no shared primitive had to stay behind for
   other benches. Everything else the bench needs from the
   platform (T, AR, ri, snap, labPlot12, feedbackBox,
   typesetInlineTex, completeExp, LAB_REPORT, the session
   object) is likewise read at run time from the same globals
   as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 84 constants and the combined lenses physics ---------- */
const LAB_CMB={
  FSET:[10,12,15],        /* generatable nominal focal lengths, cm, for each single lens */
  PAIRS:[[10,12],[10,15],[12,10],[12,12],[12,15],[15,10],[15,12],[15,15],[10,10]],
                          /* the audited ordered pair space (f1, f2): the
                             flagship samples bench crosses every first
                             focal length with all three second-lens
                             samples, so the space is the full FSET by
                             FSET square; the pair of two 10 cm lenses,
                             which the earlier pair generator excluded,
                             is audited here explicitly and passes */
  TOL:0.5,                /* sharpness tolerance, cm, exactly as on the exp 83 bench */
  GRID:0.5,               /* ruler step of the object and screen positions, cm */
  RUNS:6,                 /* stated counted runs per stage the extraction needs */
  MAXRUNS:26,             /* most runs one stage table of one sample holds */
  SPREAD:1.6,             /* required ratio of the largest to the smallest counted object distance of a stage */
  LENS_X:50,              /* position of the lens holder on the bench ruler, cm */
  OBJ:[8,46],SCR:[54,97], /* object and screen position ranges on the ruler, cm, all stages */
  GAPMAX:2                /* largest settable air gap between the two lenses, cm */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every ordered pair of the FSET square (all nine
     pairs, the two 10 cm lenses included) with random gated
     object distance sets at the half centimetre ruler grid,
     tens of thousands of joint sessions per pair (all three
     stages measured by one perfect learner: object beyond the
     focal length, screen parked at the ruler step nearest the
     true image position, runs recorded from the standing
     positions themselves). The worst errors over the whole
     gated space under this realistic procedure: a single lens
     0.54 percent, the contact combination 1.89 percent, and
     the verification of the addition rule (the measured
     combination focal length against the value predicted from
     the learner's own two single extractions) 1.76 percent,
     all far inside the standing 3.5 percent rule; the worst
     case sits at the pair of the two 10 cm lenses, which is
     why it is named here. The gates that keep the fits honest are the
     ones stated on the bench: at least six counted runs at six
     distinct object distances per stage, the largest object
     distance at least 1.6 times the smallest, and at least one
     counted run with the object at or inside twice the focal
     length of the stage. A screen parked farther than the
     tolerance from the true image position shows a blurred
     image, and recording it would enter a wrong image distance,
     so the gate excludes the run and names the blur; an object
     placed inside the focal length forms no real image at all,
     so the gate excludes the run and names that cause; and a
     combination run recorded with any air gap between the two
     lenses measures a separated pair whose effective focal
     length is longer than the contact value, not the contact
     combination, so the gate excludes the run and names the
     gap, requiring the lenses pressed fully together. */
};
/* The focal length of the combination of the first lens with
   the fitted second-lens sample, from the addition rule. */
function cmb2F0(b,smp){return 1/(1/b.f1+1/smp.f);}
function cmb2Smp(b){return b.samples[b.ix];}
function cmb2StageF(b,stage,smp){
  return stage==="lens1"?b.f1:stage==="lens2"?smp.f:cmb2F0(b,smp);
}
/* The runs of one stage: the first lens keeps its own list on
   the bench, and each second-lens sample keeps one list whose
   rows carry their stage (lens2 or combo), exactly as the
   shipped bench kept one list for its three stages. */
function cmb2StageRuns(b,stage){
  if(stage==="lens1")return b.runs1;
  return cmb2Smp(b).runs.filter(r=>r.el===stage);
}
/* The live state of the stage currently mounted on the bench:
   its nominal focal length, its effective focal length as
   mounted (the air gap matters only for the combination), the
   object and screen positions, the distances they make, the
   true image distance, the signed defocus of the screen and
   the sharpness percent the scene indicator shows. Image
   position and sharpness come from focVTrue alone, the same
   formula the extraction uses, at full precision. */
function cmb2State(b){
  const stage=b.stage,smp=cmb2Smp(b);
  const obj=stage==="lens1"?b.o1:stage==="lens2"?smp.o2:smp.oC;
  const scr=stage==="lens1"?b.s1:stage==="lens2"?smp.s2:smp.sC;
  const gap=stage==="combo"?smp.gap:0;
  const fNom=cmb2StageF(b,stage,smp);
  const fEff=stage==="combo"?1/(1/b.f1+1/smp.f-gap/(b.f1*smp.f)):fNom;
  const u=Math.abs(obj-LAB_CMB.LENS_X),v=Math.abs(scr-LAB_CMB.LENS_X);
  const vt=focVTrue(fEff,u),real=isFinite(vt);
  const dv=real?v-vt:Infinity;
  const sharp=real?Math.max(0,Math.round(100*(1-Math.abs(dv)/6))):0;
  return {stage:stage,smp:smp,fNom:fNom,fEff:fEff,obj:obj,scr:scr,ex:LAB_CMB.LENS_X,u:u,v:v,vt:vt,real:real,dv:dv,sharp:sharp,gap:gap};
}
function cmbFmt(v){return (Math.round(v*2)/2).toFixed(1);}
function cmbFs(v){return String(Math.round(v*100)/100);}
function cmbExtract(runs,f,stage){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    if(r.el!==stage)return;
    const row={u:r.u,v:r.v,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.u]=map[r.u]||[]).push(r.v);});
  const us=Object.keys(map).map(Number).sort((a,b)=>a-b);
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
  const pts=us.map(u=>{const v=mean(map[u]);return {u:u,v:v,x:1/u,y:1/v};});
  const gates={counted:counted.length,distinct:us.length,need:LAB_CMB.RUNS,
    spread:us.length>=2&&us[us.length-1]>=LAB_CMB.SPREAD*us[0],
    anchor:us.some(u=>u<=2*f),
    blur:excluded.some(r=>r.cause==="blur"),inside:excluded.some(r=>r.cause==="inside"),
    gap:excluded.some(r=>r.cause==="gap")};
  if(counted.length<LAB_CMB.RUNS||gates.distinct<LAB_CMB.RUNS||!gates.spread||!gates.anchor||pts.length<2)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts,fNom:f};
  const n=pts.length,mx=mean(pts.map(p=>p.x)),my=mean(pts.map(p=>p.y));
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=(p.x-mx)*(p.x-mx);sxy+=(p.x-mx)*(p.y-my);});
  const slope=sxy/sxx,inter=my-slope*mx;
  const fY=1/inter,fX=-slope/inter,fExt=(fY+fX)/2;
  const err=Math.abs(fExt-f)/f*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    slope:slope,inter:inter,xInter:-inter/slope,fY:fY,fX:fX,fExt:fExt,err:err,fNom:f};
}
/* ---------- Exp 84 flagship scene: the same realistic
   optical bench as experiment 83 (720 x 500 workspace, one
   graduated rail from 0 to 100 cm in half centimetre steps),
   carrying the illuminated arrow object, the lens holder at
   50 cm and the ground-glass screen. The samples tray at the
   top left holds the three samples of the SECOND lens; the
   panel at the top right holds the three stages (the first
   lens alone, the fitted second lens alone, the combination
   in contact) and tapping a row mounts that stage. In the
   combination stage the second lens stands on its own sliding
   mount: dragging it sets the air gap between the two lenses,
   and tapping the first lens presses the pair fully together.
   Image position and sharpness come from cmb2State alone, the
   same formulas the extraction uses, at full precision;
   positions snap to the ruler step of half a centimetre,
   exactly the resolution the learner reads off the drawn
   ruler. ---------- */
function cmb2SceneInner(b){
  const st=cmb2State(b),stage=b.stage,AXIS=FOC2.AXIS;
  const smp=st.smp,ix=b.ix;
  const ox=foc2X(st.obj),sx=foc2X(st.scr),ex=foc2X(st.ex);
  const sel=b.sel||"o";
  /* ----- ruler: ticks every half centimetre, numbers every 5 ----- */
  let ticks="";
  for(let cm=0;cm<=100;cm+=0.5){
    const x=foc2X(cm),is5=Math.abs(cm/5-Math.round(cm/5))<1e-9,is1=Math.abs(cm-Math.round(cm))<1e-9;
    ticks+=`<line x1="${x.toFixed(1)}" y1="350" x2="${x.toFixed(1)}" y2="${is5?368:is1?362:357}" stroke="#5b6672" stroke-width="${is5?1.4:0.8}"/>`;
    if(is5)ticks+=`<text x="${x.toFixed(1)}" y="394" text-anchor="middle" font-size="10.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${cm}</text>`;
  }
  /* ----- second-lens samples tray (top left) ----- */
  let trayRows="";
  for(let s=0;s<3;s++){
    const sm=b.samples[s],ry=48+s*28,fitted=s===ix;
    const e2=cmbExtract(sm.runs,sm.f,"lens2"),eC=cmbExtract(sm.runs,cmb2F0(b,sm),"combo");
    const stat=fitted?T("مركّبة الآن","FITTED NOW"):(e2.ok&&eC.ok)?T("مكتملة ✓","COMPLETE ✓"):T("ثانية ","L2 ")+e2.gates.counted+"/6 · "+T("تركيبة ","C ")+eC.gates.counted+"/6";
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="40" cy="${ry+13}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
      <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
      <path d="M 62 ${ry+3} C 57 ${ry+8} 57 ${ry+18} 62 ${ry+23} C 67 ${ry+18} 67 ${ry+8} 62 ${ry+3} Z" fill="url(#cmb2Glass)" stroke="#0e1114" stroke-width="1"/>
      <text x="78" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4" dir="ltr">f₂ = ${sm.f} cm</text>
      <text x="150" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":(e2.ok&&eC.ok)?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  /* ----- stage panel (top right) ----- */
  const stageRows=[["lens1",T("العدسة الأولى وحدها","FIRST LENS ALONE"),"f₁ = "+b.f1+" cm"],
    ["lens2",T("العدسة الثانية وحدها","SECOND LENS ALONE"),"f₂ = "+smp.f+" cm"],
    ["combo",T("التركيبة متلاصقة","COMBINATION IN CONTACT"),"F = "+cmbFs(cmb2F0(b,smp))+" cm"]]
    .map((r,ri2)=>{
      const ry=48+ri2*28,on=b.stage===r[0];
      return `<g>
      <rect x="560" y="${ry}" width="132" height="26" rx="6" fill="${on?"#31445c":"#2a3138"}" stroke="${on?"#7fb2e0":"#14171b"}" stroke-width="1.1"/>
      <text x="626" y="${ry+12}" text-anchor="middle" font-size="8.8" font-weight="700" fill="${on?"#dcebf8":"#9fb0bd"}">${r[1]}</text>
      <text x="626" y="${ry+22}" text-anchor="middle" font-size="8.8" fill="${on?"#e8eef4":"#8b96a1"}" dir="ltr">${r[2]}</text>
    </g>`;}).join("");
  /* ----- rays and the image on the screen ----- */
  const tipY=AXIS-56;
  const blur=st.real?Math.min(5,Math.abs(st.dv)*1.2):0;
  let rays="",imgOnScreen="",virt="";
  if(st.real){
    const imgH=Math.max(8,Math.min(118,56*st.vt/st.u));
    const imgX=foc2X(st.ex+st.vt);
    const imgTipY=AXIS+imgH;
    rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}" stroke="#d64545" stroke-width="1.6" fill="none" opacity=".85"/>
          <path d="M ${ox.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}" stroke="#2b8fd6" stroke-width="1.6" fill="none" opacity=".85"/>`;
    const spread=1+Math.min(1.2,Math.abs(st.dv)*0.10),ph=Math.min(126,imgH*spread);
    imgOnScreen=`<g filter="url(#cmb2Blur)"><path d="M ${sx.toFixed(1)} ${(AXIS+ph).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+7} M ${(sx-5).toFixed(1)} ${(AXIS+15).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+5} L ${(sx+5).toFixed(1)} ${(AXIS+15).toFixed(1)}" stroke="#2b8fd6" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;
  }else{
    const vv=st.fEff*st.u/(st.fEff-st.u);
    rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L 690 ${tipY-26}" stroke="#d64545" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>
          <path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS} L 690 ${AXIS+44}" stroke="#2b8fd6" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>`;
    const vx=foc2X(st.ex-vv);
    if(vx>44)virt=`<path d="M ${vx.toFixed(1)} ${AXIS} L ${vx.toFixed(1)} ${tipY+6} M ${(vx-5).toFixed(1)} ${tipY+14} L ${vx.toFixed(1)} ${tipY+4} L ${(vx+5).toFixed(1)} ${tipY+14}" stroke="#e8a33d" stroke-width="2.4" fill="none" stroke-dasharray="4 3" opacity=".75"/>`;
    imgOnScreen=`<ellipse cx="${sx.toFixed(1)}" cy="${AXIS}" rx="5" ry="30" fill="#e8a33d" opacity="0.20"/>`;
  }
  /* ----- the mounted stage on the holder ----- */
  const lensGlyph=(cx,slim)=>slim
    ?`<path d="M ${cx.toFixed(1)} 150 C ${(cx-7).toFixed(1)} 172 ${(cx-7).toFixed(1)} 244 ${cx.toFixed(1)} 266 C ${(cx+7).toFixed(1)} 244 ${(cx+7).toFixed(1)} 172 ${cx.toFixed(1)} 150 Z" fill="url(#cmb2Glass)" stroke="#0e1114" stroke-width="1.4"/>`
    :`<path d="M ${cx.toFixed(1)} 146 C ${(cx-13).toFixed(1)} 168 ${(cx-13).toFixed(1)} 248 ${cx.toFixed(1)} 270 C ${(cx+13).toFixed(1)} 248 ${(cx+13).toFixed(1)} 168 ${cx.toFixed(1)} 146 Z" fill="url(#cmb2Glass)" stroke="#0e1114" stroke-width="1.6"/>
      <path d="M ${(cx-8).toFixed(1)} 138 L ${cx.toFixed(1)} 129 L ${(cx+8).toFixed(1)} 138" fill="none" stroke="#cfd8e0" stroke-width="2"/>
      <path d="M ${(cx-8).toFixed(1)} 278 L ${cx.toFixed(1)} 287 L ${(cx+8).toFixed(1)} 278" fill="none" stroke="#cfd8e0" stroke-width="2"/>`;
  let elShape="",fMarks="",plate="";
  const fMarkPair=(f)=>{
    const fx1=foc2X(st.ex-f),fx2=foc2X(st.ex+f);
    return `<line x1="${fx1.toFixed(1)}" y1="${AXIS-6}" x2="${fx1.toFixed(1)}" y2="${AXIS+6}" stroke="#d64545" stroke-width="2"/><line x1="${fx2.toFixed(1)}" y1="${AXIS-6}" x2="${fx2.toFixed(1)}" y2="${AXIS+6}" stroke="#d64545" stroke-width="2"/>
      <text x="${fx1.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" fill="#e08a8a">F</text><text x="${fx2.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" fill="#e08a8a">F</text>`;
  };
  if(stage==="combo"){
    const off=7.5+st.gap*FOC2.PX/2,c1=ex-off,c2=ex+off;
    elShape=(sel==="g"?`<rect x="${(c2-17).toFixed(1)}" y="140" width="34" height="140" rx="7" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:"")
      +lensGlyph(c1,true)+lensGlyph(c2,true)
      +(st.gap>0?`<line x1="${c1.toFixed(1)}" y1="122" x2="${c2.toFixed(1)}" y2="122" stroke="#d64545" stroke-width="1.6"/><line x1="${c1.toFixed(1)}" y1="117" x2="${c1.toFixed(1)}" y2="127" stroke="#d64545" stroke-width="1.6"/><line x1="${c2.toFixed(1)}" y1="117" x2="${c2.toFixed(1)}" y2="127" stroke="#d64545" stroke-width="1.6"/>
      <text x="${ex.toFixed(1)}" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#e08a8a">${T("فجوة هوائية ","AIR GAP ")}<tspan dir="ltr">${cmbFmt(st.gap)} cm</tspan></text>`:"");
    fMarks=fMarkPair(st.fEff);
    plate=stage==="combo"?(st.gap>0?T("التركيبة بفجوة ","COMBINATION, GAP ")+cmbFmt(st.gap)+" cm · F = "+cmbFs(st.fEff)+" cm":T("عدستان متلاصقتان ","TWO LENSES IN CONTACT ")+"· F = "+cmbFs(st.fNom)+" cm"):"";
  }else{
    elShape=lensGlyph(ex,false);
    fMarks=fMarkPair(st.fNom);
    plate=stage==="lens1"?T("العدسة الأولى ","FIRST LENS ")+"· f₁ = "+b.f1+" cm":T("العدسة الثانية، العينة ","SECOND LENS, SAMPLE ")+(ix+1)+" · f₂ = "+smp.f+" cm";
  }
  const sharpCol=!st.real?"#d64545":Math.abs(st.dv)<=LAB_CMB.TOL?"#57c98a":Math.abs(st.dv)<=2?"#e0a83e":"#d64545";
  const hl=(cx)=>sel===cx?`<rect x="${(cx==="o"?ox:sx)-31}" y="118" width="62" height="216" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:"";
  const tag=(x,y,top,bot)=>`<g><rect x="${(x-40).toFixed(1)}" y="${y}" width="80" height="34" rx="6" fill="#14181d" stroke="#3c454f" stroke-width="1"/><text x="${x.toFixed(1)}" y="${y+14}" text-anchor="middle" font-size="9.5" fill="#9fb0bd">${top}</text><text x="${x.toFixed(1)}" y="${y+29}" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${bot}</text></g>`;
  const stageNameS=stage==="lens1"?T("العدسة الأولى","First lens"):stage==="lens2"?T("العدسة الثانية","Second lens"):T("التركيبة","Combination");
  return `
   <defs>
    <linearGradient id="cmb2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="cmb2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#78828d"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="cmb2Rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7784"/><stop offset=".35" stop-color="#454e59"/><stop offset="1" stop-color="#2c333c"/></linearGradient>
    <linearGradient id="cmb2Glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fc6de" stop-opacity=".55"/><stop offset=".5" stop-color="#dceef8" stop-opacity=".85"/><stop offset="1" stop-color="#9fc6de" stop-opacity=".55"/></linearGradient>
    <linearGradient id="cmb2Screen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe5ea"/><stop offset=".5" stop-color="#f4f7f9"/><stop offset="1" stop-color="#c9d2da"/></linearGradient>
    <filter id="cmb2Blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${blur.toFixed(1)}"/></filter>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#cmb2Bg)"/>
   <rect x="0" y="400" width="720" height="100" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="4" fill="#39414b"/>
   <ellipse cx="360" cy="352" rx="330" ry="7" fill="#000" opacity=".30"/>
   <g>
    <rect x="20" y="18" width="308" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="21" width="302" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="174" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("عينات العدسة الثانية","SECOND LENS SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="552" y="18" width="148" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="555" y="21" width="142" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="626" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("المركّب على المنصة","MOUNTED NOW")}</text>
    ${stageRows}
   </g>
   <g>
    <rect x="340" y="18" width="200" height="64" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="352" y="38" font-size="10" font-weight="700" fill="#9fb0bd">${T("حدة الصورة على الشاشة","IMAGE SHARPNESS")}</text>
    <rect x="352" y="46" width="130" height="10" rx="5" fill="#171b20" stroke="#4a545f" stroke-width="1"/>
    <rect x="352" y="46" width="${(130*(st.real?st.sharp:0)/100).toFixed(1)}" height="10" rx="5" fill="${sharpCol}"/>
    <text x="490" y="55" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${st.real?st.sharp+" %":"0 %"}</text>
    <text x="352" y="74" font-size="9.5" fill="${st.real?"#8b96a1":"#e08a8a"}">${st.real?stageNameS+" · "+(stage==="combo"?"F = "+cmbFs(st.fEff):"f = "+cmbFs(st.fNom))+" cm":T("لا صورة حقيقية: الجسم داخل البؤرة","NO REAL IMAGE: OBJECT INSIDE THE FOCUS")}</text>
   </g>
   <line x1="44" y1="${AXIS}" x2="676" y2="${AXIS}" stroke="#7d8894" stroke-width="1" stroke-dasharray="7 5" opacity=".6"/>
   ${rays}
   ${virt}
   ${fMarks}
   <g>
     <rect x="${(ex-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#cmb2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(ex-3).toFixed(1)}" y="272" width="6" height="36" fill="url(#cmb2Steel)" stroke="#0e1114" stroke-width=".8"/>
     ${elShape}
     <rect x="${(ex-72).toFixed(1)}" y="284" width="144" height="17" rx="4" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <text x="${ex.toFixed(1)}" y="296" text-anchor="middle" font-size="9" font-weight="700" fill="#e8eef4">${plate}</text>
   </g>
   ${hl("o")}
   <g>
     <rect x="${(ox-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#cmb2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(ox-3).toFixed(1)}" y="196" width="6" height="112" fill="url(#cmb2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <rect x="${(ox-13).toFixed(1)}" y="140" width="26" height="62" rx="4" fill="#20262d" stroke="#0e1114" stroke-width="1.1"/>
     <circle cx="${ox.toFixed(1)}" cy="171" r="13" fill="#f0b93e" opacity=".28"/>
     <path d="M ${ox.toFixed(1)} ${AXIS} L ${ox.toFixed(1)} ${tipY+7} M ${(ox-5.5).toFixed(1)} ${tipY+15} L ${ox.toFixed(1)} ${tipY+5} L ${(ox+5.5).toFixed(1)} ${tipY+15}" stroke="#f5b93f" stroke-width="3.6" fill="none" stroke-linecap="round"/>
     <circle cx="${ox.toFixed(1)}" cy="${tipY+24}" r="3.2" fill="#f5b93f"/>
   </g>
   ${hl("s")}
   <g>
     <rect x="${(sx-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#cmb2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(sx-3).toFixed(1)}" y="280" width="6" height="28" fill="url(#cmb2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <rect x="${(sx-9).toFixed(1)}" y="138" width="18" height="146" rx="3" fill="url(#cmb2Screen)" stroke="#0e1114" stroke-width="1.4"/>
     <rect x="${(sx-9).toFixed(1)}" y="138" width="18" height="146" rx="3" fill="none" stroke="#ffffff" stroke-opacity=".35"/>
     ${imgOnScreen}
   </g>
   <rect x="32" y="326" width="656" height="20" rx="4" fill="url(#cmb2Rail)" stroke="#10131a" stroke-width="1.2"/>
   <rect x="32" y="350" width="656" height="28" fill="#313943" stroke="#10131a" stroke-width="1"/>
   ${ticks}
   ${tag(ox,410,T("الجسم","OBJECT"),focFmt(st.obj)+" cm")}
   ${tag(sx,452,T("الشاشة","SCREEN"),focFmt(st.scr)+" cm")}`;
}

/* ---------- Exp 84 bench builder ---------- */
function buildCmbBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one pair of lenses, one shared run list, three
     stages) into the samples shape: the old second lens becomes
     the first sample on the tray and keeps its runs of both its
     stages, and the old first-lens runs stay the shared
     first-lens list. */
  if(!Array.isArray(b.samples)){
    const rest=LAB_CMB.FSET.filter(x=>x!==b.f2);
    const mkSmp=(f,runs,o2,s2,oC,sC,gap)=>({f:f,runs:runs||[],o2:o2!=null?o2:24,s2:s2!=null?s2:76,oC:oC!=null?oC:24,sC:sC!=null?sC:59,gap:gap||0});
    b.samples=[mkSmp(b.f2,(b.runs||[]).filter(r=>r.el==="lens2"||r.el==="combo"),b.o2,b.s2,b.oC,b.sC,b.gap),
      mkSmp(rest[0],[]),mkSmp(rest[1],[])];
    b.runs1=(b.runs||[]).filter(r=>r.el==="lens1");
    b.stage=(b.mode==="lens1"||b.mode==="lens2"||b.mode==="combo")?b.mode:"lens1";
    b.ix=0;b.tblOpen=false;b.sel="o";
    if(b.o1==null)b.o1=30;if(b.s1==null)b.s1=80;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cmbState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="cmbScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المنصة البصرية: اسحب الجسم والشاشة بيدك، واضغط العينات على الصينية لتركيبها والمراحل على اللوحة لتبديلها، وفي مرحلة التركيبة اسحب العدسة الثانية لضبط الفجوة واضغط العدسة الأولى للإلصاق التام، واستخدم الأسهم لتحريك القائم المحدد","The optical bench workspace: drag the object and the screen by hand, tap the samples on the tray to fit them and the stages on the panel to mount them, and in the combination stage drag the second lens to set the gap and tap the first lens to press them fully together, and use the arrow keys to move the selected upright")}"><svg id="cmb2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة بصرية واقعية: قضيب مدرج من 0 إلى 100 سنتيمتر عليه قائم جسم مضيء وقائم حامل عدسات وقائم شاشة زجاج مصنفر، وصينية عليها ثلاث عينات من العدسة الثانية ولوحة عليها المراحل الثلاث","A realistic optical bench: a rail graduated from 0 to 100 centimetres carrying an illuminated arrow object upright, a lens holder upright and a ground glass screen upright, a tray with three samples of the second lens and a panel with the three stages")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="cmbTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cmbRec" style="flex:1;min-height:52px">${T("تسجيل القياس","Record the run")}</button>
   </div>
   <p class="small lab-hint" id="cmbHint"></p>
   <div id="cmbTblPanel" style="display:none"></div>
   <div id="cmbData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cmbHint");
  const svg=q("#cmb2Svg");
  const stageName=st=>st==="lens1"?T("العدسة الأولى","the first lens"):st==="lens2"?T("العدسة الثانية","the second lens"):T("التركيبة","the combination");
  const getObj=()=>b.stage==="lens1"?b.o1:b.stage==="lens2"?cmb2Smp(b).o2:cmb2Smp(b).oC;
  const getScr=()=>b.stage==="lens1"?b.s1:b.stage==="lens2"?cmb2Smp(b).s2:cmb2Smp(b).sC;
  const setObjRaw=v=>{if(b.stage==="lens1")b.o1=v;else if(b.stage==="lens2")cmb2Smp(b).o2=v;else cmb2Smp(b).oC=v;};
  const setScrRaw=v=>{if(b.stage==="lens1")b.s1=v;else if(b.stage==="lens2")cmb2Smp(b).s2=v;else cmb2Smp(b).sC=v;};
  const stageCount=st=>cmb2StageRuns(b,st).length;
  const paintScene=()=>{if(svg)svg.innerHTML=cmb2SceneInner(b);};
  const paintState=()=>{
    const st=cmb2State(b),smp=cmb2Smp(b);
    const ex1=cmbExtract(b.runs1,b.f1,"lens1"),ex2=cmbExtract(smp.runs,smp.f,"lens2"),exC=cmbExtract(smp.runs,cmb2F0(b,smp),"combo");
    const done=b.samples.filter(sm=>cmbExtract(sm.runs,sm.f,"lens2").ok&&cmbExtract(sm.runs,cmb2F0(b,sm),"combo").ok).length;
    const tb=q("#cmbTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+stageCount(b.stage)+")";
    const stx=q("#cmbState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           state and extractions as before. */
        const exCur=b.stage==="lens1"?ex1:b.stage==="lens2"?ex2:exC;
        const inTol84=st.real&&Math.abs(st.dv)<=LAB_CMB.TOL;
        const step84=(b.stage==="combo"&&st.gap>0)?T("الخطوة: مرحلة التركيبة بفجوة "+cmbFmt(st.gap)+" cm: اضغط العدسة الأولى للإلصاق التام (الفجوة صفر).","Step: the combination stage at a gap of "+cmbFmt(st.gap)+" cm: tap the first lens for full contact (zero gap).")
          :!st.real?T("الخطوة: مرحلة "+stageName(b.stage)+": الجسم داخل البؤرة، اسحبه إلى ما وراء "+cmbFs(st.fEff)+" cm.","Step: the stage of "+stageName(b.stage)+": the object is inside the focus, drag it beyond "+cmbFs(st.fEff)+" cm.")
          :inTol84?T("الخطوة: مرحلة "+stageName(b.stage)+": الصورة حادة ("+st.sharp+"٪)، اضغط «تسجيل القياس».","Step: the stage of "+stageName(b.stage)+": the image is sharp ("+st.sharp+"%), press Record the run.")
          :T("الخطوة: مرحلة "+stageName(b.stage)+": طارد حدة الصورة بالشاشة (الحدة الآن "+st.sharp+"٪).","Step: the stage of "+stageName(b.stage)+": chase the sharpness with the screen (sharpness now "+st.sharp+"%).");
        const rec84=T("اتسجل: الأولى ","Recorded: first lens ")+ex1.gates.counted+"/6"+T(" · ثانية العينة "," · sample ")+(b.ix+1)+T(" وحدها "," alone ")+ex2.gates.counted+"/6"+T(" · تركيبتها "," · its combination ")+exC.gates.counted+"/6"+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        const nxt84=(ex1.ok&&ex2.ok&&exC.ok)?T("افتح لوحة الرسم واضغط زر الإنهاء.","Open the graph panel and press the finish button.")
          :!exCur.ok&&exCur.gates.counted<6?T("سجّل قياسات حادة عند أبعاد جسم جديدة في هذه المرحلة.","Record sharp runs at new object distances in this stage.")
          :!exCur.ok&&!exCur.gates.spread?T("وسّع مدى الأبعاد: أكبر بعد جسم 1.6 مرة أصغرها على الأقل.","Widen the spread: the largest object distance at least 1.6 times the smallest.")
          :!exCur.ok?T("أضف قياسًا قريبًا لا يتجاوز ضعف بعد المرحلة البؤري.","Add a near run not exceeding twice the focal length of the stage.")
          :b.stage==="lens1"?T("بدّل إلى مرحلة العدسة الثانية وحدها من لوحة المراحل.","Switch to the second lens alone stage from the stages panel.")
          :b.stage==="lens2"?T("بدّل إلى مرحلة التركيبة متلاصقة من لوحة المراحل.","Switch to the combination in contact stage from the stages panel.")
          :T("أكمل مرحلة ناقصة من المراحل الثلاث أو افتح الرسم وأنهِ.","Complete a missing stage of the three, or open the graph and finish.");
        stx.textContent=step84+"\n"+rec84+"\n"+T("اللي جاي: ","Next: ")+nxt84;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintCmbData(session);};
  session._cmbPaint=paintAll;
  const snap=v=>Math.round(v*2)/2;
  const setObj=v=>{setObjRaw(Math.max(LAB_CMB.OBJ[0],Math.min(LAB_CMB.OBJ[1],snap(v))));};
  const setScr=v=>{setScrRaw(Math.max(LAB_CMB.SCR[0],Math.min(LAB_CMB.SCR[1],snap(v))));};
  const setGap=v=>{cmb2Smp(b).gap=Math.max(0,Math.min(LAB_CMB.GAPMAX,snap(v)));};
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();
    const sm=cmb2Smp(b),c2=sm.runs.filter(r=>r.el==="lens2"&&r.counted).length,cC=sm.runs.filter(r=>r.el==="combo"&&r.counted).length;
    hint.textContent=T("رُكّبت عينة العدسة الثانية "+(ix+1)+" (بعدها البؤري الاسمي "+sm.f+" cm): الجدول والرسم والاستخراج المعروضة الآن هي بياناتها هي (قياساتها المحسوبة: وحدها "+c2+" من 6، وتركيبتها "+cC+" من 6). بيانات العينات الأخرى محفوظة كما هي.","Second lens sample "+(ix+1)+" (its nominal focal length "+sm.f+" cm) is now fitted: the table, graph and extraction shown now are its own (its counted runs: alone "+c2+" of 6, its combination "+cC+" of 6). The data of the other samples are kept exactly as they are.");
  };
  const STAGES=["lens1","lens2","combo"];
  const setStage=stg=>{
    if(stg===b.stage)return;
    b.stage=stg;b.sel="o";
    paintAll();
    const sm=cmb2Smp(b);
    hint.textContent=T("بُدّلت المرحلة المركّبة على المنصة إلى "+stageName(stg)+(stg==="lens1"?" (بعدها البؤري الاسمي "+b.f1+" cm، وهي مشتركة بين العينات كلها).":stg==="lens2"?" للعينة "+(b.ix+1)+" (بعدها البؤري الاسمي "+sm.f+" cm).":" للعينة "+(b.ix+1)+" مع الأولى (بعدها الاسمي عند الإلصاق التام "+cmbFs(cmb2F0(b,sm))+" cm). اسحب العدسة الثانية بيدك لضبط الفجوة، واضغط العدسة الأولى للإلصاق التام، فلا قياس للتركيبة إلا والفجوة صفر.")+" اسحب الجسم والشاشة بيدك وطارد حدة الصورة ثم سجّل.","The stage mounted on the bench was changed to "+stageName(stg)+(stg==="lens1"?" (its nominal focal length "+b.f1+" cm, shared by all the samples).":stg==="lens2"?" for sample "+(b.ix+1)+" (its nominal focal length "+sm.f+" cm).":" for sample "+(b.ix+1)+" with the first (its nominal focal length in full contact "+cmbFs(cmb2F0(b,sm))+" cm). Drag the second lens by your hand to set the gap, and tap the first lens to press them fully together, for the combination is measured only at zero gap.")+" Drag the object and the screen by your hand, chase the sharpness of the image, then record.");
  };
  const pressTogether=()=>{
    const sm=cmb2Smp(b);
    if(sm.gap<=0)return;
    sm.gap=0;
    paintAll();
    hint.textContent=T("ألصقت العدستين تمامًا: عادت فجوة الهواء صفرًا، فالبعد الفعال للتركيبة الآن هو بعد الإلصاق التام "+cmbFs(cmb2F0(b,sm))+" cm، وموضع الصورة الحقيقي عاد إلى موضعه عند هذا البعد. طارد حدة الصورة بالشاشة وسجّل قياسات التركيبة الآن.","You pressed the two lenses fully together: the air gap is back to zero, so the effective focal length of the combination is now the full contact value of "+cmbFs(cmb2F0(b,sm))+" cm, and the true image position is back at the position of this focal length. Chase the sharpness of the image with the screen and record the runs of the combination now.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cmbTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cmbTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A tap on a tray sample, on a stage
     row, or on the first lens of the combination acts at
     pointerdown itself. Drag state is cleared on pointerup,
     on pointercancel, and whenever a move arrives with no
     button held. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/FOC2.W,r.height/FOC2.H);
    const ox=(r.width-FOC2.W*s)/2,oy=(r.height-FOC2.H*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e);
    if(p.x>=20&&p.x<=328&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      if(row!==b.ix)fitSample(row);
      return;
    }
    if(p.x>=552&&p.x<=700&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      setStage(STAGES[row]);
      return;
    }
    const st=cmb2State(b);
    if(b.stage==="combo"){
      const off=7.5+st.gap*FOC2.PX/2,c1=foc2X(st.ex)-off,c2=foc2X(st.ex)+off;
      if(Math.abs(p.x-c1)<=19&&p.y>=138&&p.y<=290){pressTogether();return;}
      if(Math.abs(p.x-c2)<=19&&p.y>=138&&p.y<=290){
        drag={role:"g",pid:e.pointerId,startGap:st.gap,startCm:(p.x-FOC2.X0)/FOC2.PX};b.sel="g";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintScene();return;
      }
    }
    const oxp=foc2X(st.obj),sxp=foc2X(st.scr);
    /* The carriages keep their grab offset (Round 5 drag audit);
       the gap drag was relative already and only gains the
       release application below. */
    if(Math.abs(p.x-oxp)<=31&&p.y>=118&&p.y<=334){drag={role:"o",pid:e.pointerId,off:p.x-oxp};b.sel="o";}
    else if(Math.abs(p.x-sxp)<=31&&p.y>=118&&p.y<=334){drag={role:"s",pid:e.pointerId,off:p.x-sxp};b.sel="s";}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
    paintScene();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup. The drag is tracked by pointerId
     (SWEEP FIX ROUND 8): moves from other pointers are ignored
     and a move never cancels the drag. */
  const applyDrag=p=>{
    const cm=(p.x-(drag.off||0)-FOC2.X0)/FOC2.PX;
    if(drag.role==="o")setObj(cm);
    else if(drag.role==="s")setScr(cm);
    else if(drag.role==="g")setGap(drag.startGap+(cm-drag.startCm));
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#cmbScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const d=e.key==="ArrowRight"?0.5:e.key==="ArrowLeft"?-0.5:0;
    if(!d)return;
    e.preventDefault();
    if(b.sel==="g"&&b.stage==="combo")setGap(cmb2Smp(b).gap+d);
    else if(b.sel==="s")setScr(getScr()+d);
    else setObj(getObj()+d);
    paintAll();
  });
  q("#cmbRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const st=cmb2State(b),smp=cmb2Smp(b);
    if(stageCount(b.stage)>=26){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه المرحلة (26): أكمل من قسم الرسم والاستخراج بالأسفل، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of runs of this stage (26): continue from the graph and extraction section below, or delete a run from its table, or clear its runs and start afresh.");return;}
    let cause=null;
    if(b.stage==="combo"&&st.gap>0)cause="gap";
    else if(!st.real)cause="inside";
    else if(Math.abs(st.dv)>LAB_CMB.TOL)cause="blur";
    const run={el:b.stage,u:st.u,v:st.v,counted:!cause,cause:cause};
    if(b.stage==="lens1")b.runs1.push(run);else smp.runs.push(run);
    const nm=stageName(b.stage),nRun=stageCount(b.stage);
    if(cause==="gap")hint.textContent=T("سجّلت القياس "+nRun+" لمرحلة "+nm+"، لكنه مستبعد من الاستخراج: كانت بين العدستين فجوة هوائية "+cmbFmt(st.gap)+" cm وقت التسجيل، فالبعد الفعال للزوج كما ركّبته "+cmbFs(st.fEff)+" cm لا "+cmbFs(st.fNom)+" cm قيمة الإلصاق التام، لأن قانون المنفصلتين يطرح من مجموع المقلوبين حد الفجوة على حاصل ضرب البعدين، فهذا القياس يقيس زوجًا منفصلًا لا التركيبة المتلاصقة التي تطلبها التجربة، ولو كانت صورته حادة تمامًا. المطلوب: اضغط العدسة الأولى داخل المشهد فتلتصق العدستان تمامًا وتصير الفجوة صفرًا، ثم طارد الحدة بالشاشة وسجّل من جديد.","You recorded run "+nRun+" for "+nm+", but it is excluded from the extraction: there was an air gap of "+cmbFmt(st.gap)+" cm between the two lenses at the moment of recording, so the effective focal length of the pair as you mounted it is "+cmbFs(st.fEff)+" cm, not "+cmbFs(st.fNom)+" cm, the value in full contact, because the separated pair law subtracts from the sum of the reciprocals the gap term, the gap over the product of the two focal lengths, so this run measures a separated pair, not the contact combination the experiment asks for, even if its image was perfectly sharp. What is required: tap the first lens in the scene so the two lenses are pressed fully together and the gap is zero, then chase the sharpness with the screen and record afresh.");
    else if(cause==="inside")hint.textContent=T("سجّلت القياس "+nRun+" لمرحلة "+nm+"، لكنه مستبعد من الاستخراج: كان الجسم داخل البعد البؤري (بعد الجسم "+focFmt(st.u)+" cm أصغر من البعد البؤري "+cmbFs(st.fEff)+" cm)، فالأشعة الخارجة متباعدة ولا تتجمع في صورة حقيقية على الشاشة في أي موضع لها، والصورة تقديرية على جهة الجسم نفسه لا تُلتقط بشاشة. المطلوب: اسحب الجسم بيدك إلى ما وراء البؤرة (بعد أكبر من "+cmbFs(st.fEff)+" cm) ثم طارد الحدة بالشاشة وسجّل من جديد.","You recorded run "+nRun+" for "+nm+", but it is excluded from the extraction: the object was inside the focal length (object distance "+focFmt(st.u)+" cm is smaller than the focal length "+cmbFs(st.fEff)+" cm), so the emerging rays diverge and never gather into a real image on the screen at any position of it, and the image is virtual on the same side as the object and cannot be caught by a screen. What is required: drag the object by your hand beyond the focus (a distance greater than "+cmbFs(st.fEff)+" cm), then chase the sharpness with the screen and record afresh.");
    else if(cause==="blur")hint.textContent=T("سجّلت القياس "+nRun+" لمرحلة "+nm+"، لكنه مستبعد من الاستخراج: كانت الصورة على الشاشة غير حادة، فالشاشة واقفة بعيدًا عن موضع الصورة الحقيقي بمقدار "+Math.abs(st.dv).toFixed(1)+" cm، وما تحمله عندئذ بقعة ضبابية لا صورة، فبعد الصورة المسجل منها خاطئ ويكذب خط المقلوبات. المطلوب: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا حتى يبلغ شريط الحدة أقصاه وتستقر الصورة حادة، ثم سجّل من جديد.","You recorded run "+nRun+" for "+nm+", but it is excluded from the extraction: the image on the screen was not sharp, for the screen stands away from the true image position by "+Math.abs(st.dv).toFixed(1)+" cm, and what it carries then is a blurred patch, not an image, so the image distance recorded from it is wrong and falsifies the reciprocal line. What is required: drag the screen by your hand slowly back and forth until the sharpness bar is at its highest and the image settles sharp, then record afresh.");
    else hint.textContent=T("سجّلت القياس "+nRun+" لمرحلة "+nm+": بعد الجسم "+focFmt(st.u)+" cm وبعد الصورة "+focFmt(st.v)+" cm من موضعي الوقوف، فيعطي مقلوبان "+(1/st.u).toFixed(4)+" و"+(1/st.v).toFixed(4)+" cm⁻¹، وهو محسوب في الاستخراج. اسحب الجسم بيدك إلى موضع جديد وكرر ملاحقة الحدة.","You recorded run "+nRun+" for "+nm+": the object distance is "+focFmt(st.u)+" cm and the image distance "+focFmt(st.v)+" cm from the standing positions, giving reciprocals of "+(1/st.u).toFixed(4)+" and "+(1/st.v).toFixed(4)+" per cm, and it counts in the extraction. Drag the object by your hand to a new position and repeat the chasing of the sharpness.");
    paintAll();
  };
  paintAll();
}

/* ---------- Exp 84 readings table, graph and extraction ---------- */
function paintCmbData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cmbTblPanel"),pD=stage.querySelector("#cmbData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=cmb2Smp(b),stg=b.stage;
  const F0=cmb2F0(b,smp);
  const ex1=cmbExtract(b.runs1,b.f1,"lens1"),ex2=cmbExtract(smp.runs,smp.f,"lens2"),exC=cmbExtract(smp.runs,F0,"combo");
  const exCur=stg==="lens1"?ex1:stg==="lens2"?ex2:exC;
  const stName=s=>s==="lens1"?T("العدسة الأولى","The first lens"):s==="lens2"?T("العدسة الثانية","The second lens"):T("التركيبة المتلاصقة","The contact combination");
  const causeTxt=c=>c==="blur"?T("مستبعد: الصورة غير حادة، الشاشة بعيدة عن موضع الصورة الحقيقي","Excluded: image not sharp, the screen away from the true image position")
    :c==="inside"?T("مستبعد: الجسم داخل البعد البؤري فلا صورة حقيقية على الشاشة","Excluded: object inside the focal length, so no real image on the screen")
    :c==="gap"?T("مستبعد: فجوة هوائية بين العدستين عند التسجيل فالقياس لزوج منفصل لا للتركيبة المتلاصقة","Excluded: an air gap between the lenses at recording, so the run measures a separated pair, not the contact combination")
    :T("محسوب","Counted");
  const gateLine=(ex,s)=>{
    const g=ex.gates;
    return T("بوابات ","Gates ")+stName(s)+T(": قياسات محسوبة "," : counted runs ")+AR(g.counted)+T(" عند أبعاد جسم مختلفة عددها "," at distinct object distances numbering ")+AR(g.distinct)+(ex.ok?" ✓":"")
      +(g.counted>=6&&!g.spread?T("، وينقصها انتشار كاف: أكبر بعد جسم يجب أن يكون 1.6 مرة أصغرها على الأقل"," , and it lacks enough spread: the largest object distance must be at least 1.6 times the smallest"):"")
      +(g.counted>=6&&!g.anchor?T("، وينقصها قياس قريب لا يتجاوز بعده ضعف البعد البؤري للمرحلة"," , and it lacks a near run whose distance does not exceed twice the focal length of the stage"):"")
      +(g.blur?T("، ويوجد قياس مستبعد لعدم حدة الصورة"," , and there is a run excluded for lack of sharpness"):"")
      +(g.inside?T("، ويوجد قياس مستبعد لأن الجسم كان داخل البعد البؤري"," , and there is a run excluded because the object was inside the focal length"):"")
      +(g.gap?T("، ويوجد قياس مستبعد لأنه سُجّل وبين العدستين فجوة هوائية"," , and there is a run excluded because it was recorded with an air gap between the lenses"):"");
  };
  /* ----- readings table panel (behind the table button): the
     mounted stage of the fitted sample ----- */
  const srcRuns=stg==="lens1"?b.runs1.map((r,i)=>({r:r,ix:i})):smp.runs.map((r,i)=>({r:r,ix:i})).filter(p=>p.r.el===stg);
  const curRuns=srcRuns.map(p=>p.r);
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}${stName(stg)}${stg!=="lens1"?T("، عينة العدسة الثانية "," , second lens sample ")+(b.ix+1):""}${T(" (بعدها البؤري الاسمي "," (its nominal focal length ")}<b dir="ltr">${cmbFs(exCur.fNom)} cm</b>${T("، وموضع الحامل على المسطرة "," , and the position of the holder on the ruler ")}<b dir="ltr">50 cm</b>${T("). بعد الجسم وبعد الصورة هما الفرق بين موضع وقوف الجسم أو الشاشة وموضع الحامل، وكلاهما من مواضع الوقوف نفسها على مسطرة مدرجة بنصف سنتيمتر. القياس المحسوب في الاستخراج هو ما سُجّل بصورة حادة (الشاشة ضمن نصف سنتيمتر من موضع الصورة الحقيقي) وبجسم خارج البعد البؤري وبفجوة صفر في مرحلة التركيبة، والمطلوب للمرحلة 6 قياسات محسوبة عند ستة أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري للمرحلة، وبحد أقصى 26 قياسًا في جدول المرحلة.","). The object distance and the image distance are the difference between the standing position of the object or the screen and the position of the holder, both from the standing positions themselves on a ruler graduated in half centimetres. A run counts in the extraction when it was recorded with a sharp image (the screen within half a centimetre of the true image position), with the object beyond the focal length, and at zero gap in the combination stage, and the stage requires 6 counted runs at six different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length of the stage, and at most 26 runs in the table of the stage.")}</p>`;
  if(curRuns.length){
    th+=`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("بعد الجسم u (cm)","Object distance u (cm)")}</th><th>${T("بعد الصورة v (cm)","Image distance v (cm)")}</th><th>${T("مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)")}</th><th>${T("مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${curRuns.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${cmbFmt(r.u)}</td><td dir="ltr">${cmbFmt(r.v)}</td><td dir="ltr">${(1/r.u).toFixed(4)}</td><td dir="ltr">${(1/r.v).toFixed(4)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delcmb="${srcRuns[i].ix}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table></div>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه المرحلة: اسحب الجسم بيدك إلى موضع خارج بؤرتها، واسحب الشاشة بيدك حتى تحتد الصورة عليها، ثم اضغط «تسجيل القياس».","No runs yet for this stage: drag the object by your hand to a position beyond its focus, drag the screen by your hand until the image on it sharpens, then press «Record the run».")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine(exCur,stg)}</p>`;
  if(curRuns.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="cmbClearStage" style="margin-top:8px;min-height:44px">${T("مسح قياسات هذه المرحلة والبدء من جديد","Clear the runs of this stage and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delcmb]").forEach(bt=>bt.onclick=()=>{
    const srcIx=+bt.dataset.delcmb;
    if(stg==="lens1")b.runs1.splice(srcIx,1);
    else smp.runs.splice(srcIx,1);
    if(session._cmbPaint)session._cmbPaint();
  });
  const clrS=pT.querySelector("#cmbClearStage");
  if(clrS)clrS.onclick=()=>{
    if(stg==="lens1")b.runs1=[];
    else smp.runs=smp.runs.filter(r=>r.el!==stg);
    if(session._cmbPaint)session._cmbPaint();
  };
  /* ----- graph and extraction below the workspace ----- */
  const stageSection=(ex,s)=>{
    let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} — ${stName(s)}${s!=="lens1"?T("، العينة "," , sample ")+(b.ix+1):""}${T(" : البعد البؤري الاسمي "," : nominal focal length ")}<span dir="ltr">${cmbFs(ex.fNom)} cm</span></h3>`;
    if(ex.pts&&ex.pts.length>=1){
      const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
      out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.y})),{prefix:"cmG",aria:T("رسم مقلوب بعد الصورة ضد مقلوب بعد الجسم من قياساتك","Graph of the reciprocal of the image distance against the reciprocal of the object distance from your measurements"),xTitle:T("مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)"),yTitle:T("مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)"),xMin:0,yMin:0,fit:fit,xFmt:v=>v.toFixed(3),yFmt:v=>v.toFixed(3)});
      out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت: إحداثيها الأفقي مقلوب بعد الجسم وإحداثيها الرأسي مقلوب بعد الصورة، والخط هو أفضل خط مستقيم يمر بنقاطك بالمربعات الصغرى، وتقاطعاه مع المحورين هما مفتاحا البعد البؤري.","Every point is a counted run from your own measurements: its horizontal coordinate is the reciprocal of the object distance and its vertical coordinate is the reciprocal of the image distance, and the line is the best straight line through your points by least squares, and its two intercepts with the axes are the two keys to the focal length.")}</p>`;
    }
    if(!ex.ok){
      out+=`<p class="small" style="margin:8px 0 0">${T("استخراج هذه المرحلة يفتح بعد 6 قياسات محسوبة عند ستة أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري للمرحلة: قياساتها المحسوبة الآن ","The extraction of this stage opens after 6 counted runs at six different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length of the stage: its counted runs now are ")}${AR(ex.gates.counted)}${T(" عند أبعاد مختلفة عددها "," at distinct distances numbering ")}${AR(ex.gates.distinct)}${T(". أكمل قياساتها بصورة حادة وبجسم خارج البؤرة",". Complete its runs with a sharp image and an object beyond the focus")}${s==="combo"?T(" وبعدستين ملتصقتين تمامًا بلا فجوة."," and with the two lenses pressed fully together with no gap."):""}</p>`;
      if(ex.gates.blur){
        out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه المرحلة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كانت الصورة على الشاشة غير حادة وقت التسجيل، فالشاشة الواقفة بعيدًا عن موضع الصورة الحقيقي بأكثر من نصف سنتيمتر لا تحمل صورة مقلوبة واضحة بل بقعة ضبابية ممتدة، وموضعها عندئذ ليس بعد الصورة، فتسجيله يدخل بعد صورة خاطئًا يزيح نقطة المقلوبات عن الخط ويكذب التقاطعين. المطلوب بالضبط: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا على القضيب وأنت تراقب شريط الحدة والصورة عليها حتى تبلغ الحدة أقصاها، ثم سجّل.","The honesty gate: the table of this stage holds an excluded run, and the cause of the exclusion is specific and stated: the image on the screen was not sharp at the moment of recording, for a screen standing more than half a centimetre away from the true image position carries no clear inverted image but a spread blurred patch, and its position then is not the image distance, so recording it enters a wrong image distance that shifts the reciprocal point off the line and falsifies the two intercepts. Exactly what is required: drag the screen by your hand slowly back and forth along the rail while watching the sharpness bar and the image on it until the sharpness is at its highest, then record.")}</p>`;
      }
      if(ex.gates.inside){
        out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه المرحلة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كان الجسم داخل البعد البؤري للمرحلة وقت التسجيل، فالأشعة الخارجة من جسم أقرب من البؤرة تخرج متباعدة ولا تلتقي في أي نقطة بعد الحامل، فلا تتكون صورة حقيقية على الشاشة مهما حرّكتها على القضيب كله، والصورة التي تراها العين عبر العدسة تقديرية قائمة على جهة الجسم نفسه، والشاشة لا تلتقط إلا الصور الحقيقية. المطلوب بالضبط: اسحب الجسم بيدك على القضيب إلى بعد أكبر من البعد البؤري الاسمي المعلن للمرحلة، ثم طارد حدة الصورة بالشاشة وسجّل.","The honesty gate: the table of this stage holds an excluded run, and the cause of the exclusion is specific and stated: the object was inside the focal length of the stage at the moment of recording, for the rays leaving an object nearer than the focus emerge diverging and never meet at any point beyond the holder, so no real image forms on the screen however you move it along the whole rail, and the image the eye sees through the lens is virtual, upright, on the same side as the object itself, and a screen catches only real images. Exactly what is required: drag the object by your hand along the rail to a distance greater than the stated nominal focal length of the stage, then chase the sharpness of the image with the screen and record.")}</p>`;
      }
      if(ex.gates.gap){
        out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول التركيبة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: سُجّل وبين العدستين فجوة هوائية، فالبعد الفعال لزوج منفصل بفجوة d ليس قيمة الإلصاق التام، لأن قانون العدستين المنفصلتين يطرح من مجموع مقلوبي البعدين حد الفجوة d على حاصل ضرب البعدين، فكلما كبرت الفجوة ضعفت التركيبة وطال بعدها الفعال وانزاح موضع صورتها الحقيقي، والقياس المسجل عندئذ يصف زوجًا منفصلًا له بعده الخاص، لا التركيبة المتلاصقة التي يقيسها هذا الاستخراج ويقارنها بقاعدة الجمع، ولو كانت صورته حادة تمامًا عند موضعه المنزاح. المطلوب بالضبط: اضغط العدسة الأولى داخل المشهد فتلتصق العدستان تمامًا وتصير الفجوة صفرًا، ثم طارد حدة الصورة بالشاشة وسجّل من جديد.","The honesty gate: the combination table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded with an air gap between the two lenses, for the effective focal length of a pair separated by a gap d is not the full contact value, because the separated lenses law subtracts from the sum of the reciprocals of the two focal lengths the gap term, d over the product of the two focal lengths, so the larger the gap the weaker the combination, the longer its effective focal length, and the more its true image position shifts, and the run recorded then describes a separated pair with its own focal length, not the contact combination that this extraction measures and compares with the addition rule, even if its image was perfectly sharp at its shifted position. Exactly what is required: tap the first lens in the scene so the two lenses are pressed fully together and the gap is zero, then chase the sharpness of the image with the screen and record afresh.")}</p>`;
      }
      return out;
    }
    let rows="";
    ex.pts.forEach((p,pi)=>{
      rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": بعد الجسم "," : object distance ")}${cmbFmt(p.u)} cm${T(" وبعد الصورة "," and image distance ")}${cmbFmt(p.v)} cm${T(" من قياساتك، فالمقلوبان هما"," from your measurements, so the two reciprocals are")}</span><b dir="ltr">1/u = ${p.x.toFixed(4)}, 1/v = ${p.y.toFixed(4)} cm⁻¹</b></div>`;
    });
    out+=`<div class="lab-extract">
     ${rows}
     <div class="lab-xrow"><span>${T("خط أفضل مطابقة بنقاطك: ميله وتقاطعه مع محور مقلوب بعد الصورة من المربعات الصغرى","The best fit line through your points: its slope and its intercept on the reciprocal image axis, from least squares")}</span><b dir="ltr">slope = ${ex.slope.toFixed(3)}, intercept = ${ex.inter.toFixed(4)} cm⁻¹</b></div>
     <div class="lab-xrow"><span>${T("من التقاطع الرأسي: حين يكون الجسم في اللانهاية تكون الصورة في البؤرة، فالتقاطع مع محور مقلوب بعد الصورة هو مقلوب البعد البؤري نفسه","From the vertical intercept: when the object is at infinity the image is in the focus, so the intercept on the reciprocal image axis is the reciprocal of the focal length itself")}</span><b dir="ltr">1/f = ${ex.inter.toFixed(4)} cm⁻¹ → f = ${ex.fY.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("من التقاطع الأفقي: حين تكون الصورة في اللانهاية يكون الجسم في البؤرة، فالتقاطع مع محور مقلوب بعد الجسم هو مقلوب البعد البؤري أيضًا","From the horizontal intercept: when the image is at infinity the object is in the focus, so the intercept on the reciprocal object axis is also the reciprocal of the focal length")}</span><b dir="ltr">1/u₀ = ${ex.xInter.toFixed(4)} cm⁻¹ → f = ${ex.fX.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("البعد البؤري المستخرج لهذه المرحلة: متوسط القيمتين من التقاطعين","The extracted focal length of this stage: the mean of the two values from the two intercepts")}</span><b dir="ltr">f = ${ex.fExt.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ بعدك البؤري المستخرج عن الاسمي المعلن للمرحلة","The percentage error of your extracted focal length against the stated nominal of the stage")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>`;
    return out;
  };
  let out=stageSection(exCur,stg);
  /* ----- samples progress ----- */
  const sumLine=()=>{
    const parts=[T("العدسة الأولى ","The first lens ")+"(f₁ = "+b.f1+" cm): "+(ex1.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+ex1.fExt.toFixed(2)+" cm"+T(" بخطأ "," with an error of ")+ex1.err.toFixed(2)+"%":T("محسوبة ","counted ")+ex1.gates.counted+"/6")];
    b.samples.forEach((sm,i2)=>{
      const e2x=cmbExtract(sm.runs,sm.f,"lens2"),eCx=cmbExtract(sm.runs,cmb2F0(b,sm),"combo");
      parts.push(T("العينة ","Sample ")+(i2+1)+" (f₂ = "+sm.f+" cm): "+((e2x.ok&&eCx.ok)?T("مكتملة، مستخرجاها ","complete, its extractions ")+e2x.fExt.toFixed(2)+" cm"+T(" و"," and ")+eCx.fExt.toFixed(2)+" cm":T("ثانية محسوبة ","second counted ")+e2x.gates.counted+"/6"+T("، وتركيبة محسوبة "," , combination counted ")+eCx.gates.counted+"/6"));
    });
    return parts.join(T(" · "," · "));
  };
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم المراحل والعينات: ","Progress of the stages and samples: ")}${sumLine()}</p>`;
  /* ----- the verification of the addition rule and the finish ----- */
  if(ex1.ok&&ex2.ok&&exC.ok){
    const P1=100/ex1.fExt,P2=100/ex2.fExt,Psum=P1+P2,Fpred=100/Psum;
    const verErr=Math.abs(exC.fExt-Fpred)/Fpred*100;
    const errPct=Math.max(ex1.err,ex2.err,exC.err,verErr);
    const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
    const f2FromC=1/(1/exC.fExt-1/ex1.fExt);
    const f2CErr=Math.abs(f2FromC-smp.f)/smp.f*100;
    out+=`<h3 style="margin:14px 0 4px">${T("التحقق من قاعدة الجمع بأرقامك أنت","Verifying the addition rule with your own numbers")}${T("، للعينة "," , for sample ")}${b.ix+1}</h3>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("الخطوة الأولى: قوة العدسة الأولى من بعدها البؤري الذي استخرجته أنت (القوة هي مقلوب البعد بالأمتار، بالديوبتر)","Step one: the power of the first lens from the focal length you extracted (the power is the reciprocal of the focal length in metres, in dioptres)")}</span><b dir="ltr">P₁ = 100/${ex1.fExt.toFixed(2)} = ${P1.toFixed(2)} D</b></div>
     <div class="lab-xrow"><span>${T("الخطوة الثانية: قوة العدسة الثانية من بعدها البؤري الذي استخرجته أنت","Step two: the power of the second lens from the focal length you extracted")}</span><b dir="ltr">P₂ = 100/${ex2.fExt.toFixed(2)} = ${P2.toFixed(2)} D</b></div>
     <div class="lab-xrow"><span>${T("الخطوة الثالثة: قاعدة الجمع: قوة التركيبة المتوقعة هي مجموع القوتين، وبعدها البؤري المتوقع هو مقلوب هذا المجموع، وهو نفسه مجموع مقلوبي بعديك المستخرجين","Step three: the addition rule: the predicted power of the combination is the sum of the two powers, and its predicted focal length is the reciprocal of this sum, which is itself the sum of the reciprocals of your two extracted focal lengths")}</span><b dir="ltr">P = ${P1.toFixed(2)} + ${P2.toFixed(2)} = ${Psum.toFixed(2)} D → F = ${Fpred.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("بعد التركيبة الذي قسته أنت مباشرة من قياسات التركيبة نفسها (واسميه عند الإلصاق التام ","The combination focal length you measured directly from the combination runs themselves (its nominal in full contact is ")}${cmbFs(F0)} cm)</span><b dir="ltr">F = ${exC.fExt.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("بعد العدسة الثانية المستخرج من التركيبة نفسها: مقلوبه هو مقلوب بعد التركيبة المقاس ناقص مقلوب بعد الأولى المقاس، ويُقارن باسمي العينة ","The focal length of the second lens extracted from the combination itself: its reciprocal is the reciprocal of the measured combination focal length minus the reciprocal of the measured first focal length, compared with the nominal of the sample ")}${smp.f} cm${T(" وباستخراجك المباشر لها "," and with your direct extraction of it ")}${ex2.fExt.toFixed(2)} cm)</span><b dir="ltr">f₂ = ${f2FromC.toFixed(2)} cm, ${f2CErr.toFixed(2)}%</b></div>
     <div class="lab-xrow"><span>${T("المقارنة النهائية: الفرق بين بعد التركيبة المقاس وبعده المتوقع من قياسيك للعدستين المنفردتين، فاتفاقهما هو تحقق قاعدة الجمع من قراءاتك أنت: القوى البصرية تتجمع","The final comparison: the difference between the measured combination focal length and its value predicted from your own two single measurements; their agreement is the verification of the addition rule from your own readings: the optical powers add")}</span><b dir="ltr">ΔF = ${Math.abs(exC.fExt-Fpred).toFixed(2)} cm, ${verErr.toFixed(2)}%</b></div>
   </div>`;
    out+=`<button class="btn primary block" id="cmbFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#cmbFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows84=b.runs1.concat(smp.runs).filter(r=>r.counted).map(r=>[r.u,r.v]);window.LAB_REPORT={n:84,rows:rows84,cols:{a:["بعد الجسم (cm)","Object distance (cm)"],b:["بعد الصورة (cm)","Image distance (cm)"]},meta:{runs:rows84.length,f1ext:+ex1.fExt.toFixed(2),f1:b.f1,f2ext:+ex2.fExt.toFixed(2),f2:smp.f,fCext:+exC.fExt.toFixed(2),fC:+cmbFs(F0),fPred:+Fpred.toFixed(2),verErr:+verErr.toFixed(2)},graph:{pts:rows84},result:{sym:"F",value:+exC.fExt.toFixed(2),unit:"cm",accepted:+cmbFs(F0),errPct:errPct}};}catch(e){}
      const explain=T(
        "قست عدستين محدبتين كل واحدة على حدة على منصة واحدة ثم ركّبتهما بنفسك متلاصقتين وقست تركيبتهما: سحبت الجسم المضيء والشاشة على القضيب وطاردت حدة الصورة بعينك في المراحل الثلاث، فاستخرجت بعد العدسة الأولى "+ex1.fExt.toFixed(2)+" cm ضد الاسمي "+b.f1+" cm بنسبة خطأ "+ex1.err.toFixed(2)+" بالمئة، وبعد الثانية (العينة "+(b.ix+1)+") "+ex2.fExt.toFixed(2)+" cm ضد الاسمي "+smp.f+" cm بنسبة خطأ "+ex2.err.toFixed(2)+" بالمئة، وبعد التركيبة المقاس "+exC.fExt.toFixed(2)+" cm ضد اسمي الإلصاق "+cmbFs(F0)+" cm بنسبة خطأ "+exC.err.toFixed(2)+" بالمئة. ومن قياسيك أنت للمنفردتين توقعت قاعدة الجمع بعد تركيبة "+Fpred.toFixed(2)+" cm، فجاء متفقًا مع مقاسك المباشر بنسبة "+verErr.toFixed(2)+" بالمئة، واستخرجت من التركيبة نفسها بعد الثانية "+f2FromC.toFixed(2)+" cm. الدرس: القوى البصرية تتجمع لا الأبعاد البؤرية، فمقلوب بعد التركيبة هو مجموع مقلوبي البعدين، وبعد التركيبة أقصر دائمًا من كل عدسة وحدها، وأي فجوة هوائية بين العدستين تضعف التركيبة وتطيل بعدها الفعال فلا قياس لها إلا ملتصقة تمامًا.",
        "You measured two convex lenses, each on its own, on one bench, then mounted them yourself in contact and measured their combination: you dragged the illuminated object and the screen along the rail and chased the sharpness of the image with your eye in all three stages, extracting the focal length of the first lens as "+ex1.fExt.toFixed(2)+" cm against the nominal "+b.f1+" cm, with an error of "+ex1.err.toFixed(2)+" percent, of the second (sample "+(b.ix+1)+") as "+ex2.fExt.toFixed(2)+" cm against the nominal "+smp.f+" cm, with an error of "+ex2.err.toFixed(2)+" percent, and the measured combination focal length as "+exC.fExt.toFixed(2)+" cm against the contact nominal "+cmbFs(F0)+" cm, with an error of "+exC.err.toFixed(2)+" percent. From your own two single measurements the addition rule predicted a combination focal length of "+Fpred.toFixed(2)+" cm, agreeing with your direct measurement to "+verErr.toFixed(2)+" percent, and from the combination itself you extracted the focal length of the second lens as "+f2FromC.toFixed(2)+" cm. The lesson: the optical powers add, not the focal lengths, so the reciprocal of the combination focal length is the sum of the two reciprocals, the combination focal length is always shorter than either lens alone, and any air gap between the lenses weakens the combination and lengthens its effective focal length, so it is measured only pressed fully together.");
      completeExp(session.exp,score,explain);
      if(session._cmbPaint)session._cmbPaint();
    };
    return;
  }
  pD.innerHTML=out;
}

/* ---------- Exp 84 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[84]=buildCmbBench;
window.ORB_LAB_84={meta:{id:84,engine:"1.0"},
  mount:function(session){return buildCmbBench(session);},
  paintData:function(session){return paintCmbData(session);},
  extract:cmbExtract,state:cmb2State,scene:cmb2SceneInner,CMB:LAB_CMB};
