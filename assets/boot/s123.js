
"use strict";
/* ---------- Shared optics primitives (kept in the monolith) ----------
   The thin-lens / mirror true-image function, the optical-bench
   scene geometry, the half-centimetre formatter and the shared
   realistic-equipment library ORB_OPTICS_KIT live here, in
   index.html, because the optics benches call them directly and
   must work before any one experiment module is ever opened.
   Experiment 83's own bench code (LAB_FOC, focState, focExtract,
   foc2SceneInner, buildFocBench, paintFocData) moved out to
   labs/exp83.v1.js (Lab System V2) and is loaded on demand by the
   loader below; it uses these primitives and the kit at run time,
   unchanged, exactly as Experiments 84 and 85 now do. */
/* True image distance of a thin lens or a concave mirror, from
   1/f = 1/u + 1/v. Inside the focal length there is no real
   image: the function returns Infinity. */
function focVTrue(f,u){return u>f?f*u/(u-f):Infinity;}
const FOC2={W:720,H:500,X0:40,PX:6.4,AXIS:208};
function foc2X(cm){return FOC2.X0+cm*FOC2.PX;}
function focFmt(v){return (Math.round(v*2)/2).toFixed(1);}
/* =====================================================================
   ORBITA OPTICS EQUIPMENT KIT (shared drawn-equipment library)
   ---------------------------------------------------------------------
   One library of realistic, parameterised SVG components for every
   optics bench. It was born in the Exp 83 realism pilot module and
   was promoted here, into the shell beside the other shared optics
   primitives, in Optics Realism Batch 2, so every bench module
   (83, 84, 85, the rest of the optics benches and the nine new
   experiments 92-100) calls the same functions and the room feels
   like one real laboratory, not a row of cartoons. The library is
   the global ORB_OPTICS_KIT, also published as
   window.ORB_OPTICS_KIT; bench modules must call it, never copy
   it. The component API is exactly the pilot's, with one additive
   option from the same batch: lens({kind:"concave"}) draws the
   biconcave glass profile inside the same ring mount (the default
   convex output is byte-identical to the pilot's). Optics
   Realism Batch 3 added the spectrometer and travelling
   microscope hardware for Experiments 62 and 86 (dividedCircle,
   spectrometerTable, prismGlass, collimatorTube, dischargeLamp,
   lampSupply, telescopeTube, eyepieceView, liquidTank,
   travellingMicroscope), each documented at its function.
   Sample selection is never drawn in a scene: it lives in the
   dock sample popover only, so no kit component draws a sample
   panel or case inside the workspace. Optics Realism Batch 4
   added the diffraction hardware for Experiments 45 and 88
   (slitPlate, screenFace, measuringCursor, toggleSwitch) and
   three additive options in the same art direction:
   rail({feet:false, scale:{compact:true, numEvery}}) for a
   shallow rail whose engraved scale fits its front face,
   carrier({index:false}) for a carrier read against that
   front-face scale, and screen({h}) for a shorter screen card.
   Omitting every Batch 4 option returns the earlier drawing
   byte for byte.
   Optics Realism Batch 5 added the thin-film, wedge and
   polarization hardware for Experiments 31, 32 and 40
   (protractorStage, armHead, shutterLamp, wedgePlates,
   travellingCrosshair, spacerMicrometer, polarizerDisc,
   wireGrid, microwaveUnit) and one additive laser option,
   laser({band}), a housing stripe in the beam colour so a
   laser whose wavelength the bench defines (or keeps
   hidden) still wears its real colour; omitting band
   returns the earlier laser drawing byte for byte. The
   same batch repaired the wide meter's side-plate fill,
   which named a gradient the kit never defined.
   Optics Realism Batch 6 (the final optics batch, Experiments
   46, 47, 48 and 87) added the grating, fibre and polarimeter
   hardware (gratingPlate, fibreLead, fibreSpool, sampleTube,
   mirrorCarriage, opticalTable) and four additive options in
   the same art direction: dividedCircle({sector}) engraves a
   bench's own working sector (its tick radii, step and numeral
   radius, angles counter-clockwise from +x as the bench draws
   them) on the same cast base, dischargeLamp({tubeCol,glowF})
   and collimatorTube({slitCol,slitF}) wear a discharge's own
   colour and warm-up brightness, and rail scale.numFmt formats
   the engraved numerals (metres on a centimetre scale).
   Omitting every Batch 6 option returns the earlier drawing
   byte for byte.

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
    if(!(o.scale&&o.scale.compact))s+=`<rect x="${n(x0+4)}" y="${n(y+9)}" width="${n(x1-x0-8)}" height="5" rx="2.5" fill="#14181d" opacity=".55"/>`;
    if(o.scale){
      const sc=o.scale,step=sc.step||0.5,numEvery=sc.numEvery||5;
      let maj="",min="",nums="";
      for(let cm=sc.from;cm<=sc.to+1e-9;cm+=step){
        const x=sc.cm0+cm*sc.px,is5=Math.abs(cm/5-Math.round(cm/5))<1e-9,is1=Math.abs(cm-Math.round(cm))<1e-9;
        const isNum=Math.abs(cm/numEvery-Math.round(cm/numEvery))<1e-9;
        if(sc.compact){
          /* Batch 4 compact scale: the whole engraving fits a
             shallow front face (ticks from the top edge,
             numerals along the bottom edge). */
          const seg=`M ${n(x)} ${n(y+3)} L ${n(x)} ${n(y+(isNum?14:is5?11:is1?9:6))} `;
          if(isNum){maj+=seg;if(x>x0+20&&x<x1-20)nums+=`<text x="${n(x)}" y="${n(y+h-3.5)}" text-anchor="middle" font-size="9" font-weight="600" fill="#e8eef4" font-family="ui-monospace,Menlo,Consolas,monospace">${sc.numFmt?sc.numFmt(cm):Math.round(cm)}</text>`;}
          else min+=seg;
        }else{
          const seg=`M ${n(x)} ${n(y+18)} L ${n(x)} ${n(y+(is5?36:is1?30:25))} `;
          if(is5){maj+=seg;nums+=`<text x="${n(x)}" y="${n(y+h-5)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#e8eef4" font-family="ui-monospace,Menlo,Consolas,monospace">${sc.numFmt?sc.numFmt(cm):Math.round(cm)}</text>`;}
          else min+=seg;
        }
      }
      s+=`<path d="${min}" stroke="#14181d" stroke-width=".9" opacity=".75"/><path d="${maj}" stroke="#14181d" stroke-width="1.5" opacity=".85"/>`+nums;
    }
    if(o.feet!==false)[x0+16,x1-16].forEach(fx=>{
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
    if(o.index!==false){
      s+=`<path d="M ${n(x-5)} ${n(y+h-2)} L ${n(x+5)} ${n(y+h-2)} L ${n(x)} ${n(y+h+9)} Z" fill="${o.indexCol||"#f0b93e"}" stroke="#0e1114" stroke-width=".8"/>`;
      s+=`<line x1="${n(x)}" y1="${n(y+h+9)}" x2="${n(x)}" y2="${n(y+h+17)}" stroke="${o.indexCol||"#f0b93e"}" stroke-width="1.8"/>`;
    }
    return s;
  }
  /* Vertical steel post with a collar, from y0 (top, at the
     element) to y1 (bottom, into the carrier socket). */
  function stem(o){
    const p=o.p||"ok";
    if(o.y1<=o.y0)return "";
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
  /* Lens in a ring mount: black anodised ring (narrow elliptical
     face), glass with an upper-left glint and a faint diagonal
     reflection, tilt screws, and a stem down to stemY. Anchor:
     optical centre (x,y); ry ring half-height, rx ring
     half-width. label is engraved on a plate under the ring.
     kind:"concave" (additive, Batch 2) keeps the same ring and
     draws the biconcave profile inside it: both glass surfaces
     bow inward toward a thin centre with thick edges, the exact
     opposite of the default convex profile, so a diverging lens
     reads as diverging at a glance. Omitting kind returns the
     pilot's convex drawing byte for byte. */
  function lens(o){
    const p=o.p||"ok",ry=o.ry||76,rx=o.rx||27,x=o.x,y=o.y;
    let s=o.shadow===false?"":shadow(x,y+ry+34,rx+16,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:y+ry-8,y1:o.stemY});
    s+=`<ellipse cx="${n(x+6)}" cy="${n(y-4)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx-6)}" ry="${n(ry-7)}" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1"/>`;
    if(o.kind==="concave"){
      const ex2=rx*.58,ey2=ry-9;
      s+=`<path d="M ${n(x-ex2)} ${n(y-ey2)} C ${n(x-rx*.08)} ${n(y-ry*.4)} ${n(x-rx*.08)} ${n(y+ry*.4)} ${n(x-ex2)} ${n(y+ey2)} L ${n(x+ex2)} ${n(y+ey2)} C ${n(x+rx*.08)} ${n(y+ry*.4)} ${n(x+rx*.08)} ${n(y-ry*.4)} ${n(x+ex2)} ${n(y-ey2)} Z" fill="#dceef8" fill-opacity=".30" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.1"/>`;
      s+=`<path d="M ${n(x-ex2)} ${n(y-ey2)} L ${n(x+ex2)} ${n(y-ey2)} M ${n(x-ex2)} ${n(y+ey2)} L ${n(x+ex2)} ${n(y+ey2)}" stroke="#ffffff" stroke-opacity=".4" stroke-width="1"/>`;
    }else{
      s+=`<path d="M ${n(x)} ${n(y-ry+9)} C ${n(x-rx*.52)} ${n(y-ry*.42)} ${n(x-rx*.52)} ${n(y+ry*.42)} ${n(x)} ${n(y+ry-9)} C ${n(x+rx*.52)} ${n(y+ry*.42)} ${n(x+rx*.52)} ${n(y-ry*.42)} ${n(x)} ${n(y-ry+9)} Z" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.1"/>`;
    }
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
    const p=o.p||"ok",x=o.x,axisY=o.axisY,top=axisY-(o.h?o.h/2:74),bot=axisY+(o.h?o.h/2:76),w=o.w||42;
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
     beam itself with OK.beam. band (additive, Batch 5)
     paints a housing stripe in the beam colour, so the
     laser wears its real colour even where the bench keeps
     the wavelength itself hidden; omitting it returns the
     earlier drawing byte for byte. */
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
    if(o.band)s+=`<rect x="${n(x+len-34)}" y="${n(y-h/2+2)}" width="5" height="${n(h-4)}" rx="2" fill="${o.band}" opacity="${on?.95:.45}"/>`;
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
    const cx=x+w/2,cy=y+h-34,R=Math.min(w*.34,h*.40);
    const pt=v=>{const a=(-55+110*Math.max(0,Math.min(max,v))/max)*Math.PI/180;return [cx+Math.sin(a)*R,cy-Math.cos(a)*R];};
    let s=shadow(cx,y+h+6,w/2,.34);
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-case)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x+8)}" y="${n(y+8)}" width="${n(w-16)}" height="${n(h-40)}" rx="7" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<text x="${n(cx)}" y="${n(y+24)}" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.1" fill="#4a4232">${o.label||""}</text>`;
    if(w>=300){ /* wide panel: engraved side plates fill the case */
      const plate=(px)=>{let q=`<rect x="${n(px)}" y="${n(y+34)}" width="64" height="34" rx="4" fill="url(#${p}-brushed)" stroke="#8b96a1" stroke-width="1"/>`;
        for(let i=0;i<3;i++)q+=`<rect x="${n(px+9)}" y="${n(y+42+i*8)}" width="${n(46-(i%2)*12)}" height="3" rx="1.5" fill="#5a6572" opacity=".65"/>`;
        q+=screw(px+6,y+40,2.6)+screw(px+58,y+62,2.6);return q;};
      s+=plate(x+20)+plate(x+w-84);
      s+=`<circle cx="${n(x+w-52)}" cy="${n(y+51)}" r="3.4" fill="${(o.value||0)>=84?"#57c98a":"#39424c"}" stroke="#0e1114" stroke-width=".8"/>`;
    }
    (o.zones||[]).forEach(z=>{
      const a=pt(z[0]),b=pt(z[1]);
      s+=`<path d="M ${n(a[0])} ${n(a[1])} A ${n(R)} ${n(R)} 0 0 1 ${n(b[0])} ${n(b[1])}" fill="none" stroke="${z[2]}" stroke-width="5" opacity=".85"/>`;
    });
    let mticks="",mnums="";
    /* minor divisions at max/50 so the needle can be read by
       eye to a fiftieth of full scale, the typed-reading
       granularity of the panel meters */
    for(let v=0;v<=max+1e-9;v+=max/50){
      const a=(-55+110*v/max)*Math.PI/180;
      mticks+=`M ${n(cx+Math.sin(a)*(R-4))} ${n(cy-Math.cos(a)*(R-4))} L ${n(cx+Math.sin(a)*(R-8))} ${n(cy-Math.cos(a)*(R-8))} `;
    }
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
  /* ---------- Optics Realism Batch 3 additions ----------
     Spectrometer and travelling-microscope hardware, added for
     Experiments 62 and 86 in the same art direction as the rest
     of the kit (key light upper left, static gradients and
     painted shadows only, no filters). Sample selection is not
     drawn in any scene: it lives in the dock sample popover
     only (Mohamed's correction, 2026-12-11), so no component
     here draws a sample panel or case. */

  /* Spectrometer divided circle: heavy cast base disc with a
     silvered scale ring. Anchor: pivot centre (x,y), r = base
     radius. Ticks are drawn every 5 degrees all round the ring,
     with numerals from `from` to `to` (the sector the
     telescope swings over, 0 degrees pointing
     +x, positive angles clockwise as drawn), longer every
     30 degrees with the numeral just outside the rim, exactly
     where the bench's reading geometry expects them: tick
     inner radii r-16 (30 degree) and r-12 (5 degree), outer
     r-4, numerals at r+12. The student reads the telescope
     vernier against this ring (magnified in the bench's strip). */
  function dividedCircle(o){
    const p=o.p||"ok",x=o.x,y=o.y,r=o.r||128;
    const from=o.from==null?-70:o.from,to=o.to==null?70:o.to;
    let s=shadow(x,y+r+8,r+6,.36);
    s+=`<circle cx="${n(x+3)}" cy="${n(y+5)}" r="${n(r)}" fill="#0c0e11" opacity=".55"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.5"/>`;
    s+=`<path d="M ${n(x-r*.72)} ${n(y-r*.66)} A ${n(r-3)} ${n(r-3)} 0 0 1 ${n(x+r*.3)} ${n(y-r*.95)}" fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r-4)}" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r-18)}" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r-24)}" fill="none" stroke="#ffffff" stroke-opacity=".07" stroke-width="5"/>`;
    [r-34,r-46].forEach(rr=>{
      s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="none" stroke="#ffffff" stroke-opacity=".06" stroke-width="1.4"/>`;
    });
    let ticks="",nums="";
    if(o.sector){
      /* Batch 6 sector engraving: the bench's own working
         sector on this base. sector={from,to,step,numEvery,
         rMaj,rMin,r2,rNum,fullStep,fullR1}: a faint full ring
         every fullStep degrees between fullR1 and r2, then the
         strong sector ticks every step degrees between rMaj
         (numeral class) or rMin and r2, numerals every
         numEvery degrees at rNum. Angles run
         counter-clockwise from +x, exactly as the bench's
         reading geometry draws them. */
      const sc=o.sector;
      let faint="";
      for(let a=0;a<360;a+=sc.fullStep||10){
        const c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);
        faint+=`M ${n(x+(sc.fullR1||r-11)*c)} ${n(y-(sc.fullR1||r-11)*sn)} L ${n(x+sc.r2*c)} ${n(y-sc.r2*sn)} `;
      }
      s+=`<path d="${faint}" stroke="#5b6672" stroke-width="0.7" opacity="0.35"/>`;
      for(let a=sc.from;a<=sc.to+1e-9;a+=sc.step){
        const c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);
        const isNum=Math.abs(a/sc.numEvery-Math.round(a/sc.numEvery))<1e-9;
        const r1=isNum?sc.rMaj:sc.rMin;
        ticks+=`M ${n(x+r1*c)} ${n(y-r1*sn)} L ${n(x+sc.r2*c)} ${n(y-sc.r2*sn)} `;
        if(isNum)nums+=`<text x="${n(x+sc.rNum*c)}" y="${n(y-sc.rNum*sn+3)}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(a)}</text>`;
      }
      s+=`<path d="${ticks}" stroke="#14181d" stroke-width="1.1" opacity=".85"/>`+nums;
    }else{
      for(let a=-180;a<180;a+=5){
        const c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);
        const r1=a%30===0?r-16:r-12,r2=r-4;
        ticks+=`M ${n(x+r1*c)} ${n(y+r1*sn)} L ${n(x+r2*c)} ${n(y+r2*sn)} `;
        if(a%30===0&&a>=from&&a<=to)nums+=`<text x="${n(x+(r+12)*c)}" y="${n(y+(r+12)*sn+3)}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${a}</text>`;
      }
      s+=`<path d="${ticks}" stroke="#14181d" stroke-width="1.1" opacity=".85"/>`+nums;
    }
    [160,200].forEach(a=>{
      const c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);
      s+=knob({p:p,x:x+(r-38)*c,y:y+(r-38)*sn,r:6.5,rot:a});
    });
    return s;
  }
  /* Rotating prism table on the divided circle: machined top
     disc with concentric grooves, three levelling screws that
     turn with the table angle, an index mark at the rim, and
     the amber dashed grab ring while selected. Anchor: pivot
     centre (x,y), r = table radius, angle = table vernier
     reading in degrees (the screws and index rotate by it).
     The prism itself is drawn on top with prismGlass. */
  function spectrometerTable(o){
    const p=o.p||"ok",x=o.x,y=o.y,r=o.r||62,ang=o.angle||0;
    let s=`<circle cx="${n(x+2)}" cy="${n(y+4)}" r="${n(r)}" fill="#000" opacity=".35"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1.4"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r-7)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    [r-16,r-26,r-38].forEach(rr=>{
      s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="1.4"/>`;
    });
    s+=`<path d="M ${n(x-r*.62)} ${n(y-r*.7)} A ${n(r-4)} ${n(r-4)} 0 0 1 ${n(x+r*.42)} ${n(y-r*.88)}" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-width="2.2" stroke-linecap="round"/>`;
    [90,210,330].forEach(a=>{
      const t=(a+ang)*Math.PI/180;
      s+=knob({p:p,x:x+(r-15)*Math.cos(t),y:y+(r-15)*Math.sin(t),r:6,rot:a+ang*3});
    });
    const ia=(90+ang)*Math.PI/180;
    s+=`<path d="M ${n(x+(r-3)*Math.cos(ia))} ${n(y+(r-3)*Math.sin(ia))} L ${n(x+(r+7)*Math.cos(ia))} ${n(y+(r+7)*Math.sin(ia))}" stroke="#f0b93e" stroke-width="2.4" stroke-linecap="round"/>`;
    if(o.selected)s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`;
    return s;
  }
  /* Glass prism standing on the table, drawn as an extruded
     solid: the front triangular face (pts, exactly the bench's
     ray geometry) in translucent glass, the top face offset
     (+7,-6) in the kit's elevation, darker side faces, edge
     glints on the two refracting faces and a faint internal
     facet line. label (the apex letter) sits at the centroid.
     Rays are drawn by the bench over the glass. */
  function prismGlass(o){
    const p=o.p||"ok",pts=o.pts,dx=7,dy=-6;
    const P2=pts.map(q=>[q[0]+dx,q[1]+dy]);
    const poly=a=>a.map(q=>n(q[0])+","+n(q[1])).join(" ");
    let s="";
    for(let i=0;i<3;i++){
      const j=(i+1)%3;
      s+=`<polygon points="${poly([pts[i],pts[j],P2[j],P2[i]])}" fill="#4d7d99" opacity=".55" stroke="#0e1114" stroke-width=".9"/>`;
    }
    s+=`<polygon points="${poly(P2)}" fill="url(#${p}-glass)" opacity=".65" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<polygon points="${poly(pts)}" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<line x1="${n(pts[0][0])}" y1="${n(pts[0][1])}" x2="${n(pts[1][0])}" y2="${n(pts[1][1])}" stroke="#ffffff" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/>`;
    s+=`<line x1="${n(pts[0][0])}" y1="${n(pts[0][1])}" x2="${n(pts[2][0])}" y2="${n(pts[2][1])}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>`;
    const mx=(pts[1][0]+pts[2][0])/2,my=(pts[1][1]+pts[2][1])/2;
    s+=`<line x1="${n(pts[0][0])}" y1="${n(pts[0][1])}" x2="${n(mx)}" y2="${n(my)}" stroke="#ffffff" stroke-opacity=".22" stroke-width="1.2"/>`;
    if(o.label){
      const cx=(pts[0][0]+pts[1][0]+pts[2][0])/3,cy=(pts[0][1]+pts[1][1]+pts[2][1])/3;
      s+=`<text x="${n(cx)}" y="${n(cy+4)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2233">${o.label}</text>`;
    }
    return s;
  }
  /* Collimator tube: slit plate at the left end (the slit
     glows amber while the lamp is on), cylindrical tube with
     stiffening rings, two adjusting screws on top and the
     objective bezel with its glass at the right end, where the
     parallel beam leaves. Anchor: slit face x, optical axis y;
     len = slit to objective tip. */
  function collimatorTube(o){
    const p=o.p||"ok",x=o.x,y=o.y,len=o.len||88,on=o.on!==false;
    const slitCol=o.slitCol||"#ffd97a",slitF=o.slitF;
    let s=shadow(x+len/2,y+30,len/2,.3);
    s+=`<rect x="${n(x+8)}" y="${n(y-13)}" width="${n(len-20)}" height="26" rx="6" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.2"/>`;
    [x+20,x+len-30].forEach(rx=>{
      s+=`<rect x="${n(rx)}" y="${n(y-15)}" width="7" height="30" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    });
    s+=`<rect x="${n(x+len-13)}" y="${n(y-16)}" width="13" height="32" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<ellipse cx="${n(x+len-2)}" cy="${n(y)}" rx="3.4" ry="11" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".9"/>`;
    s+=`<path d="M ${n(x+len-4)} ${n(y-8)} Q ${n(x+len-1)} ${n(y-10)} ${n(x+len)} ${n(y-4)}" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/>`;
    s+=`<rect x="${n(x)}" y="${n(y-18)}" width="11" height="36" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    if(on)s+=`<ellipse cx="${n(x+5)}" cy="${n(y)}" rx="9" ry="15" fill="url(#${p}-glow)"${slitF==null?"":` opacity="${n(Math.max(0,Math.min(1,slitF)))}"`}/>`;
    s+=`<line x1="${n(x+5.5)}" y1="${n(y-9)}" x2="${n(x+5.5)}" y2="${n(y+9)}" stroke="${on?slitCol:"#39414b"}" stroke-width="2.6" stroke-linecap="round"${on&&slitF!=null?` opacity="${n(0.25+0.75*Math.max(0,Math.min(1,slitF)))}"`:""}/>`;
    s+=`<rect x="${n(x+24)}" y="${n(y-22)}" width="4" height="10" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".7"/>`;
    s+=knob({p:p,x:x+26,y:y-25,r:6.5,rot:25});
    s+=`<rect x="${n(x+len-32)}" y="${n(y-22)}" width="4" height="10" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".7"/>`;
    s+=knob({p:p,x:x+len-30,y:y-25,r:6.5,rot:70});
    return s;
  }
  /* Sodium/discharge lamp housing standing at the slit end of
     the collimator: vented anodised box, round window showing
     the glowing discharge tube on the optical axis, power
     switch plate at the bench's standing switch position
     (switchX/switchY = plate centre, the toggle knob slides
     with `on`), status LED and an engraved label plate.
     Anchor: housing top-left (x,y), w/h size; axisY = optical
     axis height of the window. */
  function dischargeLamp(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||56,h=o.h||104,on=o.on!==false;
    const tubeCol=o.tubeCol||"#ffc95e",glowF=o.glowF;
    const axisY=o.axisY==null?y+h*.63:o.axisY;
    let s=shadow(x+w/2,y+h+6,w/2+4,.34);
    s+=`<path d="M ${n(x+w)} ${n(y)} L ${n(x+w+8)} ${n(y-6)} L ${n(x+w+8)} ${n(y+h-6)} L ${n(x+w)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x)} ${n(y)} L ${n(x+8)} ${n(y-6)} L ${n(x+w+8)} ${n(y-6)} L ${n(x+w)} ${n(y)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    let vents="";for(let k=0;k<3;k++)vents+=`M ${n(x+7)} ${n(y+48+k*5.5)} L ${n(x+20)} ${n(y+48+k*5.5)} `;
    s+=`<path d="${vents}" stroke="#0c0e11" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
    const wx=x+w-15;
    s+=`<circle cx="${n(wx)}" cy="${n(axisY)}" r="14" fill="#10131a" stroke="#59636e" stroke-width="2"/>`;
    if(on)s+=`<circle cx="${n(wx)}" cy="${n(axisY)}" r="20" fill="url(#${p}-glow)"${glowF==null?"":` opacity="${n(Math.max(0,Math.min(1,glowF)))}"`}/>`;
    s+=`<rect x="${n(wx-3.5)}" y="${n(axisY-9)}" width="7" height="18" rx="3.5" fill="${on?tubeCol:"#39414b"}"${on&&glowF!=null?` fill-opacity="${n(0.25+0.75*Math.max(0,Math.min(1,glowF)))}"`:""} stroke="#0e1114" stroke-width=".8"/>`;
    if(on)s+=`<rect x="${n(wx-1.4)}" y="${n(axisY-7)}" width="2.8" height="14" rx="1.4" fill="#fff3d6"${glowF==null?"":` opacity="${n(0.2+0.8*Math.max(0,Math.min(1,glowF)))}"`}/>`;
    s+=`<path d="M ${n(wx-10)} ${n(axisY-9)} A 13 13 0 0 1 ${n(wx+4)} ${n(axisY-13)}" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>`;
    if(o.switchX!=null){
      const sx=o.switchX,sy=o.switchY;
      s+=`<text x="${n(sx)}" y="${n(sy-14)}" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing=".8" fill="#9fb0bd">POWER</text>`;
      s+=`<rect x="${n(sx-19)}" y="${n(sy-8.5)}" width="38" height="17" rx="8.5" fill="#10131a" stroke="#4a545f" stroke-width="1"/>`;
      s+=`<circle cx="${n(sx+(on?10.5:-10.5))}" cy="${n(sy)}" r="6.5" fill="${on?"#57c98a":"#5b6672"}" stroke="#0e1114" stroke-width="1"/>`;
      s+=`<circle cx="${n(sx+(on?8.5:-12.5))}" cy="${n(sy-2)}" r="2" fill="#ffffff" opacity=".55"/>`;
    }
    s+=plate({x:x+w/2+6,y:y+h-11,w:40,h:14,label:o.label||"Na",fs:9});
    return s;
  }
  /* Lamp power supply unit on the bench shelf: brushed front
     panel with cooling vents, a small analog current dial
     (needle rests at zero while off), status LED, red/black
     binding posts and an engraved rating plate. The cable to
     the lamp housing is drawn by the bench with OK.cable.
     Anchor: front face top-left (x,y), w/h size. */
  function lampSupply(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||248,h=o.h||96,on=o.on!==false;
    let s=shadow(x+w/2,y+h+7,w/2,.34);
    s+=`<path d="M ${n(x)} ${n(y)} L ${n(x+11)} ${n(y-9)} L ${n(x+w+11)} ${n(y-9)} L ${n(x+w)} ${n(y)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<path d="M ${n(x+w)} ${n(y)} L ${n(x+w+11)} ${n(y-9)} L ${n(x+w+11)} ${n(y+h-9)} L ${n(x+w)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1.3"/>`;
    let vents="";for(let k=0;k<6;k++)vents+=`M ${n(x+92+k*8)} ${n(y+12)} L ${n(x+92+k*8)} ${n(y+34)} `;
    s+=`<path d="${vents}" stroke="#39414b" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
    const dcx=x+44,dcy=y+h/2+6;
    s+=`<circle cx="${n(dcx)}" cy="${n(dcy)}" r="27" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1.4"/>`;
    let dticks="";
    for(let k=0;k<=10;k++){
      const a=(-55+k*11)*Math.PI/180;
      dticks+=`M ${n(dcx+Math.sin(a)*20)} ${n(dcy-Math.cos(a)*20)} L ${n(dcx+Math.sin(a)*(k%5===0?15:17))} ${n(dcy-Math.cos(a)*(k%5===0?15:17))} `;
    }
    s+=`<path d="${dticks}" stroke="#4a4232" stroke-width="1.1"/>`;
    const na=(on?-8:-55)*Math.PI/180;
    s+=`<line x1="${n(dcx-Math.sin(na)*5)}" y1="${n(dcy+Math.cos(na)*5)}" x2="${n(dcx+Math.sin(na)*19)}" y2="${n(dcy-Math.cos(na)*19)}" stroke="#22272f" stroke-width="2.2" stroke-linecap="round"/>`;
    s+=`<circle cx="${n(dcx)}" cy="${n(dcy)}" r="3.6" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width=".8"/>`;
    s+=`<text x="${n(dcx)}" y="${n(dcy+17)}" text-anchor="middle" font-size="8" font-weight="700" fill="#4a4232">mA</text>`;
    s+=plate({x:x+w-72,y:y+22,w:118,h:17,label:o.label||"Na LAMP SUPPLY",fs:9.5,col:"#e8eef4"});
    s+=`<circle cx="${n(x+92)}" cy="${n(y+h-24)}" r="4.2" fill="${on?"#e0483e":"#39414b"}" stroke="#0e1114" stroke-width=".9"/>`;
    if(on)s+=`<circle cx="${n(x+92)}" cy="${n(y+h-24)}" r="9" fill="#e0483e" opacity=".2"/>`;
    [[x+w-58,"#c93a32"],[x+w-28,"#1c2026"]].forEach(bp=>{
      s+=`<circle cx="${n(bp[0])}" cy="${n(y+h-24)}" r="8.5" fill="${bp[1]}" stroke="#0e1114" stroke-width="1.1"/><circle cx="${n(bp[0])}" cy="${n(y+h-24)}" r="3.6" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".8"/>`;
    });
    s+=screw(x+13,y+13,2.4,30,p)+screw(x+w-13,y+13,2.4,115,p)+screw(x+13,y+h-13,2.4,80,p)+screw(x+w-13,y+h-13,2.4,160,p);
    return s;
  }
  /* Spectrometer telescope, drawn along +x inside the bench's
     rotated arm group: support arm from the pivot, vernier
     plate riding over the divided circle (red index at its
     centre, the reading the magnified strip enlarges),
     objective bell with glass at the prism end, cylindrical
     tube with focusing band, crosshair adjusting screw on top
     and the eyepiece with rubber cup at the far end. Anchor:
     objective face x, optical axis y; len = objective to
     eyepiece tip. The student drags the whole arm by hand. */
  function telescopeTube(o){
    const p=o.p||"ok",x=o.x,y=o.y,len=o.len||120;
    let s=`<rect x="${n(x-36)}" y="${n(y-5)}" width="42" height="10" rx="4" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1"/>`;
    const vx=x+34;
    s+=`<rect x="${n(vx-23)}" y="${n(y+11)}" width="46" height="18" rx="3" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1.1"/>`;
    let vt="";for(let k=0;k<=10;k++)vt+=`M ${n(vx-19+k*3.8)} ${n(y+13)} L ${n(vx-19+k*3.8)} ${n(y+(k===5?22:18))} `;
    s+=`<path d="${vt}" stroke="#14181d" stroke-width=".9"/>`;
    s+=`<line x1="${n(vx)}" y1="${n(y+11)}" x2="${n(vx)}" y2="${n(y+27)}" stroke="#c93a32" stroke-width="1.5"/>`;
    s+=`<path d="M ${n(x)} ${n(y-17)} L ${n(x+18)} ${n(y-12)} L ${n(x+18)} ${n(y+12)} L ${n(x)} ${n(y+17)} Z" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<ellipse cx="${n(x+3)}" cy="${n(y)}" rx="3.6" ry="12.5" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".9"/>`;
    s+=`<path d="M ${n(x+1)} ${n(y-9)} Q ${n(x+4)} ${n(y-11)} ${n(x+5)} ${n(y-5)}" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/>`;
    s+=`<rect x="${n(x+16)}" y="${n(y-12)}" width="${n(len-42)}" height="24" rx="6" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x+24)}" y="${n(y-14)}" width="7" height="28" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    const fx=x+len-60;
    s+=`<rect x="${n(fx)}" y="${n(y-14)}" width="17" height="28" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    let kn3="";for(let k=0;k<6;k++)kn3+=`M ${n(fx+2.5+k*2.6)} ${n(y-14)} L ${n(fx+2.5+k*2.6)} ${n(y+14)} `;
    s+=`<path d="${kn3}" stroke="#0c0e11" stroke-width="1" opacity=".6"/>`;
    s+=`<rect x="${n(x+len-44)}" y="${n(y-21)}" width="4" height="9" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".7"/>`;
    s+=knob({p:p,x:x+len-42,y:y-24,r:6,rot:40});
    s+=knob({p:p,x:x+72,y:y+24,r:7.5,rot:o.rot||0});
    s+=`<rect x="${n(x+len-26)}" y="${n(y-8)}" width="15" height="16" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<path d="M ${n(x+len-11)} ${n(y-8)} L ${n(x+len)} ${n(y-12)} L ${n(x+len)} ${n(y+12)} L ${n(x+len-11)} ${n(y+8)} Z" fill="#14181d" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<ellipse cx="${n(x+len-3)}" cy="${n(y)}" rx="2.6" ry="6.5" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".8"/>`;
    return s;
  }
  /* Circular eyepiece field view (telescope or microscope):
     knurled bezel rings, dark field, the bench's own inner
     content (spectral line, mark, blur layers) clipped to the
     field, fine crosshair and a glass glint. Anchor: centre
     (cx,cy), r = field radius; clipId names the bench's
     clipPath circle of the same centre and radius. */
  function eyepieceView(o){
    const p=o.p||"ok",cx=o.cx,cy=o.cy,r=o.r||36;
    let s=shadow(cx,cy+r+8,r,.3);
    s+=`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r+7)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    let kn4="";
    for(let k=0;k<36;k++){
      const a=k*10*Math.PI/180;
      kn4+=`M ${n(cx+Math.cos(a)*(r+3.5))} ${n(cy+Math.sin(a)*(r+3.5))} L ${n(cx+Math.cos(a)*(r+6.5))} ${n(cy+Math.sin(a)*(r+6.5))} `;
    }
    s+=`<path d="${kn4}" stroke="#0c0e11" stroke-width="1.2" opacity=".65"/>`;
    s+=`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r+2)}" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<g${o.clipId?` clip-path="url(#${o.clipId})"`:""}><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="#16202b"/>${o.inner||""}`
      +`<line x1="${n(cx)}" y1="${n(cy-r)}" x2="${n(cx)}" y2="${n(cy+r)}" stroke="#e8eef4" stroke-width=".8" opacity=".5"/>`
      +`<line x1="${n(cx-r)}" y1="${n(cy)}" x2="${n(cx+r)}" y2="${n(cy)}" stroke="#e8eef4" stroke-width=".8" opacity=".5"/></g>`;
    s+=`<path d="M ${n(cx-r*.62)} ${n(cy-r*.55)} A ${n(r-3)} ${n(r-3)} 0 0 1 ${n(cx+r*.25)} ${n(cy-r*.9)}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>`;
    return s;
  }
  /* Glass liquid cell/tank: thick glass walls with a top rim,
     liquid body up to surfY with an elliptical surface and
     meniscus highlight, front-face reflection, and a heavy
     plinth. Anchor: tank top-left (x,y), w/h outer size;
     surfY = liquid surface height in scene units (the bench's
     poured depth), liquidCol tints the liquid, depth (cm)
     only gates the few static bubbles. The bottom mark, the
     surface speck and the side scale are drawn by the bench
     over the glass, at their standing positions. */
  function liquidTank(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w,h=o.h,surfY=o.surfY;
    const bot=y+h,col=o.liquidCol||"#8ecae6";
    let s=shadow(x+w/2,bot+8,w/2,.34);
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="url(#${p}-glass)" opacity=".32" stroke="#0e1114" stroke-width="1.2"/>`;
    if(o.depth>0&&surfY<bot-4){
      s+=`<rect x="${n(x+5)}" y="${n(surfY)}" width="${n(w-10)}" height="${n(bot-4-surfY)}" fill="${col}" opacity=".42"/>`;
      s+=`<rect x="${n(x+5)}" y="${n(surfY)}" width="${n(w-10)}" height="${n(bot-4-surfY)}" fill="url(#${p}-glass)" opacity=".18"/>`;
      if(o.depth>1.2){
        [[.24,34,2.6],[.31,58,1.8],[.68,26,2.2],[.76,52,1.6],[.55,80,1.9]].forEach(bb=>{
          const by=bot-bb[1];
          if(by>surfY+8)s+=`<circle cx="${n(x+w*bb[0])}" cy="${n(by)}" r="${bb[2]}" fill="#ffffff" opacity=".28" stroke="#ffffff" stroke-opacity=".35" stroke-width=".7"/>`;
        });
      }
      s+=`<ellipse cx="${n(x+w/2)}" cy="${n(surfY)}" rx="${n(w/2-5)}" ry="5" fill="${col}" opacity=".6" stroke="#dff2fc" stroke-opacity=".8" stroke-width="1.2"/>`;
      s+=`<path d="M ${n(x+14)} ${n(surfY-1.5)} Q ${n(x+w/2)} ${n(surfY+3.5)} ${n(x+w-14)} ${n(surfY-1.5)}" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.4"/>`;
    }
    s+=`<polygon points="${n(x+18)},${n(bot-8)} ${n(x+74)},${n(y+26)} ${n(x+104)},${n(y+26)} ${n(x+48)},${n(bot-8)}" fill="#ffffff" opacity=".06"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="7" height="${n(h)}" fill="url(#${p}-glass)" opacity=".75" stroke="#0e1114" stroke-width=".9"/>`;
    s+=`<rect x="${n(x+w-7)}" y="${n(y)}" width="7" height="${n(h)}" fill="url(#${p}-glass)" opacity=".75" stroke="#0e1114" stroke-width=".9"/>`;
    s+=`<rect x="${n(x-3)}" y="${n(y-5)}" width="${n(w+6)}" height="9" rx="4" fill="url(#${p}-glass)" opacity=".85" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x-3)}" y="${n(y-5)}" width="${n(w+6)}" height="3" rx="1.5" fill="#ffffff" opacity=".5"/>`;
    s+=`<rect x="${n(x-6)}" y="${n(bot-7)}" width="${n(w+12)}" height="13" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x-6)}" y="${n(bot-7)}" width="${n(w+12)}" height="3" fill="#ffffff" opacity=".14"/>`;
    return s;
  }
  /* Travelling microscope: heavy base and vertical column with
     the engraved centimetre scale the carriage travels on
     (scaleY maps a scale reading in cm to scene y, numerals
     beside the column), sliding carriage with fine-focus knob
     (turns with the reading m) and vernier window, horizontal
     arm carrying the vertical microscope tube over the tank:
     eyepiece, focusing ring and objective cone ending at
     cy+4, just above the focus plane, with the dashed
     sight line down to targetY.
     Anchor: carriage centre height cy; columnX/tubeX are the
     standing column and tube centres. The student drags the
     carriage by hand; the magnified scale strip in the bench
     is the reading surface. */
  function travellingMicroscope(o){
    const p=o.p||"ok",cy=o.cy,colX=o.columnX||608,tubeX=o.tubeX||178;
    const top=o.top==null?140:o.top,bot=o.bottom==null?430:o.bottom;
    let s=shadow(colX,bot+6,64,.34);
    s+=`<rect x="${n(colX-52)}" y="${n(bot-16)}" width="124" height="16" rx="5" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(colX-52)}" y="${n(bot-16)}" width="124" height="3" fill="#ffffff" opacity=".14"/>`;
    s+=`<rect x="${n(colX-8)}" y="${n(top)}" width="16" height="${n(bot-16-top)}" rx="5" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(colX-13)}" y="${n(top-9)}" width="26" height="12" rx="5" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
    if(o.scaleY){
      let ticks="",nums="";
      for(let m=5;m<=15;m++){
        const yy=o.scaleY(m);
        ticks+=`M ${n(colX-8)} ${n(yy)} L ${n(colX-(m%5===0?22:17))} ${n(yy)} `;
        if(m%5===0||m===15)nums+=`<text x="${n(colX+34)}" y="${n(yy+3)}" font-size="8.5" fill="#8b96a1" font-family="ui-monospace,Menlo,Consolas,monospace">${m}</text>`;
      }
      s+=`<path d="${ticks}" stroke="#5b6672" stroke-width="1.1"/>`+nums;
    }
    /* arm + tube (behind the carriage block) */
    s+=`<rect x="${n(tubeX-8)}" y="${n(cy-46)}" width="${n(colX-tubeX+2)}" height="11" rx="5" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<path d="M ${n(colX-24)} ${n(cy-35)} L ${n(colX-24)} ${n(cy-14)} L ${n(colX-96)} ${n(cy-35)} Z" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1" opacity=".92"/>`;
    s+=`<rect x="${n(tubeX-5)}" y="${n(cy-60)}" width="10" height="15" rx="3" fill="#14181d" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<ellipse cx="${n(tubeX)}" cy="${n(cy-60)}" rx="5" ry="2.4" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".8"/>`;
    s+=`<rect x="${n(tubeX-9)}" y="${n(cy-46)}" width="18" height="40" rx="6" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(tubeX-9)}" y="${n(cy-46)}" width="5" height="40" fill="#ffffff" opacity=".1"/>`;
    s+=`<rect x="${n(tubeX-11)}" y="${n(cy-20)}" width="22" height="13" rx="4" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.1"/>`;
    let kn5="";for(let k=0;k<7;k++)kn5+=`M ${n(tubeX-9+k*3)} ${n(cy-20)} L ${n(tubeX-9+k*3)} ${n(cy-7)} `;
    s+=`<path d="${kn5}" stroke="#0c0e11" stroke-width="1" opacity=".55"/>`;
    s+=`<path d="M ${n(tubeX-8)} ${n(cy-6)} L ${n(tubeX+8)} ${n(cy-6)} L ${n(tubeX+4)} ${n(cy+4)} L ${n(tubeX-4)} ${n(cy+4)} Z" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<ellipse cx="${n(tubeX)}" cy="${n(cy+4)}" rx="4" ry="1.8" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".7"/>`;
    if(o.targetY!=null&&o.targetY>cy+8)s+=`<line x1="${n(tubeX)}" y1="${n(cy+6)}" x2="${n(tubeX)}" y2="${n(o.targetY)}" stroke="#f0b93e" stroke-width="1.2" stroke-dasharray="4 3" opacity=".8"/>`;
    /* carriage */
    if(o.selected)s+=`<rect x="${n(colX-34)}" y="${n(cy-27)}" width="68" height="54" rx="8" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4"/>`;
    s+=`<path d="M ${n(colX+24)} ${n(cy-16)} L ${n(colX+32)} ${n(cy-22)} L ${n(colX+32)} ${n(cy+10)} L ${n(colX+24)} ${n(cy+16)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(colX-24)}" y="${n(cy-16)}" width="48" height="32" rx="6" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    s+=`<rect x="${n(colX-24)}" y="${n(cy-16)}" width="48" height="3" fill="#ffffff" opacity=".16"/>`;
    s+=knob({p:p,x:colX,y:cy,r:10,rot:(o.m||0)*140});
    s+=`<rect x="${n(colX-20)}" y="${n(cy+18)}" width="40" height="10" rx="3" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1"/>`;
    let vt2="";for(let k=0;k<=10;k++)vt2+=`M ${n(colX-17+k*3.4)} ${n(cy+20)} L ${n(colX-17+k*3.4)} ${n(cy+(k===5?27:24))} `;
    s+=`<path d="${vt2}" stroke="#14181d" stroke-width=".8"/>`;
    s+=`<line x1="${n(colX)}" y1="${n(cy+18)}" x2="${n(colX)}" y2="${n(cy+28)}" stroke="#c93a32" stroke-width="1.3"/>`;
    if(o.label)s+=plate({x:colX,y:cy+38,w:96,h:16,label:o.label,fs:8.8});
    return s;
  }
  /* ---------- Optics Realism Batch 4 additions ----------
     Diffraction hardware for Experiments 45 and 88, in the
     same art direction as the rest of the kit. The mounted
     element is drawn; sample selection never is. */

  /* Slit plate in its mount, side view: black anodised frame
     with a lit side thickness, brushed plate, dark aperture
     window with the slit line(s) glowing in the beam colour
     while the laser is on, corner screws, tilt screws on the
     side bracket and a stem down to stemY. Anchor: plate
     centre x, beam axis axisY; h = frame height; slits = 1
     or 2; glow = beam colour; on lights the slit lines;
     adjustable draws the pair of mount screws a student
     would turn to centre the plate. The engraved slit data
     is the caller's plate() beside the mount. */
  function slitPlate(o){
    const p=o.p||"ok",x=o.x,axisY=o.axisY,h=o.h||76,top=axisY-h/2,bot=axisY+h/2;
    let s=shadow(x,bot+30,30,.30);
    if(o.stemY)s+=stem({p:p,x:x,y0:bot-6,y1:o.stemY});
    s+=`<path d="M ${n(x+13)} ${n(top)} L ${n(x+20)} ${n(top-5)} L ${n(x+20)} ${n(bot-5)} L ${n(x+13)} ${n(bot)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x-13)}" y="${n(top)}" width="26" height="${n(h)}" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x-13)}" y="${n(top)}" width="26" height="3" fill="#e8eef4" opacity=".22"/>`;
    s+=`<rect x="${n(x-9)}" y="${n(top+5)}" width="18" height="${n(h-10)}" rx="2" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width=".9"/>`;
    s+=`<rect x="${n(x-5)}" y="${n(axisY-17)}" width="10" height="34" rx="2" fill="#10131a" stroke="#39414b" stroke-width=".8"/>`;
    const glow=o.glow||"#e0483e",op=o.on===false?.22:.95;
    const slitLine=dx=>`<line x1="${n(x+dx)}" y1="${n(axisY-12)}" x2="${n(x+dx)}" y2="${n(axisY+12)}" stroke="${glow}" stroke-width="1.7" opacity="${op}" stroke-linecap="round"/>`;
    s+=(o.slits===2?slitLine(-2.6)+slitLine(2.6):slitLine(0));
    if(o.on!==false)s+=`<rect x="${n(x-5)}" y="${n(axisY-17)}" width="10" height="34" rx="2" fill="${glow}" opacity=".14"/>`;
    s+=screw(x-8,top+9,2.3,30,p)+screw(x+8,top+9,2.3,115,p)+screw(x-8,bot-9,2.3,80,p)+screw(x+8,bot-9,2.3,160,p);
    if(o.adjustable)s+=tiltScrews({p:p,x:x+17,y:axisY,dy:h/2-15,rot:o.rot||25});
    return s;
  }
  /* Front face of a diffraction screen: cast frame with corner
     screws and a lit top edge around the dark (or washed)
     viewing face. Anchor: frame top-left (x,y), w/h frame
     size; face = {x,y,w,h} viewing-face rect inside it (the
     caller draws the live pattern, curve and ruler over and
     under it at the bench's own reading geometry);
     faceCol = face fill. */
  function screenFace(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w,h=o.h,f=o.face;
    let s=shadow(x+w/2,y+h+6,w/2,.32);
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="9" fill="url(#${p}-case)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x+1.5)}" y="${n(y+1.5)}" width="${n(w-3)}" height="3" rx="1.5" fill="#ffffff" opacity=".07"/>`;
    s+=`<rect x="${n(f.x)}" y="${n(f.y)}" width="${n(f.w)}" height="${n(f.h)}" fill="${o.faceCol||"#14100f"}" stroke="#4a545f" stroke-width="1.1"/>`;
    s+=screw(x+11,y+11,2.4,30,p)+screw(x+w-11,y+11,2.4,115,p)+screw(x+11,y+h-11,2.4,80,p)+screw(x+w-11,y+h-11,2.4,160,p);
    return s;
  }
  /* Measuring cursor / travelling microscope hairline that the
     student drags across a screen face: coloured hairline with
     a top flag, a magnifier ring centred on the pattern band
     (ringY, ringR), and a carriage block with a thumb knob
     riding the ruler at the bottom. Anchor: hairline x,
     top/bottom of the hairline; col = cursor colour;
     selected thickens the ring and lights the knob. The
     hairline x is the reading position itself. */
  function measuringCursor(o){
    const p=o.p||"ok",x=o.x,col=o.col||"#f0b93e",sel=!!o.selected;
    const ringY=o.ringY==null?(o.top+o.bottom)/2:o.ringY,ringR=o.ringR||16;
    let s=`<line x1="${n(x)}" y1="${n(o.top)}" x2="${n(x)}" y2="${n(o.bottom)}" stroke="${col}" stroke-width="${sel?2.4:2}"/>`;
    s+=`<polygon points="${n(x)},${n(o.top-7)} ${n(x-5.5)},${n(o.top+3)} ${n(x+5.5)},${n(o.top+3)}" fill="${col}" stroke="#0e1114" stroke-width=".7"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(ringY)}" r="${n(ringR)}" fill="#ffffff" opacity=".05"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(ringY)}" r="${n(ringR)}" fill="none" stroke="${col}" stroke-width="${sel?3:2.2}"/>`;
    s+=`<path d="M ${n(x-ringR*.62)} ${n(ringY-ringR*.78)} A ${n(ringR)} ${n(ringR)} 0 0 1 ${n(x+ringR*.3)} ${n(ringY-ringR*.95)}" fill="none" stroke="#ffffff" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/>`;
    s+=`<line x1="${n(x+ringR*.72)}" y1="${n(ringY+ringR*.72)}" x2="${n(x+ringR+7)}" y2="${n(ringY+ringR+7)}" stroke="url(#${p}-anod)" stroke-width="5" stroke-linecap="round"/>`;
    s+=`<rect x="${n(x-11)}" y="${n(o.bottom-5)}" width="22" height="10" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    s+=knob({p:p,x:x,y:o.bottom,r:5.5,rot:o.rot||0});
    if(sel)s+=`<rect x="${n(x-11)}" y="${n(o.bottom-5)}" width="22" height="3" rx="1.5" fill="${col}" opacity=".9"/>`;
    return s;
  }
  /* Bench toggle switch: recessed slot with a lever knob
     thrown to the on or off end, lit in col while on.
     Anchor: slot top-left (x,y), w slot width. The bench
     owns the hit row and the state words beside it. */
  function toggleSwitch(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||72,on=!!o.on,col=o.col||"#57c98a";
    const kx=on?x+w-13:x+13;
    let s=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="22" rx="11" fill="${on?"#31404d":"#1c2127"}" stroke="${on?col:"#3c454f"}" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x+7)}" y="${n(y+9)}" width="${n(w-14)}" height="4" rx="2" fill="#0c0e11" opacity=".7"/>`;
    s+=`<circle cx="${n(kx)}" cy="${n(y+12)}" r="8" fill="#000" opacity=".35"/>`;
    s+=`<circle cx="${n(kx)}" cy="${n(y+11)}" r="8" fill="${on?col:"url(#"+p+"-knob)"}" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<circle cx="${n(kx-2.6)}" cy="${n(y+8.4)}" r="2.4" fill="#ffffff" opacity="${on?.55:.3}"/>`;
    return s;
  }
  /* ---------- Optics Realism Batch 5 additions ----------
     Thin-film, wedge and polarization hardware for
     Experiments 31, 32 and 40, in the same art direction as
     the rest of the kit. Sample, task and verdict selection
     is never drawn in a scene: it lives in the dock sample
     popover and the glass side menu only (Mohamed's
     corrections, 2026-12-11), so no component here draws a
     sample, task or verdict panel. Laser colour follows the
     bench's own stated or sample wavelength: the laser()
     band option below paints the housing stripe in the beam
     colour without engraving a wavelength the bench keeps
     hidden. */

  /* Protractor rotation stage, front elevation: heavy cast
     base disc, silvered protractor band sector across the
     top with the bench's own 1 degree tick geometry (tick
     inner radii by class, outer radius, numerals every
     10 degrees at numR, absolute values either side of the
     normal), machined inner disc with concentric grooves
     and the amber dashed grab ring while selected. Anchor:
     stage centre (x,y); rBase base radius, rIn inner disc
     radius, band={r0,r1,half} sector radii and half-angle,
     tick={r10,r5,r1,r2} tick inner radii per class and the
     common outer radius, numR numeral radius. The arms,
     pointers and film holder are drawn by the bench over
     it at their standing geometry. */
  function protractorStage(o){
    const p=o.p||"ok",x=o.x,y=o.y,rB=o.rBase||124,rIn=o.rIn||94;
    const band=o.band||{r0:101,r1:120,half:73};
    const tk=o.tick||{r10:104,r5:108,r1:111,r2:118};
    const numR=o.numR||131,rad=d=>d*Math.PI/180;
    const pt=(a,r)=>[x+r*Math.sin(rad(a)),y-r*Math.cos(rad(a))];
    let s=shadow(x,y+rB+8,rB,.36);
    s+=`<circle cx="${n(x+3)}" cy="${n(y+5)}" r="${n(rB)}" fill="#0c0e11" opacity=".55"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rB)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.5"/>`;
    s+=`<path d="M ${n(x-rB*.72)} ${n(y-rB*.66)} A ${n(rB-3)} ${n(rB-3)} 0 0 1 ${n(x+rB*.3)} ${n(y-rB*.95)}" fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>`;
    const o1=pt(-band.half,band.r1),o2=pt(band.half,band.r1),i2=pt(band.half,band.r0),i1=pt(-band.half,band.r0);
    s+=`<path d="M ${n(o1[0])} ${n(o1[1])} A ${n(band.r1)} ${n(band.r1)} 0 0 1 ${n(o2[0])} ${n(o2[1])} L ${n(i2[0])} ${n(i2[1])} A ${n(band.r0)} ${n(band.r0)} 0 0 0 ${n(i1[0])} ${n(i1[1])} Z" fill="url(#${p}-brushed)" stroke="#0e1114" stroke-width="1.1"/>`;
    let ticks="",nums="";
    for(let a=-70;a<=70;a++){
      const r1=a%10===0?tk.r10:(a%5===0?tk.r5:tk.r1);
      const A=pt(a,r1),B=pt(a,tk.r2);
      ticks+=`M ${n(A[0])} ${n(A[1])} L ${n(B[0])} ${n(B[1])} `;
      if(a%10===0){const N=pt(a,numR);nums+=`<text x="${n(N[0])}" y="${n(N[1]+3)}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.abs(a)}</text>`;}
    }
    s+=`<path d="${ticks}" stroke="#14181d" stroke-width="1" opacity=".85"/>`+nums;
    if(o.selected)s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rIn+3)}" fill="none" stroke="#f0b93e" stroke-width="2" stroke-dasharray="6 4" opacity=".9"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rIn)}" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1.3"/>`;
    [rIn-12,rIn-26,rIn-42].forEach(rr=>{
      s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="none" stroke="#ffffff" stroke-opacity=".07" stroke-width="1.4"/>`;
    });
    s+=`<path d="M ${n(x-rIn*.62)} ${n(y-rIn*.7)} A ${n(rIn-4)} ${n(rIn-4)} 0 0 1 ${n(x+rIn*.42)} ${n(y-rIn*.88)}" fill="none" stroke="#ffffff" stroke-opacity=".26" stroke-width="2.2" stroke-linecap="round"/>`;
    [150,210].forEach(a=>{
      const t=rad(a);
      s+=knob({p:p,x:x+(rB-16)*Math.sin(t),y:y-(rB-16)*Math.cos(t),r:6.5,rot:a});
    });
    return s;
  }
  /* Source or detector head riding a rotating arm, drawn in
     the bench's rotated group: local +y points along the
     beam toward the sample. Black anodised housing with a
     lit top face and side thickness, cooling slots, corner
     screws, status LED and a colour band in the beam
     colour; the source aperture lens sits at local (0,27),
     the detector window at local (0,14..24), exactly where
     the bench's beam endpoints stand. Anchor: housing
     centre (0,0) in local units; kind "source"|"detector",
     col beam colour, on lights the aperture/window and LED,
     label engraved on the housing face. */
  function armHead(o){
    const p=o.p||"ok",col=o.col||"#f0b93e",on=o.on!==false;
    let s=`<path d="M 21 -17 L 28 -23 L 28 12 L 21 19 Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<path d="M -21 -17 L -14 -23 L 28 -23 L 21 -17 Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="-21" y="-17" width="42" height="36" rx="7" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="-21" y="-17" width="42" height="3" fill="#e8eef4" opacity=".22"/>`;
    let vents="";for(let k=0;k<3;k++)vents+=`M -16 ${-11+k*5} L -4 ${-11+k*5} `;
    s+=`<path d="${vents}" stroke="#0c0e11" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
    s+=screw(14,-11,2.4,40,p)+screw(14,12,2.4,130,p);
    s+=`<rect x="-21" y="4" width="42" height="4" fill="${col}" opacity="${on?.85:.3}"/>`;
    const ledX=o.kind==="detector"?14:-14;
    s+=`<circle cx="${ledX}" cy="-11" r="2.8" fill="${on?"#2fbf71":"#d64545"}" stroke="#0e1114" stroke-width=".8"/>`;
    if(on)s+=`<circle cx="${ledX}" cy="-11" r="6" fill="#2fbf71" opacity=".2"/>`;
    if(o.label)s+=`<text x="0" y="1" text-anchor="middle" font-size="8" font-weight="700" letter-spacing=".6" fill="#d7dee6">${o.label}</text>`;
    if(o.kind==="detector"){
      s+=`<rect x="-10" y="11" width="20" height="14" rx="3" fill="#0b1a21" stroke="#39414b" stroke-width="1"/>`;
      s+=`<rect x="-6.5" y="14" width="13" height="7" rx="1.5" fill="${col}" opacity="${on?.9:.12}"/>`;
      s+=`<path d="M -6 15.5 L 2 15.5" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>`;
    }else{
      s+=`<rect x="-6" y="17" width="12" height="7" rx="2" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".8"/>`;
      s+=`<circle cx="0" cy="27" r="7.5" fill="#0b1a21" stroke="#59636e" stroke-width="1.4"/>`;
      if(on)s+=`<circle cx="0" cy="27" r="11" fill="${col}" opacity=".25"/>`;
      s+=`<circle cx="0" cy="27" r="4" fill="${on?col:"#39414b"}"/>`;
      s+=`<path d="M -4.5 22.5 A 6.5 6.5 0 0 1 2 21.5" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>`;
    }
    return s;
  }
  /* White-light lamp housing with a shutter lever, front
     elevation: vented anodised box with top and side faces,
     a glowing diffuser window, status LED and the red
     shutter blade on its lever arm to the knob at
     (knobX,knobY), the bench's standing tap position; the
     blade stands across the window while shut and clear of
     it while open. Anchor: housing top-left (x,y), w/h
     size; shut closes the shutter and dims the window. */
  function shutterLamp(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||104,h=o.h||30,shut=!!o.shut;
    const kx=o.knobX,ky=o.knobY;
    let s=shadow(x+w/2,y+h+8,w/2,.3);
    s+=`<path d="M ${n(x+w)} ${n(y)} L ${n(x+w+8)} ${n(y-6)} L ${n(x+w+8)} ${n(y+h-6)} L ${n(x+w)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x)} ${n(y)} L ${n(x+8)} ${n(y-6)} L ${n(x+w+8)} ${n(y-6)} L ${n(x+w)} ${n(y)} Z" fill="url(#${p}-alu)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="7" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="3" fill="#e8eef4" opacity=".2"/>`;
    let vents="";for(let k=0;k<3;k++)vents+=`M ${n(x+w-30)} ${n(y+7+k*6)} L ${n(x+w-16)} ${n(y+7+k*6)} `;
    s+=`<path d="${vents}" stroke="#0c0e11" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
    s+=screw(x+9,y+8,2.4,35,p)+screw(x+w-9,y+8,2.4,120,p);
    const wx=x+12,wy=y+h-17;
    s+=`<rect x="${n(wx-2)}" y="${n(wy-2)}" width="50" height="15" rx="3" fill="#0b1a21" stroke="#39414b" stroke-width="1"/>`;
    if(!shut)s+=`<ellipse cx="${n(wx+23)}" cy="${n(wy+5.5)}" rx="27" ry="10" fill="url(#${p}-glow)"/>`;
    s+=`<rect x="${n(wx)}" y="${n(wy)}" width="46" height="11" rx="2" fill="${shut?"#3a3f45":"#fff3d6"}" opacity="${shut?.55:.95}"/>`;
    if(!shut)s+=`<rect x="${n(wx+3)}" y="${n(wy+2)}" width="40" height="3" rx="1.5" fill="#ffffff" opacity=".75"/>`;
    s+=`<circle cx="${n(x+w-16)}" cy="${n(y+h-8)}" r="3" fill="${shut?"#d64545":"#2fbf71"}" stroke="#0e1114" stroke-width=".8"/>`;
    if(o.label)s+=`<text x="${n(x+w/2+14)}" y="${n(y+13)}" text-anchor="middle" font-size="8" font-weight="700" letter-spacing=".6" fill="#d7dee6">${o.label}</text>`;
    s+=`<line x1="${n(x+w)}" y1="${n(ky)}" x2="${n(kx)}" y2="${n(ky)}" stroke="#0e1114" stroke-width="3.4" stroke-linecap="round"/>`;
    s+=`<line x1="${n(x+w)}" y1="${n(ky-1)}" x2="${n(kx)}" y2="${n(ky-1)}" stroke="#59636e" stroke-width="1.2" stroke-linecap="round"/>`;
    if(shut){
      s+=`<line x1="${n(kx-9)}" y1="${n(ky-9)}" x2="${n(kx+9)}" y2="${n(ky+9)}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><line x1="${n(kx-9)}" y1="${n(ky+9)}" x2="${n(kx+9)}" y2="${n(ky-9)}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`;
    }else{
      s+=`<rect x="${n(kx-4)}" y="${n(ky-11)}" width="8" height="22" rx="2" fill="#dc2626" stroke="#0e1114" stroke-width=".8"/>`;
    }
    s+=knob({p:p,x:kx,y:ky,r:7,rot:shut?45:0});
    return s;
  }
  /* Wedge plates from above: cast frame with corner screws,
     the glass field (x0..x0+fieldW, fieldY..fieldY+fieldH)
     carrying the sample's dark fringes at its own spacing
     beta (scene px per mm pxMm, fringe j at x0+j*beta*pxMm,
     colour bands between them, exactly the bench's fringe
     geometry), the bright wedge edge line at x0, the spacer
     clamp at the far end and a glass glint; shut dims the
     field and drops the fringes. Labels are the bench's. */
  function wedgePlates(o){
    const p=o.p||"ok",x0=o.x0,fy=o.fieldY,fw=o.fieldW,fh=o.fieldH;
    const shut=!!o.shut;
    let s=shadow(x0+fw/2,fy+fh+12,fw/2,.32);
    s+=`<rect x="${n(x0-8)}" y="${n(fy-6)}" width="${n(fw+16)}" height="${n(fh+12)}" rx="6" fill="url(#${p}-case)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x0-8)}" y="${n(fy-6)}" width="${n(fw+16)}" height="3" rx="1.5" fill="#ffffff" opacity=".07"/>`;
    s+=`<rect x="${n(x0)}" y="${n(fy)}" width="${n(fw)}" height="${n(fh)}" fill="url(#${p}-glass)" opacity=".34" stroke="#0e1114" stroke-width="1.2"/>`;
    if(o.liqCol)s+=`<rect x="${n(x0)}" y="${n(fy)}" width="${n(fw)}" height="${n(fh)}" fill="${o.liqCol}" opacity=".10"/>`;
    if(!shut){
      let fr="";
      for(let j=0;j*o.beta<=30;j++){
        const fx=x0+j*o.beta*o.pxMm+(o.fringeOff?o.fringeOff(j)*o.pxMm:0);
        fr+=`<rect x="${n(fx)}" y="${n(fy)}" width="${n(o.beta*o.pxMm)}" height="${n(fh)}" fill="hsl(${(j*53)%360} 70% 55%)" opacity="0.14"/>`;
        fr+=`<rect x="${n(fx-0.9)}" y="${n(fy)}" width="2" height="${n(fh)}" fill="#000" opacity="0.5"/>`;
      }
      s+=`<clipPath id="${p}-wedgeclip"><rect x="${n(x0)}" y="${n(fy)}" width="${n(fw)}" height="${n(fh)}"/></clipPath><g clip-path="url(#${p}-wedgeclip)">`+fr+`</g>`;
      s+=`<polygon points="${n(x0)},${n(fy)} ${n(x0+150)},${n(fy)} ${n(x0+90)},${n(fy+fh)} ${n(x0)},${n(fy+fh)}" fill="#ffffff" opacity="0.06"/>`;
    }else{
      s+=`<rect x="${n(x0)}" y="${n(fy)}" width="${n(fw)}" height="${n(fh)}" fill="#0b1a21" opacity="0.34"/>`;
    }
    s+=`<line x1="${n(x0)}" y1="${n(fy-4)}" x2="${n(x0)}" y2="${n(fy+fh+4)}" stroke="#e8eef4" stroke-width="3"/>`;
    s+=`<rect x="${n(x0+fw-7)}" y="${n(fy+8)}" width="7" height="${n(fh-16)}" rx="2" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".9"/>`;
    s+=screw(x0+fw-4,fy+6,2.4,40,p)+screw(x0+fw-4,fy+fh-6,2.4,130,p)
      +screw(x0-4,fy+6,2.4,80,p)+screw(x0-4,fy+fh-6,2.4,165,p);
    return s;
  }
  /* Travelling crosshair over a scale: amber hairline from
     top to bottom (the reading position itself), magnifier
     ring centred at ringY, index triangle pointing at the
     scale, carriage block and thumb knob riding below it
     (knobY), dashed grab frame while selected. Anchor:
     hairline x. */
  function travellingCrosshair(o){
    const p=o.p||"ok",x=o.x,col=o.col||"#f0b93e",sel=!!o.selected;
    let s=`<line x1="${n(x)}" y1="${n(o.top)}" x2="${n(x)}" y2="${n(o.bottom)}" stroke="${col}" stroke-width="2"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(o.ringY)}" r="${n(o.ringR||10)}" fill="#ffffff" opacity=".05"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(o.ringY)}" r="${n(o.ringR||10)}" fill="none" stroke="${col}" stroke-width="${sel?2.2:1.6}"/>`;
    s+=`<path d="M ${n(x-(o.ringR||10)*.62)} ${n(o.ringY-(o.ringR||10)*.78)} A ${n(o.ringR||10)} ${n(o.ringR||10)} 0 0 1 ${n(x+(o.ringR||10)*.3)} ${n(o.ringY-(o.ringR||10)*.95)}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>`;
    if(sel)s+=`<rect x="${n(x-18)}" y="${n(o.bottom-8)}" width="36" height="58" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".9"/>`;
    s+=`<rect x="${n(x-13)}" y="${n(o.bottom-4)}" width="26" height="40" rx="4" fill="url(#${p}-anod)" fill-opacity=".55" stroke="${col}" stroke-width="1.4"/>`;
    s+=`<polygon points="${n(x)},${n(o.bottom-6)} ${n(x-5)},${n(o.bottom+4)} ${n(x+5)},${n(o.bottom+4)}" fill="${col}"/>`;
    s+=knob({p:p,x:x,y:o.knobY,r:7.5,rot:o.rot||0});
    return s;
  }
  /* Micrometer closed on the wedge end spacer, front
     elevation at the bench's standing geometry: anvil and
     brass spacer at the left, sleeve with its datum line
     and zero, knurled thimble whose divisions encode the
     reading (cur = hundredths of a millimetre, division
     lines and numerals passing the index exactly as the
     bench draws them), ratchet cap at the right. Anchor:
     axis height y; the drawing spans x 48..344 in bench
     units, so the bench places it unscaled. */
  function spacerMicrometer(o){
    const p=o.p||"ok",y=o.y,cur=o.cur||0;
    let s=shadow(196,y+22,150,.3);
    s+=`<rect x="48" y="${n(y-10)}" width="10" height="20" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="58" y="${n(y-12)}" width="8" height="24" fill="#d9a441" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<line x1="60" y1="${n(y-9)}" x2="60" y2="${n(y+9)}" stroke="#0e1114" stroke-width=".7" opacity=".55"/><line x1="64" y1="${n(y-9)}" x2="64" y2="${n(y+9)}" stroke="#0e1114" stroke-width=".7" opacity=".55"/>`;
    s+=`<rect x="66" y="${n(y-5)}" width="30" height="10" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width=".8"/>`;
    s+=`<rect x="96" y="${n(y-12)}" width="60" height="24" rx="3" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<line x1="100" y1="${n(y)}" x2="156" y2="${n(y)}" stroke="#39414b" stroke-width="1"/>`;
    let sleeve="";
    for(let k=0;k<=6;k++)sleeve+=`M ${100+k*9} ${n(y)} L ${100+k*9} ${n(y-(k%3===0?7:4.5))} `;
    s+=`<path d="${sleeve}" stroke="#39414b" stroke-width=".9"/>`;
    s+=`<line x1="150" y1="${n(y)}" x2="150" y2="${n(y-10)}" stroke="#39414b" stroke-width="1.2"/>`;
    s+=`<text x="150" y="${n(y-16)}" text-anchor="middle" font-size="8.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">0</text>`;
    s+=`<rect x="156" y="${n(y-16)}" width="170" height="32" rx="4" fill="url(#${p}-cyl)" stroke="#0e1114" stroke-width="1.2"/>`;
    let knurl="";
    for(let k=0;k<22;k++)knurl+=`M ${292+k*1.6} ${n(y-16)} L ${292+k*1.6} ${n(y+16)} `;
    s+=`<path d="${knurl}" stroke="#0c0e11" stroke-width=".8" opacity=".4"/>`;
    s+=`<line x1="156" y1="${n(y)}" x2="188" y2="${n(y)}" stroke="#f0b93e" stroke-width="1.4" opacity=".9"/>`;
    let thim="";
    for(let k=-6;k<=6;k++){
      const d=((cur+k)%50+50)%50,yy=y+k*2.6,len=d%5===0?20:12;
      thim+=`<line x1="159" y1="${n(yy)}" x2="${159+len}" y2="${n(yy)}" stroke="#2b3138" stroke-width="1"/>`;
      if(d%5===0)thim+=`<text x="186" y="${n(yy+3)}" font-size="8" fill="#2b3138" font-family="ui-monospace,Menlo,Consolas,monospace">${d}</text>`;
    }
    s+=thim;
    s+=`<rect x="326" y="${n(y-8)}" width="18" height="16" rx="3" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<line x1="331" y1="${n(y-6)}" x2="331" y2="${n(y+6)}" stroke="#0e1114" stroke-width="1"/><line x1="336" y1="${n(y-6)}" x2="336" y2="${n(y+6)}" stroke="#0e1114" stroke-width="1"/>`;
    return s;
  }
  /* Polarizer or analyzer disc, front elevation: knurled
     ring mount with side thickness, glass face with a
     coating glint and the transmission-axis hatch rotated
     by angle (hatch lines every 7.5 units across the face,
     clipped to clipR), amber pointer to pointerR with its
     index triangle, hub, letter label above and the dashed
     grab ring while selected. Anchor: disc centre (x,y),
     r ring radius. The degree ring around an analyzer is
     drawn by the bench at its reading geometry. */
  function polarizerDisc(o){
    const p=o.p||"ok",x=o.x,y=o.y,r=o.r,ang=o.angle||0;
    let s=shadow(x,y+r+16,r,.3);
    if(o.stemY)s+=stem({p:p,x:x,y0:y+r-6,y1:o.stemY});
    s+=`<circle cx="${n(x+5)}" cy="${n(y-4)}" r="${n(r+3)}" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r+3)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    let knurl="";
    for(let a=0;a<360;a+=10){
      const t=a*Math.PI/180;
      knurl+=`M ${n(x+Math.sin(t)*(r-1))} ${n(y-Math.cos(t)*(r-1))} L ${n(x+Math.sin(t)*(r+3))} ${n(y-Math.cos(t)*(r+3))} `;
    }
    s+=`<path d="${knurl}" stroke="#0c0e11" stroke-width="1.3" opacity=".65"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r-4)}" fill="url(#${p}-glass)" opacity=".5" stroke="#0e1114" stroke-width="1"/>`;
    let hatch="";
    for(let d=-r;d<=r;d+=7.5)hatch+=`<line x1="${n(d)}" y1="${n(-r)}" x2="${n(d)}" y2="${n(r)}" stroke="#1c2733" stroke-width="1.1" opacity=".65"/>`;
    s+=`<g clip-path="url(#${o.clipId})"><g transform="translate(${n(x)} ${n(y)}) rotate(${ang})">${hatch}</g></g>`;
    s+=`<path d="M ${n(x-r*.58)} ${n(y-r*.52)} A ${n(r-6)} ${n(r-6)} 0 0 1 ${n(x+r*.3)} ${n(y-r*.82)}" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/>`;
    s+=`<polygon points="${n(x-r*.5)},${n(y+r*.6)} ${n(x+r*.5)},${n(y-r*.24)} ${n(x+r*.64)},${n(y-r*.05)} ${n(x-r*.34)},${n(y+r*.76)}" fill="#ffffff" opacity=".12"/>`;
    if(o.selected)s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r+8)}" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 4"/>`;
    if(o.pointerR){
      s+=`<g transform="translate(${n(x)} ${n(y)}) rotate(${ang})"><line x1="0" y1="0" x2="0" y2="${n(-o.pointerR)}" stroke="#f0b93e" stroke-width="2.6"/><polygon points="-4.5,${n(-r-7)} 4.5,${n(-r-7)} 0,${n(-r+1)}" fill="#f0b93e"/></g>`;
    }
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="4.4" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width=".9"/>`;
    if(o.label)s+=`<text x="${n(x)}" y="${n(y-r-14)}" text-anchor="middle" font-size="13" font-weight="700" fill="#e8eef4">${o.label}</text>`;
    return s;
  }
  /* Wire-grid polarizer for the microwave model: glass
     frame with corner screws and side thickness, parallel
     wires every 7.4 units rotated by angle inside the
     frame (clipped to clipId), amber pointer to the
     orientation marks and a hub. Anchor: frame top-left
     (x,y), w/h frame size; the pointer turns about the
     frame centre. */
  function wireGrid(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w,h=o.h,ang=o.angle||0;
    const cx=x+w/2,cy=y+h/2;
    let s=shadow(cx,y+h+10,w/2,.32);
    s+=`<path d="M ${n(x+w)} ${n(y)} L ${n(x+w+8)} ${n(y-6)} L ${n(x+w+8)} ${n(y+h-6)} L ${n(x+w)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="url(#${p}-glass)" opacity=".4" stroke="#0e1114" stroke-width="1.4"/>`;
    let wires="";
    for(let d=-w/2;d<=w/2;d+=7.4)wires+=`<line x1="${n(d)}" y1="${n(-h/2-6)}" x2="${n(d)}" y2="${n(h/2+6)}" stroke="#2b3138" stroke-width="1.7"/>`;
    s+=`<g clip-path="url(#${o.clipId})"><g transform="translate(${n(cx)} ${n(cy)}) rotate(${ang})">${wires}</g></g>`;
    s+=`<polygon points="${n(x+10)},${n(y+h-8)} ${n(x+52)},${n(y+14)} ${n(x+74)},${n(y+14)} ${n(x+32)},${n(y+h-8)}" fill="#ffffff" opacity=".07"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="url(#${p}-anod)" stroke-width="5"/>`;
    s+=screw(x+7,y+7,2.4,35,p)+screw(x+w-7,y+7,2.4,120,p)+screw(x+7,y+h-7,2.4,80,p)+screw(x+w-7,y+h-7,2.4,165,p);
    s+=`<g transform="translate(${n(cx)} ${n(cy)}) rotate(${ang})"><line x1="0" y1="0" x2="0" y2="${n(-(h/2+8))}" stroke="#f0b93e" stroke-width="2.4"/></g>`;
    s+=`<circle cx="${n(cx)}" cy="${n(cy)}" r="4" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width=".9"/>`;
    return s;
  }
  /* Microwave model unit: kind "tx" is the horn transmitter
     on its stand (flared horn mouth, feed body, status
     LED); kind "rx" is the receiver box with its dish,
     digital window showing value while on, and cable stub.
     Anchor: tx stand centre x with horn centre y; rx box
     top-left (x,y), w/h size. The wave trains between them
     are drawn by the bench at their standing geometry. */
  function microwaveUnit(o){
    const p=o.p||"ok",on=o.on!==false;
    if(o.kind==="tx"){
      const x=o.x,y=o.y;
      let s=shadow(x,y+72,34,.32);
      s+=`<line x1="${n(x)}" y1="${n(y-38)}" x2="${n(x)}" y2="${n(y+68)}" stroke="url(#${p}-steel)" stroke-width="5"/>`;
      s+=`<line x1="${n(x-18)}" y1="${n(y+68)}" x2="${n(x+18)}" y2="${n(y+68)}" stroke="#39414b" stroke-width="4" stroke-linecap="round"/>`;
      s+=`<polygon points="${n(x-10)},${n(y-30)} ${n(x+6)},${n(y-30)} ${n(x+22)},${n(y-14)} ${n(x+22)},${n(y+14)} ${n(x+6)},${n(y+30)} ${n(x-10)},${n(y+30)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
      s+=`<polygon points="${n(x+6)},${n(y-30)} ${n(x+22)},${n(y-14)} ${n(x+22)},${n(y+14)} ${n(x+6)},${n(y+30)}" fill="url(#${p}-aluFace)" stroke="#0e1114" stroke-width="1"/>`;
      s+=`<rect x="${n(x-7)}" y="${n(y-25)}" width="11" height="50" rx="3" fill="url(#${p}-alu)" opacity=".55"/>`;
      s+=`<ellipse cx="${n(x+22)}" cy="${n(y)}" rx="3.4" ry="14" fill="#10131a" stroke="#59636e" stroke-width="1.2"/>`;
      if(on)s+=`<ellipse cx="${n(x+22)}" cy="${n(y)}" rx="7" ry="18" fill="#38bdf8" opacity=".22"/>`;
      s+=`<circle cx="${n(x)}" cy="${n(y-44)}" r="4.5" fill="${on?"#f0b93e":"#39414b"}" stroke="#0e1114" stroke-width="1"/>`;
      if(on)s+=`<circle cx="${n(x)}" cy="${n(y-44)}" r="9" fill="#f0b93e" opacity=".2"/>`;
      return s;
    }
    const x=o.x,y=o.y,w=o.w||88,h=o.h||54;
    let s=shadow(x+w/2,y+h+8,w/2,.32);
    s+=`<path d="M ${n(x+4)} ${n(y+2)} a 34 34 0 0 0 0 48" fill="none" stroke="url(#${p}-steel)" stroke-width="4"/>`;
    s+=`<path d="M ${n(x+w)} ${n(y)} L ${n(x+w+8)} ${n(y-6)} L ${n(x+w+8)} ${n(y+h-6)} L ${n(x+w)} ${n(y+h)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="3" fill="#e8eef4" opacity=".18"/>`;
    s+=screw(x+8,y+8,2.3,35,p)+screw(x+w-8,y+8,2.3,120,p);
    s+=`<circle cx="${n(x+w-16)}" cy="${n(y+10)}" r="3" fill="${on?"#2fbf71":"#39414b"}" stroke="#0e1114" stroke-width=".8"/>`;
    s+=`<rect x="${n(x+12)}" y="${n(y+16)}" width="64" height="26" rx="4" fill="${on?"#0b1a21":"#14171b"}" stroke="#39414b" stroke-width="1"/>`;
    if(on&&o.value!=null)s+=`<text x="${n(x+44)}" y="${n(y+35)}" text-anchor="middle" font-size="15" font-weight="700" fill="#57e389" dir="ltr" font-family="ui-monospace,Menlo,Consolas,monospace">${o.value}</text>`;
    s+=cable({x1:x+w-10,y1:y+h-4,x2:x+w+26,y2:y+h+16,sag:12});
    return s;
  }
  /* ---------- Optics Realism Batch 6 additions ----------
     Grating, fibre and polarimeter hardware for Experiments
     46, 47, 48 and 87, in the same art direction as the rest
     of the kit. Sample, target, stage and switch selection
     is never drawn in a scene: it lives in the dock sample
     popover and the glass side menu only (Mohamed's
     corrections, 2026-12-11), so no component here draws a
     sample, target or verdict panel; the mounted element
     itself is drawn, tinted and tagged as the bench states
     it. Source colours follow stated wavelengths (the red
     650 nm fibre laser, the mercury and sodium discharge
     tints); a laser of unstated wavelength is the red HeNe
     default and is never engraved with a wavelength. */

  /* Diffraction grating in its mount, edge on at the centre
     of the spectrometer table: black anodised frame with a
     lit side thickness, glass window tinted with the mounted
     cartridge's colour and ruled with the fine horizontal
     grating lines, clamp screws top and bottom, and a stem
     down to stemY. Anchor: grating centre (x,y); h frame
     height, tint cartridge colour. The engraved cartridge
     plate beside it is the caller's plate(). */
  function gratingPlate(o){
    const p=o.p||"ok",x=o.x,y=o.y,h=o.h||64,top=y-h/2,bot=y+h/2;
    let s=shadow(x,bot+16,30,.3);
    if(o.stemY)s+=stem({p:p,x:x,y0:bot-4,y1:o.stemY});
    s+=`<path d="M ${n(x+13)} ${n(top)} L ${n(x+20)} ${n(top-5)} L ${n(x+20)} ${n(bot-5)} L ${n(x+13)} ${n(bot)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<rect x="${n(x-13)}" y="${n(top)}" width="26" height="${n(h)}" rx="4" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x-13)}" y="${n(top)}" width="26" height="3" fill="#e8eef4" opacity=".22"/>`;
    s+=`<rect x="${n(x-8)}" y="${n(top+6)}" width="16" height="${n(h-12)}" rx="2" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".9"/>`;
    if(o.tint)s+=`<rect x="${n(x-8)}" y="${n(top+6)}" width="16" height="${n(h-12)}" rx="2" fill="${o.tint}" opacity=".38"/>`;
    let ruling="";
    for(let gy=top+9;gy<=bot-9;gy+=3.25)ruling+=`M ${n(x-6.5)} ${n(gy)} L ${n(x+6.5)} ${n(gy)} `;
    s+=`<path d="${ruling}" stroke="#0e2233" stroke-width=".7" opacity=".65"/>`;
    s+=`<path d="M ${n(x-6)} ${n(top+14)} L ${n(x+5)} ${n(top+8)}" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.8" stroke-linecap="round"/>`;
    s+=knob({p:p,x:x,y:top-2,r:6,rot:o.rot||30});
    s+=screw(x-8,bot-8,2.3,80,p)+screw(x+8,bot-8,2.3,160,p);
    return s;
  }
  /* Optical fibre lead: the jacketed fibre along a path the
     bench lays out (d, an SVG path in scene units), drawn as
     the coloured jacket with the pale core line inside it
     and a soft top highlight, exactly the two strokes the
     fibre benches have always drawn. jack/core are the
     mounted cartridge's tints, w the jacket width. */
  function fibreLead(o){
    const w=o.w||5;
    return `<path d="${o.d}" fill="none" stroke="#0c0e11" stroke-width="${n(w+1.6)}" stroke-linecap="round" opacity=".55"/>`
      +`<path d="${o.d}" fill="none" stroke="${o.jack}" stroke-width="${n(w)}" stroke-linecap="round"/>`
      +`<path d="${o.d}" fill="none" stroke="${o.core}" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  /* Fibre spool: flanged reel wound with the mounted
     cartridge's fibre (concentric jacket rings at the
     bench's standing radii), steel hub with its screw, side
     thickness and the cartridge tag plate on the lower
     flange. Anchor: spool centre (x,y), r flange radius;
     tag is the cartridge letter the bench states. The spool
     is the mounted fibre only: switching cartridges lives
     in the dock and side menu, never on the spool. */
  function fibreSpool(o){
    const p=o.p||"ok",x=o.x,y=o.y,r=o.r||46;
    let s=shadow(x,y+r+6,r,.34);
    s+=`<circle cx="${n(x+5)}" cy="${n(y-4)}" r="${n(r)}" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>`;
    s+=`<path d="M ${n(x-r*.7)} ${n(y-r*.64)} A ${n(r-3)} ${n(r-3)} 0 0 1 ${n(x+r*.3)} ${n(y-r*.94)}" fill="none" stroke="#ffffff" stroke-opacity=".26" stroke-width="2.4" stroke-linecap="round"/>`;
    [[r-9,.95],[r-19,.7],[r-29,.45]].forEach(ring=>{
      s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(ring[0])}" fill="none" stroke="${o.jack}" stroke-width="5" opacity="${ring[1]}"/>`;
      s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(ring[0])}" fill="none" stroke="${o.core}" stroke-width="1.4" opacity="${n(ring[1]*.8)}"/>`;
    });
    s+=`<circle cx="${n(x)}" cy="${n(y)}" r="9" fill="url(#${p}-steel)" stroke="#0e1114" stroke-width="1.1"/>`;
    s+=screw(x,y,3.2,40,p);
    if(o.tag)s+=plate({x:x,y:y+r-13,w:34,h:15,label:o.tag,fs:9.5});
    return s;
  }
  /* Polarimeter sample tube: horizontal glass tube between
     its metal end caps with their windows, the liquid fill
     in the bench's tint, a trapped air bubble ellipse while
     bubble stands, glass glints and support posts down to
     baseY. Anchor: tube left x0, right x1, optical axis y;
     h tube height. What fills the tube is chosen in the
     side menu; the tube itself shows only its contents. */
  function sampleTube(o){
    const p=o.p||"ok",x0=o.x0,x1=o.x1,y=o.y,h=o.h||36,top=y-h/2,bot=y+h/2;
    let s=shadow((x0+x1)/2,(o.baseY||bot+30)+4,(x1-x0)/2,.3);
    if(o.baseY){
      [x0+56,x1-56].forEach(sx=>{
        s+=stem({p:p,x:sx,y0:bot-4,y1:o.baseY});
      });
      s+=`<rect x="${n(x0+28)}" y="${n(o.baseY)}" width="${n(x1-x0-56)}" height="7" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
      s+=`<rect x="${n(x0+28)}" y="${n(o.baseY)}" width="${n(x1-x0-56)}" height="2.4" fill="#ffffff" opacity=".14"/>`;
    }
    s+=`<rect x="${n(x0)}" y="${n(top)}" width="${n(x1-x0)}" height="${n(h)}" rx="${n(h/2)}" fill="${o.liquidCol||"#8ecae6"}" opacity=".5" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x0)}" y="${n(top)}" width="${n(x1-x0)}" height="${n(h)}" rx="${n(h/2)}" fill="url(#${p}-glass)" opacity=".34"/>`;
    s+=`<path d="M ${n(x0+16)} ${n(top+6)} L ${n(x1-30)} ${n(top+6)}" stroke="#ffffff" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round"/>`;
    s+=`<path d="M ${n(x0+24)} ${n(bot-5)} L ${n(x1-60)} ${n(bot-5)}" stroke="#ffffff" stroke-opacity=".28" stroke-width="1.6" stroke-linecap="round"/>`;
    if(o.bubble){
      const bx=o.bubbleX==null?x0+(x1-x0)*.37:o.bubbleX;
      s+=`<ellipse cx="${n(bx)}" cy="${n(y)}" rx="17" ry="6.5" fill="#eef6fb" opacity=".92" stroke="#0e1114" stroke-width="1.1"/>`;
      s+=`<path d="M ${n(bx-11)} ${n(y-3)} Q ${n(bx-4)} ${n(y-5.5)} ${n(bx+3)} ${n(y-4)}" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>`;
    }
    [x0,x1].forEach((cx,i)=>{
      s+=`<rect x="${n(cx-6)}" y="${n(top-4)}" width="12" height="${n(h+8)}" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.1"/>`;
      s+=`<rect x="${n(cx-6)}" y="${n(top-4)}" width="12" height="3" fill="#e8eef4" opacity=".2"/>`;
      s+=`<ellipse cx="${n(cx+(i?6:-6))}" cy="${n(y)}" rx="2.4" ry="${n(h*.3)}" fill="url(#${p}-glass)" stroke="#0e1114" stroke-width=".8"/>`;
      s+=screw(cx,top+2,2.2,i?120:40,p)+screw(cx,bot-2,2.2,i?70:150,p);
    });
    return s;
  }
  /* Michelson movable-mirror carriage: anodised carriage
     block riding its vertical rail (railX, the standing rail
     centre), the mirror plate on its underside facing the
     beam splitter, tilt screws and the micrometer drive
     knob at the side turning with rot. Anchor: carriage
     centre x, block top y; w block width. The student drags
     the carriage by hand; the x readout plate beside it is
     the caller's plate(). */
  function mirrorCarriage(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w||44;
    let s="";
    if(o.railX!=null)s+=`<rect x="${n(o.railX-9)}" y="${n(y-7)}" width="18" height="12" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x+w/2)} ${n(y)} L ${n(x+w/2+7)} ${n(y-5)} L ${n(x+w/2+7)} ${n(y+8)} L ${n(x+w/2)} ${n(y+13)} Z" fill="url(#${p}-anodSide)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<rect x="${n(x-w/2)}" y="${n(y)}" width="${n(w)}" height="13" rx="3" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>`;
    s+=`<rect x="${n(x-w/2)}" y="${n(y)}" width="${n(w)}" height="2.6" fill="#e8eef4" opacity=".22"/>`;
    s+=screw(x-w/2+6,y+6.5,2.3,40,p)+screw(x+w/2-6,y+6.5,2.3,130,p);
    s+=`<rect x="${n(x-13)}" y="${n(y+13)}" width="26" height="6" rx="2" fill="url(#${p}-mirror)" stroke="#0e1114" stroke-width="1"/>`;
    s+=`<path d="M ${n(x-10)} ${n(y+17.5)} L ${n(x+6)} ${n(y+17.5)}" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>`;
    s+=knob({p:p,x:x+w/2+9,y:y+6.5,r:7,rot:o.rot||0});
    return s;
  }
  /* Optical table / breadboard the interferometer stands
     on: cast top plate with the tapped-hole grid, lit top
     edge and corner screws. Anchor: top-left (x,y), w/h
     size. Apparatus is drawn over it at the bench's own
     geometry. */
  function opticalTable(o){
    const p=o.p||"ok",x=o.x,y=o.y,w=o.w,h=o.h;
    let s=shadow(x+w/2,y+h+6,w/2,.32);
    s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="9" fill="url(#${p}-case)" stroke="#0e1114" stroke-width="1.3"/>`;
    s+=`<rect x="${n(x+5)}" y="${n(y+5)}" width="${n(w-10)}" height="${n(h-10)}" rx="7" fill="url(#${p}-foam)" stroke="#0e1114" stroke-width=".9"/>`;
    let holes="";
    for(let hx=x+22;hx<x+w-14;hx+=26)for(let hy=y+20;hy<y+h-12;hy+=26)
      holes+=`<circle cx="${n(hx)}" cy="${n(hy)}" r="2.1" fill="#0c0e11" opacity=".65"/>`;
    s+=holes;
    s+=`<rect x="${n(x+5)}" y="${n(y+5)}" width="${n(w-10)}" height="3" fill="#ffffff" opacity=".06"/>`;
    s+=screw(x+13,y+13,2.4,30,p)+screw(x+w-13,y+13,2.4,115,p)+screw(x+13,y+h-13,2.4,80,p)+screw(x+w-13,y+h-13,2.4,160,p);
    return s;
  }
  return {defs,shadow,knob,screw,plate,rail,carrier,stem,tiltScrews,
    lens,mirror,lamp,screen,psu,cable,laser,beam,beamSplitter,
    micrometer,rotationStage,photodetector,meter,equipCase,
    dividedCircle,spectrometerTable,prismGlass,collimatorTube,
    dischargeLamp,lampSupply,telescopeTube,eyepieceView,
    liquidTank,travellingMicroscope,
    slitPlate,screenFace,measuringCursor,toggleSwitch,
    protractorStage,armHead,shutterLamp,wedgePlates,
    travellingCrosshair,spacerMicrometer,polarizerDisc,
    wireGrid,microwaveUnit,
    gratingPlate,fibreLead,fibreSpool,sampleTube,mirrorCarriage,opticalTable};
})();
if(typeof window!=="undefined")window.ORB_OPTICS_KIT=ORB_OPTICS_KIT;
