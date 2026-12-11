/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 83 (focal length of a
   convex lens and a concave mirror). This file is the bench code that
   used to live inline in index.html, MOVED here unchanged (same
   generators, gate band, tolerances, scoring, extraction and
   samples) and loaded on demand by the small loader in index.html
   the first time a learner enters Experiment 83; it is cached by
   the browser after that first load.

   Registration: loading this file registers the bench with the
   platform exactly as the inline code did
   (LAB_BENCH_BUILDERS[83] = buildFocBench) and publishes
   window.ORB_LAB_83 = { meta: { id: 83, engine: "1.0" }, mount,
   paintData, extract, state, FOC } for the loader and for tests.

   Shared optics primitives stay in index.html on purpose: the
   thin-lens true-image function (focVTrue), the scene geometry
   (FOC2, foc2X) and the half-centimetre formatter (focFmt) are
   also called directly by Experiment 84's bench, which must keep
   working before Experiment 83 is ever opened, so they remain
   monolith globals and this module simply uses them at run time,
   exactly as the inline code did. Everything else the bench
   needs from the platform (T, AR, ri, mean-free helpers,
   completeExp, LAB_REPORT, the session object) is likewise read
   at run time from the same globals as before.
   ===================================================================== */
"use strict";
/* ---------- Exp 83 constants and the thin lens / mirror physics ---------- */
const LAB_FOC={
  FSET:[10,12,15],        /* generatable nominal focal lengths, cm, for each element */
  TOL:0.5,                /* sharpness tolerance, cm: a screen parked within this of the true image position shows a sharp image and its run counts */
  GRID:0.5,               /* ruler step of the object and screen positions, cm */
  RUNS:6,                 /* stated counted runs per element the extraction needs */
  MAXRUNS:26,             /* most runs one sample table holds */
  SPREAD:1.6,             /* required ratio of the largest to the smallest counted object distance of an element */
  LENS_X:50,              /* position of the convex lens on the bench ruler, cm */
  MIR_X:92,               /* position of the concave mirror on the bench ruler, cm */
  LOBJ:[8,46],LSCR:[54,97],   /* lens mode: object and screen position ranges on the ruler, cm */
  MOBJ:[44,88],MSCR:[44,89]   /* mirror mode: object and screen position ranges on the ruler, cm */
  /* Generation audit over the full generatable space, run at
     build time against the shipped extractor below: the space
     crosses every generatable focal length (10, 12 and 15 cm)
     for each element with fixed object distance sets from a
     dense half centimetre sweep down to sparse three centimetre
     steps, and with four hundred thousand random sessions at
     arbitrary half centimetre object positions on each element.
     A perfect learner (object beyond the focal length, screen
     parked at the ruler step nearest the true image position,
     positions typed exactly as read) extracts a focal length
     whose worst error over the whole gated space is 0.84
     percent, far inside the standing 3.5 percent rule, for the
     lens and the mirror alike; and even a learner who parks the
     screen at the far edge of the stated sharpness tolerance in
     one fixed direction stays within 1.21 percent. The gates
     that keep the fit honest are the ones stated on the bench:
     at least six counted runs at six distinct object distances,
     the largest object distance at least 1.6 times the
     smallest, and at least one counted run with the object at
     or inside twice the focal length, which anchors the line
     of reciprocals far from the intercept. A screen parked
     farther than the tolerance from the true image position
     shows a blurred image, and recording it would enter a
     wrong image distance, so the gate excludes the run and
     names the blur; and an object placed inside the focal
     length forms no real image at all, its rays diverging to a
     virtual image on the object side, so the gate excludes the
     run and names that cause too. */
};
function focGenF(){return LAB_FOC.FSET[ri(0,LAB_FOC.FSET.length-1)];}
/* The live state of the element currently mounted on the bench:
   its nominal focal length, the object and screen positions, the
   object and image distances they make, the true image distance,
   the signed defocus of the screen and the sharpness percent the
   scene indicator shows. */
function focState(b){
  const el=b.mode;
  const smp=el==="lens"?b.sL[b.ixL]:b.sM[b.ixM];
  const f=smp?smp.f:12;
  const obj=el==="lens"?b.objL:b.objM,scr=el==="lens"?b.scrL:b.scrM;
  const ex=el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X;
  const u=Math.abs(obj-ex),v=Math.abs(scr-ex);
  const vt=focVTrue(f,u),real=isFinite(vt);
  const dv=real?v-vt:Infinity;
  const sharp=real?Math.max(0,Math.round(100*(1-Math.abs(dv)/6))):0;
  return {el:el,f:f,obj:obj,scr:scr,ex:ex,u:u,v:v,vt:vt,real:real,dv:dv,sharp:sharp};
}
/* The shipped extraction, pure, for ONE element: it takes the
   learner's own recorded runs of that element, separates the
   counted runs from the excluded ones (screen too far from the
   true image position, so the image was blurred; or object
   inside the focal length, so no real image existed), averages
   repeated object distances, fits the straight line of 1/v
   against 1/u by least squares, and reads the focal length off
   BOTH intercepts: the intercept on the 1/v axis is 1/f itself
   (the case of an object at infinity), and the intercept on
   the 1/u axis is also 1/f (the case of an image at infinity),
   so the extracted focal length is the mean of the two
   reciprocal intercepts, compared with the stated nominal focal
   length of the element. With at least six counted runs at six
   distinct object distances, a spread of at least 1.6 between
   the largest and smallest object distance, and at least one
   counted run at or inside twice the focal length, it returns
   the error; otherwise it refuses and lists the unmet gates. */
function focExtract(runs,f,el){
  const counted=[],excluded=[];
  runs.forEach(r=>{
    if(r.el!==el)return;
    const row={u:r.u,v:r.v,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const map={};
  counted.forEach(r=>{(map[r.u]=map[r.u]||[]).push(r.v);});
  const us=Object.keys(map).map(Number).sort((a,b)=>a-b);
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
  const pts=us.map(u=>{const v=mean(map[u]);return {u:u,v:v,x:1/u,y:1/v};});
  const gates={counted:counted.length,distinct:us.length,need:LAB_FOC.RUNS,
    spread:us.length>=2&&us[us.length-1]>=LAB_FOC.SPREAD*us[0],
    anchor:us.some(u=>u<=2*f),
    blur:excluded.some(r=>r.cause==="blur"),inside:excluded.some(r=>r.cause==="inside")};
  if(counted.length<LAB_FOC.RUNS||gates.distinct<LAB_FOC.RUNS||!gates.spread||!gates.anchor||pts.length<2)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  const n=pts.length,mx=mean(pts.map(p=>p.x)),my=mean(pts.map(p=>p.y));
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=(p.x-mx)*(p.x-mx);sxy+=(p.x-mx)*(p.y-my);});
  const slope=sxy/sxx,inter=my-slope*mx;
  const fY=1/inter,fX=-slope/inter,fExt=(fY+fX)/2;
  const err=Math.abs(fExt-f)/f*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    slope:slope,inter:inter,xInter:-inter/slope,fY:fY,fX:fX,fExt:fExt,err:err,fNom:f};
}
/* ---------- Exp 83 flagship scene: a realistic optical bench
   in a 720 x 500 workspace. One graduated rail (0 to 100 cm,
   half centimetre steps) carries three sliding uprights: the
   illuminated arrow object, the mounted optical element (a
   convex lens or a concave mirror on its holder) and the
   ground-glass screen. The samples tray at the top left holds
   the three samples of the mounted element kind, each labelled
   with its stated nominal focal length; the corner panel at
   the top right holds the other element, and tapping it swaps
   the mounted element. Image position and sharpness come from
   focState alone, the same lens and mirror formula the
   extraction uses, at full precision; positions snap to the
   ruler step of half a centimetre, exactly the resolution the
   learner reads off the drawn ruler. ---------- */
function foc2Smp(b,el){return el==="lens"?b.sL[b.ixL]:b.sM[b.ixM];}
function foc2Ix(b,el){return el==="lens"?b.ixL:b.ixM;}
function foc2Samples(b,el){return el==="lens"?b.sL:b.sM;}
function foc2SceneInner(b){
  const st=focState(b),el=b.mode,AXIS=FOC2.AXIS;
  const smp=foc2Smp(b,el),samples=foc2Samples(b,el),ix=foc2Ix(b,el);
  const other=el==="lens"?"mirror":"lens";
  const ox=foc2X(st.obj),sx=foc2X(st.scr),ex=foc2X(st.ex);
  const sel=b.sel||"o";
  /* ----- ruler: ticks every half centimetre, numbers every 5 ----- */
  let ticks="";
  for(let cm=0;cm<=100;cm+=0.5){
    const x=foc2X(cm),is5=Math.abs(cm/5-Math.round(cm/5))<1e-9,is1=Math.abs(cm-Math.round(cm))<1e-9;
    ticks+=`<line x1="${x.toFixed(1)}" y1="350" x2="${x.toFixed(1)}" y2="${is5?368:is1?362:357}" stroke="#5b6672" stroke-width="${is5?1.4:0.8}"/>`;
    if(is5)ticks+=`<text x="${x.toFixed(1)}" y="394" text-anchor="middle" font-size="10.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${cm}</text>`;
  }
  /* ----- samples tray (top left) ----- */
  const elNameS=el==="lens"?T("عينات العدسة المحدبة","CONVEX LENS SAMPLES"):T("عينات المرآة المقعرة","CONCAVE MIRROR SAMPLES");
  let trayRows="";
  for(let s=0;s<3;s++){
    const sm=samples[s],ry=48+s*28,fitted=s===ix;
    const exS=focExtract(sm.runs,sm.f,el);
    const cnt=sm.runs.filter(r=>r.counted).length;
    const stat=fitted?T("مركّبة الآن","FITTED NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):T("محسوبة ","COUNTED ")+cnt+"/6";
    const glyph=el==="lens"
      ?`<path d="M 62 ${ry+3} C 57 ${ry+8} 57 ${ry+18} 62 ${ry+23} C 67 ${ry+18} 67 ${ry+8} 62 ${ry+3} Z" fill="url(#foc2Glass)" stroke="#0e1114" stroke-width="1"/>`
      :`<path d="M 66 ${ry+3} A 26 26 0 0 0 66 ${ry+23}" fill="none" stroke="#d7dee6" stroke-width="3"/><path d="M 66 ${ry+3} A 26 26 0 0 0 66 ${ry+23} L 69 ${ry+13} Z" fill="url(#foc2Steel)" opacity=".55"/>`;
    trayRows+=`
    <g opacity="${fitted?0.45:1}">
      <circle cx="40" cy="${ry+13}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
      <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
      ${glyph}
      <text x="78" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4" dir="ltr">f = ${sm.f} cm</text>
      <text x="140" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1"}">${stat}</text>
    </g>`;
  }
  /* ----- rays and the image on the screen ----- */
  const tipY=AXIS-56;
  const blur=st.real?Math.min(5,Math.abs(st.dv)*1.2):0;
  let rays="",imgOnScreen="",virt="";
  if(st.real){
    const imgH=Math.max(8,Math.min(118,56*st.vt/st.u));
    const imgX=el==="lens"?foc2X(st.ex+st.vt):foc2X(st.ex-st.vt);
    const imgTipY=AXIS+imgH;
    if(el==="lens"){
      rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}" stroke="#d64545" stroke-width="1.6" fill="none" opacity=".85"/>
            <path d="M ${ox.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}" stroke="#2b8fd6" stroke-width="1.6" fill="none" opacity=".85"/>`;
    }else{
      rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}" stroke="#d64545" stroke-width="1.6" fill="none" opacity=".85"/>
            <path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS+16} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}" stroke="#2b8fd6" stroke-width="1.6" fill="none" opacity=".85"/>`;
    }
    const spread=1+Math.min(1.2,Math.abs(st.dv)*0.10),ph=Math.min(126,imgH*spread);
    imgOnScreen=`<g filter="url(#foc2Blur)"><path d="M ${sx.toFixed(1)} ${(AXIS+ph).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+7} M ${(sx-5).toFixed(1)} ${(AXIS+15).toFixed(1)} L ${sx.toFixed(1)} ${AXIS+5} L ${(sx+5).toFixed(1)} ${(AXIS+15).toFixed(1)}" stroke="#2b8fd6" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;
  }else{
    const vv=st.f*st.u/(st.f-st.u);
    if(el==="lens"){
      rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L 690 ${tipY-26}" stroke="#d64545" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>
            <path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS} L 690 ${AXIS+44}" stroke="#2b8fd6" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>`;
      const vx=foc2X(st.ex-vv);
      if(vx>44)virt=`<path d="M ${vx.toFixed(1)} ${AXIS} L ${vx.toFixed(1)} ${tipY+6} M ${(vx-5).toFixed(1)} ${tipY+14} L ${vx.toFixed(1)} ${tipY+4} L ${(vx+5).toFixed(1)} ${tipY+14}" stroke="#e8a33d" stroke-width="2.4" fill="none" stroke-dasharray="4 3" opacity=".75"/>`;
    }else{
      rays=`<path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${ox.toFixed(1)} ${tipY-30}" stroke="#d64545" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>
            <path d="M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS} L ${ox.toFixed(1)} ${AXIS+34}" stroke="#2b8fd6" stroke-width="1.5" fill="none" stroke-dasharray="5 4" opacity=".8"/>`;
    }
    imgOnScreen=`<ellipse cx="${sx.toFixed(1)}" cy="${AXIS}" rx="5" ry="30" fill="#e8a33d" opacity="0.20"/>`;
  }
  /* ----- the mounted element ----- */
  let elShape="",fMarks="";
  if(el==="lens"){
    elShape=`<path d="M ${ex.toFixed(1)} 146 C ${(ex-13).toFixed(1)} 168 ${(ex-13).toFixed(1)} 248 ${ex.toFixed(1)} 270 C ${(ex+13).toFixed(1)} 248 ${(ex+13).toFixed(1)} 168 ${ex.toFixed(1)} 146 Z" fill="url(#foc2Glass)" stroke="#0e1114" stroke-width="1.6"/>
      <path d="M ${(ex-8).toFixed(1)} 138 L ${ex.toFixed(1)} 129 L ${(ex+8).toFixed(1)} 138" fill="none" stroke="#cfd8e0" stroke-width="2"/>
      <path d="M ${(ex-8).toFixed(1)} 278 L ${ex.toFixed(1)} 287 L ${(ex+8).toFixed(1)} 278" fill="none" stroke="#cfd8e0" stroke-width="2"/>
      <rect x="${(ex-17).toFixed(1)}" y="150" width="6" height="18" rx="2" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>
      <rect x="${(ex+11).toFixed(1)}" y="150" width="6" height="18" rx="2" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>
      <rect x="${(ex-17).toFixed(1)}" y="248" width="6" height="18" rx="2" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>
      <rect x="${(ex+11).toFixed(1)}" y="248" width="6" height="18" rx="2" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>`;
    const fx1=foc2X(st.ex-st.f),fx2=foc2X(st.ex+st.f);
    fMarks=`<line x1="${fx1.toFixed(1)}" y1="${AXIS-6}" x2="${fx1.toFixed(1)}" y2="${AXIS+6}" stroke="#d64545" stroke-width="2"/><line x1="${fx2.toFixed(1)}" y1="${AXIS-6}" x2="${fx2.toFixed(1)}" y2="${AXIS+6}" stroke="#d64545" stroke-width="2"/>
      <text x="${fx1.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" fill="#e08a8a">F</text><text x="${fx2.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" fill="#e08a8a">F</text>`;
  }else{
    let hatch="";
    for(let k=0;k<6;k++){const hy=158+k*20;hatch+=`<line x1="${(ex+9).toFixed(1)}" y1="${hy}" x2="${(ex+17).toFixed(1)}" y2="${hy-7}" stroke="#8b96a1" stroke-width="1.4"/>`;}
    elShape=`<path d="M ${ex.toFixed(1)} 148 A 150 150 0 0 0 ${ex.toFixed(1)} 268 L ${(ex+7).toFixed(1)} 262 A 138 138 0 0 1 ${(ex+7).toFixed(1)} 154 Z" fill="url(#foc2Mirror)" stroke="#0e1114" stroke-width="1.4"/>${hatch}`;
    const fx=foc2X(st.ex-st.f),cxm=foc2X(st.ex-2*st.f);
    fMarks=`<line x1="${fx.toFixed(1)}" y1="${AXIS-6}" x2="${fx.toFixed(1)}" y2="${AXIS+6}" stroke="#d64545" stroke-width="2"/><line x1="${cxm.toFixed(1)}" y1="${AXIS-6}" x2="${cxm.toFixed(1)}" y2="${AXIS+6}" stroke="#2b8fd6" stroke-width="2"/>
      <text x="${fx.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" fill="#e08a8a">F</text><text x="${cxm.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" fill="#9fc3e8">C</text>`;
  }
  const sharpCol=!st.real?"#d64545":Math.abs(st.dv)<=LAB_FOC.TOL?"#57c98a":Math.abs(st.dv)<=2?"#e0a83e":"#d64545";
  const hl=(cx)=>sel===cx?`<rect x="${(cx==="o"?ox:sx)-31}" y="118" width="62" height="216" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`:"";
  const otherGlyph=other==="lens"
    ?`<path d="M 630 44 C 622 62 622 96 630 114 C 638 96 638 62 630 44 Z" fill="url(#foc2Glass)" stroke="#0e1114" stroke-width="1.2"/>`
    :`<path d="M 638 44 A 74 74 0 0 0 638 114" fill="none" stroke="#d7dee6" stroke-width="4"/><path d="M 638 44 A 74 74 0 0 0 638 114 L 642 79 Z" fill="url(#foc2Steel)" opacity=".5"/>`;
  const tag=(x,y,top,bot)=>`<g><rect x="${(x-40).toFixed(1)}" y="${y}" width="80" height="34" rx="6" fill="#14181d" stroke="#3c454f" stroke-width="1"/><text x="${x.toFixed(1)}" y="${y+14}" text-anchor="middle" font-size="9.5" fill="#9fb0bd">${top}</text><text x="${x.toFixed(1)}" y="${y+29}" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${bot}</text></g>`;
  return `
   <defs>
    <linearGradient id="foc2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#1a1e24"/></linearGradient>
    <linearGradient id="foc2Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#78828d"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="foc2Rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7784"/><stop offset=".35" stop-color="#454e59"/><stop offset="1" stop-color="#2c333c"/></linearGradient>
    <linearGradient id="foc2Glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fc6de" stop-opacity=".55"/><stop offset=".5" stop-color="#dceef8" stop-opacity=".85"/><stop offset="1" stop-color="#9fc6de" stop-opacity=".55"/></linearGradient>
    <linearGradient id="foc2Mirror" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#9fb2c2"/></linearGradient>
    <linearGradient id="foc2Screen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe5ea"/><stop offset=".5" stop-color="#f4f7f9"/><stop offset="1" stop-color="#c9d2da"/></linearGradient>
    <filter id="foc2Blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${blur.toFixed(1)}"/></filter>
   </defs>
   <rect x="0" y="0" width="720" height="500" fill="url(#foc2Bg)"/>
   <rect x="0" y="400" width="720" height="100" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="4" fill="#39414b"/>
   <ellipse cx="360" cy="352" rx="330" ry="7" fill="#000" opacity=".30"/>
   <g>
    <rect x="20" y="18" width="308" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="23" y="21" width="302" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="174" y="38" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${elNameS}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="552" y="18" width="148" height="120" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="555" y="21" width="142" height="114" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    ${otherGlyph}
    <text x="626" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${other==="lens"?T("اضغط لتركيب العدسة المحدبة","TAP FOR THE CONVEX LENS"):T("اضغط لتركيب المرآة المقعرة","TAP FOR THE CONCAVE MIRROR")}</text>
   </g>
   <g>
    <rect x="340" y="18" width="200" height="64" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <text x="352" y="38" font-size="10" font-weight="700" fill="#9fb0bd">${T("حدة الصورة على الشاشة","IMAGE SHARPNESS")}</text>
    <rect x="352" y="46" width="130" height="10" rx="5" fill="#171b20" stroke="#4a545f" stroke-width="1"/>
    <rect x="352" y="46" width="${(130*(st.real?st.sharp:0)/100).toFixed(1)}" height="10" rx="5" fill="${sharpCol}"/>
    <text x="490" y="55" font-size="12" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${st.real?st.sharp+" %":"0 %"}</text>
    <text x="352" y="74" font-size="9.5" fill="${st.real?"#8b96a1":"#e08a8a"}">${st.real?(el==="lens"?T("العدسة المحدبة","Convex lens"):T("المرآة المقعرة","Concave mirror"))+" · f = "+st.f+" cm":T("لا صورة حقيقية: الجسم داخل البؤرة","NO REAL IMAGE: OBJECT INSIDE THE FOCUS")}</text>
   </g>
   <line x1="44" y1="${AXIS}" x2="676" y2="${AXIS}" stroke="#7d8894" stroke-width="1" stroke-dasharray="7 5" opacity=".6"/>
   ${rays}
   ${virt}
   ${fMarks}
   <g>
     <rect x="${(ex-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(ex-3).toFixed(1)}" y="272" width="6" height="36" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>
     ${elShape}
     <rect x="${(ex-52).toFixed(1)}" y="284" width="104" height="17" rx="4" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
     <text x="${ex.toFixed(1)}" y="296" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e8eef4">${el==="lens"?T("عدسة محدبة","CONVEX LENS"):T("مرآة مقعرة","CONCAVE MIRROR")} · f = ${st.f} cm</text>
   </g>
   ${hl("o")}
   <g>
     <rect x="${(ox-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(ox-3).toFixed(1)}" y="196" width="6" height="112" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <rect x="${(ox-13).toFixed(1)}" y="140" width="26" height="62" rx="4" fill="#20262d" stroke="#0e1114" stroke-width="1.1"/>
     <circle cx="${ox.toFixed(1)}" cy="171" r="13" fill="#f0b93e" opacity=".28"/>
     <path d="M ${ox.toFixed(1)} ${AXIS} L ${ox.toFixed(1)} ${tipY+7} M ${(ox-5.5).toFixed(1)} ${tipY+15} L ${ox.toFixed(1)} ${tipY+5} L ${(ox+5.5).toFixed(1)} ${tipY+15}" stroke="#f5b93f" stroke-width="3.6" fill="none" stroke-linecap="round"/>
     <circle cx="${ox.toFixed(1)}" cy="${tipY+24}" r="3.2" fill="#f5b93f"/>
   </g>
   ${hl("s")}
   <g>
     <rect x="${(sx-19).toFixed(1)}" y="306" width="38" height="26" rx="4" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width="1.1"/>
     <rect x="${(sx-3).toFixed(1)}" y="280" width="6" height="28" fill="url(#foc2Steel)" stroke="#0e1114" stroke-width=".8"/>
     <rect x="${(sx-9).toFixed(1)}" y="138" width="18" height="146" rx="3" fill="url(#foc2Screen)" stroke="#0e1114" stroke-width="1.4"/>
     <rect x="${(sx-9).toFixed(1)}" y="138" width="18" height="146" rx="3" fill="none" stroke="#ffffff" stroke-opacity=".35"/>
     ${imgOnScreen}
   </g>
   <rect x="32" y="326" width="656" height="20" rx="4" fill="url(#foc2Rail)" stroke="#10131a" stroke-width="1.2"/>
   <rect x="32" y="350" width="656" height="28" fill="#313943" stroke="#10131a" stroke-width="1"/>
   ${ticks}
   ${tag(ox,410,T("الجسم","OBJECT"),focFmt(st.obj)+" cm")}
   ${tag(sx,452,T("الشاشة","SCREEN"),focFmt(st.scr)+" cm")}`;
}
/* ---------- Exp 83 bench builder ---------- */
function buildFocBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one focal length per element, one shared run
     list) into the samples shape: the old focal lengths become
     the first sample of each element and keep their runs. */
  if(!Array.isArray(b.sL)){
    const mk=(f,runs)=>{const arr=LAB_FOC.FSET.filter(x=>x!==f).map(x=>({f:x,runs:[]}));arr.unshift({f:(f||12),runs:runs||[]});return arr;};
    const old=b.runs||[];
    b.sL=mk(b.fL,old.filter(r=>r.el==="lens"));
    b.sM=mk(b.fM,old.filter(r=>r.el==="mirror"));
    b.ixL=0;b.ixM=0;if(!b.mode)b.mode="lens";
    if(b.objL==null)b.objL=30;if(b.scrL==null)b.scrL=80;
    if(b.objM==null)b.objM=62;if(b.scrM==null)b.scrM=62;
    b.tblOpen=false;b.sel="o";
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="focState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="focScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المنصة البصرية: اسحب الجسم والشاشة بيدك، واضغط العينات على الصينية لتركيبها، واستخدم الأسهم لتحريك القائم المحدد","The optical bench workspace: drag the object and the screen by hand, tap the samples on the tray to fit them, and use the arrow keys to move the selected upright")}"><svg id="foc2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة بصرية واقعية: قضيب مدرج من 0 إلى 100 سنتيمتر عليه قائم جسم مضيء على شكل سهم وقائم عنصر بصري (عدسة محدبة أو مرآة مقعرة) وقائم شاشة زجاج مصنفر، وصينية عليها ثلاث عينات من العنصر المركب ولوحة لتبديل العنصر","A realistic optical bench: a rail graduated from 0 to 100 centimetres carrying an illuminated arrow object upright, an optical element upright (a convex lens or a concave mirror) and a ground glass screen upright, a tray with three samples of the mounted element and a panel for swapping the element")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="focTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="focRec" style="flex:1;min-height:52px">${T("تسجيل القياس","Record the run")}</button>
   </div>
   <p class="small lab-hint" id="focHint"></p>
   <div id="focTblPanel" style="display:none"></div>
   <div id="focData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#focHint");
  const svg=q("#foc2Svg");
  const ranges=()=>b.mode==="lens"?{o: LAB_FOC.LOBJ,s: LAB_FOC.LSCR}:{o: LAB_FOC.MOBJ,s: LAB_FOC.MSCR};
  const getObj=()=>b.mode==="lens"?b.objL:b.objM;
  const getScr=()=>b.mode==="lens"?b.scrL:b.scrM;
  const setObjRaw=v=>{if(b.mode==="lens")b.objL=v;else b.objM=v;};
  const setScrRaw=v=>{if(b.mode==="lens")b.scrL=v;else b.scrM=v;};
  /* Perf pass (Exp 83 drag path): the key of everything the
     scene and the state line draw from the standing positions.
     A drag frame whose key matches the last painted key changes
     nothing on screen, so its repaint is skipped entirely. */
  let focLastKey="";
  const paintKey=()=>b.mode+"|"+getObj()+"|"+getScr()+"|"+b.sel+"|"+foc2Ix(b,b.mode);
  const paintScene=()=>{if(svg){svg.innerHTML=foc2SceneInner(b);focLastKey=paintKey();}};
  const paintState=()=>{
    const st=focState(b),smp=foc2Smp(b,b.mode);
    const ex=focExtract(smp.runs,smp.f,b.mode);
    const exL=focExtract(b.sL[b.ixL].runs,b.sL[b.ixL].f,"lens"),exM=focExtract(b.sM[b.ixM].runs,b.sM[b.ixM].f,"mirror");
    const doneL=b.sL.filter(s=>focExtract(s.runs,s.f,"lens").ok).length,doneM=b.sM.filter(s=>focExtract(s.runs,s.f,"mirror").ok).length;
    const tb=q("#focTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.runs.length+")";
    const stx=q("#focState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const inTol83=st.real&&Math.abs(st.dv)<=LAB_FOC.TOL;
        const step83=!st.real?T("الخطوة: الجسم داخل البؤرة، اسحبه إلى ما وراء "+st.f+" cm.","Step: the object is inside the focus, drag it beyond "+st.f+" cm.")
          :inTol83?T("الخطوة: الصورة حادة ("+st.sharp+"٪)، اضغط «تسجيل القياس».","Step: the image is sharp ("+st.sharp+"%), press Record the run.")
          :T("الخطوة: طارد حدة الصورة بالشاشة (الحدة الآن "+st.sharp+"٪).","Step: chase the sharpness with the screen (sharpness now "+st.sharp+"%).");
        const rec83=T("اتسجل: ","Recorded: ")+ex.gates.counted+T(" من 6 قياسات محسوبة لعينة "," of 6 counted runs for ")+(b.mode==="lens"?T("العدسة","the lens"):T("المرآة","the mirror"))+" "+(foc2Ix(b,b.mode)+1)+" (f = "+st.f+" cm)"+T(" · عينات مكتملة: عدسات "," · completed samples: lenses ")+doneL+"/3"+T("، مرايا "," , mirrors ")+doneM+"/3.";
        const nxt83=(ex.ok&&exL.ok&&exM.ok)?T("افتح لوحة الرسم واضغط زر الإنهاء.","Open the graph panel and press the finish button.")
          :ex.ok?T("بدّل العنصر وكرّر مع عينته المركّبة.","Swap the element and repeat with its fitted sample.")
          :ex.gates.counted<6?T("سجّل قياسات حادة عند أبعاد جسم جديدة.","Record sharp runs at new object distances.")
          :!ex.gates.spread?T("وسّع مدى الأبعاد: أكبر بعد 1.6 مرة أصغرها على الأقل.","Widen the spread: the largest distance at least 1.6 times the smallest.")
          :T("أضف قياسًا قريبًا لا يتجاوز ضعف البعد البؤري.","Add a near run not exceeding twice the focal length.");
        stx.textContent=step83+"\n"+rec83+"\n"+T("اللي جاي: ","Next: ")+nxt83;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintFocData(session);};
  session._focPaint=paintAll;
  const snap=v=>Math.round(v*2)/2;
  const setObj=v=>{const rg=ranges();const nv=Math.max(rg.o[0],Math.min(rg.o[1],snap(v)));const ch=nv!==getObj();setObjRaw(nv);return ch;};
  const setScr=v=>{const rg=ranges();const nv=Math.max(rg.s[0],Math.min(rg.s[1],snap(v)));const ch=nv!==getScr();setScrRaw(nv);return ch;};
  const fitSample=(el,ix)=>{
    if(el!==b.mode){b.mode=el;}
    if(el==="lens")b.ixL=ix;else b.ixM=ix;
    paintAll();
    const sm=foc2Smp(b,el),cnt=sm.runs.filter(r=>r.counted).length;
    hint.textContent=T("رُكّبت "+(el==="lens"?"عينة العدسة المحدبة ":"عينة المرآة المقعرة ")+(ix+1)+" (بعدها البؤري الاسمي "+sm.f+" cm) على المنصة: الجدول والرسم والاستخراج المعروضة الآن هي بياناتها هي ("+sm.runs.length+" قياسات مسجلة لها، "+cnt+" منها محسوبة). بيانات العينات الأخرى محفوظة كما هي.","Sample "+(ix+1)+" of "+(el==="lens"?"the convex lens":"the concave mirror")+" (its nominal focal length "+sm.f+" cm) is now fitted on the bench: the table, graph and extraction shown now are its own ("+sm.runs.length+" runs recorded for it, "+cnt+" of them counted). The data of the other samples are kept exactly as they are.");
  };
  const swapElement=()=>{
    const el=b.mode==="lens"?"mirror":"lens";
    b.mode=el;b.sel="o";
    paintAll();
    const sm=foc2Smp(b,el);
    hint.textContent=T("بُدّل العنصر المركّب على المنصة إلى "+(el==="lens"?"العدسة المحدبة":"المرآة المقعرة")+"، والعينة المركّبة منها هي العينة "+(foc2Ix(b,el)+1)+" ببعد بؤري اسمي "+sm.f+" cm عند الموضع "+(el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X)+" cm. "+(el==="mirror"?"تذكّر: الجسم والشاشة كلاهما أمام المرآة، فالشاشة بين الجسم والمرآة لا خلفها.":"تذكّر: الشاشة على الجهة الأخرى من العدسة مقابل الجسم."),"The element mounted on the bench was swapped to "+(el==="lens"?"the convex lens":"the concave mirror")+", and its fitted sample is sample "+(foc2Ix(b,el)+1)+" of nominal focal length "+sm.f+" cm at the position "+(el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X)+" cm. "+(el==="mirror"?"Remember: the object and the screen are both in front of the mirror, so the screen is between the object and the mirror, never behind it.":"Remember: the screen is on the other side of the lens, opposite the object."));
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#focTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#focTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A tap on a tray sample or on the
     swap panel acts at pointerdown itself. Drag state is
     cleared on pointerup, on pointercancel, and whenever a
     move arrives with no button held. */
  let drag=null,rafPend=false,focRafId=0;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;focRafId=requestAnimationFrame(()=>{rafPend=false;if(paintKey()===focLastKey)return;paintScene();paintState();});};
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
      if(row!==foc2Ix(b,b.mode))fitSample(b.mode,row);
      return;
    }
    if(p.x>=552&&p.x<=700&&p.y>=18&&p.y<=138){swapElement();return;}
    const st=focState(b);
    const oxp=foc2X(st.obj),sxp=foc2X(st.scr);
    /* Both carriages keep their grab offset (Round 5 drag audit):
       the hit band is 31 units wide around the standing position,
       and an off-centre grab used to snap the carriage on the
       first move. */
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
  const dragTo=p=>{
    const cm=(p.x-drag.off-FOC2.X0)/FOC2.PX;
    return drag.role==="o"?setObj(cm):setScr(cm);
  };
  const applyDrag=p=>{if(dragTo(p))paintSoon();};
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    /* The release point is applied directly (no scheduled frame),
       any pending drag frame is cancelled, and the full repaint
       below lands the final state immediately and exactly. */
    if(e&&e.type==="pointerup")dragTo(svgPt(e));
    if(rafPend){cancelAnimationFrame(focRafId);rafPend=false;}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#focScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const d=e.key==="ArrowRight"?0.5:e.key==="ArrowLeft"?-0.5:0;
    if(!d)return;
    e.preventDefault();
    const moved=b.sel==="s"?setScr(getScr()+d):setObj(getObj()+d);
    if(moved)paintSoon();
  });
  q("#focRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const smp=foc2Smp(b,b.mode);
    if(smp.runs.length>=LAB_FOC.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى لقياسات هذه العينة (26): أكمل من قسم الرسم والاستخراج بالأسفل، أو احذف قياسًا من جدولها، أو امسح قياساتها وابدأ من جديد.","You reached the maximum number of runs of this sample (26): continue from the graph and extraction section below, or delete a run from its table, or clear its runs and start afresh.");return;}
    const st=focState(b);
    let cause=null;
    if(!st.real)cause="inside";
    else if(Math.abs(st.dv)>LAB_FOC.TOL)cause="blur";
    const run={el:b.mode,u:st.u,v:st.v,counted:!cause,cause:cause};
    smp.runs.push(run);
    const elName=b.mode==="lens"?T("العدسة","the lens"):T("المرآة","the mirror");
    const smName=T("العينة ","sample ")+(foc2Ix(b,b.mode)+1);
    if(cause==="inside")hint.textContent=T("سجّلت القياس "+smp.runs.length+" لعنصر "+elName+" "+smName+"، لكنه مستبعد من الاستخراج: كان الجسم داخل البعد البؤري (بعد الجسم "+focFmt(st.u)+" cm أصغر من البعد البؤري الاسمي "+st.f+" cm)، فالأشعة الخارجة من العنصر متباعدة ولا تتجمع في صورة حقيقية على الشاشة في أي موضع لها، والصورة تقديرية على جهة الجسم نفسه لا تُلتقط بشاشة. المطلوب: اسحب الجسم بيدك إلى ما وراء البؤرة (بعد أكبر من "+st.f+" cm) ثم طارد الحدة بالشاشة وسجّل من جديد.","You recorded run "+smp.runs.length+" for "+elName+" "+smName+", but it is excluded from the extraction: the object was inside the focal length (object distance "+focFmt(st.u)+" cm is smaller than the nominal focal length "+st.f+" cm), so the rays emerging from the element diverge and never gather into a real image on the screen at any position of it, and the image is virtual on the same side as the object and cannot be caught by a screen. What is required: drag the object by your hand beyond the focus (a distance greater than "+st.f+" cm), then chase the sharpness with the screen and record afresh.");
    else if(cause==="blur")hint.textContent=T("سجّلت القياس "+smp.runs.length+" لعنصر "+elName+" "+smName+"، لكنه مستبعد من الاستخراج: كانت الصورة على الشاشة غير حادة، فالشاشة واقفة بعيدًا عن موضع الصورة الحقيقي بمقدار "+Math.abs(st.dv).toFixed(1)+" cm، وما تحمله عندئذ بقعة ضبابية لا صورة، فبعد الصورة المسجل منها خاطئ ويكذب خط المقلوبات. المطلوب: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا حتى يبلغ شريط الحدة أقصاه وتستقر الصورة حادة، ثم سجّل من جديد.","You recorded run "+smp.runs.length+" for "+elName+" "+smName+", but it is excluded from the extraction: the image on the screen was not sharp, for the screen stands away from the true image position by "+Math.abs(st.dv).toFixed(1)+" cm, and what it carries then is a blurred patch, not an image, so the image distance recorded from it is wrong and falsifies the reciprocal line. What is required: drag the screen by your hand slowly back and forth until the sharpness bar is at its highest and the image settles sharp, then record afresh.");
    else hint.textContent=T("سجّلت القياس "+smp.runs.length+" لعنصر "+elName+" "+smName+": بعد الجسم "+focFmt(st.u)+" cm وبعد الصورة "+focFmt(st.v)+" cm من موضعي الوقوف، فيعطي مقلوبان "+(1/st.u).toFixed(4)+" و"+(1/st.v).toFixed(4)+" cm⁻¹، وهو محسوب في الاستخراج. اسحب الجسم بيدك إلى موضع جديد وكرر ملاحقة الحدة.","You recorded run "+smp.runs.length+" for "+elName+" "+smName+": the object distance is "+focFmt(st.u)+" cm and the image distance "+focFmt(st.v)+" cm from the standing positions, giving reciprocals of "+(1/st.u).toFixed(4)+" and "+(1/st.v).toFixed(4)+" per cm, and it counts in the extraction. Drag the object by your hand to a new position and repeat the chasing of the sharpness.");
    paintAll();
  };
  paintAll();
}
/* ---------- Exp 83 readings table, graph and extraction ---------- */
function paintFocData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#focTblPanel"),pD=stage.querySelector("#focData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.sL))return;
  const el=b.mode,smp=foc2Smp(b,el),ix=foc2Ix(b,el);
  const ex=focExtract(smp.runs,smp.f,el);
  const elName=e=>e==="lens"?T("العدسة المحدبة","The convex lens"):T("المرآة المقعرة","The concave mirror");
  const causeTxt=c=>c==="blur"?T("مستبعد: الصورة غير حادة، الشاشة بعيدة عن موضع الصورة الحقيقي","Excluded: image not sharp, the screen away from the true image position")
    :c==="inside"?T("مستبعد: الجسم داخل البعد البؤري فلا صورة حقيقية على الشاشة","Excluded: object inside the focal length, so no real image on the screen")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات ","Gates of ")+elName(el)+T("، العينة "," , sample ")+(ix+1)+T(": قياسات محسوبة "," : counted runs ")+AR(g.counted)+T(" عند أبعاد جسم مختلفة عددها "," at distinct object distances numbering ")+AR(g.distinct)+(ex.ok?" ✓":"")
    +(g.counted>=6&&!g.spread?T("، وينقصها انتشار كاف: أكبر بعد جسم يجب أن يكون 1.6 مرة أصغرها على الأقل"," , and it lacks enough spread: the largest object distance must be at least 1.6 times the smallest"):"")
    +(g.counted>=6&&!g.anchor?T("، وينقصها قياس قريب لا يتجاوز بعده ضعف البعد البؤري"," , and it lacks a near run whose distance does not exceed twice the focal length"):"")
    +(g.blur?T("، ويوجد قياس مستبعد لعدم حدة الصورة"," , and there is a run excluded for lack of sharpness"):"")
    +(g.inside?T("، ويوجد قياس مستبعد لأن الجسم كان داخل البعد البؤري"," , and there is a run excluded because the object was inside the focal length"):"");
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}${elName(el)}${T("، العينة "," , sample ")}${ix+1}${T(" (بعدها البؤري الاسمي "," (its nominal focal length ")}<b dir="ltr">${smp.f} cm</b>${T("، وموضع العنصر على المسطرة "," , and the position of the element on the ruler ")}<b dir="ltr">${el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X} cm</b>${T("). بعد الجسم وبعد الصورة هما الفرق بين موضع وقوف الجسم أو الشاشة وموضع العنصر، وكلاهما من مواضع الوقوف نفسها على مسطرة مدرجة بنصف سنتيمتر. القياس المحسوب في الاستخراج هو ما سُجّل بصورة حادة (الشاشة ضمن نصف سنتيمتر من موضع الصورة الحقيقي) وبجسم خارج البعد البؤري، والمطلوب للعينة 6 قياسات محسوبة عند ستة أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري، وبحد أقصى 26 قياسًا في جدول العينة.","). The object distance and the image distance are the difference between the standing position of the object or the screen and the position of the element, both from the standing positions themselves on a ruler graduated in half centimetres. A run counts in the extraction when it was recorded with a sharp image (the screen within half a centimetre of the true image position) and with the object beyond the focal length, and the sample requires 6 counted runs at six different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length, and at most 26 runs in the table of the sample.")}</p>`;
  if(smp.runs.length){
    th+=`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("بعد الجسم u (cm)","Object distance u (cm)")}</th><th>${T("بعد الصورة v (cm)","Image distance v (cm)")}</th><th>${T("مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)")}</th><th>${T("مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${smp.runs.map((r,i)=>{
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${focFmt(r.u)}</td><td dir="ltr">${focFmt(r.v)}</td><td dir="ltr">${(1/r.u).toFixed(4)}</td><td dir="ltr">${(1/r.v).toFixed(4)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delfoc="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table></div>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قياسات بعد لهذه العينة: اسحب الجسم بيدك إلى موضع خارج بؤرتها، واسحب الشاشة بيدك حتى تحتد الصورة عليها، ثم اضغط «تسجيل القياس».","No runs yet for this sample: drag the object by your hand to a position beyond its focus, drag the screen by your hand until the image on it sharpens, then press «Record the run».")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  if(smp.runs.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="focClearSmp" style="margin-top:8px;min-height:44px">${T("مسح قياسات هذه العينة والبدء من جديد","Clear the runs of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delfoc]").forEach(bt=>bt.onclick=()=>{smp.runs.splice(+bt.dataset.delfoc,1);if(session._focPaint)session._focPaint();});
  const clr=pT.querySelector("#focClearSmp");
  if(clr)clr.onclick=()=>{smp.runs=[];if(session._focPaint)session._focPaint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} — ${elName(el)}${T("، العينة "," , sample ")}${ix+1}${T(" : البعد البؤري الاسمي "," : nominal focal length ")}<span dir="ltr">${smp.f} cm</span></h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.y})),{prefix:"foG",aria:T("رسم مقلوب بعد الصورة ضد مقلوب بعد الجسم من قياساتك","Graph of the reciprocal of the image distance against the reciprocal of the object distance from your measurements"),xTitle:T("مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)"),yTitle:T("مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)"),xMin:0,yMin:0,fit:fit,xFmt:v=>v.toFixed(3),yFmt:v=>v.toFixed(3)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت: إحداثيها الأفقي مقلوب بعد الجسم وإحداثيها الرأسي مقلوب بعد الصورة، والخط هو أفضل خط مستقيم يمر بنقاطك بالمربعات الصغرى، وتقاطعاه مع المحورين هما مفتاحا البعد البؤري.","Every point is a counted run from your own measurements: its horizontal coordinate is the reciprocal of the object distance and its vertical coordinate is the reciprocal of the image distance, and the line is the best straight line through your points by least squares, and its two intercepts with the axes are the two keys to the focal length.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("استخراج هذه العينة يفتح بعد 6 قياسات محسوبة عند ستة أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري: قياساتها المحسوبة الآن ","The extraction of this sample opens after 6 counted runs at six different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length: its counted runs now are ")}${AR(g.counted)}${T(" عند أبعاد مختلفة عددها "," at distinct distances numbering ")}${AR(g.distinct)}${T(". أكمل قياساتها بصورة حادة وبجسم خارج البؤرة حتى تكتمل.",". Complete its runs with a sharp image and an object beyond the focus until they are complete.")}</p>`;
    if(g.blur){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كانت الصورة على الشاشة غير حادة وقت التسجيل، فالشاشة الواقفة بعيدًا عن موضع الصورة الحقيقي بأكثر من نصف سنتيمتر لا تحمل صورة مقلوبة واضحة بل بقعة ضبابية ممتدة، وموضعها عندئذ ليس بعد الصورة، فتسجيله يدخل بعد صورة خاطئًا يزيح نقطة المقلوبات عن الخط ويكذب التقاطعين. المطلوب بالضبط: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا على القضيب وأنت تراقب شريط الحدة والصورة عليها حتى تبلغ الحدة أقصاها، ثم سجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: the image on the screen was not sharp at the moment of recording, for a screen standing more than half a centimetre away from the true image position carries no clear inverted image but a spread blurred patch, and its position then is not the image distance, so recording it enters a wrong image distance that shifts the reciprocal point off the line and falsifies the two intercepts. Exactly what is required: drag the screen by your hand slowly back and forth along the rail while watching the sharpness bar and the image on it until the sharpness is at its highest, then record.")}</p>`;
    }
    if(g.inside){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كان الجسم داخل البعد البؤري للعنصر وقت التسجيل، فالأشعة الخارجة من جسم أقرب من البؤرة تخرج من العنصر متباعدة ولا تلتقي في أي نقطة بعده، فلا تتكون صورة حقيقية على الشاشة مهما حرّكتها على القضيب كله، والصورة التي تراها العين عبر العنصر تقديرية قائمة على جهة الجسم نفسه، والشاشة لا تلتقط إلا الصور الحقيقية. المطلوب بالضبط: اسحب الجسم بيدك على القضيب إلى بعد أكبر من البعد البؤري الاسمي المعلن للعينة، ثم طارد حدة الصورة بالشاشة وسجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: the object was inside the focal length of the element at the moment of recording, for the rays leaving an object nearer than the focus emerge from the element diverging and never meet at any point beyond it, so no real image forms on the screen however you move it along the whole rail, and the image the eye sees through the element is virtual, upright, on the same side as the object itself, and a screen catches only real images. Exactly what is required: drag the object by your hand along the rail to a distance greater than the stated nominal focal length of the sample, then chase the sharpness of the image with the screen and record.")}</p>`;
    }
  }else{
    let rows="";
    ex.pts.forEach((p,pi)=>{
      rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": بعد الجسم "," : object distance ")}${focFmt(p.u)} cm${T(" وبعد الصورة "," and image distance ")}${focFmt(p.v)} cm${T(" من قياساتك، فالمقلوبان هما"," from your measurements, so the two reciprocals are")}</span><b dir="ltr">1/u = ${p.x.toFixed(4)}, 1/v = ${p.y.toFixed(4)} cm⁻¹</b></div>`;
    });
    out+=`<div class="lab-extract">
     ${rows}
     <div class="lab-xrow"><span>${T("خط أفضل مطابقة بنقاطك: ميله وتقاطعه مع محور مقلوب بعد الصورة من المربعات الصغرى","The best fit line through your points: its slope and its intercept on the reciprocal image axis, from least squares")}</span><b dir="ltr">slope = ${ex.slope.toFixed(3)}, intercept = ${ex.inter.toFixed(4)} cm⁻¹</b></div>
     <div class="lab-xrow"><span>${T("لماذا يعطي التقاطع الرأسي مقلوب البعد البؤري: حين يكون مقلوب بعد الجسم صفرًا يكون الجسم في اللانهاية، فتتجمع أشعته المتوازية في البؤرة نفسها، أي إن بعد الصورة عندئذ هو البعد البؤري، فالتقاطع مع محور مقلوب بعد الصورة يساوي مقلوب البعد البؤري","Why the vertical intercept gives the reciprocal of the focal length: when the reciprocal of the object distance is zero the object is at infinity, so its parallel rays gather in the focus itself, that is the image distance then is the focal length, so the intercept on the reciprocal image axis equals the reciprocal of the focal length")}</span><b dir="ltr">1/f = ${ex.inter.toFixed(4)} cm⁻¹ → f = ${ex.fY.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("لماذا يعطي التقاطع الأفقي مقلوب البعد البؤري أيضًا: حين يكون مقلوب بعد الصورة صفرًا تكون الصورة في اللانهاية، وهذا لا يحدث إلا والجسم في البؤرة نفسها، أي إن بعد الجسم عندئذ هو البعد البؤري، فالتقاطع مع محور مقلوب بعد الجسم يساوي مقلوب البعد البؤري كذلك","Why the horizontal intercept also gives the reciprocal of the focal length: when the reciprocal of the image distance is zero the image is at infinity, and that happens only with the object in the focus itself, that is the object distance then is the focal length, so the intercept on the reciprocal object axis also equals the reciprocal of the focal length")}</span><b dir="ltr">1/u₀ = ${ex.xInter.toFixed(4)} cm⁻¹ → f = ${ex.fX.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("البعد البؤري المستخرج: متوسط القيمتين من التقاطعين","The extracted focal length: the mean of the two values from the two intercepts")}</span><b dir="ltr">f = ${ex.fExt.toFixed(2)} cm</b></div>
     <div class="lab-xrow"><span>${T("البعد البؤري الاسمي المعلن للعينة في المشهد","The stated nominal focal length of the sample in the scene")}</span><b dir="ltr">${smp.f.toFixed(1)} cm</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ بعدك البؤري المستخرج عن الاسمي","The percentage error of your extracted focal length against the nominal")}</span><b dir="ltr">${ex.err.toFixed(2)}%</b></div>
   </div>`;
  }
  /* ----- samples progress and the finish ----- */
  const sumLine=(e2)=>{
    const ss=foc2Samples(b,e2);
    return ss.map((s2,i2)=>{
      const e2x=focExtract(s2.runs,s2.f,e2),c2=s2.runs.filter(r=>r.counted).length;
      return T("العينة ","Sample ")+(i2+1)+" (f = "+s2.f+" cm): "+(e2x.ok?T("مكتملة، مستخرجها ","complete, its extraction ")+e2x.fExt.toFixed(2)+" cm"+T(" بخطأ "," with an error of ")+e2x.err.toFixed(2)+"%":T("محسوبة ","counted ")+c2+"/6");
    }).join(T(" · "," · "));
  };
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${elName("lens")}${T(": "," : ")}${sumLine("lens")}${T(" ؛ "," ; ")}${elName("mirror")}${T(": "," : ")}${sumLine("mirror")}</p>`;
  const exL=focExtract(b.sL[b.ixL].runs,b.sL[b.ixL].f,"lens"),exM=focExtract(b.sM[b.ixM].runs,b.sM[b.ixM].f,"mirror");
  if(exL.ok&&exM.ok){
    const errPct=Math.max(exL.err,exM.err);
    const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
    out+=`<button class="btn primary block" id="focFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    pD.innerHTML=out;
    const fb=pD.querySelector("#focFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      try{const rows83=b.sL[b.ixL].runs.concat(b.sM[b.ixM].runs).filter(r=>r.counted).map(r=>[r.u,r.v]);window.LAB_REPORT={n:83,rows:rows83,cols:{a:["بعد الجسم (cm)","Object distance (cm)"],b:["بعد الصورة (cm)","Image distance (cm)"]},meta:{runs:rows83.length,fLext:+exL.fExt.toFixed(2),fL:b.sL[b.ixL].f,fMext:+exM.fExt.toFixed(2),fM:b.sM[b.ixM].f},graph:{pts:rows83},result:{sym:"f",value:+exL.fExt.toFixed(2),unit:"cm",accepted:b.sL[b.ixL].f,errPct:errPct}};}catch(e){}
      const explain=T(
        "قست البعد البؤري لعنصرين بصريين بيدك على منصة واحدة: سحبت الجسم المضيء والشاشة على القضيب وطاردت حدة الصورة بعينك حتى استقرت حادة، فبنيت لكل عينة معتمدة جدول بعد الجسم وبعد الصورة من قياساتك، ورسمت مقلوب بعد الصورة ضد مقلوب بعد الجسم فخرج خط مستقيم ميله قريب من سالب واحد، واستخرجت بعد العدسة البؤري من تقاطعي خطها فجاء "+exL.fExt.toFixed(2)+" cm ضد الاسمي "+b.sL[b.ixL].f+" cm بنسبة خطأ "+exL.err.toFixed(2)+" بالمئة، وبعد المرآة البؤري فجاء "+exM.fExt.toFixed(2)+" cm ضد الاسمي "+b.sM[b.ixM].f+" cm بنسبة خطأ "+exM.err.toFixed(2)+" بالمئة. الدرس: معادلة واحدة 1/f تساوي 1/u زائد 1/v تحكم العدسة والمرآة معًا، ورسم المقلوبات يحوّلها خطًا مستقيمًا يقطع المحورين عند مقلوب البعد البؤري نفسه، والصورة الحقيقية لا تحتد إلا في موضع واحد للشاشة، والجسم داخل البؤرة لا يعطي صورة حقيقية أصلًا لأن أشعته تخرج متباعدة.",
        "You measured the focal length of two optical elements by hand on one bench: you dragged the illuminated object and the screen along the rail and chased the sharpness of the image with your eye until it settled sharp, building for each adopted sample a table of object distance and image distance from your measurements, plotting the reciprocal of the image distance against the reciprocal of the object distance to obtain a straight line of slope near minus one, and extracting the focal length of the lens from the two intercepts of its line as "+exL.fExt.toFixed(2)+" cm against the nominal "+b.sL[b.ixL].f+" cm, with an error of "+exL.err.toFixed(2)+" percent, and the focal length of the mirror as "+exM.fExt.toFixed(2)+" cm against the nominal "+b.sM[b.ixM].f+" cm, with an error of "+exM.err.toFixed(2)+" percent. The lesson: one equation, 1 over f equals 1 over u plus 1 over v, governs the lens and the mirror together, and the reciprocal plot turns it into a straight line cutting both axes at the reciprocal of the focal length itself; a real image sharpens at exactly one screen position; and an object inside the focus gives no real image at all, because its rays emerge diverging.");
      completeExp(session.exp,score,explain);
      if(session._focPaint)session._focPaint();
    };
    return;
  }
  pD.innerHTML=out;
}
/* ---------- Exp 83 registration glue (was inline in index.html) ---------- */
LAB_BENCH_BUILDERS[83]=buildFocBench;
window.ORB_LAB_83={meta:{id:83,engine:"1.0"},
  mount:function(session){return buildFocBench(session);},
  paintData:function(session){return paintFocData(session);},
  extract:focExtract,state:focState,FOC:LAB_FOC};
