
"use strict";
/* =====================================================================
   ORBITA MAGNETISM EQUIPMENT KIT (shared drawn-equipment library,
   Magnetism Specialty Batch 1, 2026-12-11). The magnetism benches
   inherit the optics standard: one library of realistic,
   parameterised SVG components in the same art direction as
   ORB_OPTICS_KIT and ORB_HEAT_KIT (one key light from the upper
   left, brushed aluminium, black anodised metal, copper and brass
   windings, glass with a white glint, engraved labels only, static
   gradients, no SVG filters), extended into magnetism hardware:
   DC/AC power supply with rocker and pilot lamp, control knob and
   step pads, analog dial meter (including centre-zero), digital
   panel meter, compass in its wooden box with a degree protractor,
   straight current-carrying wire with circulation arrows, rheostat
   with a draggable wiper, forward/reverse bridge switch, solenoid
   on an interchangeable core with a Hall probe, bar magnet on a
   rail carriage, induction coil former with plug lead, DC motor
   unit with stator magnets and commutator, laminated-core
   transformer with winding tap posts, and a load lamp. The library
   is the global ORB_MAG_KIT, also published as window.ORB_MAG_KIT;
   bench modules must call it, never copy it. Sample selection is
   never drawn in a scene: it lives in the dock sample popover and
   the glass side menu only, so no kit component draws a sample
   tray. Every component takes one options object and returns an
   SVG string. Common options: p = gradient-id prefix (call
   MK.defs(p) once per scene), x/y or cx/cy = anchor in scene
   units, on = powered state where the hardware has one, label =
   engraved text. Hit areas are the caller's: each component
   documents the rectangle its drawing occupies and where its hand
   control sits inside it.
   ===================================================================== */
const ORB_MAG_KIT=(()=>{
  const n=v=>Math.round(v*10)/10;
  const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  function defs(p){
    p=p||"mk";
    return `<defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e353f"/><stop offset=".62" stop-color="#22272f"/><stop offset="1" stop-color="#1b1f26"/></linearGradient>
    <linearGradient id="${p}-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414b"/><stop offset=".08" stop-color="#2c323b"/><stop offset="1" stop-color="#20242b"/></linearGradient>
    <radialGradient id="${p}-pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f2e2cf" stop-opacity=".13"/><stop offset="1" stop-color="#f2e2cf" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccd5"/><stop offset=".28" stop-color="#98a3ae"/><stop offset=".55" stop-color="#78828d"/><stop offset="1" stop-color="#565f6a"/></linearGradient>
    <linearGradient id="${p}-aluFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8794"/><stop offset=".18" stop-color="#5d6672"/><stop offset="1" stop-color="#39414b"/></linearGradient>
    <linearGradient id="${p}-anod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525c"/><stop offset=".16" stop-color="#2e343c"/><stop offset="1" stop-color="#191d23"/></linearGradient>
    <linearGradient id="${p}-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d7784"/><stop offset=".35" stop-color="#d3dbe3"/><stop offset=".62" stop-color="#9aa6b2"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="${p}-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb2cf" stop-opacity=".35"/><stop offset=".38" stop-color="#e6f3fa" stop-opacity=".6"/><stop offset=".72" stop-color="#a9cade" stop-opacity=".45"/><stop offset="1" stop-color="#6f9fbc" stop-opacity=".35"/></linearGradient>
    <linearGradient id="${p}-dial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0ead8"/><stop offset="1" stop-color="#ddd3ba"/></linearGradient>
    <radialGradient id="${p}-knob" cx=".36" cy=".32" r=".85"><stop offset="0" stop-color="#8b96a1"/><stop offset=".55" stop-color="#454e59"/><stop offset="1" stop-color="#22272f"/></radialGradient>
    <linearGradient id="${p}-copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a06a"/><stop offset=".3" stop-color="#c97a45"/><stop offset=".62" stop-color="#a55a30"/><stop offset="1" stop-color="#7c3f20"/></linearGradient>
    <linearGradient id="${p}-copperV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c3f20"/><stop offset=".3" stop-color="#c97a45"/><stop offset=".55" stop-color="#e8a06a"/><stop offset="1" stop-color="#8a4a26"/></linearGradient>
    <linearGradient id="${p}-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd28a"/><stop offset=".3" stop-color="#c9a854"/><stop offset=".62" stop-color="#a3823c"/><stop offset="1" stop-color="#75602a"/></linearGradient>
    <linearGradient id="${p}-iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b939c"/><stop offset=".3" stop-color="#5d656e"/><stop offset=".62" stop-color="#454d55"/><stop offset="1" stop-color="#2e343b"/></linearGradient>
    <linearGradient id="${p}-lam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8c2"/><stop offset=".5" stop-color="#7d8794"/><stop offset="1" stop-color="#59636e"/></linearGradient>
    <linearGradient id="${p}-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7850"/><stop offset=".5" stop-color="#86643f"/><stop offset="1" stop-color="#6f5233"/></linearGradient>
    <linearGradient id="${p}-poleN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0655a"/><stop offset=".5" stop-color="#c23b30"/><stop offset="1" stop-color="#8e271e"/></linearGradient>
    <linearGradient id="${p}-poleS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a84c2"/><stop offset=".5" stop-color="#35619e"/><stop offset="1" stop-color="#22456f"/></linearGradient>
    <radialGradient id="${p}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb63e" stop-opacity=".85"/><stop offset=".45" stop-color="#f07f2e" stop-opacity=".32"/><stop offset="1" stop-color="#f07f2e" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}-lampOn" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="#ffe9b0"/><stop offset=".55" stop-color="#ffb63e"/><stop offset="1" stop-color="#c97a1e"/></radialGradient>
    </defs>`;
  }
  function shadow(cx,cy,rx,op){
    return `<ellipse cx="${n(cx+rx*.07)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(Math.min(9,Math.max(2.4,rx*.11)))}" fill="#000" opacity="${op==null?.34:op}"/>`;
  }
  /* The room: wall, light pool, bench surface. 720 x 500 scene,
     bench top at benchY (default 404). */
 /* Arena room art (2026-12-15): light cone from above, bench front shading, contact shadow band, vignette. Geometry unchanged. */
  function room(o){
    o=o||{};const p=o.p||"mk",by=o.benchY||404;
    return `<rect x="0" y="0" width="720" height="500" fill="url(#${p}-wall)"/>
   <ellipse cx="360" cy="190" rx="350" ry="200" fill="url(#${p}-pool)"/>
   <line x1="180" y1="0" x2="180" y2="${by}" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <line x1="540" y1="0" x2="540" y2="${by}" stroke="#ffffff" stroke-opacity=".035" stroke-width="2"/>
   <rect x="0" y="${by}" width="720" height="${500-by}" fill="url(#${p}-bench)"/>
   <rect x="0" y="${by}" width="720" height="3" fill="#59636e" opacity=".7"/>
   <defs><radialGradient id="${p}-vig" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient><linearGradient id="${p}-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".13"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient><linearGradient id="${p}-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>
   <polygon points="190,0 530,0 660,${by} 60,${by}" fill="url(#${p}-cone)"/>
   <rect x="0" y="0" width="720" height="6" fill="#5ef2c0" opacity=".14"/>
   <rect x="0" y="${by}" width="720" height="${500-by}" fill="url(#${p}-front)"/>
   <ellipse cx="360" cy="${by+16}" rx="330" ry="13" fill="#000" opacity=".30"/>
   <rect x="0" y="${by+3}" width="720" height="2" fill="#d7e6f2" opacity=".28"/>
   <rect width="720" height="500" fill="url(#${p}-vig)"/>`;
  }
  function plate(o){
    const w=o.w||84,h=o.h||18;
    return `<g><rect x="${n(o.x-w/2)}" y="${n(o.y-h/2)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#14181d" stroke="#4a545f" stroke-width=".9"/><rect x="${n(o.x-w/2+1.5)}" y="${n(o.y-h/2+1.5)}" width="${n(w-3)}" height="${n(h-3)}" rx="2" fill="none" stroke="#ffffff" stroke-opacity=".07"/><text x="${n(o.x)}" y="${n(o.y+3.4)}" text-anchor="middle" font-size="${o.fs||9.5}" font-weight="700" letter-spacing=".6" fill="${o.col||"#d7dee6"}">${esc(o.label||"")}</text></g>`;
  }
  function screw(x,y,r,angle,p){
    r=r||2.6;
    return `<g><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${p||"mk"}-knob)" stroke="#0e1114" stroke-width=".7"/><line x1="${n(x-r*.72)}" y1="${n(y)}" x2="${n(x+r*.72)}" y2="${n(y)}" stroke="#14181d" stroke-width="1" transform="rotate(${angle||35} ${n(x)} ${n(y)})"/></g>`;
  }
  /* A connecting lead through points [[x,y],...]; insulated dark
     jacket with a lighter core line. */
  function cable(o){
    const pts=o.pts.map(q=>n(q[0])+" "+n(q[1])).join(" L");
    return `<path d="M${pts}" fill="none" stroke="${o.col||"#22272f"}" stroke-width="${o.w||5}" stroke-linejoin="round" stroke-linecap="round"/><path d="M${pts}" fill="none" stroke="${o.hi||"#4a545f"}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>`;
  }
  /* Power supply unit. Occupies x..x+w, y..y+h. The rocker hand
     control is centred at (x+w-38, y+h-36); the pilot lamp at
     (x+w-38, y+30); binding posts + and - at (x+34, y+h-36) and
     (x+74, y+h-36). */
  function psu(o){
    const p=o.p||"mk",x=o.x,y=o.y,w=o.w||196,h=o.h||150;
    const rx=x+w-38,ry=y+h-36;
    return `<g>${shadow(x+w/2,y+h+6,w/2)}
   <rect x="${n(x+5)}" y="${n(y+7)}" width="${n(w)}" height="${n(h)}" rx="10" fill="#0e1114" opacity=".55"/>
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <rect x="${n(x+8)}" y="${n(y+8)}" width="${n(w-16)}" height="${n(h-16)}" rx="7" fill="url(#${p}-aluFace)" stroke="#14181d" stroke-width=".9"/>
   ${plate({x:x+w/2-16,y:y+26,w:Math.min(128,w-70),label:o.label||"DC SUPPLY"})}
   <circle cx="${n(rx)}" cy="${n(y+30)}" r="7" fill="${o.on?"url(#"+p+"-lampOn)":"#39414b"}" stroke="#0e1114" stroke-width="1"/>
   ${o.on?`<circle cx="${n(rx)}" cy="${n(y+30)}" r="15" fill="url(#${p}-glow)"/>`:""}
   <g><rect x="${n(rx-15)}" y="${n(ry-21)}" width="30" height="42" rx="5" fill="#14181d" stroke="#4a545f" stroke-width="1"/>
   <rect x="${n(rx-11)}" y="${n(ry-17+(o.on?0:5))}" width="22" height="16" rx="3" fill="${o.on?"#c23b30":"#39414b"}"/>
   <rect x="${n(rx-11)}" y="${n(ry+1+(o.on?-5:0))}" width="22" height="16" rx="3" fill="${o.on?"#2e343c":"#59636e"}"/>
   <text x="${n(rx)}" y="${n(ry-6+(o.on?0:5))}" text-anchor="middle" font-size="10" font-weight="800" fill="#f0ead8">I</text>
   <text x="${n(rx)}" y="${n(ry+13+(o.on?-5:0))}" text-anchor="middle" font-size="10" font-weight="800" fill="#d7dee6">O</text></g>
   <g><circle cx="${n(x+34)}" cy="${n(y+h-36)}" r="11" fill="url(#${p}-poleN)" stroke="#0e1114"/><circle cx="${n(x+34)}" cy="${n(y+h-36)}" r="4.5" fill="url(#${p}-brass)"/><text x="${n(x+34)}" y="${n(y+h-54)}" text-anchor="middle" font-size="13" font-weight="800" fill="#e0655a">+</text>
   <circle cx="${n(x+74)}" cy="${n(y+h-36)}" r="11" fill="#22272f" stroke="#0e1114"/><circle cx="${n(x+74)}" cy="${n(y+h-36)}" r="4.5" fill="url(#${p}-brass)"/><text x="${n(x+74)}" y="${n(y+h-54)}" text-anchor="middle" font-size="13" font-weight="800" fill="#d7dee6">−</text></g>
   ${o.sub?`<text x="${n(x+54)}" y="${n(y+62)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6">${esc(o.sub)}</text>`:""}
   ${screw(x+15,y+15,2.6,30,p)}${screw(x+w-15,y+h-13,2.6,70,p)}</g>`;
  }
  /* Rotary control knob. angle in degrees, -135..135 from top.
     Occupies the square cx-r-16 .. cx+r+16 (label below). */
  function knob(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||30,a=o.angle||0;
    const px=cx+Math.sin(a*Math.PI/180)*(r-8),py=cy-Math.cos(a*Math.PI/180)*(r-8);
    let ticks="";
    for(let i=0;i<=10;i++){
      const ta=(-135+27*i)*Math.PI/180;
      ticks+=`<line x1="${n(cx+Math.sin(ta)*(r+5))}" y1="${n(cy-Math.cos(ta)*(r+5))}" x2="${n(cx+Math.sin(ta)*(r+10))}" y2="${n(cy-Math.cos(ta)*(r+10))}" stroke="#9aa6b2" stroke-width="${i%5===0?2:1.1}"/>`;
    }
    return `<g>${ticks}
   <circle cx="${n(cx)}" cy="${n(cy+3)}" r="${n(r)}" fill="#0e1114" opacity=".5"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-knob)" stroke="#0e1114" stroke-width="1.2"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r*.68)}" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="2"/>
   <line x1="${n(cx)}" y1="${n(cy)}" x2="${n(px)}" y2="${n(py)}" stroke="#f0b93e" stroke-width="3.4" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="4" fill="url(#${p}-brass)" stroke="#0e1114"/>
   ${o.label?plate({x:cx,y:cy+r+22,w:o.labelW||92,label:o.label}):""}</g>`;
  }
  /* Minus/plus step pads. minus/plus are {x,y,w,h} rectangles. */
  function pads(o){
    const p=o.p||"mk";
    const one=(r,txt)=>`<g><rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.w)}" height="${n(r.h)}" rx="8" fill="url(#${p}-anod)" stroke="#4a545f" stroke-width="1"/><rect x="${n(r.x+2)}" y="${n(r.y+2)}" width="${n(r.w-4)}" height="${n(r.h/2-2)}" rx="6" fill="#ffffff" opacity=".07"/><text x="${n(r.x+r.w/2)}" y="${n(r.y+r.h/2+7)}" text-anchor="middle" font-size="20" font-weight="800" fill="#d7dee6">${txt}</text></g>`;
    return one(o.minus,"−")+one(o.plus,"+");
  }
  /* Analog dial meter. Occupies cx-r-8 .. cx+r+8 square-ish.
     value/min/max set the needle; centreZero puts 0 at top with
     a symmetric scale; major = number of major divisions. */
  function dialMeter(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||62;
    const mn=o.min||0,mx=o.max||10,maj=o.major||10;
    const frac=Math.max(0,Math.min(1,((o.value||0)-mn)/(mx-mn)));
    const ang=(-120+240*frac)*Math.PI/180;
    const nx=cx+Math.sin(ang)*(r-16),ny=cy-Math.cos(ang)*(r-16);
    let ticks="";
    for(let i=0;i<=maj*5;i++){
      const f=i/(maj*5),ta=(-120+240*f)*Math.PI/180,isMaj=i%5===0;
      ticks+=`<line x1="${n(cx+Math.sin(ta)*(r-13))}" y1="${n(cy-Math.cos(ta)*(r-13))}" x2="${n(cx+Math.sin(ta)*(r-(isMaj?23:18)))}" y2="${n(cy-Math.cos(ta)*(r-(isMaj?23:18)))}" stroke="#39414b" stroke-width="${isMaj?1.6:.8}"/>`;
      if(isMaj){
        const v=mn+(mx-mn)*f;
        const vs=o.fmt?o.fmt(v):(Math.round(v*10)/10).toString();
        ticks+=`<text x="${n(cx+Math.sin(ta)*(r-32))}" y="${n(cy-Math.cos(ta)*(r-32)+3.5)}" text-anchor="middle" font-size="${vs.length>3?8.5:10}" font-weight="700" fill="#39414b" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(vs)}</text>`;
      }
    }
    return `<g>${shadow(cx,cy+r+8,r*.92)}
   <rect x="${n(cx-r-8)}" y="${n(cy-r-8)}" width="${n(2*r+16)}" height="${n(2*r+16)}" rx="12" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-dial)" stroke="#0e1114" stroke-width="1"/>
   ${ticks}
   ${o.peak!=null?(()=>{const pf=Math.max(0,Math.min(1,(o.peak-mn)/(mx-mn)));const pa=(-120+240*pf)*Math.PI/180;return `<line x1="${n(cx+Math.sin(pa)*(r-12))}" y1="${n(cy-Math.cos(pa)*(r-12))}" x2="${n(cx+Math.sin(pa)*(r-26))}" y2="${n(cy-Math.cos(pa)*(r-26))}" stroke="#e8a33d" stroke-width="4" stroke-linecap="round"/>`;})():""}
   <line x1="${n(cx-Math.sin(ang)*12)}" y1="${n(cy+Math.cos(ang)*12)}" x2="${n(nx)}" y2="${n(ny)}" stroke="#c23b30" stroke-width="2.6" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="5.5" fill="url(#${p}-knob)" stroke="#0e1114"/>
   <text x="${n(cx)}" y="${n(cy+r-17)}" text-anchor="middle" font-size="10.5" font-weight="800" letter-spacing="1" fill="#39414b">${esc(o.label||"")}</text>
   ${o.unit?`<text x="${n(cx)}" y="${n(cy+24)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5d6672">${esc(o.unit)}</text>`:""}
   <path d="M${n(cx-r*.72)} ${n(cy-r*.62)} Q${n(cx-r*.2)} ${n(cy-r*.95)} ${n(cx+r*.45)} ${n(cy-r*.78)} Q${n(cx-r*.1)} ${n(cy-r*.55)} ${n(cx-r*.72)} ${n(cy-r*.62)} Z" fill="#ffffff" opacity=".13"/></g>`;
  }
  /* Digital panel meter. Occupies x..x+w, y..y+h. */
  function digitalMeter(o){
    const p=o.p||"mk",x=o.x,y=o.y,w=o.w||168,h=o.h||96;
    return `<g>${shadow(x+w/2,y+h+6,w/2)}
   <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.2"/>
   <text x="${n(x+w/2)}" y="${n(y+20)}" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="1.2" fill="#9aa6b2">${esc(o.label||"")}</text>
   <rect x="${n(x+14)}" y="${n(y+28)}" width="${n(w-28)}" height="${n(h-46)}" rx="6" fill="#101a16" stroke="#2e4a3e" stroke-width="1"/>
   <text x="${n(x+w/2-8)}" y="${n(y+h-24)}" text-anchor="middle" font-size="${o.fs||27}" font-weight="700" fill="${o.col||"#5ee0b8"}" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(o.valueText||"0")}</text>
   ${o.unit?`<text x="${n(x+w-24)}" y="${n(y+h-24)}" text-anchor="middle" font-size="12" font-weight="700" fill="#5ee0b8">${esc(o.unit)}</text>`:""}
   </g>`;
  }
  /* Compass in a wooden box. angleDeg is the needle deflection
     from north, positive clockwise (toward east). The protractor
     is graduated in single degrees to 90 on both sides with
     numbers every 15. Occupies cx-r-14 .. cx+r+14. */
  function compass(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||78,a=(o.angleDeg||0)*Math.PI/180;
    let ticks="";
    for(let d=-90;d<=90;d+=3){
      const ta=d*Math.PI/180,isMaj=d%15===0;
      ticks+=`<line x1="${n(cx+Math.sin(ta)*(r-6))}" y1="${n(cy-Math.cos(ta)*(r-6))}" x2="${n(cx+Math.sin(ta)*(r-(isMaj?17:11)))}" y2="${n(cy-Math.cos(ta)*(r-(isMaj?17:11)))}" stroke="#5d6672" stroke-width="${isMaj?1.4:.7}"/>`;
      if(isMaj&&d!==0)ticks+=`<text x="${n(cx+Math.sin(ta)*(r-26))}" y="${n(cy-Math.cos(ta)*(r-26)+3.5)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5d6672" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.abs(d)}</text>`;
    }
    const nx=cx+Math.sin(a)*(r-20),ny=cy-Math.cos(a)*(r-20);
    const tx=cx-Math.sin(a)*(r-34),ty=cy+Math.cos(a)*(r-34);
    return `<g>${shadow(cx,cy+r+16,r+10)}
   <rect x="${n(cx-r-14)}" y="${n(cy-r-14)}" width="${n(2*r+28)}" height="${n(2*r+28)}" rx="12" fill="url(#${p}-wood)" stroke="#4a3520" stroke-width="1.4"/>
   <rect x="${n(cx-r-7)}" y="${n(cy-r-7)}" width="${n(2*r+14)}" height="${n(2*r+14)}" rx="9" fill="none" stroke="#ffffff" stroke-opacity=".12"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-dial)" stroke="#39414b" stroke-width="1.2"/>
   <line x1="${n(cx)}" y1="${n(cy-r+4)}" x2="${n(cx)}" y2="${n(cy+r-4)}" stroke="#9aa6b2" stroke-width="1" stroke-dasharray="4 4"/>
   ${ticks}
   <text x="${n(cx)}" y="${n(cy-r+22)}" text-anchor="middle" font-size="13" font-weight="800" fill="#c23b30">N</text>
   <text x="${n(cx+r-16)}" y="${n(cy+4)}" text-anchor="middle" font-size="11" font-weight="800" fill="#5d6672">E</text>
   <text x="${n(cx-r+16)}" y="${n(cy+4)}" text-anchor="middle" font-size="11" font-weight="800" fill="#5d6672">W</text>
   <text x="${n(cx)}" y="${n(cy+r-10)}" text-anchor="middle" font-size="11" font-weight="800" fill="#5d6672">S</text>
   <polygon points="${n(nx)},${n(ny)} ${n(cx+Math.cos(a)*6)},${n(cy+Math.sin(a)*6)} ${n(cx-Math.cos(a)*6)},${n(cy-Math.sin(a)*6)}" fill="#c23b30"/>
   <polygon points="${n(tx)},${n(ty)} ${n(cx+Math.cos(a)*6)},${n(cy+Math.sin(a)*6)} ${n(cx-Math.cos(a)*6)},${n(cy-Math.sin(a)*6)}" fill="#39414b"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="6" fill="url(#${p}-brass)" stroke="#0e1114"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-glass)" opacity=".35"/>
   <path d="M${n(cx-r*.7)} ${n(cy-r*.6)} Q${n(cx-r*.15)} ${n(cy-r*.92)} ${n(cx+r*.42)} ${n(cy-r*.74)} Q${n(cx-r*.08)} ${n(cy-r*.52)} ${n(cx-r*.7)} ${n(cy-r*.6)} Z" fill="#ffffff" opacity=".14"/></g>`;
  }
  /* Vertical straight wire on two terminal blocks. dir +1 =
     current upward, -1 = downward; circulation ellipses with
     arrowheads show the field sense when on. Occupies
     x-46..x+46, y1-26..y2+26. */
  function straightWire(o){
    const p=o.p||"mk",x=o.x,y1=o.y1,y2=o.y2,dir=o.dir||1;
    let circ="";
    if(o.on){
      [0.3,0.55,0.8].forEach(f=>{
        const cy=y1+(y2-y1)*f,rx=40,ry=13;
        const s=dir>0?1:-1;
        circ+=`<ellipse cx="${n(x)}" cy="${n(cy)}" rx="${rx}" ry="${ry}" fill="none" stroke="#5ee0b8" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="5 4"/>
        <polygon points="${n(x+s*rx)},${n(cy-6)} ${n(x+s*rx)},${n(cy+6)} ${n(x+s*(rx+9))},${n(cy)}" fill="#5ee0b8" opacity=".75"/>`;
      });
    }
    const ay1=y1+(y2-y1)*0.42,ay2=y1+(y2-y1)*0.58;
    return `<g>${shadow(x,y2+30,52)}
   ${circ}
   <rect x="${n(x-5)}" y="${n(y1)}" width="10" height="${n(y2-y1)}" rx="4" fill="url(#${p}-copperV)" stroke="#5e3418" stroke-width=".8"/>
   ${o.on?`<polygon points="${n(x)},${n(dir>0?ay1:ay2)} ${n(x-8)},${n(dir>0?ay1+16:ay2-16)} ${n(x+8)},${n(dir>0?ay1+16:ay2-16)}" fill="#f0b93e" stroke="#7c5510"/>`:""}
   <g><rect x="${n(x-26)}" y="${n(y1-26)}" width="52" height="26" rx="5" fill="url(#${p}-anod)" stroke="#0e1114"/><circle cx="${n(x)}" cy="${n(y1-13)}" r="7" fill="url(#${p}-brass)" stroke="#0e1114"/></g>
   <g><rect x="${n(x-26)}" y="${n(y2)}" width="52" height="26" rx="5" fill="url(#${p}-anod)" stroke="#0e1114"/><circle cx="${n(x)}" cy="${n(y2+13)}" r="7" fill="url(#${p}-brass)" stroke="#0e1114"/></g>
   ${o.label?plate({x:x,y:y2+44,w:o.labelW||104,label:o.label}):""}</g>`;
  }
  /* Rheostat: wound former with a sliding wiper. frac 0..1 along
     the track x..x+w at height y; the wiper hand control is the
     brass slider centred at (x+frac*w, y). Detent ticks drawn at
     the fractions in o.detents. Occupies x-14..x+w+14, y-34..y+40. */
  function rheostat(o){
    const p=o.p||"mk",x=o.x,y=o.y,w=o.w||220,frac=o.frac||0;
    let wind="";
    for(let i=0;i<28;i++){
      const wx=x+6+i*(w-12)/27;
      wind+=`<line x1="${n(wx)}" y1="${n(y-13)}" x2="${n(wx+3)}" y2="${n(y+13)}" stroke="#8a4a26" stroke-width="2.4"/>`;
    }
    let det="";
    (o.detents||[]).forEach(f=>{
      det+=`<line x1="${n(x+f*w)}" y1="${n(y+20)}" x2="${n(x+f*w)}" y2="${n(y+29)}" stroke="#9aa6b2" stroke-width="1.6"/>`;
    });
    const sx=x+frac*w;
    return `<g>${shadow(x+w/2,y+42,w/2+8)}
   <rect x="${n(x-14)}" y="${n(y-20)}" width="${n(w+28)}" height="40" rx="8" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <rect x="${n(x)}" y="${n(y-14)}" width="${n(w)}" height="28" rx="6" fill="#3a2c22" stroke="#14181d"/>
   ${wind}
   <line x1="${n(x-6)}" y1="${n(y-26)}" x2="${n(x+w+6)}" y2="${n(y-26)}" stroke="url(#${p}-steel)" stroke-width="4" stroke-linecap="round"/>
   ${det}
   <g><rect x="${n(sx-13)}" y="${n(y-40)}" width="26" height="58" rx="6" fill="url(#${p}-brass)" stroke="#5e4a14" stroke-width="1"/>
   <rect x="${n(sx-13)}" y="${n(y-40)}" width="9" height="58" rx="4" fill="#ffffff" opacity=".22"/>
   <line x1="${n(sx)}" y1="${n(y+18)}" x2="${n(sx)}" y2="${n(y+30)}" stroke="#f0b93e" stroke-width="3"/></g>
   ${o.label?plate({x:x+w/2,y:y+52,w:o.labelW||120,label:o.label}):""}</g>`;
  }
  /* Forward/reverse bridge switch. The brass bridge swings
     between the F and R posts; tap target is the whole
     cx-52..cx+52, cy-34..cy+40 rectangle. */
  function bridgeSwitch(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,rev=!!o.rev;
    const bx=rev?cx+30:cx-30;
    return `<g>${shadow(cx,cy+42,58)}
   <rect x="${n(cx-56)}" y="${n(cy-30)}" width="112" height="66" rx="9" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <circle cx="${n(cx-30)}" cy="${n(cy+8)}" r="10" fill="url(#${p}-brass)" stroke="#0e1114"/>
   <circle cx="${n(cx+30)}" cy="${n(cy+8)}" r="10" fill="url(#${p}-brass)" stroke="#0e1114"/>
   <circle cx="${n(cx)}" cy="${n(cy-14)}" r="8" fill="url(#${p}-steel)" stroke="#0e1114"/>
   <line x1="${n(cx)}" y1="${n(cy-14)}" x2="${n(bx)}" y2="${n(cy+8)}" stroke="url(#${p}-copper)" stroke-width="9" stroke-linecap="round"/>
   <circle cx="${n(bx)}" cy="${n(cy+8)}" r="6" fill="#f0b93e" stroke="#7c5510"/>
   <text x="${n(cx-30)}" y="${n(cy+32)}" text-anchor="middle" font-size="10" font-weight="800" fill="${rev?"#9aa6b2":"#5ee0b8"}">${esc(o.labelF||"FWD")}</text>
   <text x="${n(cx+30)}" y="${n(cy+32)}" text-anchor="middle" font-size="10" font-weight="800" fill="${rev?"#5ee0b8":"#9aa6b2"}">${esc(o.labelR||"REV")}</text></g>`;
  }
  /* Solenoid wound on a former with an interchangeable core rod
     protruding to the right; the pole face is at x+w+34.
     turnsVis = number of winding bands drawn. Occupies
     x-10..x+w+44, y-h/2-16..y+h/2+30 (y = centre height). */
  function solenoid(o){
    const p=o.p||"mk",x=o.x,y=o.y,w=o.w||210,h=o.h||96,tv=o.turnsVis||14;
    let bands="";
    for(let i=0;i<tv;i++){
      const bx=x+10+i*(w-20)/Math.max(1,tv-1);
      bands+=`<rect x="${n(bx-4)}" y="${n(y-h/2+4)}" width="8" height="${n(h-8)}" rx="3.5" fill="url(#${p}-copperV)" stroke="#5e3418" stroke-width=".6"/>`;
    }
    return `<g>${shadow(x+w/2,y+h/2+34,w/2+30)}
   <rect x="${n(x-8)}" y="${n(y+h/2+8)}" width="${n(w+58)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(x+18)}" y="${n(y+h/2-4)}" width="16" height="16" fill="url(#${p}-anod)"/>
   <rect x="${n(x+w-34)}" y="${n(y+h/2-4)}" width="16" height="16" fill="url(#${p}-anod)"/>
   <rect x="${n(x)}" y="${n(y-h/2)}" width="${n(w)}" height="${n(h)}" rx="10" fill="#3a2c22" stroke="#14181d"/>
   ${bands}
   <rect x="${n(x+4)}" y="${n(y-h/2+5)}" width="${n(w-8)}" height="${n(h*.3)}" rx="8" fill="#ffffff" opacity=".1"/>
   <rect x="${n(x+w-6)}" y="${n(y-17)}" width="42" height="34" rx="4" fill="url(#${p}-iron)" stroke="#14181d"/>
   <rect x="${n(x+w+30)}" y="${n(y-17)}" width="7" height="34" rx="2" fill="url(#${p}-steel)" stroke="#39414b"/>
   ${o.on?`<g stroke="#5ee0b8" stroke-opacity=".55" fill="none" stroke-width="1.6" stroke-dasharray="4 4">
     <path d="M${n(x+w+44)} ${n(y-12)} q34 -16 62 -6"/><path d="M${n(x+w+44)} ${n(y)} q38 0 66 0"/><path d="M${n(x+w+44)} ${n(y+12)} q34 16 62 6"/></g>`:""}
   ${o.label?plate({x:x+w/2,y:y+h/2+44,w:o.labelW||150,label:o.label}):""}
   ${o.coreLabel?plate({x:x+w+16,y:y-34,w:o.coreLabelW||96,label:o.coreLabel}):""}</g>`;
  }
  /* Hall probe: slim stem whose tip sits at (x,y), body trailing
     up-right to a small box. Occupies x..x+96, y-64..y+8. */
  function hallProbe(o){
    const p=o.p||"mk",x=o.x,y=o.y;
    return `<g>
   <line x1="${n(x)}" y1="${n(y)}" x2="${n(x+58)}" y2="${n(y-44)}" stroke="url(#${p}-steel)" stroke-width="7" stroke-linecap="round"/>
   <rect x="${n(x-4)}" y="${n(y-7)}" width="16" height="14" rx="3" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <circle cx="${n(x+4)}" cy="${n(y)}" r="3" fill="#5ee0b8"/>
   <rect x="${n(x+52)}" y="${n(y-72)}" width="62" height="40" rx="7" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <text x="${n(x+83)}" y="${n(y-47)}" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing=".8" fill="#d7dee6">${esc(o.label||"HALL")}</text></g>`;
  }
  /* Bar magnet, horizontal. flip puts N on the right. Occupies
     cx-w/2..cx+w/2, cy-h/2..cy+h/2. */
  function barMagnet(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,w=o.w||150,h=o.h||40,flip=!!o.flip;
    const left=flip?"S":"N",right=flip?"N":"S";
    const lg=flip?p+"-poleS":p+"-poleN",rg=flip?p+"-poleN":p+"-poleS";
    return `<g>${shadow(cx,cy+h/2+8,w/2)}
   <rect x="${n(cx-w/2)}" y="${n(cy-h/2)}" width="${n(w/2)}" height="${n(h)}" rx="5" fill="url(#${lg})" stroke="#0e1114"/>
   <rect x="${n(cx)}" y="${n(cy-h/2)}" width="${n(w/2)}" height="${n(h)}" rx="5" fill="url(#${rg})" stroke="#0e1114"/>
   <rect x="${n(cx-w/2+3)}" y="${n(cy-h/2+3)}" width="${n(w-6)}" height="${n(h*.34)}" rx="4" fill="#ffffff" opacity=".18"/>
   <text x="${n(cx-w/4)}" y="${n(cy+7)}" text-anchor="middle" font-size="19" font-weight="800" fill="#f4f7fa">${left}</text>
   <text x="${n(cx+w/4)}" y="${n(cy+7)}" text-anchor="middle" font-size="19" font-weight="800" fill="#f4f7fa">${right}</text></g>`;
  }
  /* Induction coil former: horizontal tube the magnet passes
     through, winding bands along its length. Occupies
     cx-w/2..cx+w/2, cy-h/2-14..cy+h/2+34. */
  function coilFormer(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,w=o.w||190,h=o.h||118,tv=o.turnsVis||12;
    let bands="";
    for(let i=0;i<tv;i++){
      const bx=cx-w/2+14+i*(w-28)/Math.max(1,tv-1);
      bands+=`<rect x="${n(bx-4.5)}" y="${n(cy-h/2+5)}" width="9" height="${n(h-10)}" rx="4" fill="url(#${p}-copperV)" stroke="#5e3418" stroke-width=".6"/>`;
    }
    return `<g>${shadow(cx,cy+h/2+36,w/2+8)}
   <rect x="${n(cx-w/2-6)}" y="${n(cy+h/2+12)}" width="${n(w+12)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(cx-52)}" y="${n(cy+h/2-6)}" width="18" height="22" fill="url(#${p}-anod)"/>
   <rect x="${n(cx+34)}" y="${n(cy+h/2-6)}" width="18" height="22" fill="url(#${p}-anod)"/>
   <rect x="${n(cx-w/2)}" y="${n(cy-h/2)}" width="${n(w)}" height="${n(h)}" rx="12" fill="#3a2c22" stroke="#14181d"/>
   ${bands}
   <ellipse cx="${n(cx-w/2+2)}" cy="${n(cy)}" rx="9" ry="${n(h/2-8)}" fill="#171310" stroke="#5d4a38"/>
   <ellipse cx="${n(cx+w/2-2)}" cy="${n(cy)}" rx="9" ry="${n(h/2-8)}" fill="#171310" stroke="#5d4a38"/>
   <rect x="${n(cx-w/2+6)}" y="${n(cy-h/2+6)}" width="${n(w-12)}" height="${n(h*.28)}" rx="9" fill="#ffffff" opacity=".1"/>
   ${o.label?plate({x:cx,y:cy-h/2-18,w:o.labelW||130,label:o.label}):""}</g>`;
  }
  /* Plug and socket pair. plugged joins them; the tap target is
     x-16..x+52, y-26..y+26. */
  function plug(o){
    const p=o.p||"mk",x=o.x,y=o.y,plugged=!!o.plugged;
    const px=plugged?x+16:x-6;
    return `<g>
   <rect x="${n(x+22)}" y="${n(y-20)}" width="34" height="40" rx="7" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <circle cx="${n(x+32)}" cy="${n(y-7)}" r="4" fill="#0e1114"/><circle cx="${n(x+32)}" cy="${n(y+7)}" r="4" fill="#0e1114"/>
   <g><rect x="${n(px-16)}" y="${n(y-13)}" width="26" height="26" rx="6" fill="url(#${p}-knob)" stroke="#0e1114"/>
   <line x1="${n(px+10)}" y1="${n(y-7)}" x2="${n(px+22)}" y2="${n(y-7)}" stroke="url(#${p}-brass)" stroke-width="4" stroke-linecap="round"/>
   <line x1="${n(px+10)}" y1="${n(y+7)}" x2="${n(px+22)}" y2="${n(y+7)}" stroke="url(#${p}-brass)" stroke-width="4" stroke-linecap="round"/></g>
   ${o.label?plate({x:x+20,y:y+40,w:o.labelW||92,label:o.label}):""}</g>`;
  }
  /* Row of tap posts (turns selector). options = labels array,
     sel = selected index, spacing between posts. Post i centre
     is (x+i*spacing, y). Occupies the row plus labels below. */
  function tapRow(o){
    const p=o.p||"mk",x=o.x,y=o.y,sp=o.spacing||54;
    let s=`<g><rect x="${n(x-30)}" y="${n(y-24)}" width="${n(sp*(o.options.length-1)+60)}" height="62" rx="9" fill="url(#${p}-anod)" stroke="#0e1114"/>`;
    o.options.forEach((lab,i)=>{
      const px=x+i*sp,on=i===o.sel;
      s+=`<circle cx="${n(px)}" cy="${n(y)}" r="13" fill="${on?"url(#"+p+"-brass)":"url(#"+p+"-knob)"}" stroke="${on?"#f0b93e":"#0e1114"}" stroke-width="${on?2.4:1}"/>
      <circle cx="${n(px)}" cy="${n(y)}" r="4.5" fill="#14181d"/>
      <text x="${n(px)}" y="${n(y+30)}" text-anchor="middle" font-size="11" font-weight="800" fill="${on?"#f0b93e":"#9aa6b2"}" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(lab)}</text>`;
    });
    s+=`</g>`;
    if(o.label)s+=plate({x:x+sp*(o.options.length-1)/2,y:y-40,w:o.labelW||130,label:o.label});
    return s;
  }
  /* DC motor unit: stator N/S pole arcs, rotor coil at angleDeg,
     shaft and commutator. Occupies cx-r-16..cx+r+16 square. */
  function motor(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||86,a=(o.angleDeg||0)*Math.PI/180;
    const rx1=cx+Math.cos(a)*(r-34),ry1=cy+Math.sin(a)*(r-34);
    const rx2=cx-Math.cos(a)*(r-34),ry2=cy-Math.sin(a)*(r-34);
    const px=Math.cos(a+Math.PI/2)*13,py=Math.sin(a+Math.PI/2)*13;
    return `<g>${shadow(cx,cy+r+18,r+12)}
   <rect x="${n(cx-r-16)}" y="${n(cy+r+2)}" width="${n(2*r+32)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r-10)}" fill="#171d23" stroke="#39414b"/>
   <path d="M${n(cx-r+14)} ${n(cy-r*.62)} A${n(r-14)} ${n(r-14)} 0 0 1 ${n(cx-r+14)} ${n(cy+r*.62)} L${n(cx-r+40)} ${n(cy+r*.42)} A${n(r-40)} ${n(r-40)} 0 0 0 ${n(cx-r+40)} ${n(cy-r*.42)} Z" fill="url(#${p}-poleN)" stroke="#0e1114"/>
   <path d="M${n(cx+r-14)} ${n(cy-r*.62)} A${n(r-14)} ${n(r-14)} 0 0 0 ${n(cx+r-14)} ${n(cy+r*.62)} L${n(cx+r-40)} ${n(cy+r*.42)} A${n(r-40)} ${n(r-40)} 0 0 1 ${n(cx+r-40)} ${n(cy-r*.42)} Z" fill="url(#${p}-poleS)" stroke="#0e1114"/>
   <text x="${n(cx-r+27)}" y="${n(cy+6)}" text-anchor="middle" font-size="17" font-weight="800" fill="#f4f7fa">N</text>
   <text x="${n(cx+r-27)}" y="${n(cy+6)}" text-anchor="middle" font-size="17" font-weight="800" fill="#f4f7fa">S</text>
   <g stroke="url(#${p}-copper)" stroke-width="7" stroke-linecap="round">
     <line x1="${n(rx1+px)}" y1="${n(ry1+py)}" x2="${n(rx2+px)}" y2="${n(ry2+py)}"/>
     <line x1="${n(rx1-px)}" y1="${n(ry1-py)}" x2="${n(rx2-px)}" y2="${n(ry2-py)}"/>
     <line x1="${n(rx1+px)}" y1="${n(ry1+py)}" x2="${n(rx1-px)}" y2="${n(ry1-py)}"/>
     <line x1="${n(rx2+px)}" y1="${n(ry2+py)}" x2="${n(rx2-px)}" y2="${n(ry2-py)}"/></g>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="17" fill="url(#${p}-brass)" stroke="#0e1114"/>
   <line x1="${n(cx-17)}" y1="${n(cy)}" x2="${n(cx+17)}" y2="${n(cy)}" stroke="#5e4a14" stroke-width="3" transform="rotate(${n(o.angleDeg||0)} ${n(cx)} ${n(cy)})"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="5.5" fill="url(#${p}-steel)" stroke="#0e1114"/>
   ${o.on?`<path d="M${n(cx-r*.55)} ${n(cy-r*.78)} A${n(r*.95)} ${n(r*.95)} 0 0 1 ${n(cx+r*.55)} ${n(cy-r*.78)}" fill="none" stroke="#5ee0b8" stroke-opacity=".6" stroke-width="2.4" stroke-dasharray="6 5"/>
   <polygon points="${n(cx+r*.55)},${n(cy-r*.78-7)} ${n(cx+r*.55)},${n(cy-r*.78+7)} ${n(cx+r*.55+11)},${n(cy-r*.78)}" fill="#5ee0b8" opacity=".8" transform="rotate(${(o.dir||1)>0?38:142} ${n(cx+r*.55)} ${n(cy-r*.78)})"/>`:""}
   ${o.label?plate({x:cx,y:cy+r+38,w:o.labelW||130,label:o.label}):""}</g>`;
  }
  /* Laminated-core transformer: frame core with primary winding
     on the left limb and secondary on the right. n1Vis/n2Vis =
     winding bands drawn. Occupies cx-w/2..cx+w/2,
     cy-h/2-16..cy+h/2+36. */
  function transformer(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,w=o.w||300,h=o.h||210;
    const limbW=54,winW=w-2*limbW-36,winH=h-72;
    const bands=(bx,tv)=>{
      let s="";
      for(let i=0;i<tv;i++){
        const by=cy-winH/2+8+i*(winH-16)/Math.max(1,tv-1);
        s+=`<rect x="${n(bx-6)}" y="${n(by-5)}" width="${n(limbW+12)}" height="10" rx="4.5" fill="url(#${p}-copper)" stroke="#5e3418" stroke-width=".6"/>`;
      }
      return s;
    };
    let lam="";
    for(let i=0;i<7;i++){
      const ly=cy-h/2+8+i*(h-16)/6;
      lam+=`<line x1="${n(cx-w/2+6)}" y1="${n(ly)}" x2="${n(cx+w/2-6)}" y2="${n(ly)}" stroke="#39414b" stroke-opacity=".35" stroke-width="1"/>`;
    }
    return `<g>${shadow(cx,cy+h/2+38,w/2+10)}
   <rect x="${n(cx-w/2-8)}" y="${n(cy+h/2+16)}" width="${n(w+16)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(cx-w/2)}" y="${n(cy-h/2)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-lam)" stroke="#0e1114" stroke-width="1.4"/>
   ${lam}
   <rect x="${n(cx-winW/2)}" y="${n(cy-winH/2)}" width="${n(winW)}" height="${n(winH)}" rx="8" fill="#171d23" stroke="#39414b"/>
   ${bands(cx-w/2+18,o.n1Vis||9)}
   ${bands(cx+w/2-18-limbW,o.n2Vis||9)}
   <rect x="${n(cx-w/2+5)}" y="${n(cy-h/2+5)}" width="${n(w-10)}" height="${n(h*.22)}" rx="8" fill="#ffffff" opacity=".1"/>
   ${o.label1?plate({x:cx-w/2+45,y:cy-h/2-18,w:o.label1W||110,label:o.label1}):""}
   ${o.label2?plate({x:cx+w/2-45,y:cy-h/2-18,w:o.label2W||110,label:o.label2}):""}
   ${o.label?plate({x:cx,y:cy+h/2+48,w:o.labelW||150,label:o.label}):""}</g>`;
  }
  /* Load lamp on a stand. Occupies cx-30..cx+30, cy-34..cy+52. */
  function lamp(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy;
    return `<g>${shadow(cx,cy+54,36)}
   <rect x="${n(cx-26)}" y="${n(cy+40)}" width="52" height="12" rx="4" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <line x1="${n(cx)}" y1="${n(cy+40)}" x2="${n(cx)}" y2="${n(cy+16)}" stroke="url(#${p}-steel)" stroke-width="6"/>
   <rect x="${n(cx-11)}" y="${n(cy+8)}" width="22" height="14" rx="3" fill="url(#${p}-brass)" stroke="#0e1114"/>
   ${o.on?`<circle cx="${n(cx)}" cy="${n(cy-12)}" r="34" fill="url(#${p}-glow)"/>`:""}
   <circle cx="${n(cx)}" cy="${n(cy-12)}" r="21" fill="${o.on?"url(#"+p+"-lampOn)":"url(#"+p+"-glass)"}" stroke="#5d6b78" stroke-width="1.1"/>
   <path d="M${n(cx-7)} ${n(cy+4)} q7 -16 14 0" fill="none" stroke="${o.on?"#7c5510":"#8b96a1"}" stroke-width="2"/>
   ${o.label?plate({x:cx,y:cy+70,w:o.labelW||92,label:o.label}):""}</g>`;
  }
  /* Rail with a carriage: the magnet rides the carriage in the
     bench scene; rail from x1 to x2 at height y. */
  function rail(o){
    const p=o.p||"mk";
    let sleepers="";
    for(let x=o.x1+8;x<o.x2;x+=34)sleepers+=`<rect x="${n(x)}" y="${n(o.y+8)}" width="18" height="7" rx="2" fill="url(#${p}-wood)" stroke="#4a3520" stroke-width=".6"/>`;
    return `<g>${sleepers}
   <line x1="${n(o.x1)}" y1="${n(o.y)}" x2="${n(o.x2)}" y2="${n(o.y)}" stroke="url(#${p}-steel)" stroke-width="5" stroke-linecap="round"/>
   <line x1="${n(o.x1)}" y1="${n(o.y+8)}" x2="${n(o.x2)}" y2="${n(o.y+8)}" stroke="#39414b" stroke-width="3" stroke-linecap="round"/></g>`;
  }
  function carriage(o){
    const p=o.p||"mk",cx=o.cx,y=o.y,w=o.w||170;
    return `<g><rect x="${n(cx-w/2)}" y="${n(y-16)}" width="${n(w)}" height="16" rx="5" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <circle cx="${n(cx-w/2+24)}" cy="${n(y+6)}" r="10" fill="url(#${p}-knob)" stroke="#0e1114"/>
   <circle cx="${n(cx+w/2-24)}" cy="${n(y+6)}" r="10" fill="url(#${p}-knob)" stroke="#0e1114"/>
   <circle cx="${n(cx-w/2+24)}" cy="${n(y+6)}" r="3.5" fill="url(#${p}-brass)"/>
   <circle cx="${n(cx+w/2-24)}" cy="${n(y+6)}" r="3.5" fill="url(#${p}-brass)"/></g>`;
  }
  /* Dip circle: vertical graduated circle on a rotating base.
     angleDeg = needle dip below horizontal (north end down,
     to the right); azimuthDeg = base rotation shown on the
     azimuth dial under the stand. Occupies cx-r-16..cx+r+16,
     cy-r-16..cy+r+58. */
  function dipCircle(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||104,a=(o.angleDeg||0)*Math.PI/180;
    let ticks="";
    for(let d=0;d<360;d+=5){
      const ta=d*Math.PI/180,isMaj=d%15===0;
      ticks+=`<line x1="${n(cx+Math.cos(ta)*(r-4))}" y1="${n(cy+Math.sin(ta)*(r-4))}" x2="${n(cx+Math.cos(ta)*(r-(isMaj?15:9)))}" y2="${n(cy+Math.sin(ta)*(r-(isMaj?15:9)))}" stroke="#5d6672" stroke-width="${isMaj?1.4:.7}"/>`;
      if(isMaj){
        const rd=90-Math.abs(90-(d%180));
        ticks+=`<text x="${n(cx+Math.cos(ta)*(r-25))}" y="${n(cy+Math.sin(ta)*(r-25)+3.5)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5d6672" font-family="ui-monospace,Menlo,Consolas,monospace">${rd}</text>`;
      }
    }
    const nx=cx+Math.cos(a)*(r-18),ny=cy+Math.sin(a)*(r-18);
    const tx=cx-Math.cos(a)*(r-30),ty=cy-Math.sin(a)*(r-30);
    const az=(o.azimuthDeg||0)*Math.PI/180;
    return `<g>${shadow(cx,cy+r+52,r+14)}
   <rect x="${n(cx-r-16)}" y="${n(cy+r+34)}" width="${n(2*r+32)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(cx-14)}" y="${n(cy+r-6)}" width="28" height="44" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <ellipse cx="${n(cx)}" cy="${n(cy+r+30)}" rx="${n(r*.62)}" ry="13" fill="url(#${p}-aluFace)" stroke="#0e1114"/>
   <line x1="${n(cx)}" y1="${n(cy+r+30)}" x2="${n(cx+Math.sin(az)*r*.55)}" y2="${n(cy+r+30-Math.cos(az)*10)}" stroke="#f0b93e" stroke-width="3" stroke-linecap="round"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-dial)" stroke="#39414b" stroke-width="1.4"/>
   <line x1="${n(cx-r+4)}" y1="${n(cy)}" x2="${n(cx+r-4)}" y2="${n(cy)}" stroke="#9aa6b2" stroke-width="1" stroke-dasharray="4 4"/>
   <line x1="${n(cx)}" y1="${n(cy-r+4)}" x2="${n(cx)}" y2="${n(cy+r-4)}" stroke="#9aa6b2" stroke-width="1" stroke-dasharray="4 4"/>
   ${ticks}
   <polygon points="${n(nx)},${n(ny)} ${n(cx-Math.sin(a)*6)},${n(cy+Math.cos(a)*6)} ${n(cx+Math.sin(a)*6)},${n(cy-Math.cos(a)*6)}" fill="#c23b30"/>
   <polygon points="${n(tx)},${n(ty)} ${n(cx-Math.sin(a)*6)},${n(cy+Math.cos(a)*6)} ${n(cx+Math.sin(a)*6)},${n(cy-Math.cos(a)*6)}" fill="#39414b"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="6.5" fill="url(#${p}-brass)" stroke="#0e1114"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-glass)" opacity=".3"/>
   <path d="M${n(cx-r*.7)} ${n(cy-r*.6)} Q${n(cx-r*.15)} ${n(cy-r*.92)} ${n(cx+r*.42)} ${n(cy-r*.74)} Q${n(cx-r*.08)} ${n(cy-r*.52)} ${n(cx-r*.7)} ${n(cy-r*.6)} Z" fill="#ffffff" opacity=".14"/>
   ${o.label?plate({x:cx,y:cy-r-20,w:o.labelW||140,label:o.label}):""}</g>`;
  }
  /* Suspended magnet in a glass case: torsion head at top,
     fibre, bar magnet swinging in the horizontal plane;
     angleDeg = swing angle from the meridian (drawn as a
     foreshortened bar). Occupies cx-w/2..cx+w/2, y..y+h. */
  function suspendedMagnet(o){
    const p=o.p||"mk",cx=o.cx,y=o.y,w=o.w||210,h=o.h||250;
    const a=(o.angleDeg||0)*Math.PI/180,my=y+h-58;
    const hw=(w/2-26)*Math.cos(a),lift=Math.sin(a)*10;
    return `<g>${shadow(cx,y+h+8,w/2)}
   <rect x="${n(cx-w/2)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="url(#${p}-glass)" stroke="#4a545f" stroke-width="1.2"/>
   <rect x="${n(cx-w/2)}" y="${n(y)}" width="${n(w)}" height="22" rx="9" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(cx-w/2)}" y="${n(y+h-18)}" width="${n(w)}" height="18" rx="8" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <circle cx="${n(cx)}" cy="${n(y+11)}" r="9" fill="url(#${p}-knob)" stroke="#0e1114"/>
   <line x1="${n(cx)}" y1="${n(y+20)}" x2="${n(cx)}" y2="${n(my-14)}" stroke="#d7dee6" stroke-width="1.4"/>
   <line x1="${n(cx)}" y1="${n(my-44)}" x2="${n(cx)}" y2="${n(my+44)}" stroke="#5ee0b8" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="5 4"/>
   <text x="${n(cx)}" y="${n(my-52)}" text-anchor="middle" font-size="12" font-weight="800" fill="#c23b30">N</text>
   <g>
     <rect x="${n(cx-hw)}" y="${n(my-13+lift)}" width="${n(hw)}" height="26" rx="4" fill="url(#${p}-poleS)" stroke="#0e1114"/>
     <rect x="${n(cx)}" y="${n(my-13-lift)}" width="${n(hw)}" height="26" rx="4" fill="url(#${p}-poleN)" stroke="#0e1114"/>
     <text x="${n(cx-hw/2)}" y="${n(my+6+lift)}" text-anchor="middle" font-size="15" font-weight="800" fill="#f4f7fa">S</text>
     <text x="${n(cx+hw/2)}" y="${n(my+6-lift)}" text-anchor="middle" font-size="15" font-weight="800" fill="#f4f7fa">N</text>
   </g>
   <circle cx="${n(cx)}" cy="${n(my-14)}" r="5" fill="url(#${p}-brass)" stroke="#0e1114"/>
   ${o.label?plate({x:cx,y:y+h+26,w:o.labelW||150,label:o.label}):""}</g>`;
  }
  /* Hand stopwatch: round case, crown button on top (the tap
     target is the whole case), digital window showing
     valueText seconds. Occupies cx-r..cx+r, cy-r-22..cy+r+30. */
  function stopwatch(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||62;
    return `<g>${shadow(cx,cy+r+10,r*.9)}
   <rect x="${n(cx-13)}" y="${n(cy-r-24)}" width="26" height="18" rx="5" fill="${o.running?"url(#"+p+"-poleN)":"url(#"+p+"-brass)"}" stroke="#0e1114"/>
   <rect x="${n(cx-4)}" y="${n(cy-r-8)}" width="8" height="12" fill="url(#${p}-steel)"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${p}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r-9)}" fill="url(#${p}-dial)" stroke="#39414b"/>
   <rect x="${n(cx-r+20)}" y="${n(cy-24)}" width="${n(2*r-40)}" height="42" rx="7" fill="#101a16" stroke="#2e4a3e"/>
   <text x="${n(cx)}" y="${n(cy+7)}" text-anchor="middle" font-size="25" font-weight="700" fill="#5ee0b8" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(o.valueText||"0.0")}</text>
   <text x="${n(cx)}" y="${n(cy+34)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#39414b">${esc(o.label||"STOPWATCH s")}</text>
   ${o.running?`<circle cx="${n(cx+r-20)}" cy="${n(cy-r+20)}" r="6" fill="#c23b30"/>`:""}
   ${o.sub?plate({x:cx,y:cy+r+22,w:o.subW||130,label:o.sub}):""}</g>`;
  }
  /* Search coil on a sliding rod: small former whose face
     angle is flipDeg (0 facing the field, 180 flipped),
     tiltDeg shown as a lean. Occupies cx-58..cx+58,
     cy-52..cy+52 plus the rod to rodX. */
  function searchCoil(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy;
    const f=(o.flipDeg||0)*Math.PI/180,tl=(o.tiltDeg||0)*Math.PI/180;
    const rx=Math.max(9,44*Math.abs(Math.cos(f))),ry=44;
    let bands="";
    for(let i=0;i<7;i++){
      const bx=cx-rx+6+i*(2*rx-12)/6;
      bands+=`<line x1="${n(bx)}" y1="${n(cy-ry+5)}" x2="${n(bx)}" y2="${n(cy+ry-5)}" stroke="#8a4a26" stroke-width="2.6"/>`;
    }
    return `<g>
   <line x1="${n(cx)}" y1="${n(cy+ry+6)}" x2="${n(o.rodX!=null?o.rodX:cx+120)}" y2="${n(cy+ry+6)}" stroke="url(#${p}-steel)" stroke-width="6" stroke-linecap="round"/>
   <g transform="rotate(${n((o.tiltDeg||0))} ${n(cx)} ${n(cy)})">
   <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="#3a2c22" stroke="#14181d" stroke-width="1.2"/>
   ${bands}
   <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(Math.max(4,rx-13))}" ry="${n(ry-13)}" fill="#171310" stroke="#5d4a38"/>
   <rect x="${n(cx-5)}" y="${n(cy-ry-12)}" width="10" height="16" rx="3" fill="url(#${p}-brass)" stroke="#0e1114"/>
   </g>
   ${o.label?plate({x:cx,y:cy+ry+30,w:o.labelW||150,label:o.label}):""}</g>`;
  }
  /* Long horizontal solenoid with a visible bore: winding
     bands along a tube from x to x+w at centre height y,
     bore opening at both ends. Occupies x-14..x+w+14,
     y-h/2-16..y+h/2+40. */
  function longSolenoid(o){
    const p=o.p||"mk",x=o.x,y=o.y,w=o.w||340,h=o.h||120,tv=o.turnsVis||26;
    let bands="";
    for(let i=0;i<tv;i++){
      const bx=x+12+i*(w-24)/Math.max(1,tv-1);
      bands+=`<rect x="${n(bx-4)}" y="${n(y-h/2+4)}" width="8" height="${n(h-8)}" rx="3.5" fill="url(#${p}-copperV)" stroke="#5e3418" stroke-width=".6"/>`;
    }
    return `<g>${shadow(x+w/2,y+h/2+36,w/2+10)}
   <rect x="${n(x-12)}" y="${n(y+h/2+10)}" width="${n(w+24)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(x+26)}" y="${n(y+h/2-6)}" width="18" height="20" fill="url(#${p}-anod)"/>
   <rect x="${n(x+w-44)}" y="${n(y+h/2-6)}" width="18" height="20" fill="url(#${p}-anod)"/>
   <rect x="${n(x)}" y="${n(y-h/2)}" width="${n(w)}" height="${n(h)}" rx="12" fill="#3a2c22" stroke="#14181d"/>
   ${bands}
   <ellipse cx="${n(x+3)}" cy="${n(y)}" rx="10" ry="${n(h/2-10)}" fill="#171310" stroke="#5d4a38"/>
   <ellipse cx="${n(x+w-3)}" cy="${n(y)}" rx="10" ry="${n(h/2-10)}" fill="#171310" stroke="#5d4a38"/>
   <rect x="${n(x+8)}" y="${n(y-h/2+6)}" width="${n(w-16)}" height="${n(h*.26)}" rx="9" fill="#ffffff" opacity=".1"/>
   ${o.on?`<g stroke="#5ee0b8" stroke-opacity=".5" fill="none" stroke-width="1.6" stroke-dasharray="4 4">
     <path d="M${n(x-38)} ${n(y-16)} q22 -8 38 -2"/><path d="M${n(x-40)} ${n(y)} q24 0 40 0"/><path d="M${n(x-38)} ${n(y+16)} q22 8 38 2"/>
     <path d="M${n(x+w+38)} ${n(y-16)} q-22 -8 -38 -2"/><path d="M${n(x+w+40)} ${n(y)} q-24 0 -40 0"/><path d="M${n(x+w+38)} ${n(y+16)} q-22 8 -38 2"/></g>`:""}
   ${o.label?plate({x:x+w/2,y:y-h/2-20,w:o.labelW||170,label:o.label}):""}</g>`;
  }
  /* Circular coil standing on edge: ring of radius r at
     (cx,cy) seen face-on with winding bands, on a stand.
     Occupies cx-r-14..cx+r+14, cy-r-16..cy+r+44. */
  function loopCoil(o){
    const p=o.p||"mk",cx=o.cx,cy=o.cy,r=o.r||86,tv=o.turnsVis||18;
    let bands="";
    for(let i=0;i<tv;i++){
      const ta=i/tv*2*Math.PI;
      bands+=`<line x1="${n(cx+Math.cos(ta)*(r-11))}" y1="${n(cy+Math.sin(ta)*(r-11))}" x2="${n(cx+Math.cos(ta)*(r+11))}" y2="${n(cy+Math.sin(ta)*(r+11))}" stroke="#8a4a26" stroke-width="3"/>`;
    }
    return `<g>${shadow(cx,cy+r+40,r+12)}
   <rect x="${n(cx-r-16)}" y="${n(cy+r+24)}" width="${n(2*r+32)}" height="16" rx="4" fill="url(#${p}-wood)" stroke="#4a3520"/>
   <rect x="${n(cx-11)}" y="${n(cy+r-16)}" width="22" height="44" fill="url(#${p}-anod)" stroke="#0e1114"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="none" stroke="#3a2c22" stroke-width="24"/>
   ${bands}
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r-13)}" fill="none" stroke="#5d4a38" stroke-width="1.4"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r+13)}" fill="none" stroke="#14181d" stroke-width="1.2"/>
   <circle cx="${n(cx)}" cy="${n(cy)}" r="4" fill="#5ee0b8"/>
   ${o.on?`<g stroke="#5ee0b8" stroke-opacity=".5" fill="none" stroke-width="1.6" stroke-dasharray="4 4">
     <path d="M${n(cx-r-44)} ${n(cy-18)} q26 -10 44 -3"/><path d="M${n(cx-r-46)} ${n(cy)} q28 0 46 0"/><path d="M${n(cx-r-44)} ${n(cy+18)} q26 10 44 3"/>
     <path d="M${n(cx+r+44)} ${n(cy-18)} q-26 -10 -44 -3"/><path d="M${n(cx+r+46)} ${n(cy)} q-28 0 -46 0"/><path d="M${n(cx+r+44)} ${n(cy+18)} q-26 10 -44 3"/></g>`:""}
   ${o.label?plate({x:cx,y:cy-r-22,w:o.labelW||170,label:o.label}):""}</g>`;
  }
  /* Axis ruler: horizontal scale from x1 to x2 at height y,
     zero at zeroX, ticks every stepPx labelled by o.labels
     (array of [pxOffsetFromZero, text]). */
  function axisRuler(o){
    const p=o.p||"mk";
    let ticks="";
    (o.labels||[]).forEach(function(lb){
      const tx=o.zeroX+lb[0];
      ticks+=`<line x1="${n(tx)}" y1="${n(o.y)}" x2="${n(tx)}" y2="${n(o.y+(lb[2]?13:8))}" stroke="#9aa6b2" stroke-width="${lb[2]?1.6:1}"/>`
        +(lb[1]?`<text x="${n(tx)}" y="${n(o.y+26)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9aa6b2" font-family="ui-monospace,Menlo,Consolas,monospace">${esc(lb[1])}</text>`:"");
    });
    return `<g><rect x="${n(o.x1)}" y="${n(o.y-7)}" width="${n(o.x2-o.x1)}" height="14" rx="4" fill="url(#${p}-aluFace)" stroke="#14181d"/>
   ${ticks}
   ${o.label?plate({x:(o.x1+o.x2)/2,y:o.y+86,w:o.labelW||150,label:o.label}):""}</g>`;
  }
  return {defs,room,shadow,plate,screw,cable,psu,knob,pads,dialMeter,
    digitalMeter,compass,straightWire,rheostat,bridgeSwitch,solenoid,
    hallProbe,barMagnet,coilFormer,plug,tapRow,motor,transformer,
    lamp,rail,carriage,dipCircle,suspendedMagnet,stopwatch,searchCoil,
    longSolenoid,loopCoil,axisRuler};
})();
if(typeof window!=="undefined")window.ORB_MAG_KIT=ORB_MAG_KIT;
