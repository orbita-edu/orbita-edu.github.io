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
/* =====================================================================
   ORBITA OPTICS EQUIPMENT KIT (shared drawn-equipment library)
   ---------------------------------------------------------------------
   One library of realistic, parameterised SVG components for every
   optics bench: the Exp 83 pilot below is its first user, and the
   other optics benches plus the nine new experiments (92-100) reuse
   the same functions so the room feels like one real laboratory, not
   a row of cartoons. The library is published as window.ORB_OPTICS_KIT
   so a later bench module can call it directly once this module has
   loaded, or copy this section verbatim into its own module.

   Art direction (fixed for the whole kit, do not vary per bench):
   - Key light from the upper left; every highlight, edge glint and
     contact shadow in the kit assumes that one direction.
   - Materials: brushed aluminium (cool linear gradient), black
     anodised metal (near-black gradient with a lit top edge), steel
     posts, glass (translucent blue-green with a white glint), mirror
     coating (silvery blue, darker toward the concave centre), matte
     screen card, dark foam tray lining, rubber cable.
   - Elevation is a shallow three-quarter view: elements show a
     narrow elliptical face and a lit side thickness, carriers and
     boxes show a top face offset (+8,-6), so apparatus reads as
     physical hardware while rays stay in one clean plane.
   - Labels are minimal and engraved on the equipment itself (scale
     numerals, an f plate, a voltage plate); words that teach belong
     to the prep screen and Orbi, never to floating scene text.
   - Performance: static gradients and painted shadows only. No SVG
     filters anywhere in the kit (blur is layered translucent
     strokes), so a drag repaint is plain path painting.

   Every component takes one options object and returns an SVG
   string. Common options: p = gradient-id prefix (call OK.defs(p)
   once per scene, default "ok"), x/y = anchor in scene units,
   on = powered state where the hardware has one, label = engraved
   text. Sizes are scene units; each function documents its anchor.
   ===================================================================== */
const ORB_OPTICS_KIT=(()=>{
  const n=v=>Math.round(v*10)/10;
  /* Gradient + material definitions for one scene. Emit once,
     before any component that references the same prefix. */
  function defs(p){
    p=p||"ok";
    return `<defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e353f"/><stop offset=".62" stop-color="#22272f"/><stop offset="1" stop-color="#1b1f26"/></linearGradient>
    <linearGradient id="${p}-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414b"/><stop offset=".08" stop-color="#2c323b"/><stop offset="1" stop-color="#20242b"/></linearGradient>
    <radialGradient id="${p}-pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#cfe4f2" stop-opacity=".14"/><stop offset="1" stop-color="#cfe4f2" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccd5"/><stop offset=".28" stop-color="#98a3ae"/><stop offset=".55" stop-color="#78828d"/><stop offset="1" stop-color="#565f6a"/></linearGradient>
    <linearGradient id="${p}-aluFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8794"/><stop offset=".18" stop-color="#5d6672"/><stop offset="1" stop-color="#39414b"/></linearGradient>
    <linearGradient id="${p}-anod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525c"/><stop offset=".16" stop-color="#2e343c"/><stop offset="1" stop-color="#191d23"/></linearGradient>
    <linearGradient id="${p}-anodSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#232830"/><stop offset="1" stop-color="#12151a"/></linearGradient>
    <linearGradient id="${p}-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d7784"/><stop offset=".35" stop-color="#d3dbe3"/><stop offset=".62" stop-color="#9aa6b2"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="${p}-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb2cf" stop-opacity=".62"/><stop offset=".38" stop-color="#e6f3fa" stop-opacity=".92"/><stop offset=".72" stop-color="#a9cade" stop-opacity=".72"/><stop offset="1" stop-color="#6f9fbc" stop-opacity=".6"/></linearGradient>
    <radialGradient id="${p}-mirror" cx=".38" cy=".34" r=".85"><stop offset="0" stop-color="#f4f8fb"/><stop offset=".45" stop-color="#c9d6e1"/><stop offset=".8" stop-color="#8fa5b8"/><stop offset="1" stop-color="#6d8499"/></radialGradient>
    <linearGradient id="${p}-matte" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdd5dc"/><stop offset=".42" stop-color="#f2f5f7"/><stop offset="1" stop-color="#b9c3cc"/></linearGradient>
    <linearGradient id="${p}-foam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262c34"/><stop offset="1" stop-color="#171b21"/></linearGradient>
    <linearGradient id="${p}-case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39414c"/><stop offset=".14" stop-color="#2a3038"/><stop offset="1" stop-color="#1e232a"/></linearGradient>
    <linearGradient id="${p}-brushed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#8b96a1"/><stop offset="1" stop-color="#6d7784"/></linearGradient>
    <linearGradient id="${p}-cyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#59636e"/><stop offset=".24" stop-color="#c9d2da"/><stop offset=".52" stop-color="#8b96a1"/><stop offset="1" stop-color="#39414b"/></linearGradient>
    <radialGradient id="${p}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd97a" stop-opacity=".85"/><stop offset=".45" stop-color="#f5b93f" stop-opacity=".34"/><stop offset="1" stop-color="#f5b93f" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}-knob" cx=".36" cy=".32" r=".85"><stop offset="0" stop-color="#8b96a1"/><stop offset=".55" stop-color="#454e59"/><stop offset="1" stop-color="#22272f"/></radialGradient>
    <linearGradient id="${p}-dial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0ead8"/><stop offset="1" stop-color="#ddd3ba"/></linearGradient>
    </defs>`;
  }
  /* Soft contact shadow on the bench, offset down-right because
     the key light sits upper left. Anchor: centre (cx,cy). */
  function shadow(cx,cy,rx,op){
    return `<ellipse cx="${n(cx+rx*.07)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(Math.min(9,Math.max(2.4,rx*.11)))}" fill="#000" opacity="${op==null?.34:op}"/>`;
  }
  /* Knurled thumb knob (locking and tilt screws). rot turns the
     knurl ticks, e.g. while a carrier is being dragged. */
  function knob(o){
    const r=o.r||8,rot=o.rot||0;let ticks="";
    for(let k=0;k<12;k++){
      const a=(k*30+rot)*Math.PI/180;
      ticks+=`M ${n(o.x+Math.cos(a)*r*.78)} ${n(o.y+Math.sin(a)*r*.78)} L ${n(o.x+Math.cos(a)*r*.97)} ${n(o.y+Math.sin(a)*r*.97)} `;
    }
    ticks=`<path d="${ticks}" stroke="#14181d" stroke-width="1.1"/>`;
    return `<g><circle cx="${n(o.x+1)}" cy="${n(o.y+1.6)}" r="${n(r)}" fill="#000" opacity=".35"/><circle cx="${n(o.x)}" cy="${n(o.y)}" r="${n(r)}" fill="url(#${o.p||"ok"}-knob)" stroke="#0e1114" stroke-width="1"/>${ticks}<circle cx="${n(o.x)}" cy="${n(o.y)}" r="${n(r*.34)}" fill="#2c333c" stroke="#0e1114" stroke-width=".8"/><line x1="${n(o.x-r*.24)}" y1="${n(o.y)}" x2="${n(o.x+r*.24)}" y2="${n(o.y)}" stroke="#aeb8c2" stroke-width="1.1" transform="rotate(${rot} ${n(o.x)} ${n(o.y)})"/></g>`;
  }
  /* Small slotted screw head, for case and panel corners. */
  function screw(x,y,r,angle,p){
    r=r||2.6;
    return `<g><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${p||"ok"}-knob)" stroke="#0e1114" stroke-width=".7"/><line x1="${n(x-r*.72)}" y1="${n(y)}" x2="${n(x+r*.72)}" y2="${n(y)}" stroke="#14181d" stroke-width="1" transform="rotate(${angle||35} ${n(x)} ${n(y)})"/></g>`;
  }
  /* Engraved equipment label: dark plate, pale stamped text.
     Anchor: plate centre (x,y); w/h plate size. */
  function plate(o){
    const w=o.w||84,h=o.h||18;
    return `<g><rect x="${n(o.x-w/2)}" y="${n(o.y-h/2)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#14181d" stroke="#4a545f" stroke-width=".9"/><rect x="${n(o.x-w/2+1.5)}" y="${n(o.y-h/2+1.5)}" width="${n(w-3)}" height="${n(h-3)}" rx="2" fill="none" stroke="#ffffff" stroke-opacity=".07"/><text x="${n(o.x)}" y="${n(o.y+3.4)}" text-anchor="middle" font-size="${o.fs||9.5}" font-weight="700" letter-spacing=".6" fill="${o.col||"#d7dee6"}">${o.label||""}</text></g>`;
  }
  /* Optical rail: extruded aluminium bar with a top face, a front
     face carrying the engraved scale, end stops with rubber
     bumpers, and feet. Anchor: left end x0, right end x1, top
     surface y. scale={cm0:scene x of 0 cm, px:units per cm,
     from,to:cm range, step:smallest tick in cm} draws ticks and
     numerals on the front face; omit scale for a plain rail. */
  function rail(o){
    const p=o.p||"ok",x0=o.x0,x1=o.x1,y=o.y,h=o.h||56;
    let s=shadow((x0+x1)/2,y+h+13,(x1-x0)/2,.30);
    s+=`<path d="M ${n(x0)} ${n(y)} L ${n(x0+10)} ${n(y-8)} L ${n(x1+10)} ${n(y-8)} L ${n(x1)} ${n(y)} Z" fill="url(#${p}-alu)" stroke="#10131a" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x0)}" y="${n(y)}" width="${n(x1-x0)}" height="${n(h)}" fill="url(#${p}-aluFace)" stroke="#10131a" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x0)}" y="${n(y)}" width="${n(x1-x0)}" height="3" fill="#e8eef4" opacity=".5"/>`;
    s+=`<rect x="${n(x0+4)}" y="${n(y+9)}" width="${n(x1-x0-8)}" height="5" rx="2.5" fill="#14181d" opacity=".55"/>`;
    if(o.scale){
      const sc=o.scale,step=sc.step||0.5;
      let maj="",min="",nums="";
      for(let cm=sc.from;cm<=sc.to+1e-9;cm+=step){
        const x=sc.cm0+cm*sc.px,is5=Math.abs(cm/5-Math.round(cm/5))<1e-9,is1=Math.abs(cm-Math.round(cm))<1e-9;
        const seg=`M ${n(x)} ${n(y+18)} L ${n(x)} ${n(y+(is5?36:is1?30:25))} `;
        if(is5){maj+=seg;nums+=`<text x="${n(x)}" y="${n(y+h-5)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#e8eef4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(cm)}</text>`;}
        else min+=seg;
      }
      s+=`<path d="${min}" stroke="#14181d" stroke-width=".9" opacity=".75"/><path d="${maj}" stroke="#14181d" stroke-width="1.5" opacity=".85"/>`+nums;
    }
    [x0+16,x1-16].forEach(fx=>{
      s+=`<path d="M ${n(fx-17)} ${n(y+h)} L ${n(fx+17)} ${n(y+h)} L ${n(fx+22)} ${n(y+h+15)} L ${n(fx-22)} ${n(y+h+15)} Z" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    });
    [x0,x1-14].forEach((ex,i)=>{
      s+=`<g><rect x="${n(ex)}" y="${n(y-16)}" width="14" height="${n(h+16)}" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/><rect x="${n(ex+(i?0:11))}" y="${n(y-10)}" width="3" height="${n(h+4)}" fill="#0c0e11"/>${screw(ex+7,y-8,2.6,i?120:40,p)}</g>`;
    });
    return s;
  }
  /* Sliding carrier / upright base that wraps the rail top.
     Anchor: centre x, top y. w width; indexCol colours the index
     mark that points at the scale; screwRot turns the locking
     knob (pass the standing position so it visibly turns while
     dragging); selected draws the amber grab highlight, hlH
     scene units tall above the carrier (default 160, one bench
     upright). */
  function carrier(o){
    const p=o.p||"ok",w=o.w||46,x=o.x,y=o.y,h=o.h||52;
    let s="";
    if(o.selected){const hlH=o.hlH||160;s+=`<rect x="${n(x-w/2-13)}" y="${n(y-hlH)}" width="${n(w+26)}" height="${n(h+hlH+8)}" rx="9" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4" opacity=".9"/>`;}
    s+=`<path d="M ${n(x-w/2)} ${n(y)} L ${n(x-w/2+8)} ${n(y-6)} L ${n(x+w/2+8)} ${n(y-6)} L ${n(x+w/2)} ${n(y)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x+w/2)} ${n(y)} L ${n(x+w/2+8)} ${n(y-6)} L ${n(x+w/2+8)} ${n(y+h-6)} L ${n(x+w/2)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x-w/2)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x-w/2)}" y="${n(y)}" width="${n(w)}" height="3" fill="#e8eef4" opacity=".28"/>`;
    s+=`<rect x="${n(x-9)}" y="${n(y-13)}" width="18" height="14" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    s+=knob({p:p,x:x+w/2-2,y:y+h-13,r:8.5,rot:o.screwRot||0});
    s+=`<path d="M ${n(x-5)} ${n(y+h-2)} L ${n(x+5)} ${n(y+h-2)} L ${n(x)} ${n(y+h+9)} Z" fill="${o.indexCol||"#f0b93e"}" stroke="#0e1114" stroke-width=".8"/>`;
    s+=`<line x1="${n(x)}" y1="${n(y+h+9)}" x2="${n(x)}" y2="${n(y+h+17)}" stroke="${o.indexCol||"#f0b93e"}" stroke-width="1.8"/>`;
    return s;
  }
  /* Vertical steel post with a collar, from y0 (top, at the
     element) to y1 (bottom, into the carrier socket). */
  function stem(o){
    const p=o.p||"ok";
    return `<rect x="${n(o.x-3.6)}" y="${n(o.y0)}" width="7.2" height="${n(o.y1-o.y0)}" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".8"/><rect x="${n(o.x-6.5)}" y="${n(o.y1-9)}" width="13" height="9" rx="2" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width=".9"/>`;
  }
  /* Pair of knurled tilt screws on a bracket at the side of a
     mount (the screws a student turns to tilt a mirror or lens).
     Anchor: bracket centre (x,y); dy half-spacing. */
  function tiltScrews(o){
    const p=o.p||"ok",dy=o.dy||52;
    return `<rect x="${n(o.x-4)}" y="${n(o.y-dy-9)}" width="8" height="${n(dy*2+18)}" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width=".9"/>`
      +knob({p:p,x:o.x+3,y:o.y-dy,r:7,rot:o.rot||20})
      +knob({p:p,x:o.x+3,y:o.y+dy,r:7,rot:(o.rot||20)+55});
  }
  /* Convex lens in a ring mount: black anodised ring (narrow
     elliptical face), glass with an upper-left glint and a faint
     diagonal reflection, tilt screws, and a stem down to stemY.
     Anchor: optical centre (x,y); ry ring half-height, rx ring
     half-width. label is engraved on a plate under the ring. */
  function lens(o){
    const p=o.p||"ok",ry=o.ry||76,rx=o.rx||27,x=o.x,y=o.y;
    let s=o.shadow===false?"":shadow(x,y+ry+34,rx+16,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:y+ry-8,y1:o.stemY});
    s+=`<ellipse cx="${n(x+6)}" cy="${n(y-4)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx-6)}" ry="${n(ry-7)}" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x)} ${n(y-ry+9)} C ${n(x-rx*.52)} ${n(y-ry*.42)} ${n(x-rx*.52)} ${n(y+ry*.42)} ${n(x)} ${n(y+ry-9)} C ${n(x+rx*.52)} ${n(y+ry*.42)} ${n(x+rx*.52)} ${n(y-ry*.42)} ${n(x)} ${n(y-ry+9)} Z" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.1"/>`;
    if(ry>20){
      s+=`<path d="M ${n(x-rx*.58)} ${n(y-ry*.52)} Q ${n(x-rx*.3)} ${n(y-ry*.86)} ${n(x+rx*.34)} ${n(y-ry*.8)}" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="2.6" stroke-linecap="round"/>`;
      s+=`<path d="M ${n(x-rx*.55)} ${n(y+ry*.55)} L ${n(x+rx*.45)} ${n(y-ry*.3)} L ${n(x+rx*.62)} ${n(y-ry*.12)} L ${n(x-rx*.38)} ${n(y+ry*.72)} Z" fill="#ffffff" opacity=".13"/>`;
    }else{
      s+=`<path d="M ${n(x-rx*.45)} ${n(y-ry*.55)} L ${n(x+rx*.3)} ${n(y-ry*.8)}" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>`;
    }
    if(o.tilt!==false)s+=tiltScrews({p:p,x:x+rx+7,y:y,dy:ry*.72,rot:o.rot});
    if(o.label)s+=plate({x:x,y:y+ry+22,w:o.labelW||118,h:18,label:o.label,fs:9.5});
    return s;
  }
  /* Concave mirror in its mount: silvery coated face shaded
     darker toward the hollow centre, housing thickness behind,
     tilt screws, stem to stemY, optional engraved label plate.
     Anchor: optical centre (x,y); ry/rx as for the lens. */
  function mirror(o){
    const p=o.p||"ok",ry=o.ry||76,rx=o.rx||27,x=o.x,y=o.y;
    let s=o.shadow===false?"":shadow(x,y+ry+34,rx+16,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:y+ry-8,y1:o.stemY});
    s+=`<ellipse cx="${n(x+8)}" cy="${n(y-4)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx-6)}" ry="${n(ry-7)}" fill="url(#${p}-mirror)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<ellipse cx="${n(x+3)}" cy="${n(y)}" rx="${n(rx*.52)}" ry="${n(ry*.8)}" fill="#5d7488" opacity=".30"/>`;
    if(ry>20){
      s+=`<path d="M ${n(x-rx*.58)} ${n(y-ry*.52)} Q ${n(x-rx*.3)} ${n(y-ry*.86)} ${n(x+rx*.34)} ${n(y-ry*.8)}" fill="none" stroke="#ffffff" stroke-opacity=".9" stroke-width="2.8" stroke-linecap="round"/>`;
      s+=`<path d="M ${n(x-rx*.5)} ${n(y+ry*.6)} L ${n(x+rx*.5)} ${n(y-ry*.24)} L ${n(x+rx*.64)} ${n(y-ry*.05)} L ${n(x-rx*.34)} ${n(y+ry*.76)} Z" fill="#ffffff" opacity=".20"/>`;
    }else{
      s+=`<path d="M ${n(x-rx*.45)} ${n(y-ry*.55)} L ${n(x+rx*.3)} ${n(y-ry*.8)}" stroke="#ffffff" stroke-opacity=".85" stroke-width="1.4" stroke-linecap="round"/>`;
    }
    if(o.tilt!==false)s+=tiltScrews({p:p,x:x+rx+9,y:y,dy:ry*.72,rot:o.rot});
    if(o.label)s+=plate({x:x,y:y+ry+22,w:o.labelW||118,h:18,label:o.label,fs:9.5});
    return s;
  }
  /* Illuminated arrow object: lamp housing with cooling slots,
     a glowing arrow aperture on its front face, a power LED and
     a stem to stemY. Anchor: housing centre x, optical axis
     axisY; arrowH is the arrow height above the axis, on lights
     the arrow and the LED. The cable to the power supply is
     drawn separately with OK.cable so it can flex as the
     carrier moves. */
  function lamp(o){
    const p=o.p||"ok",x=o.x,axisY=o.axisY,ah=o.arrowH||56,on=o.on!==false;
    const top=axisY-ah-18,bot=axisY+76,w=48;
    let s=shadow(x,bot+34,38,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:bot-6,y1:o.stemY});
    s+=`<path d="M ${n(x+w/2)} ${n(top)} L ${n(x+w/2+9)} ${n(top-7)} L ${n(x+w/2+9)} ${n(bot-7)} L ${n(x+w/2)} ${n(bot)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<path d="M ${n(x-w/2)} ${n(top)} L ${n(x-w/2+9)} ${n(top-7)} L ${n(x+w/2+9)} ${n(top-7)} L ${n(x+w/2)} ${n(top)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x-w/2)}" y="${n(top)}" width="${w}" height="${n(bot-top)}" rx="5" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    let lv="";for(let k=0;k<4;k++)lv+=`M ${n(x-w/2+6)} ${n(top+8.3+k*6)} L ${n(x-w/2+21)} ${n(top+8.3+k*6)} `;
    s+=`<path d="${lv}" stroke="#0c0e11" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
    s+=`<circle cx="${n(x+w/2-9)}" cy="${n(top+11)}" r="3" fill="${on?"#57c98a":"#39414b"}" stroke="#0e1114" stroke-width=".8"/>`;
    if(on)s+=`<circle cx="${n(x+w/2-9)}" cy="${n(top+11)}" r="6.5" fill="#57c98a" opacity=".22"/>`;
    s+=`<rect x="${n(x-15)}" y="${n(top+17)}" width="30" height="${n(bot-top-29)}" rx="4" fill="#10131a" stroke="#39414b" stroke-width="1"/>`;
    if(on)s+=`<ellipse cx="${n(x)}" cy="${n(axisY-ah/2)}" rx="21" ry="${n(ah*.72)}" fill="url(#${p}-glow)"/>`;
    const acol=on?"#ffc95e":"#5d6672";
    s+=`<path d="M ${n(x)} ${n(axisY)} L ${n(x)} ${n(axisY-ah+7)} M ${n(x-6)} ${n(axisY-ah+15)} L ${n(x)} ${n(axisY-ah+4)} L ${n(x+6)} ${n(axisY-ah+15)}" stroke="${acol}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(axisY+22)}" r="3.4" fill="${acol}"/>`;
    s+=plate({x:x,y:bot-9,w:38,h:13,label:o.label||"6 V",fs:8.5});
    return s;
  }
  /* Ground-glass screen on its carrier: framed matte card with a
     faint printed grid, showing the inverted arrow image.
     Anchor: card centre x, optical axis axisY. imgH = image
     height below the axis (0 = no image), blur = defocus in
     scene units rendered as layered translucent arrows (never a
     filter), real=false shows only a diffuse patch. */
  function screen(o){
    const p=o.p||"ok",x=o.x,axisY=o.axisY,top=axisY-74,bot=axisY+76,w=o.w||42;
    let s=shadow(x,bot+34,36,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:bot-6,y1:o.stemY});
    s+=`<path d="M ${n(x+w/2)} ${n(top)} L ${n(x+w/2+8)} ${n(top-6)} L ${n(x+w/2+8)} ${n(bot-6)} L ${n(x+w/2)} ${n(bot)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x-w/2)}" y="${n(top)}" width="${w}" height="${n(bot-top)}" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x-w/2+5)}" y="${n(top+6)}" width="${n(w-10)}" height="${n(bot-top-12)}" rx="2" fill="url(#${p}-matte)" stroke="#0e1114" stroke-width=".9"/>`;
    let grid="";for(let gy=top+22;gy<bot-10;gy+=16)grid+=`M ${n(x-w/2+5)} ${n(gy)} L ${n(x+w/2-5)} ${n(gy)} `;
    s+=`<path d="${grid}" stroke="#8b96a1" stroke-width=".6" opacity=".35"/>`;
    s+=`<line x1="${n(x)}" y1="${n(top+6)}" x2="${n(x)}" y2="${n(bot-6)}" stroke="#8b96a1" stroke-width=".7" opacity=".45"/>`;
    if(o.real===false){
      s+=`<ellipse cx="${n(x)}" cy="${n(axisY+16)}" rx="9" ry="34" fill="#e8a33d" opacity=".20"/><ellipse cx="${n(x)}" cy="${n(axisY+16)}" rx="5" ry="24" fill="#e8a33d" opacity=".18"/>`;
    }else if(o.imgH>0){
      const blur=Math.min(6,o.blur||0),ph=Math.min(bot-axisY-12,o.imgH*(1+Math.min(.5,blur*.09)));
      const arrow=(dx,dy,wd,op)=>`<path d="M ${n(x+dx)} ${n(axisY+4+dy)} L ${n(x+dx)} ${n(axisY+ph-6+dy)} M ${n(x-5.5+dx)} ${n(axisY+ph-15+dy)} L ${n(x+dx)} ${n(axisY+ph-3+dy)} L ${n(x+5.5+dx)} ${n(axisY+ph-15+dy)}" stroke="#1d6fb8" stroke-width="${n(wd)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
      if(blur>.4){
        s+=arrow(-blur*.8,blur*.5,3.4+blur*1.1,.16)+arrow(blur*.8,-blur*.4,3.4+blur*1.1,.16)
          +arrow(0,blur*.7,3.2+blur,.20)+arrow(0,-blur*.5,3.2+blur,.20);
      }
      s+=arrow(0,0,3.4,blur>.4?.55:.95);
      s+=`<circle cx="${n(x)}" cy="${n(axisY+ph+9)}" r="2.8" fill="#1d6fb8" opacity="${blur>.4?.4:.9}"/>`;
    }
    return s;
  }
  /* Bench power supply: brushed-metal front panel, rocker switch
     (tilted by on), indicator LED, red and black binding posts,
     cooling slots and an engraved rating plate. Anchor: front
     face top-left (x,y), w/h size. */
  function psu(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||124,h=o.h||74,on=o.on!==false;
    let s=shadow(x+w/2,y+h+7,w/2+6,.36);
    s+=`<path d="M ${n(x)} ${n(y)} L ${n(x+11)} ${n(y-9)} L ${n(x+w+11)} ${n(y-9)} L ${n(x+w)} ${n(y)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<path d="M ${n(x+w)} ${n(y)} L ${n(x+w+11)} ${n(y-9)} L ${n(x+w+11)} ${n(y+h-9)} L ${n(x+w)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="5" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1.3"/>`;
    let vents="";for(let k=0;k<5;k++)vents+=`M ${n(x+11.5+k*7)} ${n(y+8)} L ${n(x+11.5+k*7)} ${n(y+24)} `;
    s+=`<path d="${vents}" stroke="#39414b" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
    s+=plate({x:x+w-38,y:y+15,w:64,h:16,label:o.label||"DC 6 V",fs:9.5,col:"#e8eef4"});
    const rx=x+17,ry=y+h-34;
    s+=`<rect x="${n(rx-9)}" y="${n(ry-13)}" width="18" height="27" rx="3" fill="#10131a" stroke="#39414b" stroke-width="1"/>`;
    s+=`<path d="M ${n(rx-6.5)} ${n(ry+(on?-10:-4))} L ${n(rx+6.5)} ${n(ry+(on?-10:-4))} L ${n(rx+6.5)} ${n(ry+(on?4:10))} L ${n(rx-6.5)} ${n(ry+(on?4:10))} Z" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width=".9"/>`;
    s+=`<text x="${n(rx)}" y="${n(ry+(on?-3:8))}" text-anchor="middle" font-size="8" font-weight="700" fill="#e8eef4">${on?"I":"O"}</text>`;
    s+=`<circle cx="${n(x+44)}" cy="${n(ry)}" r="4" fill="${on?"#e0483e":"#39414b"}" stroke="#0e1114" stroke-width=".9"/>`;
    if(on)s+=`<circle cx="${n(x+44)}" cy="${n(ry)}" r="8.5" fill="#e0483e" opacity=".20"/>`;
    [[x+w-44,"#c93a32"],[x+w-18,"#1c2026"]].forEach(bp=>{
      s+=`<circle cx="${n(bp[0])}" cy="${n(ry)}" r="8" fill="${bp[1]}" stroke="#0e1114" stroke-width="1.1"/><circle cx="${n(bp[0])}" cy="${n(ry)}" r="3.4" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".8"/>`;
      let kn="";for(let k=0;k<8;k++){const a=k*Math.PI/4;kn+=`M ${n(bp[0]+Math.cos(a)*6.4)} ${n(ry+Math.sin(a)*6.4)} L ${n(bp[0]+Math.cos(a)*7.8)} ${n(ry+Math.sin(a)*7.8)} `;}
      s+=`<path d="${kn}" stroke="#0e1114" stroke-width="1"/>`;
    });
    return s;
  }
  /* Flexible power cable between two points, sagging under its
     own weight. Draw before the rail so it passes behind it. */
  function cable(o){
    const sag=o.sag==null?46:o.sag;
    const mx=(o.x1+o.x2)/2,my=Math.max(o.y1,o.y2)+sag;
    const d=`M ${n(o.x1)} ${n(o.y1)} C ${n(o.x1+(mx-o.x1)*.4)} ${n(my)} ${n(o.x2-(o.x2-mx)*.4)} ${n(my)} ${n(o.x2)} ${n(o.y2)}`;
    return `<path d="${d}" fill="none" stroke="#0c0e11" stroke-width="4.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#39414b" stroke-width="1.6" stroke-linecap="round" opacity=".8" transform="translate(0 -1.2)"/>`;
  }
  /* Laser source for the interference benches: cylindrical metal
     housing with cooling fins, aperture bezel with a glowing
     output window, warning label, key switch and LED on top,
     post and base down to baseY. Anchor: housing left x, beam
     axis y. on lights the aperture and LED; color is the beam
     colour; label is the engraved wavelength plate. Draw the
     beam itself with OK.beam. */
  function laser(o){
    const p=o.p||"ok",x=o.x,y=o.y,len=o.len||150,h=o.h||46,on=o.on!==false,col=o.color||"#e0483e";
    let s=shadow(x+len/2,(o.baseY||y+86)+6,len/2,.34);
    if(o.baseY){
      s+=stem({p:p,x:x+len*.42,y0:y+h/2-4,y1:o.baseY-8});
      s+=`<ellipse cx="${n(x+len*.42)}" cy="${n(o.baseY)}" rx="34" ry="8" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    }
    s+=`<rect x="${n(x)}" y="${n(y-h/2)}" width="${n(len)}" height="${h}" rx="${n(h/2)}" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.3"/>`;
    for(let k=0;k<7;k++){
      const fx=x+16+k*11;
      s+=`<rect x="${n(fx)}" y="${n(y-h/2-3)}" width="4.5" height="${h+6}" rx="2" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width=".8"/>`;
    }
    s+=`<rect x="${n(x+len-26)}" y="${n(y-h/2+3)}" width="20" height="${h-6}" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<circle cx="${n(x+len-4)}" cy="${n(y)}" r="7" fill="#10131a" stroke="#59636e" stroke-width="1.4"/>`;
    s+=`<circle cx="${n(x+len-4)}" cy="${n(y)}" r="3" fill="${on?col:"#39414b"}"/>`;
    if(on)s+=`<circle cx="${n(x+len-4)}" cy="${n(y)}" r="9" fill="${col}" opacity=".28"/>`;
    s+=`<path d="M ${n(x+len-52)} ${n(y-9)} L ${n(x+len-42)} ${n(y+8)} L ${n(x+len-62)} ${n(y+8)} Z" fill="#f0b93e" stroke="#0e1114" stroke-width="1"/><text x="${n(x+len-52)}" y="${n(y+6)}" text-anchor="middle" font-size="10" font-weight="800" fill="#14181d">!</text>`;
    s+=plate({x:x+len*.52,y:y+h/2+13,w:76,h:15,label:o.label||"632.8 nm",fs:9});
    s+=`<circle cx="${n(x+24)}" cy="${n(y-h/2-8)}" r="5" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width=".9"/><line x1="${n(x+24)}" y1="${n(y-h/2-8)}" x2="${n(x+27.5)}" y2="${n(y-h/2-12)}" stroke="#e8eef4" stroke-width="1.6"/>`;
    s+=`<circle cx="${n(x+42)}" cy="${n(y-h/2-8)}" r="3.2" fill="${on?col:"#39414b"}" stroke="#0e1114" stroke-width=".8"/>`;
    return s;
  }
  /* A laser beam: bright core inside a soft halo, one straight
     segment. color follows the sample wavelength. */
  function beam(o){
    const col=o.color||"#e0483e",w=o.w||2;
    return `<line x1="${n(o.x1)}" y1="${n(o.y1)}" x2="${n(o.x2)}" y2="${n(o.y2)}" stroke="${col}" stroke-width="${n(w*3.4)}" opacity=".16" stroke-linecap="round"/><line x1="${n(o.x1)}" y1="${n(o.y1)}" x2="${n(o.x2)}" y2="${n(o.y2)}" stroke="${col}" stroke-width="${n(w)}" opacity=".92" stroke-linecap="round"/><line x1="${n(o.x1)}" y1="${n(o.y1)}" x2="${n(o.x2)}" y2="${n(o.y2)}" stroke="#ffffff" stroke-width="${n(w*.42)}" opacity=".85" stroke-linecap="round"/>`;
  }
  /* Beam-splitter cube in its holder: glass cube with the
     diagonal coating plane visible, top and side faces, post to
     stemY. Anchor: cube centre (x,y), size = face width. */
  function beamSplitter(o){
    const p=o.p||"ok",x=o.x,y=o.y,s2=(o.size||54)/2;
    let s=shadow(x,y+s2+30,s2+12,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:y+s2-4,y1:o.stemY});
    s+=`<path d="M ${n(x-s2)} ${n(y-s2)} L ${n(x-s2+10)} ${n(y-s2-8)} L ${n(x+s2+10)} ${n(y-s2-8)} L ${n(x+s2)} ${n(y-s2)} Z" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1" opacity=".85"/>`;
    s+=`<path d="M ${n(x+s2)} ${n(y-s2)} L ${n(x+s2+10)} ${n(y-s2-8)} L ${n(x+s2+10)} ${n(y+s2-8)} L ${n(x+s2)} ${n(y+s2)} Z" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1" opacity=".7"/>`;
    s+=`<rect x="${n(x-s2)}" y="${n(y-s2)}" width="${n(s2*2)}" height="${n(s2*2)}" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<line x1="${n(x-s2)}" y1="${n(y+s2)}" x2="${n(x+s2)}" y2="${n(y-s2)}" stroke="#e8eef4" stroke-width="2.4" opacity=".75"/>`;
    s+=`<line x1="${n(x-s2)}" y1="${n(y+s2)}" x2="${n(x+s2)}" y2="${n(y-s2)}" stroke="#7fb2cf" stroke-width="1" opacity=".9"/>`;
    s+=`<path d="M ${n(x-s2+6)} ${n(y-s2+14)} L ${n(x-s2+20)} ${n(y-s2+5)}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
    s+=`<rect x="${n(x-s2-4)}" y="${n(y+s2-2)}" width="${n(s2*2+14)}" height="9" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    return s;
  }
  /* Micrometer screw: sleeve with an engraved millimetre scale,
     knurled thimble whose divisions pass a fixed index line, and
     the spindle. Anchor: sleeve left x, axis y. rot (degrees)
     turns the thimble divisions; reading is engraved under the
     sleeve when given. The student drags around the thimble. */
  function micrometer(o){
    const p=o.p||"ok",x=o.x,y=o.y,rot=o.rot||0;
    let s=shadow(x+86,y+34,86,.30);
    s+=`<rect x="${n(x)}" y="${n(y-13)}" width="86" height="26" rx="4" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.2"/>`;
    let st2="",sn2="";
    for(let k=0;k<=10;k++){
      const tx=x+8+k*7.4;
      st2+=`M ${n(tx)} ${n(y)} L ${n(tx)} ${n(y-(k%5===0?9:5.5))} `;
      if(k%5===0)sn2+=`<text x="${n(tx)}" y="${n(y+11)}" text-anchor="middle" font-size="7.5" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${k}</text>`;
    }
    s+=`<path d="${st2}" stroke="#14181d" stroke-width="1"/>`+sn2;
    s+=`<line x1="${n(x+4)}" y1="${n(y)}" x2="${n(x+82)}" y2="${n(y)}" stroke="#14181d" stroke-width="1"/>`;
    const thx=x+86;
    s+=`<rect x="${n(thx)}" y="${n(y-19)}" width="58" height="38" rx="5" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.3"/>`;
    for(let k=0;k<14;k++){
      const a=(k*(360/14)+rot)*Math.PI/180,dy=Math.sin(a)*16.5;
      if(Math.cos(a)>-.25)s+=`<line x1="${n(thx+3)}" y1="${n(y+dy)}" x2="${n(thx+15)}" y2="${n(y+dy)}" stroke="#14181d" stroke-width="1" opacity="${n(.35+.6*Math.abs(Math.cos(a)))}"/>`;
    }
    let kn2="";for(let k=0;k<10;k++)kn2+=`M ${n(thx+34+k*2.2)} ${n(y-19)} L ${n(thx+34+k*2.2)} ${n(y+19)} `;
    s+=`<path d="${kn2}" stroke="#14181d" stroke-width="1" opacity=".45"/>`;
    s+=`<path d="M ${n(thx-2)} ${n(y-24)} L ${n(thx+6)} ${n(y-24)} L ${n(thx+2)} ${n(y-17)} Z" fill="#f0b93e" stroke="#0e1114" stroke-width=".8"/>`;
    s+=`<rect x="${n(thx+58)}" y="${n(y-8)}" width="26" height="16" rx="3" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1"/>`;
    if(o.reading)s+=plate({x:x+72,y:y+34,w:104,h:16,label:o.reading,fs:9.5});
    return s;
  }
  /* Rotation stage: graduated disc seen in shallow perspective,
     degree ticks around the rim, a fixed vernier window at the
     front, centre post and a side drive knob. Anchor: disc
     centre (x,y), r disc radius; angle (degrees) turns the
     scale under the vernier. The student drags tangentially. */
  function rotationStage(o){
    const p=o.p||"ok",x=o.x,y=o.y,r=o.r||64,ang=o.angle||0,ry=r*.34;
    let s=shadow(x,y+ry+16,r+8,.34);
    s+=`<path d="M ${n(x-r)} ${n(y)} L ${n(x-r)} ${n(y+13)} A ${n(r)} ${n(ry)} 0 0 0 ${n(x+r)} ${n(y+13)} L ${n(x+r)} ${n(y)} A ${n(r)} ${n(ry)} 0 0 1 ${n(x-r)} ${n(y)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(ry)}" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r-13)}" ry="${n(ry-5)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    let rticks="",rnums="";
    for(let k=0;k<36;k++){
      const a=(k*10+ang)*Math.PI/180,c=Math.cos(a),sn=Math.sin(a),long=k%9===0;
      rticks+=`M ${n(x+c*(r-4))} ${n(y+sn*(ry-2))} L ${n(x+c*(r-(long?13:9)))} ${n(y+sn*(ry-(long?5.5:4)))} `;
      if(long)rnums+=`<text x="${n(x+c*(r-20))}" y="${n(y+sn*(ry-8)+3)}" text-anchor="middle" font-size="8" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">${(k*10)%360}</text>`;
    }
    s+=`<path d="${rticks}" stroke="#e8eef4" stroke-width="1" opacity=".85"/>`+rnums;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="7" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<g><rect x="${n(x-21)}" y="${n(y+ry-3)}" width="42" height="17" rx="3" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1.1"/>`;
    for(let k=0;k<10;k++)s+=`<line x1="${n(x-17+k*3.8)}" y1="${n(y+ry+1)}" x2="${n(x-17+k*3.8)}" y2="${n(y+ry+(k===5?9:6))}" stroke="#14181d" stroke-width=".9"/>`;
    s+=`<line x1="${n(x)}" y1="${n(y+ry-3)}" x2="${n(x)}" y2="${n(y+ry+11)}" stroke="#c93a32" stroke-width="1.4"/></g>`;
    s+=knob({p:p,x:x+r+4,y:y+8,r:9,rot:ang});
    return s;
  }
  /* Photodetector: housing with an aperture window facing left,
     a status LED, rating plate and a cable stub. Anchor: housing
     centre (x,y); on lights the LED in color. */
  function photodetector(o){
    const p=o.p||"ok",x=o.x,y=o.y,on=o.on!==false,col=o.color||"#57c98a";
    let s=shadow(x,y+52,40,.32);
    if(o.stemY)s+=stem({p:p,x:x,y0:y+34,y1:o.stemY});
    s+=`<path d="M ${n(x+27)} ${n(y-38)} L ${n(x+36)} ${n(y-45)} L ${n(x+36)} ${n(y+31)} L ${n(x+27)} ${n(y+38)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x-27)}" y="${n(y-38)}" width="54" height="76" rx="6" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<circle cx="${n(x-8)}" cy="${n(y-8)}" r="15" fill="#10131a" stroke="#59636e" stroke-width="2"/>`;
    s+=`<circle cx="${n(x-8)}" cy="${n(y-8)}" r="9" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x-14)} ${n(y-15)} A 9 9 0 0 1 ${n(x-4)} ${n(y-17)}" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/>`;
    s+=`<circle cx="${n(x+17)}" cy="${n(y-27)}" r="3.2" fill="${on?col:"#39414b"}" stroke="#0e1114" stroke-width=".8"/>`;
    if(on)s+=`<circle cx="${n(x+17)}" cy="${n(y-27)}" r="7" fill="${col}" opacity=".20"/>`;
    s+=plate({x:x,y:y+24,w:46,h:15,label:o.label||"Si PD",fs:8.5});
    s+=cable({x1:x+30,y1:y+30,x2:x+66,y2:y+52,sag:16});
    return s;
  }
  /* Analog panel meter: cream dial, coloured zones, needle and
     a digital window. Anchor: housing top-left (x,y), w/h size.
     value is read on the 0..max scale; zones=[[from,to,color]]
     in scale units; label titles the dial; unit suffixes the
     digital readout; foot is a small line under the dial. This
     is an instrument the student reads, never a bare bar. */
  function meter(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||200,h=o.h||120,max=o.max||100;
    const cx=x+w/2,cy=y+h-34,R=Math.min(w*.34,h*.44);
    const pt=v=>{const a=(-55+110*Math.max(0,Math.min(max,v))/max)*Math.PI/180;return [cx+Math.sin(a)*R,cy-Math.cos(a)*R];};
    let s=shadow(cx,y+h+6,w/2,.34);
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-case)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x+8)}" y="${n(y+8)}" width="${n(w-16)}" height="${n(h-40)}" rx="7" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<text x="${n(cx)}" y="${n(y+24)}" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.1" fill="#4a4232">${o.label||""}</text>`;
    (o.zones||[]).forEach(z=>{
      const a=pt(z[0]),b=pt(z[1]);
      s+=`<path d="M ${n(a[0])} ${n(a[1])} A ${n(R)} ${n(R)} 0 0 1 ${n(b[0])} ${n(b[1])}" fill="none" stroke="${z[2]}" stroke-width="5" opacity=".85"/>`;
    });
    let mticks="",mnums="";
    for(let v=0;v<=max;v+=max/10){
      const a=(-55+110*v/max)*Math.PI/180,long=Math.abs(v%(max/2))<1e-9;
      mticks+=`M ${n(cx+Math.sin(a)*(R-7))} ${n(cy-Math.cos(a)*(R-7))} L ${n(cx+Math.sin(a)*(R-(long?15:11)))} ${n(cy-Math.cos(a)*(R-(long?15:11)))} `;
      if(long)mnums+=`<text x="${n(cx+Math.sin(a)*(R-23))}" y="${n(cy-Math.cos(a)*(R-23)+3.5)}" text-anchor="middle" font-size="9" font-weight="700" fill="#4a4232" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}</text>`;
    }
    s+=`<path d="${mticks}" stroke="#4a4232" stroke-width="1.2"/>`+mnums;
    const na=(-55+110*Math.max(0,Math.min(max,o.value||0))/max)*Math.PI/180;
    s+=`<line x1="${n(cx-Math.sin(na)*9)}" y1="${n(cy+Math.cos(na)*9)}" x2="${n(cx+Math.sin(na)*(R-5))}" y2="${n(cy-Math.cos(na)*(R-5))}" stroke="#22272f" stroke-width="2.6" stroke-linecap="round"/>`;
    s+=`<circle cx="${n(cx)}" cy="${n(cy)}" r="5.5" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x+12)}" y="${n(y+h-27)}" width="66" height="20" rx="4" fill="#10131a" stroke="#39414b" stroke-width="1"/>`;
    s+=`<text x="${n(x+45)}" y="${n(y+h-13)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${o.digCol||"#7ee2a0"}" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${o.digital!=null?o.digital:Math.round(o.value||0)+(o.unit||"")}</text>`;
    if(o.foot)s+=`<text x="${n(x+w-12)}" y="${n(y+h-13)}" text-anchor="end" font-size="9.5" font-weight="600" fill="${o.footCol||"#aeb9c4"}">${o.foot}</text>`;
    s+=screw(x+13,y+13,2.4,30,p)+screw(x+w-13,y+13,2.4,115,p);
    return s;
  }
  /* Foam-lined equipment case (samples tray, spare-element
     case). Anchor: top-left (x,y), w/h size; title engraved on
     the lid strip. Contents are drawn by the caller on top. */
  function equipCase(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w,h=o.h;
    let s=shadow(x+w/2,y+h+6,w/2,.34);
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-case)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x+5)}" y="${n(y+5)}" width="${n(w-10)}" height="${n(h-10)}" rx="8" fill="url(#${p}-foam)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x+5)}" y="${n(y+5)}" width="${n(w-10)}" height="3" fill="#ffffff" opacity=".06"/>`;
    if(o.title)s+=`<text x="${n(x+w/2)}" y="${n(y+20)}" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.2" fill="#9fb0bd">${o.title}</text>`;
    s+=screw(x+13,y+13,2.4,30,p)+screw(x+w-13,y+13,2.4,115,p)+screw(x+13,y+h-13,2.4,80,p)+screw(x+w-13,y+h-13,2.4,160,p);
    return s;
  }
  return {defs,shadow,knob,screw,plate,rail,carrier,stem,tiltScrews,
    lens,mirror,lamp,screen,psu,cable,laser,beam,beamSplitter,
    micrometer,rotationStage,photodetector,meter,equipCase};
})();
if(typeof window!=="undefined")window.ORB_OPTICS_KIT=ORB_OPTICS_KIT;

/* ---------- Exp 83 flagship scene: a realistic optical bench
   in a 720 x 500 workspace, drawn entirely with the shared
   ORB_OPTICS_KIT above. One graduated rail (0 to 100 cm, half
   centimetre steps) carries three sliding carriers: the
   illuminated arrow lamp (powered by the bench supply on the
   bench top, cable flexing as it moves), the mounted optical
   element (a convex lens or a concave mirror in its ring mount)
   and the ground-glass screen. The foam-lined samples case at
   the top left holds the three samples of the mounted element
   kind as physical elements in slots (the fitted one's slot
   stands empty), each labelled with its stated nominal focal
   length; the case at the top right holds the other element on
   its stand, and tapping it swaps the mounted element. The
   sharpness readout is an analog panel meter the student reads
   by its needle and digital window. Image position and
   sharpness come from focState alone, the same lens and mirror
   formula the extraction uses, at full precision; positions
   snap to the ruler step of half a centimetre, exactly the
   resolution the learner reads off the engraved rail scale.
   Scene drawing only: hit areas, drag mapping, physics, gates
   and scoring live outside this function and are untouched. */
function foc2Smp(b,el){return el==="lens"?b.sL[b.ixL]:b.sM[b.ixM];}
function foc2Ix(b,el){return el==="lens"?b.ixL:b.ixM;}
function foc2Samples(b,el){return el==="lens"?b.sL:b.sM;}
function foc2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="foc2";
  const st=focState(b),el=b.mode,AXIS=FOC2.AXIS;
  const smp=foc2Smp(b,el),samples=foc2Samples(b,el),ix=foc2Ix(b,el);
  const other=el==="lens"?"mirror":"lens";
  const ox=foc2X(st.obj),sx=foc2X(st.scr),ex=foc2X(st.ex);
  const sel=b.sel||"o";
  const RAIL_Y=322,CARR_Y=300,STEM_Y=306;
  /* ----- samples case (top left): physical elements in slots.
     Row geometry is unchanged: rows start at y=48, 28 apart, so
     the tap hit areas in the builder land exactly as before. */
  const elNameS=el==="lens"?T("عينات العدسة المحدبة","CONVEX LENS SAMPLES"):T("عينات المرآة المقعرة","CONCAVE MIRROR SAMPLES");
  let trayRows="";
  for(let s=0;s<3;s++){
    const sm=samples[s],ry=48+s*28,fitted=s===ix;
    const exS=focExtract(sm.runs,sm.f,el);
    const cnt=sm.runs.filter(r=>r.counted).length;
    const stat=fitted?T("مركّبة الآن","FITTED NOW"):exS.ok?T("مكتملة ✓","COMPLETE ✓"):T("محسوبة ","COUNTED ")+cnt+"/6";
    const statCol=fitted?"#7ee2a0":exS.ok?"#7ee2a0":"#8b96a1";
    const glyph=fitted
      ?(el==="lens"
        ?`<ellipse cx="62" cy="${ry+13}" rx="9.5" ry="11.5" fill="none" stroke="#4a545f" stroke-width="1.4" stroke-dasharray="3 3"/>`
        :`<ellipse cx="62" cy="${ry+13}" rx="9.5" ry="11.5" fill="none" stroke="#4a545f" stroke-width="1.4" stroke-dasharray="3 3"/>`)
      :(el==="lens"
        ?OK.lens({p:P,x:62,y:ry+12,ry:11.5,rx:9.5,tilt:false,shadow:false})
        :OK.mirror({p:P,x:62,y:ry+12,ry:11.5,rx:9.5,tilt:false,shadow:false}));
    trayRows+=`
    <rect x="28" y="${ry+1}" width="292" height="25" rx="6" fill="#12151a" opacity=".72"/>
    <rect x="28" y="${ry+1}" width="292" height="3" rx="1.5" fill="#ffffff" opacity=".05"/>
    <circle cx="40" cy="${ry+13}" r="9.5" fill="url(#${P}-knob)" stroke="#0e1114" stroke-width="1"/>
    <text x="40" y="${ry+17}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    ${glyph}
    <text x="80" y="${ry+17}" font-size="11.5" font-weight="700" fill="#e8eef4" dir="ltr">f = ${sm.f} cm</text>
    <circle cx="140" cy="${ry+13}" r="3.2" fill="${statCol}" stroke="#0e1114" stroke-width=".8"/>
    <text x="149" y="${ry+17}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${statCol}">${stat}</text>`;
  }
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
   ${OK.equipCase({p:P,x:20,y:18,w:308,h:120,title:elNameS})}
   ${trayRows}
   ${OK.meter({p:P,x:340,y:18,w:200,h:120,value:st.real?st.sharp:0,
     label:T("حدة الصورة على الشاشة","IMAGE SHARPNESS"),
     zones:[[0,66,"#c94f4f"],[67,91,"#e0a83e"],[92,100,"#57c98a"]],
     digital:(st.real?st.sharp:0)+" %",digCol:sharpCol,
     foot:st.real?(el==="lens"?T("عدسة محدبة","LENS"):T("مرآة مقعرة","MIRROR"))+" f="+st.f+"cm":T("لا صورة حقيقية","NO REAL IMAGE"),
     footCol:st.real?"#aeb9c4":"#e08a8a"})}
   ${OK.equipCase({p:P,x:552,y:18,w:148,h:120})}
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
   ${tag(ox,404,T("الجسم","OBJECT"),focFmt(st.obj)+" cm")}
   ${tagS(sx,446,T("الشاشة","SCREEN"),focFmt(st.scr)+" cm")}`;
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
