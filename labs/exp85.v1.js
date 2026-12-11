/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 85 (focal length of
   a concave (diverging) lens by the virtual object method).
   This file is the bench code that used to live inline in
   index.html, MOVED here unchanged (same constants, generators,
   gates, tolerances, scoring and extraction) and loaded on
   demand by the small loader in index.html the first time a
   learner enters Experiment 85; it is cached by the browser
   after that first load.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[85] = buildCcvBench) and publishes
   window.ORB_LAB_85 = { meta: { id: 85, engine: "1.0" }, mount,
   paintData, extract, state, scene, CCV } for the loader and
   for tests.

   What stays in index.html on purpose, mirroring the Experiment
   83, 62, 40, 86 and 84 splits: the LAB_DEFS[85] descriptor
   (its init runs only through startBenchLab, which the loader
   wraps, so LAB_CCV exists by the time it runs), the theory,
   quiz and numeric content for experiment 85, and the fs85
   workspace shell, the prep contract and prediction, free play,
   sound and the Orbi guidance blocks, which read this module's
   functions at run time behind their existing typeof guards,
   exactly as the fs83, fs62, fs40, fs86 and fs84 shells read
   their modules' functions. The shared optics primitives
   focVTrue, FOC2, foc2X and focFmt also stay in index.html:
   Experiment 83's module and Experiment 84's module call them
   directly, so they remain monolith globals; this bench never
   called them (it carries its own CCV2 geometry and ccvFmt),
   so nothing had to stay behind for it. Shared-helper check:
   no ccv helper (LAB_CCV, ccvGenF, ccvFmt, ccvState,
   ccvExtract, ccvPerm, ccv2Smp, CCV2, ccv2X, ccv2SceneInner,
   buildCcvBench, paintCcvData) is called directly by any other
   experiment's bench; the only readers outside this module are
   Experiment 85's own fs85 shell and Orbi guidance blocks in
   index.html, at run time behind their typeof guards, so no
   shared primitive had to stay behind for other benches.
   Everything else the bench needs from the platform (T, AR,
   ri, snap, labPlot12, feedbackBox, typesetInlineTex,
   completeExp, LAB_REPORT, the session object) is likewise
   read at run time from the same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 85 constants and the concave lens physics ---------- */
const LAB_CCV={
  FSET:[10,12,15],        /* generatable magnitudes of the concave focal length, cm, one per session, unknown to the learner */
  FCVX:10,                /* stated focal length of the auxiliary convex lens, cm, written on its mount in the scene */
  OBJ_X:8,                /* fixed position of the illuminated object on the bench ruler, cm */
  CVX_X:28,               /* fixed position of the auxiliary convex lens, cm: object distance 20 cm, so the first image I1 sits at 48 cm */
  I1:48,                  /* true position of the first image I1 on the ruler, cm, before the learner fixes it by his own stage one recording */
  TOL:0.5,                /* sharpness tolerance, cm, exactly as on the exp 83 and 84 benches */
  GRID:0.5,               /* ruler step of the lens and screen positions, cm */
  RUNS:4,                 /* stated counted stage two runs the extraction needs */
  MAXRUNS:16,             /* most stage two runs the table holds */
  LENS:[30,42],           /* travel range of the concave lens mount, cm: always between the convex lens at 28 and I1 at 48, so a run with the lens beyond I1 is impossible by bench construction */
  SCR1:[32,97],           /* screen position range in stage one, cm */
  SCR2:[44,99]            /* screen position range in stage two, cm */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable magnitude (10, 12 and 15 cm) with
     every stage one recording a sharp screen can fix (47.5, 48
     and 48.5 cm) and with EVERY subset of four or more distinct
     concave placements on the half centimetre grid whose true
     second image falls on the bench, the screen parked at the
     ruler step nearest the true image position and the positions
     typed exactly as read. The worst extraction error over that
     whole space is 1.53 percent. Even a learner who parks the
     screen at the far edge of the stated sharpness tolerance in
     one fixed direction on every run stays within 3.03 percent
     (outward edge) and 2.92 percent (inward edge), all inside
     the standing 3.5 percent rule. The gates that keep the fit
     honest are the ones stated on the bench: at least four
     counted runs at four different concave placements; a
     placement whose distance a to I1 is greater than or equal
     to the magnitude of the focal length forms no real image
     anywhere on the bench, so its recording is excluded with
     that cause named; and a recording made while the image is
     unsharp, the screen more than half a centimetre from the
     true image position, is excluded with the blur named. */
};
function ccvGenF(){return LAB_CCV.FSET[ri(0,LAB_CCV.FSET.length-1)];}
function ccvFmt(v){return (Math.round(v*2)/2).toFixed(1);}
/* The live state of the bench: in stage one, the defocus of the
   screen from the true first image; in stage two, the distance
   a from the concave lens to the recorded I1 (I1 is a virtual
   object for the concave lens, because the rays were converging
   to it), whether a real second image exists at all (only when
   a is smaller than the magnitude of the focal length), its true
   distance b from the concave lens, the defocus of the screen
   from it and the sharpness percent the scene indicator shows. */
function ccvState(b){
  const dv1=b.scr1-LAB_CCV.I1;
  const sharp1=Math.max(0,Math.round(100*(1-Math.abs(dv1)/6)));
  if(!b.mounted||b.i1==null){
    return {stage:1,scr:b.scr1,dv1:dv1,sharp:sharp1,sharpNow:sharp1,
      a:null,real:false,bt:Infinity,bdist:null,dv:Infinity};
  }
  const a=b.i1-b.lens;
  const real=a>0&&a<b.F;
  const bt=real?a*b.F/(b.F-a):Infinity;
  const bdist=b.scr2-b.lens;
  const dv=real?bdist-bt:Infinity;
  const sharp=real?Math.max(0,Math.round(100*(1-Math.abs(dv)/6))):0;
  return {stage:2,scr:b.scr2,dv1:dv1,sharp:sharp,sharpNow:sharp,
    a:a,real:real,bt:bt,bdist:bdist,dv:dv,offBench:real&&(b.lens+bt>100)};
}
/* The shipped extraction, pure: it takes the learner's own
   recorded stage two runs, separates the counted runs from the
   excluded ones (no real image at that placement, or an unsharp
   image), averages repeated placements, and fits the line of
   theory, whose slope is exactly one, to the points of the
   reciprocal of b against the reciprocal of a: the fitted
   intercept is the mean of (1/b minus 1/a) over the points, and
   the magnitude of the focal length is the negative of its
   reciprocal, reported with its negative sign as a diverging
   focal length and compared with the accepted magnitude of the
   session. */
function ccvExtract(runs,F){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    const row={a:r.a,b:r.b,lp:r.lp,sp:r.sp,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.a]=map[r.a]||[]).push(r.b);});
  const as=Object.keys(map).map(Number).sort((x,y)=>x-y);
  const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
  const pts=as.map(a=>{const bb=mean(map[a]);return {a:a,b:bb,x:1/a,y:1/bb,d:1/bb-1/a};});
  const gates={counted:counted.length,distinct:as.length,need:LAB_CCV.RUNS,
    blur:excluded.some(r=>r.cause==="blur"),noimg:excluded.some(r=>r.cause==="noimg")};
  if(counted.length<LAB_CCV.RUNS||gates.distinct<LAB_CCV.RUNS||pts.length<2)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts,fAcc:F};
  const inter=mean(pts.map(p=>p.d));
  const fAbs=-1/inter,fExt=-fAbs;
  const err=Math.abs(fAbs-F)/F*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    slope:1,inter:inter,fAbs:fAbs,fExt:fExt,err:err,fAcc:F};
}
function ccvPerm(){const a=LAB_CCV.FSET.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function ccv2Smp(b){return b.samples[b.sampleIx];}
/* ---------- Exp 85 flagship scene: the same realistic optical
   bench family as experiment 83, in a 720 x 500 workspace. The
   illuminated object and the auxiliary convex lens are fixed;
   the learner drags the screen in stage one to fix I1 by his
   own recording, then taps the concave lens waiting on its
   stand to mount it on the rail, and drags it and the screen
   in stage two. The samples tray at the top left holds the
   three concave samples (their focal lengths are the unknown
   of the experiment, so the tray numbers them only). Image
   position and sharpness come from ccvState alone, the same
   virtual object formula the extraction uses. ---------- */
const CCV2={W:720,H:500,X0:40,PX:6.4,AXIS:208};
function ccv2X(cm){return CCV2.X0+cm*CCV2.PX;}
function ccv2SceneInner(b){
  const s=ccv2Smp(b),st=ccvState(s),AXIS=CCV2.AXIS;
  const sel=b.sel||"s";
  let ticks="";
  for(let cm=0;cm<=100;cm+=0.5){
    const x=ccv2X(cm),is5=Math.abs(cm/5-Math.round(cm/5))<1e-9,is1=Math.abs(cm-Math.round(cm))<1e-9;
    ticks+=`<line x1="${x.toFixed(1)}" y1="350" x2="${x.toFixed(1)}" y2="${is5?368:is1?362:357}" stroke="#5b6672" stroke-width="${is5?1.4:0.8}"/>`;
    if(is5)ticks+=`<text x="${x.toFixed(1)}" y="394" text-anchor="middle" font-size="10.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${cm}</text>`;
  }
  let trayRows="";
  for(let k=0;k<3;k++){
    const sm=b.samples[k],ry=48+k*28,fitted=k===b.sampleIx;
    const exS=ccvExtract(sm.runs,sm.F);
    const cnt=sm.runs.filter(r=>r.counted).length;
    const stat=fitted?T("قيد القياس الآن","IN USE NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):T("محسوبة ","COUNTED ")+cnt+"/4";
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="40" cy="${ry+13}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
      <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${k+1}</text>
      <path d="M 62 ${ry+3} C 67 ${ry+8} 67 ${ry+18} 62 ${ry+23} C 57 ${ry+18} 57 ${ry+8} 62 ${ry+3} Z" fill="url(#ccv2Glass)" stroke="#0e1114" stroke-width="1"/>
      <text x="78" y="${ry+17}" font-size="11" font-weight="700" fill="#e8eef4">${T("عدسة مقعرة","Concave lens")} ${k+1}</text>
      <text x="196" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  const ox=ccv2X(LAB_CCV.OBJ_X),cx=ccv2X(LAB_CCV.CVX_X),tipY=AXIS-56;
  const stage2=s.mounted&&s.i1!=null;
  const sx=ccv2X(stage2?s.scr2:s.scr1);
  const i1TrueX=ccv2X(LAB_CCV.I1);
  const sharpNow=st.sharp;
  const dvNow=stage2?st.dv:st.dv1;
  const sharpCol=stage2&&!st.real?"#d64545":Math.abs(dvNow)<=LAB_CCV.TOL?"#57c98a":Math.abs(dvNow)<=2?"#e0a83e":"#d64545";
  /* ----- rays, images, markers ----- */
  let rays="",imgOnScreen="",i1Mark="";
  if(!stage2){
    const blur=Math.min(5,Math.abs(st.dv1)*1.2);
    const spread=1+Math.min(1.2,Math.abs(st.dv1)*0.10),ph=Math.min(118,56*spread);
    rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${cx.toFixed(1)} ${tipY} L ${i1TrueX.toFixed(1)} ${AXIS+56}" stroke="#d64545" stroke-width="1.6" fill="none" opacity=".85"/>
          <path d="M ${ox.toFixed(1)} ${tipY} L ${i1TrueX.toFixed(1)} ${AXIS+56}" stroke="#2b8fd6" stroke-width="1.6" fill="none" opacity=".85"/>`;
    imgOnScreen=`<g filter="url(#ccv2Blur1)"><path d="M ${sx.toFixed(1)} ${(AXIS+ph).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+7} M ${(sx-5).toFixed(1)} ${(AXIS+15).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+5} L ${(sx+5).toFixed(1)} ${(AXIS+15).toFixed(1)}" stroke="#2b8fd6" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
      <defs><filter id="ccv2Blur1" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${blur.toFixed(1)}"/></filter></defs>`;
    i1Mark=`<line x1="${i1TrueX.toFixed(1)}" y1="118" x2="${i1TrueX.toFixed(1)}" y2="326" stroke="#2b8fd6" stroke-width="1.2" stroke-dasharray="4 3" opacity=".55"/>
      <text x="${i1TrueX.toFixed(1)}" y="110" text-anchor="middle" font-size="10" fill="#9fc3e8">I1</text>`;
  }else{
    const lx=ccv2X(s.lens),i1x=ccv2X(s.i1);
    const yAtLens=tipY+(AXIS+56-tipY)*(s.lens-LAB_CCV.CVX_X)/(LAB_CCV.I1-LAB_CCV.CVX_X);
    rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${cx.toFixed(1)} ${tipY} L ${lx.toFixed(1)} ${yAtLens.toFixed(1)}" stroke="#d64545" stroke-width="1.6" fill="none" opacity=".85"/>
          <path d="M ${ox.toFixed(1)} ${tipY} L ${lx.toFixed(1)} ${yAtLens.toFixed(1)}" stroke="#2b8fd6" stroke-width="1.6" fill="none" opacity=".55"/>`;
    if(st.real&&!st.offBench){
      const imgH=Math.min(118,56*st.bt/st.a),i2x=ccv2X(s.lens+st.bt),i2tipY=AXIS+imgH;
      rays+=`<path d="M ${lx.toFixed(1)} ${yAtLens.toFixed(1)} L ${i2x.toFixed(1)} ${i2tipY.toFixed(1)}" stroke="#d64545" stroke-width="1.6" fill="none" opacity=".85"/>`;
      const blur=Math.min(5,Math.abs(st.dv)*1.2);
      const spread=1+Math.min(1.2,Math.abs(st.dv)*0.10),ph=Math.min(126,imgH*spread);
      imgOnScreen=`<g filter="url(#ccv2Blur2)"><path d="M ${sx.toFixed(1)} ${(AXIS+ph).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+7} M ${(sx-5).toFixed(1)} ${(AXIS+15).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+5} L ${(sx+5).toFixed(1)} ${(AXIS+15).toFixed(1)}" stroke="#2b8fd6" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
        <defs><filter id="ccv2Blur2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${blur.toFixed(1)}"/></filter></defs>`;
    }else if(st.real&&st.offBench){
      rays+=`<path d="M ${lx.toFixed(1)} ${yAtLens.toFixed(1)} L 690 ${(yAtLens+30).toFixed(1)}" stroke="#d64545" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>`;
      imgOnScreen=`<ellipse cx="${sx.toFixed(1)}" cy="${AXIS}" rx="5" ry="30" fill="#e8a33d" opacity="0.20"/>`;
    }else{
      rays+=`<path d="M ${lx.toFixed(1)} ${yAtLens.toFixed(1)} L 690 ${Math.max(120,yAtLens-34).toFixed(1)}" stroke="#d64545" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>
             <path d="M ${lx.toFixed(1)} ${yAtLens.toFixed(1)} L ${i1x.toFixed(1)} ${AXIS+56}" stroke="#d64545" stroke-width="1" fill="none" stroke-dasharray="2 4" opacity=".55"/>`;
      imgOnScreen=`<ellipse cx="${sx.toFixed(1)}" cy="${AXIS}" rx="5" ry="30" fill="#e8a33d" opacity="0.20"/>`;
    }
    i1Mark=`<line x1="${i1x.toFixed(1)}" y1="118" x2="${i1x.toFixed(1)}" y2="326" stroke="#2b8fd6" stroke-width="1.2" stroke-dasharray="4 3" opacity=".7"/>
      <text x="${i1x.toFixed(1)}" y="110" text-anchor="middle" font-size="10" fill="#9fc3e8">I1 · ${ccvFmt(s.i1)} cm</text>`;
  }
  /* ----- the concave lens: on the rail, or waiting on its stand ----- */
  let ccvLensSVG="";
  if(stage2){
    const lx=ccv2X(s.lens);
    ccvLensSVG=`
   ${sel==="l"?`<rect x="${(lx-31).toFixed(1)}" y="118" width="62" height="216" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
   <g>
     <rect x="${(lx-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(lx-3).toFixed(1)}" y="272" width="6" height="36" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <path d="M ${lx.toFixed(1)} 146 C ${(lx+11).toFixed(1)} 168 ${(lx+11).toFixed(1)} 248 ${lx.toFixed(1)} 270 C ${(lx-11).toFixed(1)} 248 ${(lx-11).toFixed(1)} 168 ${lx.toFixed(1)} 146 Z" fill="url(#ccv2Glass)" stroke="#0e1114" stroke-width="1.6"/>
     <path d="M ${(lx-8).toFixed(1)} 138 L ${lx.toFixed(1)} 147 L ${(lx+8).toFixed(1)} 138" fill="none" stroke="#cfd8e0" stroke-width="2"/>
     <path d="M ${(lx-8).toFixed(1)} 278 L ${lx.toFixed(1)} 269 L ${(lx+8).toFixed(1)} 278" fill="none" stroke="#cfd8e0" stroke-width="2"/>
     <rect x="${(lx-50).toFixed(1)}" y="284" width="100" height="17" rx="4" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <text x="${lx.toFixed(1)}" y="296" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e8eef4">${T("عدسة مقعرة","CONCAVE LENS")} ${b.sampleIx+1}</text>
   </g>`;
  }else{
    const wx=632,ready=s.i1!=null;
    ccvLensSVG=`
   <g>
     <rect x="${wx-34}" y="404" width="68" height="10" rx="3" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width="1"/>
     <rect x="${wx-3}" y="330" width="6" height="76" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <path d="M ${wx} 252 C ${wx+10} 270 ${wx+10} 306 ${wx} 324 C ${wx-10} 306 ${wx-10} 270 ${wx} 252 Z" fill="url(#ccv2Glass)" stroke="#0e1114" stroke-width="1.5" ${ready?"":'opacity=".75"'}/>
     <path d="M ${wx-7} 245 L ${wx} 253 L ${wx+7} 245" fill="none" stroke="#cfd8e0" stroke-width="1.8"/>
     <path d="M ${wx-7} 331 L ${wx} 323 L ${wx+7} 331" fill="none" stroke="#cfd8e0" stroke-width="1.8"/>
     <text x="${wx}" y="224" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e8eef4">${T("العدسة المقعرة ","CONCAVE LENS ")}${b.sampleIx+1}</text>
     <text x="${wx}" y="238" text-anchor="middle" font-size="9" fill="${ready?"#7ee2a0":"#8b96a1"}">${ready?T("اضغط لتركيبها على المنصة","TAP TO MOUNT IT"):T("سجّل موضع I1 أولًا","RECORD I1 FIRST")}</text>
   </g>`;
  }
  const tag=(x,y,top,bot)=>`<g><rect x="${(x-40).toFixed(1)}" y="${y}" width="80" height="34" rx="6" fill="#14181d" stroke="#3c454f" stroke-width="1"/><text x="${x.toFixed(1)}" y="${y+14}" text-anchor="middle" font-size="9.5" fill="#9fb0bd">${top}</text><text x="${x.toFixed(1)}" y="${y+29}" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${bot}</text></g>`;
  return `
   <defs>
    <linearGradient id="ccv2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="ccv2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#78828d"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="ccv2Rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7784"/><stop offset=".35" stop-color="#454e59"/><stop offset="1" stop-color="#2c333c"/></linearGradient>
    <linearGradient id="ccv2Glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fc6de" stop-opacity=".55"/><stop offset=".5" stop-color="#dceef8" stop-opacity=".85"/><stop offset="1" stop-color="#9fc6de" stop-opacity=".55"/></linearGradient>
    <linearGradient id="ccv2Screen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe5ea"/><stop offset=".5" stop-color="#f4f7f9"/><stop offset="1" stop-color="#c9d2da"/></linearGradient>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#ccv2Bg)"/>
   <rect x="0" y="400" width="720" height="100" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="4" fill="#39414b"/>
   <ellipse cx="360" cy="352" rx="330" ry="7" fill="#000" opacity=".30"/>
   <g>
    <rect x="20" y="18" width="308" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="21" width="302" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="174" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${T("عينات العدسة المقعرة","CONCAVE LENS SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="496" y="18" width="204" height="64" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="508" y="38" font-size="10" font-weight="700" fill="#9fb0bd">${stage2?T("المرحلة الثانية: العدسة مركّبة","STAGE TWO: LENS MOUNTED"):s.i1!=null?T("I1 مثبّتة بقراءتك","I1 FIXED BY YOUR RECORDING"):T("المرحلة الأولى: تثبيت I1","STAGE ONE: FIXING I1")}</text>
    <text x="508" y="56" font-size="9.5" fill="#8b96a1">${s.i1!=null?("I1 = "+ccvFmt(s.i1)+" cm")+T(" · بعد العدسة المقعرة مجهول"," · the concave f is unknown"):T("العدسة المحدبة المساعدة: f = 10 cm عند 28 cm","Auxiliary convex: f = 10 cm at 28 cm")}</text>
    <text x="508" y="72" font-size="9.5" fill="#8b96a1">${stage2?T("a من العدسة إلى I1 · b منها إلى I2","a: lens to I1 · b: lens to I2"):T("حرّك الشاشة حتى تحتد الصورة الأولى ثم سجّلها","Sharpen I1 on the screen, then record it")}</text>
   </g>
   <g>
    <rect x="340" y="18" width="144" height="64" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="350" y="38" font-size="10" font-weight="700" fill="#9fb0bd">${T("حدة الصورة","SHARPNESS")}</text>
    <rect x="350" y="46" width="86" height="10" rx="5" fill="#171b20" stroke="#4a545f" stroke-width="1"/>
    <rect x="350" y="46" width="${(86*sharpNow/100).toFixed(1)}" height="10" rx="5" fill="${sharpCol}"/>
    <text x="442" y="55" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${sharpNow} %</text>
    <text x="350" y="74" font-size="9.5" fill="${stage2&&!st.real?"#e08a8a":"#8b96a1"}">${stage2&&!st.real?T("لا صورة حقيقية عند هذا الموضع","NO REAL IMAGE AT THIS PLACEMENT"):stage2?T("الصورة الثانية I2 على الشاشة","Second image I2 on the screen"):T("الصورة الأولى I1 على الشاشة","First image I1 on the screen")}</text>
   </g>
   <line x1="44" y1="${AXIS}" x2="676" y2="${AXIS}" stroke="#7d8894" stroke-width="1" stroke-dasharray="7 5" opacity=".6"/>
   ${rays}
   ${i1Mark}
   <g>
     <rect x="${(cx-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(cx-3).toFixed(1)}" y="272" width="6" height="36" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <path d="M ${cx.toFixed(1)} 146 C ${(cx-13).toFixed(1)} 168 ${(cx-13).toFixed(1)} 248 ${cx.toFixed(1)} 270 C ${(cx+13).toFixed(1)} 248 ${(cx+13).toFixed(1)} 168 ${cx.toFixed(1)} 146 Z" fill="url(#ccv2Glass)" stroke="#0e1114" stroke-width="1.6"/>
     <path d="M ${(cx-8).toFixed(1)} 138 L ${cx.toFixed(1)} 129 L ${(cx+8).toFixed(1)} 138" fill="none" stroke="#cfd8e0" stroke-width="2"/>
     <path d="M ${(cx-8).toFixed(1)} 278 L ${cx.toFixed(1)} 287 L ${(cx+8).toFixed(1)} 278" fill="none" stroke="#cfd8e0" stroke-width="2"/>
     <rect x="${(cx-56).toFixed(1)}" y="284" width="112" height="17" rx="4" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <text x="${cx.toFixed(1)}" y="296" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e8eef4">${T("محدبة مساعدة","AUX. CONVEX")} · f = ${LAB_CCV.FCVX} cm</text>
   </g>
   ${ccvLensSVG}
   <g>
     <rect x="${(ox-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(ox-3).toFixed(1)}" y="196" width="6" height="112" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <rect x="${(ox-13).toFixed(1)}" y="140" width="26" height="62" rx="4" fill="#20262d" stroke="#0e1114" stroke-width="1.1"/>
     <circle cx="${ox.toFixed(1)}" cy="171" r="13" fill="#f0b93e" opacity=".28"/>
     <path d="M ${ox.toFixed(1)} ${AXIS} L ${ox.toFixed(1)} ${tipY+7} M ${(ox-5.5).toFixed(1)} ${tipY+15} L ${ox.toFixed(1)} ${tipY+5} L ${(ox+5.5).toFixed(1)} ${tipY+15}" stroke="#f5b93f" stroke-width="3.6" fill="none" stroke-linecap="round"/>
     <circle cx="${ox.toFixed(1)}" cy="${tipY+24}" r="3.2" fill="#f5b93f"/>
   </g>
   ${sel==="s"?`<rect x="${(sx-31).toFixed(1)}" y="118" width="62" height="216" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:""}
   <g>
     <rect x="${(sx-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(sx-3).toFixed(1)}" y="280" width="6" height="28" fill="url(#ccv2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <rect x="${(sx-9).toFixed(1)}" y="138" width="18" height="146" rx="3" fill="url(#ccv2Screen)" stroke="#0e1114" stroke-width="1.4"/>
     ${imgOnScreen}
   </g>
   <rect x="32" y="326" width="656" height="20" rx="4" fill="url(#ccv2Rail)" stroke="#10131a" stroke-width="1.2"/>
   <rect x="32" y="350" width="656" height="28" fill="#313943" stroke="#10131a" stroke-width="1"/>
   ${ticks}
   ${tag(sx,410,T("الشاشة","SCREEN"),ccvFmt(stage2?s.scr2:s.scr1)+" cm")}
   ${stage2?tag(ccv2X(s.lens),452,T("العدسة المقعرة","CONCAVE LENS"),ccvFmt(s.lens)+" cm"):""}`;
}

/* ---------- Exp 85 bench builder ---------- */
function buildCcvBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one unknown focal length, one run list) into
     the samples shape: the old lens becomes the first sample
     and keeps its stage and its runs. */
  if(!Array.isArray(b.samples)){
    const F=ccvPerm();
    const keep=F.indexOf(b.F);if(keep>0){const t=F[0];F[0]=F[keep];F[keep]=t;}
    b.samples=F.map((f,i)=>i===0?{F:f,mounted:!!b.mounted,i1:(b.i1==null?null:b.i1),scr1:(b.scr1!=null?b.scr1:64),lens:(b.lens!=null?b.lens:36),scr2:(b.scr2!=null?b.scr2:84),runs:b.runs||[]}:{F:f,mounted:false,i1:null,scr1:64,lens:36,scr2:84,runs:[]});
    b.sampleIx=0;b.tblOpen=false;b.sel="s";
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ccvState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ccvScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المنصة البصرية: اسحب الشاشة بيدك، واضغط العدسة المقعرة المنتظرة لتركيبها، واستخدم الأسهم لتحريك القائم المحدد","The optical bench workspace: drag the screen by hand, tap the waiting concave lens to mount it, and use the arrow keys to move the selected upright")}"><svg id="ccv2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة بصرية واقعية لقياس البعد البؤري لعدسة مقعرة بطريقة الجسم التقديري: قضيب مدرج عليه جسم مضيء ثابت وعدسة محدبة مساعدة ثابتة بعدها البؤري 10 سنتيمترات وشاشة متحركة، وعدسة مقعرة تنتظر على حامل ثم تُركّب على القضيب، وصينية عليها ثلاث عينات","A realistic optical bench for measuring the focal length of a concave lens by the virtual object method: a graduated rail with a fixed illuminated object, a fixed auxiliary convex lens of focal length 10 centimetres and a movable screen, a concave lens waiting on a stand and then mounted on the rail, and a tray with three samples")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ccvTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ccvRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="ccvHint"></p>
   <div id="ccvTblPanel" style="display:none"></div>
   <div id="ccvData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ccvHint");
  const svg=q("#ccv2Svg");
  const smp=()=>ccv2Smp(b);
  const stage2=()=>{const s=smp();return s.mounted&&s.i1!=null;};
  const paintScene=()=>{if(svg)svg.innerHTML=ccv2SceneInner(b);};
  const paintState=()=>{
    const s=smp(),st=ccvState(s),ex=ccvExtract(s.runs,s.F);
    const done=b.samples.filter(sm2=>ccvExtract(sm2.runs,sm2.F).ok).length;
    const tb=q("#ccvTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+s.runs.length+")";
    const rb=q("#ccvRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):s.i1==null?T("تسجيل موضع I1","Record the position of I1"):stage2()?T("تسجيل القياس","Record the run"):T("ركّب العدسة المقعرة أولًا (اضغطها على حاملها)","Mount the concave lens first (tap it on its stand)");
    const stx=q("#ccvState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        /* Stage card, three short lines (Step / Recorded / Next),
           the batch standard of the optics perfection pass: text
           composition only, every value still read from the same
           state and extraction as before. The focal length of the
           sample stays unnamed, exactly as the bench keeps it. */
        let step85,rec85,nxt85;
        if(s.i1==null){
          step85=Math.abs(st.dv1)<=LAB_CCV.TOL?T("الخطوة: المرحلة الأولى: الصورة الأولى حادة ("+st.sharp+"٪)، اضغط «تسجيل موضع I1».","Step: stage one: the first image is sharp ("+st.sharp+"%), press Record the position of I1.")
            :T("الخطوة: المرحلة الأولى: طارد حدة الصورة الأولى بالشاشة (الحدة الآن "+st.sharp+"٪).","Step: stage one: chase the sharpness of the first image with the screen (sharpness now "+st.sharp+"%).");
          rec85=T("اتسجل: الصورة الأولى غير مثبّتة بعد · عينات مكتملة ","Recorded: the first image is not fixed yet · completed samples ")+done+"/3.";
          nxt85=T("ثبّت موضع I1 بقراءتك عند أقصى حدة للصورة.","Fix the position of I1 by your recording at the highest sharpness of the image.");
        }else if(!stage2()){
          step85=T("الخطوة: اضغط العدسة المقعرة "+(b.sampleIx+1)+" المنتظرة على حاملها لتركيبها على القضيب.","Step: tap concave lens "+(b.sampleIx+1)+" waiting on its stand to mount it on the rail.");
          rec85=T("اتسجل: I1 مثبّتة عند ","Recorded: I1 is fixed at ")+ccvFmt(s.i1)+" cm"+T(" · قياسات محسوبة 0 من 4 · عينات مكتملة "," · counted runs 0 of 4 · completed samples ")+done+"/3.";
          nxt85=T("ركّب العدسة لبدء المرحلة الثانية.","Mount the lens to begin stage two.");
        }else{
          step85=!st.real?T("الخطوة: المرحلة الثانية: لا صورة حقيقية عند هذا الموضع، اسحب العدسة أبعد عن I1 نحو العدسة المساعدة.","Step: stage two: no real image at this placement, drag the lens farther from I1 towards the auxiliary lens.")
            :Math.abs(st.dv)<=LAB_CCV.TOL?T("الخطوة: المرحلة الثانية: الصورة الثانية حادة ("+st.sharp+"٪)، اضغط «تسجيل القياس».","Step: stage two: the second image is sharp ("+st.sharp+"%), press Record the run.")
            :T("الخطوة: المرحلة الثانية: طارد حدة الصورة الثانية بالشاشة (الحدة الآن "+st.sharp+"٪).","Step: stage two: chase the sharpness of the second image with the screen (sharpness now "+st.sharp+"%).");
          rec85=T("اتسجل: I1 عند ","Recorded: I1 at ")+ccvFmt(s.i1)+" cm"+T(" · قياسات محسوبة "," · counted runs ")+ex.gates.counted+T(" من 4 عند "," of 4 at ")+ex.gates.distinct+T(" مواضع · عينات مكتملة "," placements · completed samples ")+done+"/3.";
          nxt85=ex.ok?T("افتح لوحة الرسم واضغط زر الإنهاء.","Open the graph panel and press the finish button.")
            :ex.gates.counted<4?T("سجّل قياسات حادة عند مواضع جديدة للعدسة.","Record sharp runs at new placements of the lens.")
            :T("غيّر موضع العدسة: أربعة مواضع مختلفة مطلوبة.","Change the placement of the lens: four different placements are required.");
        }
        stx.textContent=step85+"\n"+rec85+"\n"+T("اللي جاي: ","Next: ")+nxt85;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintCcvData(session);};
  session._ccvPaint=paintAll;
  const snap=v=>Math.round(v*2)/2;
  const setScr1=v=>{const s=smp();s.scr1=Math.max(LAB_CCV.SCR1[0],Math.min(LAB_CCV.SCR1[1],snap(v)));};
  const setScr2=v=>{const s=smp();s.scr2=Math.max(LAB_CCV.SCR2[0],Math.min(LAB_CCV.SCR2[1],snap(v)));};
  const setLens=v=>{const s=smp();s.lens=Math.max(LAB_CCV.LENS[0],Math.min(LAB_CCV.LENS[1],snap(v)));};
  const fitSample=ix=>{
    if(ix===b.sampleIx)return;
    b.sampleIx=ix;b.sel="s";
    paintAll();
    const s=smp(),cnt=s.runs.filter(r=>r.counted).length;
    hint.textContent=T("انتقلت إلى العينة "+(ix+1)+": عدسة مقعرة بعدها البؤري مجهول، مرحلتها وجدولها محفوظان كما تركتهما ("+(s.i1==null?"لم تُثبَّت صورتها الأولى بعد":s.mounted?"في مرحلتها الثانية، "+cnt+" قياسات محسوبة من 4":"صورتها الأولى مثبّتة عند "+ccvFmt(s.i1)+" cm والعدسة غير مركّبة بعد")+"). بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to sample "+(ix+1)+": a concave lens of unknown focal length, its stage and table preserved exactly as you left them ("+(s.i1==null?"its first image is not fixed yet":s.mounted?"in its stage two, "+cnt+" counted runs of 4":"its first image is fixed at "+ccvFmt(s.i1)+" cm and the lens is not mounted yet")+"). The data of the other samples are preserved exactly as they are and never mix.");
  };
  const mountLens=()=>{
    const s=smp();
    if(s.i1==null){hint.textContent=T("لا تُركَّب العدسة قبل تثبيت موضع الصورة الأولى: اسحب الشاشة بيدك حتى تحتد الصورة الأولى عليها ثم اضغط زر تسجيل موضع I1، وبعدها اضغط العدسة المنتظرة فتُركَّب.","The lens is not mounted before the position of the first image is fixed: drag the screen by hand until the first image on it sharpens, then press the button for recording the position of I1, and after that tap the waiting lens and it is mounted.");return;}
    if(s.mounted)return;
    s.mounted=true;b.sel="l";
    paintAll();
    hint.textContent=T("رُكّبت العدسة المقعرة "+(b.sampleIx+1)+" على القضيب عند "+ccvFmt(s.lens)+" cm، بين العدسة المساعدة والصورة الأولى I1 عند "+ccvFmt(s.i1)+" cm، فبعد الجسم التقديري a هو "+ccvFmt(s.i1-s.lens)+" cm. اسحب العدسة بيدك إلى الموضع الذي تريده، ثم اسحب الشاشة بيدك حتى تحتد الصورة الثانية I2 عليها، ثم اضغط زر تسجيل القياس.","Concave lens "+(b.sampleIx+1)+" is mounted on the rail at "+ccvFmt(s.lens)+" cm, between the auxiliary lens and the first image I1 at "+ccvFmt(s.i1)+" cm, so the virtual object distance a is "+ccvFmt(s.i1-s.lens)+" cm. Drag the lens by hand to the position you want, then drag the screen by hand until the second image I2 sharpens on it, then press the record button.");
  };
  session._ccvMount=mountLens;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ccvTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ccvTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     never drop a drag or its pointer capture. A tap on a tray
     sample or on the waiting lens acts at pointerdown itself.
     A drag is tracked by its pointer id and ends only at
     pointerup or pointercancel for that same id: a move that
     reports no button held never cancels it, for some input
     pipelines deliver held moves with the buttons bit unset,
     and cancelling there swallowed short drags whole (Round 7
     fix, the discipline the Kundt and resonance benches
     state). */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/CCV2.W,r.height/CCV2.H);
    const ox=(r.width-CCV2.W*sc)/2,oy=(r.height-CCV2.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),s=smp();
    if(p.x>=20&&p.x<=328&&p.y>=44&&p.y<=136){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-48)/28)));
      fitSample(row);
      return;
    }
    if(!stage2()&&p.x>=592&&p.x<=672&&p.y>=215&&p.y<=420){mountLens();return;}
    const sx=ccv2X(stage2()?s.scr2:s.scr1);
    /* Both carriages keep their grab offset (Round 5 drag audit). */
    if(Math.abs(p.x-sx)<=31&&p.y>=118&&p.y<=334){drag={role:"s",pid:e.pointerId,off:p.x-sx};b.sel="s";}
    else if(stage2()&&Math.abs(p.x-ccv2X(s.lens))<=31&&p.y>=118&&p.y<=334){drag={role:"l",pid:e.pointerId,off:p.x-ccv2X(s.lens)};b.sel="l";}
    else return;
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
    paintScene();
  });
  /* The drag math, factored out so the release point can be run
     through it at pointerup, before the drag ends. */
  const applyDrag=p=>{
    const s=smp();
    const cm=(p.x-drag.off-CCV2.X0)/CCV2.PX;
    if(drag.role==="l")setLens(cm);
    else if(stage2())setScr2(cm);else setScr1(cm);
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.pid)return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag||(e&&e.pointerId!==undefined&&e.pointerId!==drag.pid))return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#ccvScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const d=e.key==="ArrowRight"?0.5:e.key==="ArrowLeft"?-0.5:0;
    if(!d)return;
    e.preventDefault();
    const s=smp();
    if(b.sel==="l"&&stage2())setLens(s.lens+d);
    else if(stage2())setScr2(s.scr2+d);
    else setScr1(s.scr1+d);
    paintAll();
  });
  const recordStage1=()=>{
    const s=smp(),st=ccvState(s);
    if(Math.abs(st.dv1)>LAB_CCV.TOL){
      hint.textContent=T("رفض زر التسجيل تثبيت موضع الصورة الأولى: الشاشة واقفة عند "+ccvFmt(s.scr1)+" cm والصورة عليها غير حادة، فهي بعيدة عن موضع الصورة الحقيقي بمقدار "+Math.abs(st.dv1).toFixed(1)+" cm، وتثبيت I1 من موضع خاطئ يزيح كل قياسات المرحلة الثانية معًا. اسحب الشاشة بيدك ببطء ذهابًا وإيابًا حتى تبلغ حدة الصورة الأولى أقصاها وتستقر حادة، ثم اضغط الزر من جديد.","The record button refused to fix the position of the first image: the screen stands at "+ccvFmt(s.scr1)+" cm and the image on it is not sharp, for it is away from the true position of the image by "+Math.abs(st.dv1).toFixed(1)+" cm, and fixing I1 from a wrong position shifts all the runs of stage two together. Drag the screen by hand slowly back and forth until the sharpness of the first image is at its highest and it settles sharp, then press the button again.");
      return;
    }
    s.i1=s.scr1;b.sel="s";
    paintAll();
    hint.textContent=T("ثبّتّ موضع الصورة الأولى I1 عند "+ccvFmt(s.i1)+" cm، وهو موضع وقوف الشاشة الذي سجلته أنت بصورة حادة، وظهرت علامته المتقطعة على المنصة. الآن اضغط العدسة المقعرة "+(b.sampleIx+1)+" المنتظرة على حاملها بجوار المنصة فتُركَّب على القضيب، وتبدأ مرحلة قياس أثرها.","You fixed the position of the first image I1 at "+ccvFmt(s.i1)+" cm, the standing position of the screen that you recorded with a sharp image, and its dashed marker appeared on the bench. Now tap concave lens "+(b.sampleIx+1)+" waiting on its stand beside the bench and it is mounted on the rail, and the stage of measuring its effect begins.");
  };
  const recordRun=()=>{
    const s=smp();
    if(s.runs.length>=LAB_CCV.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه العينة (16): أكمل من قسم الرسم والاستخراج بالأسفل، أو احذف قياسًا من جدولها، أو امسح قياساتها ومرحلتها وابدأ من جديد.","You reached the maximum number of runs of this sample (16): continue from the graph and extraction section below, or delete a run from its table, or clear its runs and its stage and start afresh.");return;}
    const st=ccvState(s);
    let cause=null;
    if(!st.real)cause="noimg";
    else if(Math.abs(st.dv)>LAB_CCV.TOL)cause="blur";
    const run={a:st.a,b:st.bdist,lens:s.lens,scr:s.scr2,counted:!cause,cause:cause};
    s.runs.push(run);
    if(cause==="noimg")hint.textContent=T("سجّلت القياس "+s.runs.length+" للعينة "+(b.sampleIx+1)+"، لكنه مستبعد من الاستخراج: عند موضع العدسة هذا ("+ccvFmt(s.lens)+" cm) لا تتكون صورة حقيقية أصلًا، فالعدسة أقرب إلى الصورة الأولى I1 من بؤرتها المجهولة، فالأشعة الداخلة إليها وهي تتجمع نحو I1 تخرج منها متفرقة ولا تلتقي في أي نقطة، فالصورة الثانية تقديرية على جهة الجسم ولا تُلتقط بشاشة مهما حرّكتها. المطلوب: اسحب العدسة بيدك أبعد عن I1 (نحو العدسة المساعدة) حتى تتكون صورة حقيقية، ثم طارد حدتها بالشاشة وسجّل من جديد.","You recorded run "+s.runs.length+" for sample "+(b.sampleIx+1)+", but it is excluded from the extraction: at this position of the lens ("+ccvFmt(s.lens)+" cm) no real image forms at all, for the lens is nearer to the first image I1 than its unknown focus, so the rays entering it while gathering towards I1 emerge from it diverging and never meet at any point, and the second image is virtual on the side of the object and cannot be caught by a screen however you move it. What is required: drag the lens by hand farther from I1 (towards the auxiliary lens) until a real image forms, then chase its sharpness with the screen and record afresh.");
    else if(cause==="blur")hint.textContent=T("سجّلت القياس "+s.runs.length+" للعينة "+(b.sampleIx+1)+"، لكنه مستبعد من الاستخراج: كانت الصورة الثانية على الشاشة غير حادة، فالشاشة واقفة بعيدًا عن موضع الصورة الحقيقي بمقدار "+Math.abs(st.dv).toFixed(1)+" cm، وما تحمله عندئذ بقعة ضبابية لا صورة، فبعد الصورة المسجل منها خاطئ ويزيح نقطة الرسم عن الخط ذي الميل الواحد. المطلوب: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا حتى تبلغ حدة الصورة الثانية أقصاها وتستقر حادة، ثم سجّل من جديد.","You recorded run "+s.runs.length+" for sample "+(b.sampleIx+1)+", but it is excluded from the extraction: the second image on the screen was not sharp, for the screen stands away from the true image position by "+Math.abs(st.dv).toFixed(1)+" cm, and what it carries then is a blurred patch, not an image, so the image distance recorded from it is wrong and shifts the plotted point off the line of slope one. What is required: drag the screen by your hand slowly back and forth until the sharpness of the second image is at its highest and it settles sharp, then record afresh.");
    else hint.textContent=T("سجّلت القياس "+s.runs.length+" للعينة "+(b.sampleIx+1)+": العدسة عند "+ccvFmt(s.lens)+" cm فبعد الجسم التقديري "+ccvFmt(st.a)+" cm، والشاشة عند "+ccvFmt(s.scr2)+" cm فبعد الصورة "+ccvFmt(st.bdist)+" cm، فيعطي مقلوبان "+(1/st.a).toFixed(4)+" و"+(1/st.bdist).toFixed(4)+" cm⁻¹، وهو محسوب في الاستخراج. اسحب العدسة بيدك إلى موضع جديد وكرر ملاحقة الحدة.","You recorded run "+s.runs.length+" for sample "+(b.sampleIx+1)+": the lens is at "+ccvFmt(s.lens)+" cm, so the virtual object distance is "+ccvFmt(st.a)+" cm, and the screen is at "+ccvFmt(s.scr2)+" cm, so the image distance is "+ccvFmt(st.bdist)+" cm, giving reciprocals of "+(1/st.a).toFixed(4)+" and "+(1/st.bdist).toFixed(4)+" per cm, and it counts in the extraction. Drag the lens by hand to a new position and repeat the chasing of the sharpness.");
    paintAll();
  };
  q("#ccvRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const s=smp();
    if(s.i1==null){recordStage1();return;}
    if(!s.mounted){mountLens();return;}
    recordRun();
  };
  paintAll();
}

/* ---------- Exp 85 readings table, graph and extraction ---------- */
function paintCcvData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ccvTblPanel"),pD=stage.querySelector("#ccvData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const s=ccv2Smp(b);
  const ex=ccvExtract(s.runs,s.F);
  const g=ex.gates;
  const causeTxt=c=>c==="blur"?T("مستبعد: الصورة الثانية غير حادة، الشاشة بعيدة عن موضع الصورة الحقيقي","Excluded: the second image not sharp, the screen away from the true image position")
    :c==="noimg"?T("مستبعد: لا صورة حقيقية عند موضع العدسة هذا، فالأشعة تفرقت بعد العدسة","Excluded: no real image at this lens position, for the rays diverged after the lens")
    :T("محسوب","Counted");
  const gateLine=T("بوابات العينة ","Gates of sample ")+(b.sampleIx+1)+T(": قياسات محسوبة "," : counted runs ")+AR(g.counted)+T(" عند مواضع مختلفة للعدسة عددها "," at distinct lens positions numbering ")+AR(g.distinct)+(ex.ok?" ✓":"")
    +(g.blur?T("، ويوجد قياس مستبعد لعدم حدة الصورة الثانية"," , and there is a run excluded for lack of sharpness of the second image"):"")
    +(g.noimg?T("، ويوجد قياس مستبعد لعدم تكون صورة حقيقية عند موضعه"," , and there is a run excluded because no real image formed at its position"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول العينة ","Table of sample ")}${b.sampleIx+1}${T(": عدسة مقعرة بعدها البؤري مجهول، "," : a concave lens of unknown focal length, ")}${s.i1==null?T("ولم تُثبَّت صورتها الأولى بعد، فلا قياسات مرحلة ثانية لها بعد.","and its first image is not fixed yet, so it has no stage two runs yet."):T("وموضع صورتها الأولى I1 مثبّت بقراءتك عند ","and the position of its first image I1 is fixed by your recording at ")}${s.i1==null?"":`<b dir="ltr">${ccvFmt(s.i1)} cm</b>`}${s.i1==null?"":T(". بعد الجسم التقديري a هو الفرق بين موضع I1 وموضع العدسة، وبعد الصورة b هو الفرق بين موضع الشاشة وموضع العدسة، وكلاهما من مواضع الوقوف نفسها على مسطرة مدرجة بنصف سنتيمتر. القياس المحسوب في الاستخراج هو ما سُجّل بصورة ثانية حقيقية وحادة (الشاشة ضمن نصف سنتيمتر من موضع الصورة الحقيقي)، والمطلوب للعينة 4 قياسات محسوبة عند أربعة مواضع مختلفة للعدسة على الأقل، وبحد أقصى 16 قياسًا في جدولها.",". The virtual object distance a is the difference between the position of I1 and the position of the lens, and the image distance b is the difference between the position of the screen and the position of the lens, both from the standing positions themselves on a ruler graduated in half centimetres. A run counts in the extraction when it was recorded with a real, sharp second image (the screen within half a centimetre of the true image position), and the sample requires 4 counted runs at at least four different lens positions, and at most 16 runs in its table.")}</p>`;
  if(s.runs.length){
    th+=`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("موضع العدسة (cm)","Lens position (cm)")}</th><th>${T("بعد الجسم التقديري a (cm)","Virtual object distance a (cm)")}</th><th>${T("بعد الصورة b (cm)","Image distance b (cm)")}</th><th>${T("مقلوب بعد الجسم 1/a (cm⁻¹)","Reciprocal object distance 1/a (cm⁻¹)")}</th><th>${T("مقلوب بعد الصورة 1/b (cm⁻¹)","Reciprocal image distance 1/b (cm⁻¹)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${s.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${ccvFmt(r.lens)}</td><td dir="ltr">${ccvFmt(r.a)}</td><td dir="ltr">${ccvFmt(r.b)}</td><td dir="ltr">${(1/r.a).toFixed(4)}</td><td dir="ltr">${(1/r.b).toFixed(4)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delccv="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table></div>`;
  }else if(s.i1!=null){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات مرحلة ثانية بعد لهذه العينة: ركّب العدسة بالضغط عليها على حاملها، واسحبها بيدك إلى موضع بين العدسة المساعدة وI1، واسحب الشاشة بيدك حتى تحتد الصورة الثانية، ثم اضغط «تسجيل القياس».","No stage two runs yet for this sample: mount the lens by tapping it on its stand, drag it by hand to a position between the auxiliary lens and I1, drag the screen by hand until the second image sharpens, then press «Record the run».")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if((s.runs.length||s.i1!=null)&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="ccvClearSmp" style="margin-top:8px;min-height:44px">${T("مسح قياسات هذه العينة ومرحلتها والبدء من جديد","Clear the runs and the stage of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delccv]").forEach(bt=>bt.onclick=()=>{s.runs.splice(+bt.dataset.delccv,1);if(session._ccvPaint)session._ccvPaint();});
  const clr=pT.querySelector("#ccvClearSmp");
  if(clr)clr.onclick=()=>{s.runs=[];s.i1=null;s.mounted=false;s.scr1=64;s.lens=36;s.scr2=84;if(session._ccvPaint)session._ccvPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العدسة المقعرة ","The concave lens ")}${b.sampleIx+1}${T(" : البعد البؤري مجهول ويُستخرج من قياساتك"," : the focal length is unknown and is extracted from your measurements")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit={slope:1,inter:ex.inter};
    out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.y})),{prefix:"cvG",aria:T("رسم مقلوب بعد الصورة ضد مقلوب بعد الجسم التقديري من قياساتك","Graph of the reciprocal of the image distance against the reciprocal of the virtual object distance from your measurements"),xTitle:T("مقلوب بعد الجسم التقديري 1/a (cm⁻¹)","Reciprocal virtual object distance 1/a (cm⁻¹)"),yTitle:T("مقلوب بعد الصورة 1/b (cm⁻¹)","Reciprocal image distance 1/b (cm⁻¹)"),xMin:0,yMin:0,fit:fit,xFmt:v=>v.toFixed(3),yFmt:v=>v.toFixed(3)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت، والخط مرسوم بالميل الذي تفرضه المعادلة نفسها، الواحد الصحيح، مارًا بمتوسط إزاحات نقاطك، فتقاطعه مع محور مقلوب بعد الصورة هو مقلوب البعد البؤري السالب.","Every point is a counted run from your own measurements, and the line is drawn with the slope the equation itself imposes, exactly one, passing through the mean of the offsets of your points, so its intercept on the reciprocal image axis is the reciprocal of the negative focal length.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("استخراج هذه العينة يفتح بعد 4 قياسات محسوبة عند أربعة مواضع مختلفة للعدسة على الأقل: قياساتها المحسوبة الآن ","The extraction of this sample opens after 4 counted runs at at least four different lens positions: its counted runs now are ")}${AR(g.counted)}${T(" عند مواضع مختلفة عددها "," at distinct positions numbering ")}${AR(g.distinct)}${s.i1==null?T(". ولم تُثبَّت صورتها الأولى بعد: اسحب الشاشة بيدك في المرحلة الأولى حتى تحتد الصورة الأولى ثم سجّل موضعها، وبعدها ركّب العدسة وابدأ القياس.",". And its first image is not fixed yet: drag the screen by hand in stage one until the first image sharpens, then record its position, and after that mount the lens and begin measuring."):T(". أكمل قياساتها بصورة ثانية حقيقية وحادة حتى تكتمل.",". Complete its runs with a real, sharp second image until they are complete.")}</p>`;
    if(g.blur){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كانت الصورة الثانية على الشاشة غير حادة وقت التسجيل، فالشاشة الواقفة بعيدًا عن موضع الصورة الحقيقي بأكثر من نصف سنتيمتر لا تحمل صورة مقلوبة واضحة بل بقعة ضبابية ممتدة، وموضعها عندئذ ليس بعد الصورة، فتسجيله يدخل بعد صورة خاطئًا يزيح النقطة عن الخط ذي الميل الواحد ويكذب التقاطع. المطلوب بالضبط: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا على القضيب وأنت تراقب شريط الحدة والصورة عليها حتى تبلغ الحدة أقصاها، ثم سجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: the second image on the screen was not sharp at the moment of recording, for a screen standing more than half a centimetre away from the true image position carries no clear inverted image but a spread blurred patch, and its position then is not the image distance, so recording it enters a wrong image distance that shifts the point off the line of slope one and falsifies the intercept. Exactly what is required: drag the screen by your hand slowly back and forth along the rail while watching the sharpness bar and the image on it until the sharpness is at its highest, then record.")}</p>`;
    }
    if(g.noimg){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: عند موضع العدسة المسجل كانت العدسة أقرب إلى الصورة الأولى I1 من بؤرتها، فالأشعة التي كانت تتجمع نحو I1 دخلت عدسة مفرّقة أقوى من تجمعها فخرجت متفرقة، والمتفرق لا يلتقي في نقطة بعده أبدًا، فلا صورة حقيقية على الشاشة مهما حرّكتها على القضيب كله، والصورة الثانية عندئذ تقديرية على جهة الجسم نفسه والشاشة لا تلتقط إلا الصور الحقيقية. المطلوب بالضبط: اسحب العدسة بيدك على القضيب أبعد عن I1، أي نحو العدسة المساعدة، حتى تصبح المسافة بينها وبين I1 أكبر من بعدها البؤري، فتتكون صورة حقيقية أبعد من I1، ثم طارد حدتها بالشاشة وسجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: at the recorded lens position the lens was nearer to the first image I1 than its focus, so the rays that were gathering towards I1 entered a diverging lens stronger than their gathering and emerged diverging, and diverging rays never meet at a point beyond it, so there is no real image on the screen however you move it along the whole rail, and the second image then is virtual on the same side as the object, and a screen catches only real images. Exactly what is required: drag the lens by your hand along the rail farther from I1, that is towards the auxiliary lens, until the distance between it and I1 exceeds its focal length, so a real image forms beyond I1, then chase its sharpness with the screen and record.")}</p>`;
    }
  }else{
    let rows="";
    ex.pts.forEach((p,pi)=>{
      rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": بعد الجسم التقديري "," : virtual object distance ")}${ccvFmt(p.a)} cm${T(" وبعد الصورة "," and image distance ")}${ccvFmt(p.b)} cm${T(" من قياساتك، فإزاحتها عن الخط هي"," from your measurements, so its offset from the line is")}</span><b dir="ltr">1/b − 1/a = ${(p.y-p.x).toFixed(4)} cm⁻¹</b></div>`;
    });
    out+=`<div class="lab-extract">
     ${rows}
     <div class="lab-xrow"><span>${T("ميل الخط ثابت بالمعادلة نفسها: معادلة العدسة الرقيقة للجسم التقديري 1/f تساوي 1/b ناقص 1/a تعني أن 1/b يساوي 1/a زائد ثابت، فالميل واحد صحيح لا يُقدَّر من البيانات","The slope of the line is fixed by the equation itself: the thin lens equation for a virtual object, 1 over f equals 1 over b minus 1 over a, means that 1 over b equals 1 over a plus a constant, so the slope is exactly one and is not estimated from the data")}</span><b dir="ltr">slope = 1</b></div>
     <div class="lab-xrow"><span>${T("التقاطع مع محور مقلوب بعد الصورة: متوسط إزاحات قياساتك المحسوبة، وهو مقلوب البعد البؤري، وسالب لأن العدسة مفرّقة","The intercept on the reciprocal image axis: the mean of the offsets of your counted runs, which is the reciprocal of the focal length, and negative because the lens is diverging")}</span><b dir="ltr">1/f = ${ex.inter.toFixed(4)} cm⁻¹</b></div>
     <div class="lab-xrow"><span>${T("البعد البؤري المستخرج: سالب مقلوب التقاطع، والإشارة السالبة هي توقيع العدسة المقعرة باصطلاح الإشارات","The extracted focal length: the negative reciprocal of the intercept, and the negative sign is the signature of a concave lens by the sign convention")}</span><b dir="ltr">f = ${ex.fExt.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("القيمة المطلقة للبعد البؤري المستخرج، وهي ما تقيسه عينك على المنصة","The absolute value of the extracted focal length, which is what your eye measures on the bench")}</span><b dir="ltr">|f| = ${Math.abs(ex.fExt).toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ بعدك البؤري المستخرج عن القيمة المقبولة للعينة","The percentage error of your extracted focal length against the accepted value of the sample")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>`;
  }
  /* ----- samples progress and the finish ----- */
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=ccvExtract(s2.runs,s2.F),c2=s2.runs.filter(r=>r.counted).length;
    return T("العينة ","Sample ")+(i2+1)+": "+(e2.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2.fExt.toFixed(2)+" cm"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":s2.i1==null?T("لم تبدأ بعد","not started yet"):T("محسوبة ","counted ")+c2+"/4");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  if(ex.ok){
    const errPct=ex.err;
    const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
    out+=`<button class="btn primary block" id="ccvFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#ccvFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows85=s.runs.filter(r=>r.counted).map(r=>[r.a,r.b]);window.LAB_REPORT={n:85,rows:rows85,cols:{a:["بعد الجسم التقديري (cm)","Virtual object distance (cm)"],b:["بعد الصورة (cm)","Image distance (cm)"]},meta:{runs:rows85.length,fExt:+ex.fExt.toFixed(2),accepted:-s.F,i1:s.i1},graph:{pts:rows85},result:{sym:"f",value:+ex.fExt.toFixed(2),unit:"cm",accepted:-s.F,errPct:errPct}};}catch(e){}
      const explain=T(
        "قست بعدًا بؤريًا لا تستطيع أي شاشة أن تراه وحده: ثبّتّ بيدك موضع الصورة الأولى التي تصنعها العدسة المساعدة وحدها عند "+ccvFmt(s.i1)+" cm، ثم ركّبت العدسة المقعرة "+(b.sampleIx+1)+" بين العدسة المساعدة وتلك الصورة، فصارت الصورة الأولى جسمًا تقديريًا لها، وسحبت العدسة والشاشة بيدك وطاردت حدة الصورة الثانية حتى بنيت جدول بعد الجسم التقديري وبعد الصورة من قياساتك، ورسمت مقلوب بعد الصورة ضد مقلوب بعد الجسم التقديري فخرج خط مستقيم ميله الواحد الصحيح كما تفرضه المعادلة، وتقاطعه مع محور مقلوب بعد الصورة هو مقلوب البعد البؤري، فجاء بعد عينتك البؤري المستخرج "+ex.fExt.toFixed(2)+" cm ضد المقبول "+(-s.F).toFixed(1)+" cm بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: العدسة المقعرة تُقاس بأثرها لا بصورتها، فهي لا تصنع صورة حقيقية وحدها أبدًا، لكنها تزحزح صورة حقيقية قائمة بمقدار يفضح بعدها البؤري، والإشارة السالبة في النتيجة ليست خطأ بل توقيع العدسة المفرّقة باصطلاح الإشارات.",
        "You measured a focal length that no screen can see on its own: you fixed by hand the position of the first image, formed by the auxiliary lens alone, at "+ccvFmt(s.i1)+" cm, then mounted concave lens "+(b.sampleIx+1)+" between the auxiliary lens and that image, so the first image became a virtual object for it, and you dragged the lens and the screen by hand and chased the sharpness of the second image until you had built a table of virtual object distance and image distance from your measurements, plotting the reciprocal of the image distance against the reciprocal of the virtual object distance to obtain a straight line of slope exactly one, as the equation imposes, whose intercept on the reciprocal image axis is the reciprocal of the focal length, so the extracted focal length of your sample came out as "+ex.fExt.toFixed(2)+" cm against the accepted "+(-s.F).toFixed(1)+" cm, with an error of "+ex.err.toFixed(2)+" percent. The lesson: a concave lens is measured by its effect, not by its image, for it never forms a real image alone, but it shifts an existing real image by an amount that betrays its focal length, and the negative sign in the result is no mistake but the signature of a diverging lens by the sign convention.");
      completeExp(session.exp,score,explain);
      if(session._ccvPaint)session._ccvPaint();
    };
    return;
  }
  pD.innerHTML=out;
}

/* ---------- Exp 85 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[85]=buildCcvBench;
window.ORB_LAB_85={meta:{id:85,engine:"1.0"},
  mount:function(session){return buildCcvBench(session);},
  paintData:function(session){return paintCcvData(session);},
  extract:ccvExtract,state:ccvState,scene:ccv2SceneInner,CCV:LAB_CCV};
