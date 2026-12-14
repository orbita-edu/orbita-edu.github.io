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
   (FOC2, foc2X), the half-centimetre formatter (focFmt) and the
   realistic-equipment library (ORB_OPTICS_KIT, promoted to the
   shell in Optics Realism Batch 2) are also called directly by
   the other optics benches, which must keep working before
   Experiment 83 is ever opened, so they remain monolith globals
   and this module simply uses them at run time, exactly as the
   inline code did. Everything else the bench
   needs from the platform (T, AR, ri, mean-free helpers,
   completeExp, LAB_REPORT, the session object) is likewise read
   at run time from the same globals as before.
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

/* ---------- Exp 83 constants and the thin lens / mirror physics ---------- */
const LAB_FOC={
  FSET:[10,12,15],        /* generatable nominal focal lengths, cm, for each element */
  TOL:0.25,               /* sharpness tolerance, cm: a screen parked within this of the true image position (the nearest half-centimetre ruler step) shows a sharp image and its run counts */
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
  /* Per-session reading scatter: the sharp image position
     carries a small seeded factor per element, focal length
     and object distance; scene, gate and record agree. */
  const vt0=focVTrue(f,u);
  const vt=isFinite(vt0)?vt0*(1+((typeof orbScatter==="function")?orbScatter("foc83:"+el+":"+f+":"+u,0.01):0)):vt0,real=isFinite(vt);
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
/* The shared realistic-equipment library ORB_OPTICS_KIT that the
   Exp 83 realism pilot first carried in this module was promoted
   to the shell (index.html, shared optics primitives block) in
   Optics Realism Batch 2, so Experiments 84, 85 and every later
   optics bench call the one library. No copy lives here any
   more: foc2SceneInner below reads the shell global exactly as
   it read the module copy, and renders identically. */

/* ---------- Exp 83 flagship scene: a realistic optical bench
   in a 720 x 500 workspace, drawn entirely with the shared
   ORB_OPTICS_KIT from the shell. One graduated rail (0 to 100 cm, half
   centimetre steps) carries three sliding carriers: the
   illuminated arrow lamp (powered by the bench supply on the
   bench top, cable flexing as it moves), the mounted optical
   element (a convex lens or a concave mirror in its ring mount)
   and the ground-glass screen. No sample panel is drawn in
   the scene: sample selection lives in the dock sample
   popover only (Mohamed's correction, 2026-12-11), the
   fitted element stays on the rail with its focal-length
   plate, and the freed top-left space goes to the widened
   sharpness meter. The other element waits on its stand at
   the top right, and tapping it swaps the mounted element.
   The sharpness readout is an analog panel meter the student
   reads by its needle and digital window. Image position and
   sharpness come from focState alone, the same lens and mirror
   formula the extraction uses, at full precision; positions
   snap to the ruler step of half a centimetre, exactly the
   resolution the learner reads off the engraved rail scale.
   Scene drawing only: hit areas, drag mapping, physics, gates
   and scoring live outside this function and are untouched
   (the one pointer change of the sample-panel removal is
   that the retired panel's tap zone is gone with it; the
   dock switches samples through the bench's own fitSample,
   wired in the builder below). */
function foc2Smp(b,el){return el==="lens"?b.sL[b.ixL]:b.sM[b.ixM];}
function foc2Ix(b,el){return el==="lens"?b.ixL:b.ixM;}
function foc2Samples(b,el){return el==="lens"?b.sL:b.sM;}
function foc2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="foc2";
  const st=focState(b),el=b.mode,AXIS=FOC2.AXIS;
  const smp=foc2Smp(b,el);
  const other=el==="lens"?"mirror":"lens";
  const ox=foc2X(st.obj),sx=foc2X(st.scr),ex=foc2X(st.ex);
  const sel=b.sel||"o";
  const RAIL_Y=322,CARR_Y=300,STEM_Y=306;
  /* ----- rays and the image on the screen (geometry unchanged) ----- */
  const tipY=AXIS-56;
  let rays="",virt="",imgH=0,blur=0;
  const ray=(d,col,dash)=>`<path d="${d}" stroke="${col}" stroke-width="4" fill="none" opacity=".13" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="1.6" fill="none" opacity=".88" stroke-linecap="round"${dash?' stroke-dasharray="5 4"':""}/>`;
  if(st.real){
    imgH=Math.max(8,Math.min(118,56*st.vt/st.u));
    blur=Math.min(5,Math.abs(st.dv)*1.2);
    const imgX=el==="lens"?foc2X(st.ex+st.vt):foc2X(st.ex-st.vt);
    const imgTipY=AXIS+imgH;
    if(el==="lens"){
      rays=ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}`,"#e0483e")
          +ray(`M ${ox.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}`,"#2b8fd6");
    }else{
      rays=ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}`,"#e0483e")
          +ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS+16} L ${imgX.toFixed(1)} ${imgTipY.toFixed(1)}`,"#2b8fd6");
    }
  }else{
    const vv=st.f*st.u/(st.f-st.u);
    if(el==="lens"){
      rays=ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L 690 ${tipY-26}`,"#e0483e",1)
          +ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS} L 690 ${AXIS+44}`,"#2b8fd6",1);
      const vx=foc2X(st.ex-vv);
      if(vx>44)virt=`<path d="M ${vx.toFixed(1)} ${AXIS} L ${vx.toFixed(1)} ${tipY+6} M ${(vx-5).toFixed(1)} ${tipY+14} L ${vx.toFixed(1)} ${tipY+4} L ${(vx+5).toFixed(1)} ${tipY+14}" stroke="#e8a33d" stroke-width="2.4" fill="none" stroke-dasharray="4 3" opacity=".75"/>`;
    }else{
      rays=ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${tipY} L ${ox.toFixed(1)} ${tipY-30}`,"#e0483e",1)
          +ray(`M ${ox.toFixed(1)} ${tipY} L ${ex.toFixed(1)} ${AXIS} L ${ox.toFixed(1)} ${AXIS+34}`,"#2b8fd6",1);
    }
  }
  /* ----- focal marks ----- */
  let fMarks="";
  if(el==="lens"){
    const fx1=foc2X(st.ex-st.f),fx2=foc2X(st.ex+st.f);
    fMarks=`<line x1="${fx1.toFixed(1)}" y1="${AXIS-6}" x2="${fx1.toFixed(1)}" y2="${AXIS+6}" stroke="#e0483e" stroke-width="2"/><line x1="${fx2.toFixed(1)}" y1="${AXIS-6}" x2="${fx2.toFixed(1)}" y2="${AXIS+6}" stroke="#e0483e" stroke-width="2"/>
      <text x="${fx1.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" font-weight="700" fill="#e08a8a">F</text><text x="${fx2.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" font-weight="700" fill="#e08a8a">F</text>`;
  }else{
    const fx=foc2X(st.ex-st.f),cxm=foc2X(st.ex-2*st.f);
    fMarks=`<line x1="${fx.toFixed(1)}" y1="${AXIS-6}" x2="${fx.toFixed(1)}" y2="${AXIS+6}" stroke="#e0483e" stroke-width="2"/><line x1="${cxm.toFixed(1)}" y1="${AXIS-6}" x2="${cxm.toFixed(1)}" y2="${AXIS+6}" stroke="#2b8fd6" stroke-width="2"/>
      <text x="${fx.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" font-weight="700" fill="#e08a8a">F</text><text x="${cxm.toFixed(1)}" y="${AXIS+22}" text-anchor="middle" font-size="10" font-weight="700" fill="#9fc3e8">C</text>`;
  }
  const sharpCol=!st.real?"#e0483e":Math.abs(st.dv)<=LAB_FOC.TOL?"#57c98a":Math.abs(st.dv)<=2?"#e0a83e":"#e0483e";
  const otherEl=other==="lens"
    ?OK.lens({p:P,x:626,y:76,ry:34,rx:13,stemY:118,tilt:false,shadow:false})
    :OK.mirror({p:P,x:626,y:76,ry:34,rx:13,stemY:118,tilt:false,shadow:false});
  /* Position readout plates on the bench top, clamped so they
     never cover the power supply or leave the scene, each with a
     leader line up to its carrier index mark. */
  const clamp=(v,a,b2)=>Math.max(a,Math.min(b2,v));
  const tag=(cx,y,top,bot)=>{
    const px=clamp(cx,196,640);
    return `<line x1="${px}" y1="${y}" x2="${cx.toFixed(1)}" y2="386" stroke="#7d8894" stroke-width="1" stroke-dasharray="3 3" opacity=".65"/>
    ${OK.shadow(px,y+37,42,.32)}
    <g><rect x="${px-40}" y="${y}" width="80" height="34" rx="5" fill="url(#${P}-case)" stroke="#0e1114" stroke-width="1.1"/>
    <text x="${px}" y="${y+14}" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing=".8" fill="#9fb0bd">${top}</text>
    <text x="${px}" y="${y+29}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${bot}</text></g>`;
  };
  const tagS=(cx,y,top,bot)=>{
    const px=clamp(cx,80,640);
    return `<line x1="${px}" y1="${y}" x2="${cx.toFixed(1)}" y2="386" stroke="#7d8894" stroke-width="1" stroke-dasharray="3 3" opacity=".65"/>
    ${OK.shadow(px,y+37,42,.32)}
    <g><rect x="${px-40}" y="${y}" width="80" height="34" rx="5" fill="url(#${P}-case)" stroke="#0e1114" stroke-width="1.1"/>
    <text x="${px}" y="${y+14}" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing=".8" fill="#9fb0bd">${top}</text>
    <text x="${px}" y="${y+29}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#e8eef4" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${bot}</text></g>`;
  };
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="238" rx="350" ry="196" fill="url(#${P}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="392" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="392" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="392" width="720" height="108" fill="url(#${P}-bench)"/>
   <rect x="0" y="392" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.meter({p:P,x:86,y:16,w:400,h:112,value:st.real?st.sharp:0,
     label:T("حدة الصورة على الشاشة","IMAGE SHARPNESS"),
     zones:[[0,66,"#c94f4f"],[67,91,"#e0a83e"],[92,100,"#57c98a"]],
     digital:(st.real?st.sharp:0)+" %",digCol:sharpCol,
     foot:st.real?(el==="lens"?T("عدسة محدبة","LENS"):T("مرآة مقعرة","MIRROR"))+" f="+st.f+"cm":T("لا صورة حقيقية","NO REAL IMAGE"),
     footCol:st.real?"#aeb9c4":"#e08a8a"})}
   ${OK.shadow(626,128,46,.3)}
   <rect x="582" y="116" width="88" height="9" rx="4" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.1"/>
   <rect x="582" y="116" width="88" height="3" fill="#ffffff" opacity=".14"/>
   ${otherEl}
   <text x="626" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9fb0bd">${other==="lens"?T("اضغط لتركيب العدسة المحدبة","TAP: CONVEX LENS"):T("اضغط لتركيب المرآة المقعرة","TAP: CONCAVE MIRROR")}</text>
   <line x1="44" y1="${AXIS}" x2="676" y2="${AXIS}" stroke="#7d8894" stroke-width="1" stroke-dasharray="7 5" opacity=".55"/>
   ${rays}
   ${virt}
   ${fMarks}
   ${el==="lens"
     ?OK.lens({p:P,x:ex,y:AXIS,ry:76,rx:27,stemY:STEM_Y,rot:st.obj*4})
     :OK.mirror({p:P,x:ex,y:AXIS,ry:76,rx:27,stemY:STEM_Y,rot:st.obj*4})}
   ${OK.lamp({p:P,x:ox,y:AXIS,axisY:AXIS,arrowH:56,on:true,stemY:STEM_Y,label:"6 V"})}
   ${OK.screen({p:P,x:sx,y:AXIS,axisY:AXIS,stemY:STEM_Y,real:st.real,imgH:imgH,blur:blur})}
   ${OK.rail({p:P,x0:18,x1:706,y:RAIL_Y,h:56,scale:{cm0:FOC2.X0,px:FOC2.PX,from:0,to:100,step:0.5}})}
   ${OK.carrier({p:P,x:ex,y:CARR_Y,w:64,indexCol:"#aeb9c4",screwRot:40})}
   ${OK.plate({x:ex-13,y:CARR_Y+24,w:52,h:16,label:"f = "+st.f+" cm",fs:9})}
   ${OK.carrier({p:P,x:ox,y:CARR_Y,selected:sel==="o",screwRot:st.obj*14})}
   ${OK.carrier({p:P,x:sx,y:CARR_Y,selected:sel==="s",screwRot:st.scr*14})}
   ${OK.cable({x1:ox-20,y1:278,x2:112,y2:406,sag:26})}
   ${OK.psu({p:P,x:16,y:404,w:124,h:74,on:true,label:"DC 6 V"})}
   <circle cx="112" cy="405" r="4.5" fill="#0c0e11" stroke="#39414b" stroke-width="1.2"/>
   ${tag(ox,404,T("الجسم","OBJECT"),st.obj.toFixed(1)+" cm")}
   ${tagS(sx,446,T("الشاشة","SCREEN"),st.scr.toFixed(1)+" cm")}`;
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
   <div class="lab-scene" id="focScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المنصة البصرية: اسحب الجسم والشاشة بيدك، وبدّل العينة من قائمة العينات في الدوك، واستخدم الأسهم لتحريك القائم المحدد","The optical bench workspace: drag the object and the screen by hand, switch the sample from the dock sample menu, and use the arrow keys to move the selected upright")}"><svg id="foc2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة بصرية واقعية: قضيب مدرج من 0 إلى 100 سنتيمتر عليه قائم جسم مضيء على شكل سهم وقائم عنصر بصري (عدسة محدبة أو مرآة مقعرة) وقائم شاشة زجاج مصنفر، وعنصر آخر ينتظر على حامله لتبديل العنصر المركب","A realistic optical bench: a rail graduated from 0 to 100 centimetres carrying an illuminated arrow object upright, an optical element upright (a convex lens or a concave mirror) and a ground glass screen upright, the other element waiting on its stand for swapping the mounted element")}"></svg></div>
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
    hint.textContent=T("رُكّبت "+(el==="lens"?"عينة العدسة المحدبة ":"عينة المرآة المقعرة ")+(ix+1)+" (بعدها البؤري مخفي حتى الاستخراج) على المنصة: الجدول والرسم والاستخراج المعروضة الآن هي بياناتها هي ("+sm.runs.length+" قياسات مسجلة لها، "+cnt+" منها محسوبة). بيانات العينات الأخرى محفوظة كما هي.","Sample "+(ix+1)+" of "+(el==="lens"?"the convex lens":"the concave mirror")+" (its focal length hidden until extraction) is now fitted on the bench: the table, graph and extraction shown now are its own ("+sm.runs.length+" runs recorded for it, "+cnt+" of them counted). The data of the other samples are kept exactly as they are.");
  };
  const swapElement=()=>{
    const el=b.mode==="lens"?"mirror":"lens";
    b.mode=el;b.sel="o";
    paintAll();
    const sm=foc2Smp(b,el);
    hint.textContent=T("بُدّل العنصر المركّب على المنصة إلى "+(el==="lens"?"العدسة المحدبة":"المرآة المقعرة")+"، والعينة المركّبة منها هي العينة "+(foc2Ix(b,el)+1)+" ببعد بؤري مخفي حتى الاستخراج عند الموضع "+(el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X)+" cm. "+(el==="mirror"?"تذكّر: الجسم والشاشة كلاهما أمام المرآة، فالشاشة بين الجسم والمرآة لا خلفها.":"تذكّر: الشاشة على الجهة الأخرى من العدسة مقابل الجسم."),"The element mounted on the bench was swapped to "+(el==="lens"?"the convex lens":"the concave mirror")+", and its fitted sample is sample "+(foc2Ix(b,el)+1)+" with focal length hidden until extraction at the position "+(el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X)+" cm. "+(el==="mirror"?"Remember: the object and the screen are both in front of the mirror, so the screen is between the object and the mirror, never behind it.":"Remember: the screen is on the other side of the lens, opposite the object."));
  };
  /* Sample switching lives in the dock popover only: the dock
     calls this bench's own fitSample through the session,
     never a tap zone inside the scene. */
  session._orbFitSample=fitSample;
  /* Contextual control for the side menu (Mohamed's menu
     direction): the mounted element mode, calling the same
     swapElement handler as a tap on the waiting element. */
  session._orbMenuControls=()=>[{
    title:T("العنصر المركّب","Mounted element"),
    options:[
      {label:T("عدسة محدبة","Convex lens"),on:b.mode==="lens"},
      {label:T("مرآة مقعرة","Concave mirror"),on:b.mode==="mirror"}],
    pick:i=>{
      if(session.finished)return;
      const el=i===0?"lens":"mirror";
      if(el!==b.mode)swapElement();
    }}];
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#focTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#focTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through a
     letterbox aware transform, so the rAF throttled repaints
     (which replace only the inner content) never drop a drag
     or its pointer capture. A tap on the waiting element
     acts at pointerdown itself. Drag state is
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
    typeRec([
      {title:"Object distance u",unit:"cm",min:1,max:100,_true:st.u,
       hint:T("اقرأ موضعي الجسم والعنصر على مسطرة السكة واكتب بعد الجسم بنفسك.","Read the object and element positions on the rail scale and type the object distance yourself.")},
      {title:"Image distance v",unit:"cm",min:1,max:100,_true:st.v,
       hint:T("اقرأ موضعي الشاشة والعنصر على مسطرة السكة واكتب بعد الصورة بنفسك؛ يتسجل كما كتبته.","Read the screen and element positions on the rail scale and type the image distance yourself; recorded as typed.")}],
    function(vals){
    let cause=null;
    if(!st.real)cause="inside";
    else if(Math.abs(st.dv)>LAB_FOC.TOL+1e-9)cause="blur";
    const run={el:b.mode,u:vals[0],v:vals[1],counted:!cause,cause:cause};
    smp.runs.push(run);
    const elName=b.mode==="lens"?T("العدسة","the lens"):T("المرآة","the mirror");
    const smName=T("العينة ","sample ")+(foc2Ix(b,b.mode)+1);
    if(cause==="inside")hint.textContent=T("سجّلت القياس "+smp.runs.length+" لعنصر "+elName+" "+smName+"، لكنه مستبعد من الاستخراج: كان الجسم داخل البعد البؤري (بعد الجسم "+focFmt(st.u)+" cm أصغر من البعد البؤري للعنصر)، فالأشعة الخارجة من العنصر متباعدة ولا تتجمع في صورة حقيقية على الشاشة في أي موضع لها، والصورة تقديرية على جهة الجسم نفسه لا تُلتقط بشاشة. المطلوب: اسحب الجسم بيدك إلى ما وراء البؤرة (بعد أكبر من "+st.f+" cm) ثم طارد الحدة بالشاشة وسجّل من جديد.","You recorded run "+smp.runs.length+" for "+elName+" "+smName+", but it is excluded from the extraction: the object was inside the focal length (object distance "+focFmt(st.u)+" cm is smaller than the focal length of the element), so the rays emerging from the element diverge and never gather into a real image on the screen at any position of it, and the image is virtual on the same side as the object and cannot be caught by a screen. What is required: drag the object by your hand beyond the focus (a distance greater than "+st.f+" cm), then chase the sharpness with the screen and record afresh.");
    else if(cause==="blur")hint.textContent=T("سجّلت القياس "+smp.runs.length+" لعنصر "+elName+" "+smName+"، لكنه مستبعد من الاستخراج: كانت الصورة على الشاشة غير حادة، فالشاشة واقفة بعيدًا عن موضع الصورة الحقيقي بمقدار "+Math.abs(st.dv).toFixed(1)+" cm، وما تحمله عندئذ بقعة ضبابية لا صورة، فبعد الصورة المسجل منها خاطئ ويكذب خط المقلوبات. المطلوب: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا حتى يبلغ شريط الحدة أقصاه وتستقر الصورة حادة، ثم سجّل من جديد.","You recorded run "+smp.runs.length+" for "+elName+" "+smName+", but it is excluded from the extraction: the image on the screen was not sharp, for the screen stands away from the true image position by "+Math.abs(st.dv).toFixed(1)+" cm, and what it carries then is a blurred patch, not an image, so the image distance recorded from it is wrong and falsifies the reciprocal line. What is required: drag the screen by your hand slowly back and forth until the sharpness bar is at its highest and the image settles sharp, then record afresh.");
    else hint.textContent=T("سجّلت القياس "+smp.runs.length+" لعنصر "+elName+" "+smName+": بعد الجسم "+focFmt(st.u)+" cm وبعد الصورة "+focFmt(st.v)+" cm من موضعي الوقوف، فيعطي مقلوبان "+(1/st.u).toFixed(4)+" و"+(1/st.v).toFixed(4)+" cm⁻¹، وهو محسوب في الاستخراج. اسحب الجسم بيدك إلى موضع جديد وكرر ملاحقة الحدة.","You recorded run "+smp.runs.length+" for "+elName+" "+smName+": the object distance is "+focFmt(st.u)+" cm and the image distance "+focFmt(st.v)+" cm from the standing positions, giving reciprocals of "+(1/st.u).toFixed(4)+" and "+(1/st.v).toFixed(4)+" per cm, and it counts in the extraction. Drag the object by your hand to a new position and repeat the chasing of the sharpness.");
    paintAll();
    });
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
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}${elName(el)}${T("، العينة "," , sample ")}${ix+1}${T(" (بعدها البؤري مخفي حتى الاستخراج"," (focal length hidden until extraction")}${T("، وموضع العنصر على المسطرة "," , and the position of the element on the ruler ")}<b dir="ltr">${el==="lens"?LAB_FOC.LENS_X:LAB_FOC.MIR_X} cm</b>${T("). بعد الجسم وبعد الصورة هما الفرق بين موضع وقوف الجسم أو الشاشة وموضع العنصر، وكلاهما من مواضع الوقوف نفسها على مسطرة مدرجة بنصف سنتيمتر. القياس المحسوب في الاستخراج هو ما سُجّل بصورة حادة (الشاشة ضمن ربع سنتيمتر من موضع الصورة الحقيقي، أي على أقرب خطوة نصف سنتيمتر) وبجسم خارج البعد البؤري، والمطلوب للعينة 6 قياسات محسوبة عند ستة أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري، وبحد أقصى 26 قياسًا في جدول العينة.","). The object distance and the image distance are the difference between the standing position of the object or the screen and the position of the element, both from the standing positions themselves on a ruler graduated in half centimetres. A run counts in the extraction when it was recorded with a sharp image (the screen within a quarter of a centimetre of the true image position, on the nearest half-centimetre step) and with the object beyond the focal length, and the sample requires 6 counted runs at six different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length, and at most 26 runs in the table of the sample.")}</p>`;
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
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${elName(el)}${T("، العينة "," , sample ")}${ix+1}${T(" : البعد البؤري مخفي حتى الاستخراج"," : focal length hidden until extraction")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.x,y:p.y})),{prefix:"foG",aria:T("رسم مقلوب بعد الصورة ضد مقلوب بعد الجسم من قياساتك","Graph of the reciprocal of the image distance against the reciprocal of the object distance from your measurements"),xTitle:T("مقلوب بعد الجسم 1/u (cm⁻¹)","Reciprocal object distance 1/u (cm⁻¹)"),yTitle:T("مقلوب بعد الصورة 1/v (cm⁻¹)","Reciprocal image distance 1/v (cm⁻¹)"),xMin:0,xMax:0.12,yMin:0,yMax:0.12,fit:fit,xFmt:v=>v.toFixed(3),yFmt:v=>v.toFixed(3)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قياس محسوب من قياساتك أنت: إحداثيها الأفقي مقلوب بعد الجسم وإحداثيها الرأسي مقلوب بعد الصورة، والخط هو أفضل خط مستقيم يمر بنقاطك بالمربعات الصغرى، وتقاطعاه مع المحورين هما مفتاحا البعد البؤري.","Every point is a counted run from your own measurements: its horizontal coordinate is the reciprocal of the object distance and its vertical coordinate is the reciprocal of the image distance, and the line is the best straight line through your points by least squares, and its two intercepts with the axes are the two keys to the focal length.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("استخراج هذه العينة يفتح بعد 6 قياسات محسوبة عند ستة أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري: قياساتها المحسوبة الآن ","The extraction of this sample opens after 6 counted runs at six different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length: its counted runs now are ")}${AR(g.counted)}${T(" عند أبعاد مختلفة عددها "," at distinct distances numbering ")}${AR(g.distinct)}${T(". أكمل قياساتها بصورة حادة وبجسم خارج البؤرة حتى تكتمل.",". Complete its runs with a sharp image and an object beyond the focus until they are complete.")}</p>`;
    if(g.blur){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كانت الصورة على الشاشة غير حادة وقت التسجيل، فالشاشة الواقفة بعيدًا عن موضع الصورة الحقيقي بأكثر من ربع سنتيمتر لا تحمل صورة مقلوبة واضحة بل بقعة ضبابية ممتدة، وموضعها عندئذ ليس بعد الصورة، فتسجيله يدخل بعد صورة خاطئًا يزيح نقطة المقلوبات عن الخط ويكذب التقاطعين. المطلوب بالضبط: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا على القضيب وأنت تراقب شريط الحدة والصورة عليها حتى تبلغ الحدة أقصاها، ثم سجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: the image on the screen was not sharp at the moment of recording, for a screen standing more than a quarter of a centimetre away from the true image position carries no clear inverted image but a spread blurred patch, and its position then is not the image distance, so recording it enters a wrong image distance that shifts the reciprocal point off the line and falsifies the two intercepts. Exactly what is required: drag the screen by your hand slowly back and forth along the rail while watching the sharpness bar and the image on it until the sharpness is at its highest, then record.")}</p>`;
    }
    if(g.inside){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدول هذه العينة قياس مستبعد، وسبب الاستبعاد محدد ومعلن: كان الجسم داخل البعد البؤري للعنصر وقت التسجيل، فالأشعة الخارجة من جسم أقرب من البؤرة تخرج من العنصر متباعدة ولا تلتقي في أي نقطة بعده، فلا تتكون صورة حقيقية على الشاشة مهما حرّكتها على القضيب كله، والصورة التي تراها العين عبر العنصر تقديرية قائمة على جهة الجسم نفسه، والشاشة لا تلتقط إلا الصور الحقيقية. المطلوب بالضبط: اسحب الجسم بيدك على القضيب إلى بعد أكبر من البعد البؤري للعينة، ثم طارد حدة الصورة بالشاشة وسجّل.","The honesty gate: the table of this sample holds an excluded run, and the cause of the exclusion is specific and stated: the object was inside the focal length of the element at the moment of recording, for the rays leaving an object nearer than the focus emerge from the element diverging and never meet at any point beyond it, so no real image forms on the screen however you move it along the whole rail, and the image the eye sees through the element is virtual, upright, on the same side as the object itself, and a screen catches only real images. Exactly what is required: drag the object by your hand along the rail to a distance greater than the stated nominal focal length of the sample, then chase the sharpness of the image with the screen and record.")}</p>`;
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
     <div class="lab-xrow"><span>${T("البعد البؤري المقبول للعينة، يُكشف عند الاستخراج","The accepted focal length of the sample, revealed at extraction")}</span><b dir="ltr">${smp.f.toFixed(1)} cm</b></div>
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
    const score=orbGradeB(errPct);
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
